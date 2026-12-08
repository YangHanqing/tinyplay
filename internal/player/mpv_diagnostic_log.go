package player

import (
	"regexp"
	"strings"
)

type mpvRuntimeDiagnostic struct {
	Build   string
	Context string
	Adapter string
}

var (
	mpvBuildLog   = regexp.MustCompile(`^(?:\[cplayer\] )?mpv ([v0-9][A-Za-z0-9.+_-]{0,79})(?: |$)`)
	mpvContextLog = regexp.MustCompile(`^\[vo/(gpu-next|gpu)(?:/[^\]]+)?\] Initializing GPU context '([A-Za-z0-9_-]{1,32})'$`)
	mpvAdapterLog = regexp.MustCompile(`^\[vo/(?:gpu-next|gpu)/d3d11\] Device Name: ([A-Za-z0-9 .()_+,®™-]{1,120})$`)
	mpvDecoderLog = regexp.MustCompile(`^(?:Looking at hwdec [a-zA-Z0-9_.-]+\.\.\.|Trying hardware decoding via [a-zA-Z0-9_.-]+\.|Using hardware decoding \([a-zA-Z0-9_.-]+\)\.|Using software decoding\.|Codec profile: [a-zA-Z0-9 ()._-]+|Pixel formats supported by decoder:(?: [a-zA-Z0-9_]+)+|Codec [a-zA-Z0-9_-]+ is not on (?:the )?whitelist\.|Hardware decoding of '[a-zA-Z0-9_-]+' is disabled on this device\.)$`)
)

// recordMPVLogLine keeps only known decoder messages and hardware identifiers
// from mpv. Other lines can contain media paths, headers or URLs.
func (p *Player) recordMPVLogLine(line string) {
	line = strings.TrimSpace(line)
	p.diagMu.Lock()
	defer p.diagMu.Unlock()

	switch {
	case strings.HasPrefix(line, "[cplayer] Opening done:"):
		if p.currentDiagnostic != nil {
			p.currentDiagnostic.DecoderOpened = true
		}
	case strings.HasPrefix(line, "[vd] "):
		attempt := p.currentDiagnostic
		if attempt == nil || !attempt.DecoderOpened || len(attempt.DecoderStartup) >= 48 {
			return
		}
		message := strings.TrimPrefix(line, "[vd] ")
		if len(message) > 256 {
			return
		}
		switch message {
		case "Could not create device.", "Not using emulated API.",
			"Failed to allocate hw frames.", "Could not copy back hardware decoded frame.",
			"Hardware decoding of this stream is unsupported?", "Hardware decoding failed.",
			"Missing device context.":
			attempt.DecoderStartup = append(attempt.DecoderStartup, message)
		default:
			if mpvDecoderLog.MatchString(message) {
				attempt.DecoderStartup = append(attempt.DecoderStartup, message)
			}
		}
	case strings.HasPrefix(line, "[vo/"):
		if match := mpvContextLog.FindStringSubmatch(line); match != nil {
			p.mpvRuntime.Context = match[1] + "/" + match[2]
			p.mpvRuntime.Adapter = ""
		}
		if match := mpvAdapterLog.FindStringSubmatch(line); match != nil {
			p.mpvRuntime.Adapter = match[1]
		}
	default:
		if match := mpvBuildLog.FindStringSubmatch(line); match != nil {
			p.mpvRuntime.Build = match[1]
		}
	}
}
