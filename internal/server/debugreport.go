package server

import (
	"bufio"
	"net/http"
	"os"
	"path/filepath"
	"runtime"
	"time"

	"tvremote/internal/config"
	"tvremote/internal/emby"
	"tvremote/internal/player"
)

// playerDebugReport backs the remote's "Playback issue?" button (mirrors the
// tvOS branch's GET /api/player/debug-report). It bundles enough state to
// diagnose a bad playback session without exposing credentials: the frontend
// still redacts tokens/URLs and strips non-English text before the user
// copies the report into a support email, but keeping this endpoint's own
// output free of secrets is a second line of defense.
func (s *Server) playerDebugReport(w http.ResponseWriter, r *http.Request) {
	diagnostics, available := s.player.Diagnostics()
	if !available {
		writeJSON(w, http.StatusNotFound, map[string]string{
			"detail": "No playback diagnostic is available for this app session.",
		})
		return
	}
	mpvInfo := player.DetectMPV()
	report := map[string]any{
		"report_schema_version": 4,
		"generated_at":          time.Now().UTC().Format(time.RFC3339),
		"report_scope":          diagnostics["report_scope"],
		"platform":              runtime.GOOS,
		"arch":                  runtime.GOARCH,
		"mpv": map[string]any{
			"source":            mpvInfo.Source,
			"available":         mpvInfo.Available,
			"custom_configured": mpvInfo.CustomConfigured,
			"custom_invalid":    mpvInfo.CustomInvalid,
			// Without this a macOS 12/13 report reads as a plain
			// source=system (or missing) and hides the actual cause.
			"bundled_unusable": mpvInfo.BundledUnusable,
		},
		"session":          s.player.State(),
		"source":           activeSourceSummary(),
		"playback_attempt": diagnostics["playback_attempt"],
		"engine":           diagnostics["engine"],
		"engine_events":    diagnostics["engine_events"],
		"playback":         diagnostics["playback"],
		"logs": map[string]any{
			"core_log_tail": tailLines(filepath.Join(config.LogDir(), "tvremote.log"), 60),
			"mpv_log_tail":  tailLines(filepath.Join(config.LogDir(), "mpv.log"), 60),
		},
		"privacy": "Access tokens, passwords, and request headers are excluded.",
	}
	if startup, ok := diagnostics["decoder_startup"]; ok {
		report["decoder_startup"] = startup
	}
	writeJSON(w, http.StatusOK, report)
}

// activeSourceSummary reports only the shape of the active media source, not
// its identifying details (name, hosts, credentials).
func activeSourceSummary() map[string]any {
	srv := config.ActiveServer()
	if srv == nil {
		return map[string]any{"configured": false}
	}
	kind := config.NormalizeServerType(srv.Type)
	summary := map[string]any{
		"configured": true,
		"type":       kind,
		"protocol":   srv.Protocol,
	}
	// What the server turned out to be, next to what it was labelled. Product
	// and version are the server's own words; api_mount/auth_channel are what
	// the client learned actually works. None of it identifies the deployment.
	if kind == "emby" || kind == "jellyfin" {
		d := emby.LearnedDialect(srv)
		summary["reported_product"] = d.Product
		summary["reported_version"] = d.Version
		summary["api_mount"] = d.Prefix
		summary["auth_channel"] = d.Auth
	}
	return summary
}

// tailLines returns up to maxLines of the file's last lines, oldest first. It
// returns an empty slice (never an error) so a missing/rotated log file just
// yields an empty section in the report.
func tailLines(path string, maxLines int) []string {
	f, err := os.Open(path)
	if err != nil {
		return []string{}
	}
	defer f.Close()

	buf := make([]string, 0, maxLines)
	scanner := bufio.NewScanner(f)
	scanner.Buffer(make([]byte, 0, 64*1024), 1024*1024)
	for scanner.Scan() {
		buf = append(buf, scanner.Text())
		if len(buf) > maxLines {
			buf = buf[1:]
		}
	}
	return buf
}
