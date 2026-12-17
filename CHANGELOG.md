# Changelog

All notable changes to BAS are documented here. Version labels follow [Semantic Versioning](https://semver.org/). The commit references below identify the intended release snapshots; GitHub tags and releases are not yet published.

## [Unreleased]

### 1.2.1-dev
- Validate JSON before replacing data; check video metadata and preserve existing data on cancellation or failed video probe.
- Close active intervals on stop, seek and video end; prevent negative durations.
- Preserve unmatched behavior definitions and reconstruct active intervals on import.
- Add CSV UTF-8 BOM and formula-field protection, unsaved-change warning and accessible edit buttons.
- Display behavior definitions before loading video; guard asynchronous imports against video changes.
- Add Playwright CI for Chromium, Firefox, WebKit, Chrome and Edge. Run 49959234607: 19 passed, 1 skipped (Chromium H.264), 0 failed.
- Add ten-language user documentation and citation metadata.
- Pending: native-device testing, full historical compatibility, native-speaker review and formal release.

## [1.2.0] — Pre-release candidate

Snapshot: [0451d349](https://github.com/yfuchino/BehaviorAnnotationSystem/commit/0451d349ef65108b8c7fec42834e2f9f2f447294)

### Added
- Ten UI languages: Japanese, English, French, Italian, Spanish, German, Portuguese, Simplified Chinese, Traditional Chinese and Korean.
- Language selector, browser locale detection, English fallback and language preference persistence where local storage is available.
- Localized video selection, editing controls and video-reset confirmation.

### Fixed
- CSV escaping for behavior names and keys containing commas or quotes.
- Repeated keydown events and shortcuts while editing or selecting a language.
- File picker controls and mobile layout, including viewport metadata and minimum button height.

### Validation
- JavaScript syntax check passed. Browser/device regression tests and translation review remain pending.
- Existing JSON schema and CSV columns are retained.

## [1.1.0]

Snapshot: [05aaa6de](https://github.com/yfuchino/BehaviorAnnotationSystem/commit/05aaa6deb700c1551e55ad991a2ec90996dfe3b3)

### Added
- Confirmation before loading a video when intervals exist. Cancel preserves the current video and intervals.

### Fixed
- Behavior template loading preserves intervals and updates names and colors for matching keys.
- Templates no longer store active interval indices; matching open intervals are reconstructed on import.
- Repeated video selection, filename display on cancellation, and timeline redraw after video metadata loads.
- Documentation now instructs users to load the original video before restoring JSON.

## [1.0.0]

Snapshot: [47f70d7d](https://github.com/yfuchino/BehaviorAnnotationSystem/commit/47f70d7def027a63269f477d70c5f1fb0bced85f)

### Features
- Single-file, client-side HTML/CSS/JavaScript application under the MIT License.
- Local video playback, play/pause/stop and speed controls.
- Japanese and English interface.
- Behavior definitions with editable names, keys and colors; drag-and-drop ordering.
- Start/stop interval recording during playback using keys or buttons.
- Timeline visualization, seeking, interval selection and deletion.
- Full-state, behavior-template and timeline-only JSON save/load.
- CSV export of completed intervals.
- Custom filename display and repeated JSON file selection.

## Notes

- Video files are not embedded in JSON. Load the original video before restoring saved state or timeline data.
- Browser codec support determines which videos can play.
- In 1.2.1-dev, unmatched template keys retain intervals and corresponding definitions; earlier snapshots could hide unmatched intervals.

## Historical record

The previous changelog dated its initial 1.0.0 entry to 2025-11-25 and listed later features under Unreleased. Those entries have been consolidated into the snapshot-based history above. The original changelog remains available in Git history.
