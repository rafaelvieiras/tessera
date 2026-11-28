package probe

import (
	"context"
	"net/http"
	"net/http/httptest"
	"sync"
	"sync/atomic"
	"testing"
	"time"

	"github.com/rafaelvieiras/tessera/internal/config"
)

// newChecker returns a checker whose clock the test controls, so cache
// behaviour is asserted without sleeping.
func newChecker(ttl time.Duration) (*Checker, *time.Time) {
	c := New(ttl, 4)
	now := time.Now()
	c.now = func() time.Time { return now }
	return c, &now
}

func TestGetUpAndDown(t *testing.T) {
	up := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		w.WriteHeader(http.StatusOK)
	}))
	defer up.Close()
	down := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		w.WriteHeader(http.StatusBadGateway)
	}))
	defer down.Close()

	c, _ := newChecker(time.Minute)
	if got := c.Get(context.Background(), Target{URL: up.URL}, false); !got.OK {
		t.Fatalf("200 counted as down: %+v", got)
	}
	if got := c.Get(context.Background(), Target{URL: down.URL}, false); got.OK {
		t.Fatalf("502 counted as up: %+v", got)
	}
}

func TestAuthWallCountsAsAlive(t *testing.T) {
	// A login prompt proves the service is running, which is the only question
	// the dashboard asks.
	srv := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		w.WriteHeader(http.StatusUnauthorized)
	}))
	defer srv.Close()

	c, _ := newChecker(time.Minute)
	if got := c.Get(context.Background(), Target{URL: srv.URL}, false); !got.OK {
		t.Fatalf("401 counted as down: %+v", got)
	}
}

func TestExpectStatusOverridesDefault(t *testing.T) {
	srv := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		w.WriteHeader(http.StatusNoContent)
	}))
	defer srv.Close()

	c, _ := newChecker(time.Minute)
	health := &config.Health{ExpectStatus: []int{http.StatusOK}}
	if got := c.Get(context.Background(), Target{URL: srv.URL, Health: health}, false); got.OK {
		t.Fatalf("204 accepted while only 200 was expected: %+v", got)
	}
}

func TestHeadRefusalFallsBackToGet(t *testing.T) {
	var heads, gets int32
	srv := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		if r.Method == http.MethodHead {
			atomic.AddInt32(&heads, 1)
			w.WriteHeader(http.StatusMethodNotAllowed)
			return
		}
		atomic.AddInt32(&gets, 1)
		w.WriteHeader(http.StatusOK)
	}))
	defer srv.Close()

	c, _ := newChecker(time.Minute)
	got := c.Get(context.Background(), Target{URL: srv.URL}, false)
	if !got.OK {
		t.Fatalf("HEAD 405 then GET 200 should be up: %+v", got)
	}
	if heads != 1 || gets != 1 {
		t.Fatalf("heads=%d gets=%d, want 1 and 1", heads, gets)
	}
}

func TestCacheAvoidsSecondRequest(t *testing.T) {
	var hits int32
	srv := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		atomic.AddInt32(&hits, 1)
		w.WriteHeader(http.StatusOK)
	}))
	defer srv.Close()

	c, now := newChecker(10 * time.Second)
	target := Target{URL: srv.URL}
	c.Get(context.Background(), target, false)
	c.Get(context.Background(), target, false)
	if hits != 1 {
		t.Fatalf("hits=%d, want 1 (second call should hit the cache)", hits)
	}
	// After the TTL the probe runs again.
	*now = now.Add(11 * time.Second)
	c.Get(context.Background(), target, false)
	if hits != 2 {
		t.Fatalf("hits=%d, want 2 after the TTL", hits)
	}
	// force ignores a fresh cache entry.
	c.Get(context.Background(), target, true)
	if hits != 3 {
		t.Fatalf("hits=%d, want 3 after force", hits)
	}
}

func TestSingleflightSharesOneRequest(t *testing.T) {
	var hits int32
	release := make(chan struct{})
	srv := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		atomic.AddInt32(&hits, 1)
		<-release
		w.WriteHeader(http.StatusOK)
	}))
	defer srv.Close()

	c, _ := newChecker(time.Minute)
	target := Target{URL: srv.URL}
	var wg sync.WaitGroup
	for i := 0; i < 8; i++ {
		wg.Add(1)
		go func() {
			defer wg.Done()
			if got := c.Get(context.Background(), target, false); !got.OK {
				t.Errorf("expected up, got %+v", got)
			}
		}()
	}
	time.Sleep(50 * time.Millisecond)
	close(release)
	wg.Wait()
	if hits != 1 {
		t.Fatalf("hits=%d, want 1 shared request for 8 concurrent calls", hits)
	}
}

func TestTimeoutIsReported(t *testing.T) {
	block := make(chan struct{})
	srv := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		<-block
	}))
	defer func() { close(block); srv.Close() }()

	c, _ := newChecker(time.Minute)
	health := &config.Health{TimeoutMS: 60}
	got := c.Get(context.Background(), Target{URL: srv.URL, Health: health}, false)
	if got.OK {
		t.Fatalf("slow server counted as up: %+v", got)
	}
	if got.Error != "timeout" {
		t.Fatalf("error = %q, want timeout", got.Error)
	}
}

func TestGetAllReturnsEveryTarget(t *testing.T) {
	srv := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		w.WriteHeader(http.StatusOK)
	}))
	defer srv.Close()

	c, _ := newChecker(time.Minute)
	targets := []Target{{URL: srv.URL + "/a"}, {URL: srv.URL + "/b"}, {URL: "http://127.0.0.1:1/never"}}
	res := c.GetAll(context.Background(), targets)
	if len(res) != len(targets) {
		t.Fatalf("got %d results for %d targets", len(res), len(targets))
	}
	if !res[Key(targets[0])].OK || !res[Key(targets[1])].OK {
		t.Error("reachable targets reported down")
	}
	if res[Key(targets[2])].OK {
		t.Error("unreachable target reported up")
	}
}
