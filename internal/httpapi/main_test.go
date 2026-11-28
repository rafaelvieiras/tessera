package httpapi

import (
	"io"
	"log/slog"
	"os"
	"testing"
)

// TestMain silences the request log: the assertions below read status codes and
// bodies, and a wall of INFO lines in the test output hides real failures.
func TestMain(m *testing.M) {
	slog.SetDefault(slog.New(slog.NewTextHandler(io.Discard, nil)))
	os.Exit(m.Run())
}
