package player

import (
	"fmt"
	"reflect"
	"strings"
	"testing"
)

func TestWindowsDecoderStartupSurvivesPlaybackAndResetsOnReuse(t *testing.T) {
	p := &Player{}
	p.beginDiagnostic("http://example.test/first.ts", PlayOptions{})
	p.currentDiagnostic.RequestedHWDec = "auto-safe"
	log := &boundedLogFile{windowsDiagnostic: p.recordMPVLogLine}
	log.reportLines([]byte("[cplayer] mpv v0.41.0-183-gabcdef\r\n" +
		"[vo/gpu-next/d3d11] Initializing GPU context 'd3d11'\n" +
		"[vo/gpu-next/d3d11] Device Name: Intel(R) HD Graphics 630\n" +
		"[cplayer] Opening done: http://example.test/first.ts?token=secret\n" +
		"[vd] Looking at hwdec hevc-d3d11"))
	log.reportLines([]byte("va...\r\n[vd] Failed to allocate hw frames.\n" +
		"[vd] Codec profile: Main 10 (0x2)\n" +
		"[vd] Using software decoding.\n" +
		"[vd] http://example.test/private-path\n" +
		strings.Repeat("x", 5000)))
	log.reportLines([]byte("[vd] Could not create device.\n"))
	for range 200 {
		log.reportLines([]byte("AV: 00:00:25 / 00:02:47 Dropped: 473\n"))
	}

	report, _ := p.Diagnostics()
	startup := report["decoder_startup"].(map[string]any)
	want := []string{"Looking at hwdec hevc-d3d11va...", "Failed to allocate hw frames.",
		"Codec profile: Main 10 (0x2)", "Using software decoding."}
	if !reflect.DeepEqual(startup["messages"], want) {
		t.Fatalf("decoder startup messages = %v, want %v", startup["messages"], want)
	}
	if startup["render_adapter"] != "Intel(R) HD Graphics 630" ||
		startup["last_gpu_context_tried"] != "gpu-next/d3d11" ||
		startup["mpv_build"] != "v0.41.0-183-gabcdef" ||
		strings.Contains(fmt.Sprint(startup), "secret") {
		t.Fatalf("unexpected decoder startup summary: %v", startup)
	}

	p.recordMPVEvent("file-loaded", nil)
	p.beginDiagnostic("http://example.test/next.ts", PlayOptions{})
	p.currentDiagnostic.RequestedHWDec = "dxva2-copy"
	log.reportLines([]byte("[vd] Using software decoding.\n" +
		"[cplayer] Opening done: http://example.test/next.ts\n" +
		"[vd] Using hardware decoding (dxva2-copy).\n"))
	report, _ = p.Diagnostics()
	startup = report["decoder_startup"].(map[string]any)
	if startup["requested_hwdec"] != "dxva2-copy" ||
		startup["render_adapter"] != "Intel(R) HD Graphics 630" ||
		!reflect.DeepEqual(startup["messages"], []string{"Using hardware decoding (dxva2-copy)."}) {
		t.Fatalf("unexpected reused decoder startup summary: %v", startup)
	}
}
