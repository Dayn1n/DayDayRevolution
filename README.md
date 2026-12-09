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
Everything runs **100% locally in your browser** — your songs never get uploaded anywhere, and every song you add appears in your **Songs** & **Packs** library under **My Songs**:
- **Android & iPhone (best method):** Tap **Songs → + Add Songs** (or **Packs → + add songs**) anytime and pick a **`.zip`** song or pack (mobile browsers don't support folder uploads), or multi-select chart + audio files together.
- **Desktop:** Click **Songs → + Add Songs** / **Folder**, or drag and drop any song folder, multi-song pack folder, or **`.zip`** archive directly onto the window.
- **Supported formats:** `.sm`, `.ssc`, and Clone Hero `.chart` + `song.ini` with `.ogg`, `.opus`, `.mp3`, `.wav`, `.flac`, or `.m4a` audio (plus optional `.lrc` lyrics and `.mp4`/`.webm` background video).
- **Clone Hero support details:**
  - Parses `.chart` `[Song]`, `[SyncTrack]` BPM changes, `song.ini` metadata/delay, and sustains (clamped cleanly to holds).
  - **4-lane Drums** (`Easy/Medium/Hard/ExpertDrums`) map 1:1 across the 4 lanes; **5-fret Guitar / Bass / Rhythm / Keys** automatically downmap to 4 lanes with chord preservation and trill anti-jack handling.
  - **Multi-stem audio folders** (`song.ogg`, `guitar.ogg`, `drums.ogg`, `bass.ogg`, `vocals.ogg`, etc.) are automatically mixed and normalized in Web Audio, while `preview.*` files are skipped.
  - *(Note: `.chart` text files are supported natively; MIDI-only `notes.mid` charts are not yet parsed directly.)*

### 3. Controls & Shortcuts
| Action | Default Keys |
|---|---|
| **Lanes (Left / Down / Up / Right)** | `D`, `F`, `J`, `K` or Arrow keys |
| **Rebind Keys / Dance Pad** | Click **Keys** right in the top bar (or **Setup → Controls**) |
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

## Credits, Acknowledgments & Notices

DayDayRevolution stands on the shoulders of decades of open-source rhythm-game communities, visualizer authors, and toolmakers:

### Rhythm-Game Engines, Formats & Scoring
- **StepMania** ([stepmania/stepmania](https://github.com/stepmania/stepmania)) — `.sm` / `.ssc` simfile format conventions, C/X/M-mod scroll speed modes, hold/roll/mine mechanics, StepMania 5 timing ruleset, and the 4-key rhythm-game foundation.
- **Etterna** ([etternagame/etterna](https://github.com/etternagame/etterna) — MIT, Copyright © 2016–2023 Etterna: Mina / MinaciousGrace, poco0317 / Barinade, graemephi, StarbotArc, and contributors) — **Wife3** scoring curve (translated from Etterna's `RageUtil.h`), **J1–J9** judge levels (including the boo-window lock), flat-bar noteskin style, and the live timing Error Bar. *(The full local-server edition also uses Etterna's MinaCalc MSD difficulty calculator via [minacalc-rs](https://github.com/Glubus/minacalc-rs) by Glubus / Mael Chevalleraud.)*
- **In The Groove (ITG) & ITGmania** ([itgmania/itgmania](https://github.com/itgmania/itgmania)) — ITG timing windows, note quantization colors (4th red / 8th blue / 16th green), and community pack conventions.
- **Dance Dance Revolution (DDR)** — classic arcade timing ruleset, grade conventions, and DDRMAX-inspired metallic chrome judgment style.
- **Clone Hero & Moonscraper** ([Clone Hero](https://clonehero.net/), [Moonscraper Chart Editor](https://github.com/FireFox2000000/Moonscraper-Chart-Editor)) — `.chart` + `song.ini` format and multi-stem audio conventions supported by the client-side importer.

### Visualizers & Shaders
- **Butterchurn** ([jberg/butterchurn](https://github.com/jberg/butterchurn), MIT — Jordan Berg) — WebGL2 MilkDrop renderer powering the backdrop ([license](vendor/butterchurn-2.6.7.LICENSE)).
- **MilkDrop & projectM** (Ryan Geiss / Nullsoft & the [projectM](https://github.com/projectM-visualizer/projectm) community) — the original MilkDrop shader ecosystem and **Cream of the Crop** curated preset collection ([license](vendor/presets-cream-of-the-crop.LICENSE.md), [author notices & preset removal requests](vendor/presets-cream-of-the-crop.NOTICE.md)), paired with original DayAmp presets. Preset authorship remains with the creators named in each preset file.

### Original Assets, Themes & Companion Tools
- **Demo Tracks:** *Neon Overdrive* and *Daylight Drift* by DayVerse Sound — 100% synthesized original audio & charts, released under **CC0 / Public Domain**.
- **Theme Art & Typography:**
  - Crew chibi themes are original SVG redraws inspired by **ZipZipPipe** ([Bilibili](https://space.bilibili.com/4168597)) and the AI gijinka community (CC BY-NC-SA 4.0 where adapted).
  - Retro 8×8 pixel fonts (DayGB & TempleOS themes) use public-domain **IBM PC / VGA BIOS `font8x8`** bitmap data; the TempleOS theme is an homage to Terry A. Davis (1969–2018) and public-domain TempleOS / KJV psalms.
  - Console, OS, and arcade themes are original Canvas 2D / CSS homages with no official logos, ROMs, or copyrighted assets included. All trademarks belong to their respective owners.
- **Full Chart-Generation Backend (StepGen):** Built separately using ideas from **Dance Dance Convolution** (Donahue et al. 2017), **Beat This!**, **amt-apc** (komiya), **simfile** (MIT), **librosa**, **PyTorch**, and **FFmpeg**.
