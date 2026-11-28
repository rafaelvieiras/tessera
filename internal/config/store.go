package config

import (
	"context"
	"crypto/sha256"
	"encoding/hex"
	"errors"
	"fmt"
	"io/fs"
	"os"
	"path/filepath"
	"sync"
	"time"
)

// Store owns the config document: the file on disk, the validated copy in
// memory and the generation string that every cache hangs off.
//
// Two writers exist by design — the HTTP API and the operator's editor — so
// the file's identity (modification time plus size) is tracked. When it does
// not match what the store last read or wrote, the file wins: an edit made
// outside the dashboard is applied on the next poll, without a signal, a
// restart or an inotify dependency that behaves differently inside a
// container.
type Store struct {
	path string

	mu   sync.RWMutex
	cfg  Config
	raw  []byte
	gen  string
	seen fileStamp

	// onChange runs after a successful change, outside the lock, with the new
	// generation. Caches subscribe here to drop what they precomputed.
	onChange func(Config, string)
}

type fileStamp struct {
	mod  time.Time
	size int64
}

// Open loads the document at path, creating it from Default when it is absent.
// created reports whether a new file was written.
func Open(path string, writable bool) (s *Store, created bool, err error) {
	st := &Store{path: path}
	data, err := os.ReadFile(path)
	switch {
	case err == nil:
		cfg, derr := Decode(data)
		if derr != nil {
			return nil, false, fmt.Errorf("%s: %w", path, derr)
		}
		st.cfg, st.raw, st.gen = cfg, data, generation(data)
		st.seen = statOf(path)
	case errors.Is(err, fs.ErrNotExist):
		if !writable {
			return nil, false, fmt.Errorf("%s: %w", path, err)
		}
		cfg := Default()
		out, eerr := Encode(cfg)
		if eerr != nil {
			return nil, false, eerr
		}
		if werr := writeFileAtomic(path, out); werr != nil {
			return nil, false, fmt.Errorf(
				"create %s: %w (the directory must be writable by the user the process runs as, "+
					"and the path must be a real file, not a directory)", path, werr)
		}
		st.cfg, st.raw, st.gen = cfg, out, generation(out)
		st.seen = statOf(path)
		created = true
	default:
		return nil, false, err
	}
	return st, created, nil
}

// Path is where the document lives.
func (s *Store) Path() string { return s.path }

// Snapshot returns the current document and its generation. The document is a
// copy: callers may keep it, the store never hands out its own slices.
func (s *Store) Snapshot() (Config, string) {
	s.mu.RLock()
	defer s.mu.RUnlock()
	return cloneConfig(s.cfg), s.gen
}

// Subscribe registers the cache rebuild. It is called once per successful
// change, never concurrently with itself.
func (s *Store) Subscribe(fn func(Config, string)) {
	s.mu.Lock()
	s.onChange = fn
	s.mu.Unlock()
}

// Replace validates data, writes it to disk and adopts it. An invalid document
// changes nothing: the file keeps its previous content.
func (s *Store) Replace(data []byte) (Config, string, error) {
	cfg, err := Decode(data)
	if err != nil {
		return Config{}, "", err
	}
	out, err := Encode(cfg)
	if err != nil {
		return Config{}, "", err
	}
	if err := writeFileAtomic(s.path, out); err != nil {
		return Config{}, "", err
	}
	adopted := s.adopt(cfg, out, statOf(s.path))
	s.mu.RLock()
	gen := s.gen
	s.mu.RUnlock()
	return adopted, gen, nil
}

// Reload re-reads the file. It reports whether anything actually changed; the
// cheap path is a stamp comparison, so a poll every couple of seconds costs
// one stat and no allocation.
func (s *Store) Reload() (bool, error) {
	stamp := statOf(s.path)
	s.mu.RLock()
	unchanged := stamp == s.seen
	s.mu.RUnlock()
	if unchanged {
		return false, nil
	}
	data, err := os.ReadFile(s.path)
	if err != nil {
		return false, err
	}
	cfg, err := Decode(data)
	if err != nil {
		return false, err
	}
	gen := generation(data)
	s.mu.RLock()
	same := gen == s.gen
	s.mu.RUnlock()
	if same {
		// The stamp moved but the content did not (touch, or a save that wrote
		// identical bytes). Record it so the next poll stays cheap.
		s.mu.Lock()
		s.seen = stamp
		s.mu.Unlock()
		return false, nil
	}
	s.adopt(cfg, data, stamp)
	return true, nil
}

// Watch polls the file until ctx is done. Errors are reported, never fatal: a
// half-written file must not take the dashboard down, and the next poll picks
// the finished one up.
func (s *Store) Watch(ctx context.Context, every time.Duration, onErr func(error)) {
	t := time.NewTicker(every)
	defer t.Stop()
	for {
		select {
		case <-ctx.Done():
			return
		case <-t.C:
			if _, err := s.Reload(); err != nil && onErr != nil {
				onErr(err)
			}
		}
	}
}

func (s *Store) adopt(cfg Config, raw []byte, stamp fileStamp) Config {
	s.mu.Lock()
	s.cfg, s.raw = cfg, raw
	s.gen = generation(raw)
	s.seen = stamp
	fn := s.onChange
	out := cloneConfig(cfg)
	gen := s.gen
	s.mu.Unlock()
	if fn != nil {
		fn(out, gen)
	}
	return out
}

// generation is the cache key of a document: any change to any byte produces a
// different string, so an ETag built from it can never be stale.
func generation(raw []byte) string {
	sum := sha256.Sum256(raw)
	return hex.EncodeToString(sum[:8])
}

func statOf(path string) fileStamp {
	fi, err := os.Stat(path)
	if err != nil {
		return fileStamp{}
	}
	return fileStamp{mod: fi.ModTime(), size: fi.Size()}
}

// writeFileAtomic writes through a sibling temp file and renames it, so a
// reader never sees a truncated document and a crash never leaves one.
func writeFileAtomic(path string, data []byte) error {
	dir := filepath.Dir(path)
	if err := os.MkdirAll(dir, 0o755); err != nil {
		return err
	}
	tmp, err := os.CreateTemp(dir, ".tessera-*.json")
	if err != nil {
		return err
	}
	name := tmp.Name()
	defer os.Remove(name)
	if _, err := tmp.Write(data); err != nil {
		tmp.Close()
		return err
	}
	if err := tmp.Chmod(0o644); err != nil {
		tmp.Close()
		return err
	}
	if err := tmp.Sync(); err != nil {
		tmp.Close()
		return err
	}
	if err := tmp.Close(); err != nil {
		return err
	}
	if err := os.Rename(name, path); err != nil {
		return err
	}
	if d, err := os.Open(dir); err == nil {
		_ = d.Sync()
		_ = d.Close()
	}
	return nil
}

func cloneConfig(c Config) Config {
	out := c
	out.Groups = append([]Group(nil), c.Groups...)
	out.Services = make([]Service, len(c.Services))
	for i, s := range c.Services {
		s.Endpoints = append([]Endpoint(nil), s.Endpoints...)
		s.Tags = append([]string(nil), s.Tags...)
		if s.Health != nil {
			h := *s.Health
			h.ExpectStatus = append([]int(nil), s.Health.ExpectStatus...)
			s.Health = &h
		}
		out.Services[i] = s
	}
	return out
}
