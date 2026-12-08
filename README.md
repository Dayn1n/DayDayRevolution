# DayDayRevolution

Play 4-key rhythm charts right in your browser — with **42 handcrafted themes**, **110 MilkDrop visualizer presets** (including original DayAmp presets), keyboard + USB dance pad / gamepad support, and full local **StepMania / Etterna / ITG (`.sm`/`.ssc`)** and **Clone Hero (`.chart` + `song.ini`)** playback.

**Play Live:** https://dayn1n.github.io/DayDayRevolution/

---

## Quick Start Guide

### 1. Play Immediately (Built-In Original Demo Tracks)
Open the site and click **Play Now** (or open the **Songs** tab) to play two 100% original, CC0 / copyright-free demo tracks synthesized for DayDayRevolution:
- **Neon Overdrive** (`138 BPM` — Beginner 2, Easy 4, Medium 7, Hard 10)
- **Daylight Drift** (`124 BPM` — Easy 3, Medium 6, Hard 9)

### 2. Bring Your Own StepMania / Etterna / ITG or Clone Hero Songs
Everything runs **100% locally in your browser** — your songs never get uploaded anywhere:
- **Song folder:** Click **Open Song Folder** (or drag and drop a song folder anywhere onto the window).
- **Single chart + audio:** Click **Open Chart + Audio** (or drop a `.sm`, `.ssc`, or Clone Hero `.chart` file together with its audio — `.ogg`, `.opus`, `.mp3`, `.wav`, `.flac`, `.m4a` — plus optional `song.ini` and `.mp4` background video).
- **Clone Hero support details:**
  - Parses `.chart` `[Song]`, `[SyncTrack]` BPM changes, `song.ini` metadata/delay, and sustains (clamped cleanly to holds).
  - **4-lane Drums** (`Easy/Medium/Hard/ExpertDrums`) map 1:1 across the 4 lanes; **5-fret Guitar / Bass / Rhythm / Keys** automatically downmap to 4 lanes with chord preservation and trill anti-jack handling.
  - **Multi-stem audio folders** (`song.ogg`, `guitar.ogg`, `drums.ogg`, `bass.ogg`, `vocals.ogg`, etc.) are automatically mixed and normalized in Web Audio, while `preview.*` files are skipped.
  - *(Note: `.chart` text files are supported natively; MIDI-only `notes.mid` charts are not yet parsed directly.)*

### 3. Controls & Shortcuts
| Action | Default Keys |
|---|---|
| **Lanes (Left / Down / Up / Right)** | Arrow keys, `WASD`, or `IJKL` |
| **Dance Pad / Gamepad** | Plug in and bind under **Setup → Controls** |
| **Play / Pause** | `Space` |
| **Song Browser** | `F2` |
| **Hot-swap Themes Mid-Song** | `1`–`8` or `T` |
| **Scroll Direction / Flash Safety** | Toggle right on the Play card (`Upscroll` / `Downscroll`, `Reduced flashing`) |
| **Audio Offset Calibration** | Click **Tap Sync** on the Play card |
| **Close Any Menu** | `Esc`, tap outside, or hit `Play` |

### 4. Themes & MilkDrop Visualizers
- **42 Themes:** Open **Setup → Look & Backdrop** (or the **Themes** tab on the start card) to switch worlds anytime — including arcade, retro console, studio, and novelty themes, plus a **Theme Mixer** to combine fonts, panels, combos, and scenes.
- **110 MilkDrop Presets:** Enable MilkDrop under **Setup → Look & Backdrop → Backdrop**, including **3 original DayAmp presets** (`Rainbow Pride Prism`, `Trans Pride Aurora`, `Golden Glow Ki`), **25 DayAmp Classics**, and **82 starred favorites**.

### 5. Scores & Settings
Your scores, grade history, scroll speed, keybindings, and favorites save automatically in your browser (`localStorage`). Use **Setup → Tools & Backup** to export/import a JSON backup anytime.

---

## Credits & Notices
- **Demo Tracks:** *Neon Overdrive* and *Daylight Drift* by DayVerse Sound — 100% synthesized original audio & charts, released under **CC0 / Public Domain**.
- **MilkDrop Engine:** Powered by [Butterchurn](vendor/butterchurn-2.6.7.LICENSE) with curated presets ([notices](vendor/presets-cream-of-the-crop.NOTICE.md)) and original DayAmp shaders.
- **Character Theme Inspiration:** Crew chibi themes are original SVG redraws inspired by ZipZipPipe.
