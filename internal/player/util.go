package player

import (
	"bytes"
	"crypto/rand"
	"encoding/hex"
	"os"
	"path/filepath"
	"strconv"
	"sync"

	"tvremote/internal/config"
)

type boundedLogFile struct {
	mu                sync.Mutex
	file              *os.File
	maxBytes          int64
	windowsDiagnostic func(string)
	line              []byte
	discardLine       bool
}

func (b *boundedLogFile) Write(p []byte) (int, error) {
	b.mu.Lock()
	defer b.mu.Unlock()
	if b.windowsDiagnostic != nil {
		b.reportLines(p)
	}
	offset, err := b.file.Seek(0, 2)
	if err != nil {
		return 0, err
	}
	if offset+int64(len(p)) > b.maxBytes {
		if err = b.file.Truncate(0); err != nil {
			return 0, err
		}
		if _, err = b.file.Seek(0, 0); err != nil {
			return 0, err
		}
	}
	return b.file.Write(p)
}

// reportLines handles arbitrary pipe write boundaries. Oversized lines are
// skipped in the diagnostic reader and still written to the original log.
func (b *boundedLogFile) reportLines(data []byte) {
	const maxDiagnosticLine = 4096
	for len(data) > 0 {
		part, rest, complete := bytes.Cut(data, []byte{'\n'})
		if !b.discardLine && len(b.line)+len(part) <= maxDiagnosticLine {
			b.line = append(b.line, part...)
		} else {
			b.discardLine = true
		}
		if complete {
			if !b.discardLine {
				b.windowsDiagnostic(string(b.line))
			}
			b.line = b.line[:0]
			b.discardLine = false
		}
		data = rest
	}
}
func (b *boundedLogFile) Close() error { b.mu.Lock(); defer b.mu.Unlock(); return b.file.Close() }

// openPlayerLog captures verbose player output while enforcing a hard size
// ceiling even when one mpv process runs for days. The file is reset for every
// fresh process and again whenever it reaches 5 MiB.
func openPlayerLog() (*boundedLogFile, string) {
	dir := config.LogDir()
	if err := os.MkdirAll(dir, 0o755); err != nil {
		return nil, ""
	}
	path := filepath.Join(dir, "mpv.log")
	f, err := os.OpenFile(path,
		os.O_CREATE|os.O_WRONLY|os.O_TRUNC, 0o644)
	if err != nil {
		return nil, ""
	}
	return &boundedLogFile{file: f, maxBytes: 5 << 20}, path
}

func randHex() string {
	b := make([]byte, 16)
	_, _ = rand.Read(b)
	return hex.EncodeToString(b)
}

// formatFloat mirrors Python's f"{x:.3f}".
func formatFloat(x float64) string {
	return strconv.FormatFloat(x, 'f', 3, 64)
}
