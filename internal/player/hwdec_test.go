package player

import (
	"slices"
	"strings"
	"testing"

	"tvremote/internal/config"
)

func TestMPVDecodeModeAtSpawnAndReuse(t *testing.T) {
	const media = "http://example/video"
	for _, mode := range []string{
		config.MPVDecodeD3D11Copy, config.MPVDecodeDXVA2Copy, config.MPVDecodeSoftware, config.MPVDecodeAuto,
	} {
		t.Run(mode, func(t *testing.T) {
			args := initialMPVArgs(media, "mpv-ipc", mode)
			if !slices.Contains(args, "--hwdec="+mode) {
				t.Fatalf("spawn args are missing the requested hwdec mode %q", mode)
			}

			p, rec := recordingPlayer(t)
			result := p.loadInReusedProcess(media, PlayOptions{}, "none", mode, 1, nil, nil)
			if !mpvCommandOK(result) {
				t.Fatalf("reuse failed: %v", result)
			}
			rec.mu.Lock()
			defer rec.mu.Unlock()
			decode := slices.IndexFunc(rec.lines, func(line string) bool {
				return strings.Contains(line, `"set_property","hwdec","`+mode+`"`)
			})
			load := slices.IndexFunc(rec.lines, func(line string) bool {
				return strings.Contains(line, `"loadfile","`+media+`","replace"`)
			})
			if decode < 0 || load < 0 || decode >= load {
				t.Fatalf("expected hwdec=%s before loadfile, got %v", mode, rec.lines)
			}
		})
	}
}
