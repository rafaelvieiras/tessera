// Package probe answers one question about a URL: is something alive behind
// it, right now? It is deliberately small — an HTTP check with a hard timeout,
// a short-lived cache and a concurrency cap — because the dashboard polls every
// card and each probe is a real request on somebody's server.
package probe

import (
	"context"
	"errors"
	"io"
	"net"
	"net/http"
	"strconv"
	"sync"
	"time"

	"github.com/rafaelvieiras/tessera/internal/config"
)

// Result is the outcome of one check. It is JSON-shaped because the browser
// consumes it directly.
type Result struct {
	OK        bool   `json:"ok"`
	Status    int    `json:"status,omitempty"`
	LatencyMS int64  `json:"latency_ms"`
	Error     string `json:"error,omitempty"`
	CheckedAt int64  `json:"checked_at"`

	// stale marks a cached result copied forward because the target could not
	// be re-checked in time. It is not serialized: the age is enough.
	stale bool
}

// Target is what to check. A zero Health means "HEAD then GET, anything below
// 500 counts".
type Target struct {
	URL    string
	Health *config.Health
}

// DefaultTimeout caps one probe when the service does not set its own. It is
// generous on purpose: a container on a spinning disk or behind a TLS handshake
// can take a couple of seconds to answer, and a dot that turns red because the
// server was busy is worse than one that admits the answer was slow.
const DefaultTimeout = 4 * time.Second

// Checker keeps the last result per URL for TTL, and shares one in-flight
// request per URL so that a burst of page loads cannot multiply the probes.
type Checker struct {
	client *http.Client
	ttl    time.Duration
	sem    chan struct{}
	now    func() time.Time

	mu       sync.Mutex
	cache    map[string]cached
	inflight map[string]*call
}

type cached struct {
	res Result
	at  time.Time
}

type call struct {
	wg  sync.WaitGroup
	res Result
}

// New returns a checker. ttl is how long a result is reused; concurrency caps
// simultaneous probes (0 means 8).
func New(ttl time.Duration, concurrency int) *Checker {
	if ttl <= 0 {
		ttl = 15 * time.Second
	}
	if concurrency <= 0 {
		concurrency = 8
	}
	return &Checker{
		// One shared client keeps the connection pool warm: probing the same
		// service every 30 s reuses the TCP connection instead of opening one.
		client: &http.Client{
			Transport: &http.Transport{
				DialContext:         (&net.Dialer{Timeout: 5 * time.Second, KeepAlive: 30 * time.Second}).DialContext,
				MaxIdleConns:        64,
				MaxIdleConnsPerHost: 4,
				IdleConnTimeout:     90 * time.Second,
				DisableCompression:  true,
			},
			CheckRedirect: func(*http.Request, []*http.Request) error {
				// A redirect chain is not followed: the first answer already
				// proves something is listening and speaking HTTP.
				return http.ErrUseLastResponse
			},
		},
		ttl:      ttl,
		sem:      make(chan struct{}, concurrency),
		now:      time.Now,
		cache:    make(map[string]cached, 64),
		inflight: make(map[string]*call, 16),
	}
}

// Get returns the result for t, using a cached one when it is younger than TTL.
// With force the cache is bypassed but still updated.
func (c *Checker) Get(ctx context.Context, t Target, force bool) Result {
	key := cacheKey(t)
	if !force {
		c.mu.Lock()
		if e, ok := c.cache[key]; ok && c.now().Sub(e.at) < c.ttl {
			c.mu.Unlock()
			return e.res
		}
		c.mu.Unlock()
	}

	c.mu.Lock()
	if cl, ok := c.inflight[key]; ok {
		c.mu.Unlock()
		cl.wg.Wait()
		return cl.res
	}
	cl := &call{}
	cl.wg.Add(1)
	c.inflight[key] = cl
	c.mu.Unlock()

	res := c.check(ctx, t)

	c.mu.Lock()
	delete(c.inflight, key)
	c.cache[key] = cached{res: res, at: c.now()}
	c.mu.Unlock()
	cl.res = res
	cl.wg.Done()
	return res
}

// GetAll probes every target concurrently under the concurrency cap and returns
// results keyed by Target.Key. It is what the status endpoint calls.
func (c *Checker) GetAll(ctx context.Context, targets []Target) map[string]Result {
	out := make(map[string]Result, len(targets))
	var mu sync.Mutex
	var wg sync.WaitGroup
	for _, t := range targets {
		wg.Add(1)
		go func(t Target) {
			defer wg.Done()
			res := c.Get(ctx, t, false)
			mu.Lock()
			out[cacheKey(t)] = res
			mu.Unlock()
		}(t)
	}
	wg.Wait()
	return out
}

// Key is the map key the status endpoint uses for a target: the URL itself.
// Two services pointing at the same URL share one probe.
func Key(t Target) string { return cacheKey(t) }

func cacheKey(t Target) string {
	key := t.URL
	if t.Health != nil {
		if t.Health.Method != "" {
			key += "|" + t.Health.Method
		}
		if t.Health.TimeoutMS != 0 {
			key += "|" + strconv.Itoa(t.Health.TimeoutMS)
		}
		for _, code := range t.Health.ExpectStatus {
			key += "|" + strconv.Itoa(code)
		}
	}
	return key
}

func (c *Checker) check(ctx context.Context, t Target) Result {
	c.sem <- struct{}{}
	defer func() { <-c.sem }()

	timeout := DefaultTimeout
	if t.Health != nil && t.Health.TimeoutMS > 0 {
		timeout = time.Duration(t.Health.TimeoutMS) * time.Millisecond
	}
	ctx, cancel := context.WithTimeout(ctx, timeout)
	defer cancel()

	method := http.MethodHead
	if t.Health != nil && t.Health.Method != "" {
		method = t.Health.Method
	}

	res, retry := c.attempt(ctx, method, t)
	if retry {
		// Some servers answer 405/501 to HEAD or close the connection on it.
		// One GET settles it; the body is never read past the first byte.
		res, _ = c.attempt(ctx, http.MethodGet, t)
	}
	return res
}

func (c *Checker) attempt(ctx context.Context, method string, t Target) (Result, bool) {
	start := c.now()
	req, err := http.NewRequestWithContext(ctx, method, t.URL, nil)
	if err != nil {
		return Result{Error: err.Error(), CheckedAt: start.UnixMilli()}, false
	}
	req.Header.Set("User-Agent", "tessera/1 (+https://github.com/rafaelvieiras/tessera)")
	// Ask only for the headers: no page body is downloaded for a health check.
	req.Header.Set("Accept", "*/*")

	resp, err := c.client.Do(req)
	elapsed := c.now().Sub(start)
	if err != nil {
		return Result{
			Error:     cleanErr(err),
			LatencyMS: elapsed.Milliseconds(),
			CheckedAt: start.UnixMilli(),
		}, false
	}
	_, _ = io.Copy(io.Discard, io.LimitReader(resp.Body, 512))
	resp.Body.Close()

	ok := resp.StatusCode < 500
	if t.Health != nil && len(t.Health.ExpectStatus) > 0 {
		ok = false
		for _, want := range t.Health.ExpectStatus {
			if resp.StatusCode == want {
				ok = true
				break
			}
		}
	}
	retry := method == http.MethodHead && (resp.StatusCode == http.StatusMethodNotAllowed || resp.StatusCode == http.StatusNotImplemented)
	return Result{
		OK:        ok,
		Status:    resp.StatusCode,
		LatencyMS: elapsed.Milliseconds(),
		CheckedAt: start.UnixMilli(),
	}, retry
}

// cleanErr trims the noise around a dial error so the UI shows something a
// human can act on.
func cleanErr(err error) string {
	if err == nil {
		return ""
	}
	var ne net.Error
	if errors.As(err, &ne) && ne.Timeout() {
		return "timeout"
	}
	if errors.Is(err, context.DeadlineExceeded) || errors.Is(err, context.Canceled) {
		return "timeout"
	}
	msg := err.Error()
	// The url.Error prefix repeats the address the card already shows.
	if len(msg) > 120 {
		msg = msg[:120]
	}
	return msg
}
