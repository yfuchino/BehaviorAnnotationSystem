# Behavior Annotation System (BAS)

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![Browser tests](https://github.com/yfuchino/BehaviorAnnotationSystem/actions/workflows/browser-tests.yml/badge.svg)](https://github.com/yfuchino/BehaviorAnnotationSystem/actions/workflows/browser-tests.yml)

English · [日本語](docs/README.ja.md) · [Français](docs/README.fr.md) · [Italiano](docs/README.it.md) · [Español](docs/README.es.md) · [Deutsch](docs/README.de.md) · [Português](docs/README.pt.md) · [简体中文](docs/README.zh-CN.md) · [繁體中文](docs/README.zh-TW.md) · [한국어](docs/README.ko.md)

BAS is a lightweight, single-file browser application for annotating behavioral intervals in local videos. The application processes video and annotations locally without uploading them to a server. Current development version: **1.2.1-dev**.

## Quick start

Download or clone the repository and open `bas.html` in a modern browser. No runtime dependencies are required. Alternatively, run `python -m http.server 8000` in the repository directory and open `http://localhost:8000/bas.html`.

## Usage

1. Choose one of the ten interface languages and select a local video.
2. Add a behavior with a name and unique single-character key.
3. Play the video. Press the assigned key or click the behavior button to start and end an interval. Multiple behaviors can overlap. Recording toggles are disabled while paused.
4. Stop, seek or reach the end of the video to close active intervals. Use the playback speed controls as needed.
5. Edit name, key and color with the right-hand `|` button; drag rows to reorder them.
6. Click empty timeline space to seek. Select a colored interval and use the delete button or Delete key to remove it.
7. Save full-state JSON regularly and export completed intervals as CSV.

## Data formats

| Format | Contents | Restoration |
| --- | --- | --- |
| Full state JSON | Behavior definitions and intervals | Load the original video first |
| Behavior template JSON | Names, keys and colors | Preserves existing intervals and necessary unmatched definitions |
| Timeline JSON | Intervals | Load the original video first |
| CSV | Completed intervals only | For external analysis, not BAS restoration |

JSON schema version remains 1. New full-state and timeline files include video identity metadata (name, size and duration); this is not a cryptographic identity check. Video bytes are not embedded. Older files may lack identity metadata. Save before changing videos; cancellation or a failed metadata probe preserves existing data. Invalid imports are rejected before replacing data. The unsaved-change warning may persist after downloading a file.

Example full-state JSON (legacy-compatible fields):

```json
{
  "type": "full_state",
  "version": 1,
  "videoName": "sample.mp4",
  "behaviors": [{"name":"Look","key":"a","color":"#ffcc00"}],
  "intervals": [{"key":"a","behaviorName":"Look","color":"#ffcc00","start":1.25,"end":2.5,"duration":1.25}]
}
```

CSV columns: `behavior,key,start_sec,end_sec,duration_sec`. Times are in seconds with three decimal places. CSV includes a UTF-8 BOM, quoted text fields and an apostrophe prefix for potential spreadsheet formulas. Keep JSON for original labels and full precision. Displayed precision does not establish measurement accuracy.

## Compatibility and tests

Browser codec support determines video compatibility. On Ubuntu 24.04, the [2026-12-17 regression run](https://github.com/yfuchino/BehaviorAnnotationSystem/actions/runs/49959234607) passed 19 tests with one skip and no failures. Chrome, Edge, Firefox and WebKit passed MP4 and WebM workflows; bundled Chromium passed WebM but reported no support for the tested H.264 codec. Native Safari, Windows, macOS and mobile devices have not been independently verified. Complete historical JSON compatibility and native-speaker translation review remain pending.

Tests run on pushes and pull requests using Playwright. See `.github/workflows/browser-tests.yml` for fixture generation and setup.

## Citation and license

See [CITATION.cff](CITATION.cff) for citation metadata and [CHANGELOG.md](CHANGELOG.md) for development history. Released version tags and DOI are not yet confirmed. MIT License; see [LICENSE](LICENSE).
