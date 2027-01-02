# Changelog — Seek for macOS

## v1.2.0 (Build 14)
- **Live Audition:** press `Space` on a search result to hear it while it downloads. `↑` / `↓` move between tracks, `←` / `→` seek, `Return` keeps the file without restarting the download. Optional Auto-Keep after 40, 60 or 80 % of listening.
- **Audio Audit 2.0:** detects a wrong container behind the extension and broken frames (with a timestamp), with a short verdict next to DR14 and True Peak.
- **Auto-Replace Bad Copy (off by default):** moves an upscaled, broken or suspicious download to the Trash or `_Quarantine/` and tries the next peer, up to two times.
- **Check Local Files (`⌘O`):** run the audit on files you already have. They are only read.
- **Smart Fallback modes:** *Switch sooner*, *Balanced*, *Wait longer*, resuming from the received part when the new copy matches.
- **Search presets:** *Club-Ready*, *Lossless Only*, *Custom*.
- **Playlist import:** the queue survives a restart; when only another version is found (Live, Remix, Edit and so on), Seek asks which one to take.
- **Sharing:** a one-time banner suggests sharing your downloads folder.
- **Fixed:** Seek could report port 0 to the Soulseek server at sign-in, so peers could not connect to you directly.

## v1.1.11 (Build 13)
- **Hover Freeze in Search:** Search results automatically pause while hovering over the list (with `.contextMenu` tracking protection and smooth 220 ms unfreeze debounce), buffering incoming P2P results behind a static `Paused · +N new` badge and flushing immediately on manual filter/sort changes or tab switches.
- **Native macOS Shortcuts:** Added `⌘T` (new search tab), `⌘W` (close tab safely without closing the window on the last tab), `⌘F` / `⌘L` (focus search field from any view), `⌘1–9` (switch search tabs), and `⌘⇧R` (repeat active search). Moved `Open Downloads Folder` to `⌘⇧O` and `Navigate` to `⌘⌥1–9`.
- **Transfers Toolbar Polish:** Always-accessible `Retry All Failed` and `Clear Completed` buttons with smart disabled states synced with the `Transfers` menu.
- **Code Quality:** Resolved remaining Swift 6 concurrency warnings in `UpdateService` (0 warnings across the project) and expanded unit test coverage.

## v1.1.10 (Build 12)
- **Near-Zero Idle CPU Under DNet (`ShareIndex` Trigram Index):** Replaced full-scan `StringProtocol.contains` lookups with a precomputed NFC-normalized UTF-8 trigram inverted index.
- **Glitch-Free `AVPlayer` Playback & Queue Autoplay:** Migrated local track playback in `AudioPlayerService` to `AVPlayer` with continuous queue autoplay across Library and Transfers.
- **Responsive UI & Large-Search Scrolling:** Improved `MiniPlayerBar`/sidebar layout at minimum height, cached regexes in `StoreSearchLinkBuilder`, removed O(N²) selection scans in search results, and polished Library badges.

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
