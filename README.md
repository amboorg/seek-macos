# Seek for macOS

[![Support on Ko-fi](https://img.shields.io/badge/Support%20on-Ko--fi-FF5E5B?style=flat-square&logo=ko-fi&logoColor=white)](https://ko-fi.com/amboorg)

**Native Swift 6 / SwiftUI Soulseek client for macOS — no Electron, no GTK, no Rosetta.**

![macOS 12.0+ Monterey](https://img.shields.io/badge/macOS-12.0%2B%20Monterey-272727?style=flat-square)
![Universal Binary](https://img.shields.io/badge/arch-arm64%20%2B%20x86__64-E0FF2E?style=flat-square&labelColor=272727)
![ZIP Size](https://img.shields.io/badge/ZIP-6.2%20MB-272727?style=flat-square)
![App Size](https://img.shields.io/badge/Seek.app-13%20MB-272727?style=flat-square)
![Pure Swift 6](https://img.shields.io/badge/built%20with-Swift%206%20%2B%20SwiftUI-F79662?style=flat-square&labelColor=272727)

> [!IMPORTANT]
> **Public Beta · Closed-Source & Unsigned**
> - **Zero Telemetry & No Backend Servers:** The source code is closed during active development (expanded DJ/studio tools are planned). Seek collects **zero telemetry, zero analytics, and runs no third-party servers** — all network traffic goes strictly to the Soulseek network, peers, and GitHub Releases for Sparkle update checks. You can independently verify every connection with **Little Snitch** or **LuLu**.
> - **Not Apple Notarized Yet:** Builds are currently ad-hoc signed while raising **$99/year for an Apple Developer ID**. macOS will show a standard Gatekeeper warning on first launch until Notarization is active (see install instructions below).

## Screenshots

| Main Workspace (Dark) | Spectrogram Inspector | Themes & Club Booth |
| :---: | :---: | :---: |
| ![Main Workspace Dark](docs/screenshots/main-dark.png) | ![Spectrogram Inspector](docs/screenshots/spectrogram.png) | ![Themes](docs/screenshots/themes.png) |

## Installation

### Install via Homebrew

```bash
brew install --cask amboorg/tap/seek
xattr -dr com.apple.quarantine /Applications/Seek.app
```

To update later:

```bash
brew update && brew upgrade --cask seek
```

> Builds are currently ad-hoc signed (not yet Apple Notarized). Homebrew 5.0+ removed the `--no-quarantine` flag, so clearing quarantine with `xattr` is required on first launch (on Homebrew < 5.0 you can run `brew install --cask --no-quarantine amboorg/tap/seek`).

### Manual ZIP
1. Download and unzip **`Seek-1.1.11-universal.zip`** from [GitHub Releases](https://github.com/amboorg/seek-macos/releases/latest).
2. Drag **Seek.app** into **`/Applications`**.
3. Remove the macOS quarantine attribute (required until Apple Notarization is funded):
```bash
xattr -dr com.apple.quarantine /Applications/Seek.app
```

## Windows

[**Seek for Windows**](https://github.com/amboorg/seek-windows/releases/latest) is available as an early beta for Windows 10 and 11 (64-bit). It passes automated checks but has not yet been tried by hand on a real Windows PC. Like the macOS app, its source code is closed. See the [Windows download page](https://github.com/amboorg/seek-windows).

## Specs
- **Compatibility:** Universal Binary (**Apple Silicon `arm64` + Intel `x86_64`**) · **macOS 12.0+ Monterey**
- **Footprint:** **6.2 MB** ZIP (`6,517,863` bytes) · **13 MB** installed `.app` (native Swift 6, SwiftUI, AppKit, AVFoundation, Accelerate — zero Electron, zero GTK, zero Rosetta)
- **Optional:** `ffmpeg` only for exotic codecs (`APE`, `WavPack`, `OGG`, `Opus`).

## Highlights

### Soulseek Reliability & Etiquette
- **Distributed Search Network (DNet):** Leaf-node support for broader discovery of rare releases.
- **Global Search Rate-Limiter:** Sliding-window token bucket respects Soulseek server limits (`<= 30 queries / 220s`), prioritizing manual searches over background wishlists with live queue ETA.
- **External Drive Guard:** Watches unmount/mount events and freezes your cached `ShareIndex` when an external SSD disconnects so you never accidentally report `0 shared files`.
- **Upload Controls & Unicode NFC:** Upload slots, bandwidth cap (`KB/s`), max queued files per user, Public vs Locked (`Allowed Users Only`) folders, Banned Users, optional 0-share Leech Detector, and Unicode NFC path normalization for cross-platform peers.
- **`FileAttribute` & Peer `User Info`:** Inspect duration, bitrate, sample rate/bit depth, and peer sharing rules before queueing downloads.
- **Smart Fallback Peer Switching:** Automatically switches stalled (`Queued #30+`) or failed downloads to the next best lossless peer inside the same `ReleaseCluster`.

### Tools for DJs & Audiophiles
- **Background Lossless Auto-Audit:** Native `AVAudioFile` + `Accelerate` (`vDSP`) FFT verification on completed downloads, with **DR14 / 4× True Peak (dBTP) / Clipping** analysis.
- **Spek-Style Spectrogram & Quarantine:** 1-click high-DPI spectrogram PNG inspector, optional `_Quarantine/` folder for suspect transcodes (`< 16.5 kHz`), and 1-click **Find Clean Copy** excluding the suspect peer.
- **Pure-Swift CDJ-Safe AIFF Converter:** Converts FLAC, WAV, ALAC, and M4A to Club-Ready AIFF with **zero `ffmpeg` dependency** — downsamples `>48 kHz` to `44.1 / 48 kHz`, converts 32-bit float to 16/24-bit big-endian integer PCM, optimizes artwork to baseline JPEG `<= 600×600 px (<480 KB)`, writes native IFF `ID3 ` (ID3v2.3 UTF-16LE) tags, and sanitizes filenames for FAT32 / Pioneer CDJ.
- **4 Built-In Themes + Custom `.seektheme`:** *Editorial Light*, *Editorial Dark*, *Club Booth* (low-light amber/crimson booth mode), and *Classic 2003* — each with a matching spectrogram color palette, plus Drag & Drop `.seektheme` JSON support.

## Support Development — Goal: $99 for Apple Developer ID

Seek is free to use during Public Beta. Every voluntary contribution goes directly toward funding the **$99/year Apple Developer ID** so official releases can be signed and notarized by Apple (removing Gatekeeper warnings permanently).

- **Ko-fi:** [https://ko-fi.com/amboorg](https://ko-fi.com/amboorg)
- **BTC:** `bc1qphhzy0myay2nrqp3u0nnja2ungwhm9nezmw2ne`
- **Solana:** `5AE12PLCgAzrw1iuq2JZ71EcZd3bgDJmupJDY7JS5gM4`
- **USDC / ETH / USDT:** `0x1afec7269ded23981d37cde8c507e3c2a9d72c02`

## Feedback & Bug Reports
Please open an issue in [Issues](https://github.com/amboorg/seek-macos/issues) and attach a sanitized diagnostic bundle (**Help → Export Diagnostic Report…**) if reporting a crash or connectivity issue.

## amboorg Audio Toolkit

- [**TagCraft**](https://github.com/amboorg/TagCraft): *Release-first audio metadata tagger & artwork editor for macOS & Windows*

## Legal Disclaimer
Seek is a neutral peer-to-peer protocol client and local audio analysis utility. Users are solely responsible for complying with all applicable copyright laws and terms of service in their jurisdiction. The Tracklist & Wishlist Importer processes only plain text metadata (`Artist – Title`) from local files (M3U, M3U8, CSV, TSV, TXT) or standard public metadata pages to create local search queries.
