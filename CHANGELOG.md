# Changelog — Seek for macOS

## v1.1.9 (Build 11)
- **Buy / Support Artist Submenu & Drag-and-Drop:** Added `StoreSearchLinkBuilder` (cleans filenames/tags of extensions, bit-depth/sample-rate, `[CAT]`, track numbers) with **Buy / Support Artist** submenus (Bandcamp, Beatport, Juno Download, Traxsource, Discogs) across Search, Wishlists, Transfers, and Library, plus macOS 12+ `.onDrag` `fileURL` support on completed tracks and converted CDJ AIFF files for dragging into Finder, Rekordbox, or Ableton.
- **Spectrogram Inspector Mini-Player:** Built-in `AVAudioPlayer` inside `SpectrogramInspectorSheet` with Play/Pause (`Space`), timecode, interactive vertical playhead scrubbing directly across the spectrogram, volume/mute, and immediate handle release on close, track switch, quarantine, or deletion.
- **Network Tab in Activity Log (Zero Telemetry Proof):** Added actor-isolated `NetworkAuditRegistry` (200-entry ring buffer) and **Logs | Network** switcher in `ActivityLogView` showing every outgoing connection (Soulseek server, P2P peers, GitHub Updates, opt-in Webhooks) with host, type, status, timestamp, bytes, and *"Zero Telemetry: all outgoing connections listed above"* verification banner.
- **macOS Notifications & Opt-In Discord/Telegram Webhooks:** Added granular notification toggles (Wishlist match, album download complete, spectrogram quarantine) strictly guarded for `.app` bundles, plus opt-in Discord Webhook / Telegram Bot alerts stored in macOS Keychain (redacted by `DiagnosticsService.sanitize`) and a **Send Test Notification** button.
- **Soft Anti-Leecher (Off by Default):** Displays cached peer shared-file counts on upload queue rows (zero `GetUserStats` spam) and adds optional gentle controls (*Deprioritize 0-file peers*, *Cap 0-file peer slots* + optional KB/s cap) with zero auto-bans or automated messages.
- **Release Packaging & Checksums:** Switched from unsigned `.dmg` to clean `ditto` `.zip` packaging (`Seek-1.1.9-universal.zip`) containing only `Seek.app` with extended attributes stripped; `scripts/build-release.sh` writes `dist/SHA256SUMS.txt` alongside the archive with a VirusTotal verification reminder.

## v1.1.8 (Build 10)
- Updated in-app Bug Report, GitHub, and Ko-fi links to point to `amboorg/seek-macos` and `https://ko-fi.com/amboorg`.

## v1.1.7 (Build 9)
- Added `SeekTheme` engine with 4 built-in presets (*Editorial Light*, *Editorial Dark*, *Club Booth*, *Classic 2003*), custom `.seektheme` Drag & Drop, and themed spectrogram palettes.
