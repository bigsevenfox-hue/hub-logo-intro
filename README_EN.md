# Hub Intro Studio

<p align="center">
  <strong><a href="README.md">中文</a></strong> · <strong><a href="README_EN.md">English</a></strong>
</p>

<p align="center">
  <a href="https://bigsevenfox-hue.github.io/hub-logo-intro/?lang=en"><img src="https://img.shields.io/badge/Live%20Demo-Open%20in%20Browser-ff9200?style=flat-square&logo=github" alt="Live Demo" /></a>
  <img src="https://img.shields.io/badge/Zero%20Dependency-HTML%20%2F%20CSS%20%2F%20JS-222222?style=flat-square" alt="Zero Dependency" />
  <img src="https://img.shields.io/badge/Export-PNG%20%7C%2060fps%20WebM-222222?style=flat-square" alt="Export" />
  <img src="https://img.shields.io/badge/Audio-Web%20Audio%20API-222222?style=flat-square" alt="Web Audio" />
  <img src="https://img.shields.io/badge/License-MIT-success?style=flat-square" alt="MIT License" />
</p>

A **zero-dependency, pure HTML/CSS/Canvas web template** for generating classic black-and-orange badge **logo intro animations** (inspired by the iconic Hub-style intro meme).  
Customize text, animation duration, colors, aspect ratio, and synthesized drum SFX directly in your browser, then export as **PNG** or **60fps WebM video**.

> [!TIP]
> **Ready to use online — no installation or setup required:**  
> **[https://bigsevenfox-hue.github.io/hub-logo-intro/?lang=en](https://bigsevenfox-hue.github.io/hub-logo-intro/?lang=en)** (Chinese UI: [default](https://bigsevenfox-hue.github.io/hub-logo-intro/?lang=zh))

![UI Preview](assets/preview.png)

## Keyframe Storyboard (Replica Mode)

![Keyframes Preview](assets/keyframes.png)

1. **Status Blink (0% – 15.5%)**: An accent dot and uppercase status label (e.g., `WORKING`) blink on rhythm and tuck into the incoming screen frame.
2. **Laptop Unfold & Upload Icon (15.5% – 36.5%)**: The base bar widens and the rounded screen outline rises, revealing a circle with a bold upward arrow ↑.
3. **Morph to Play Button (36.5% – 41.5%)**: The circle hollows into a crisp ring as the inner triangle rotates into a play icon ▶.
4. **Cursor Fly-In & Click (41.5% – 55.5%)**: An outlined cursor arrow glides in from the bottom right and presses the button with a subtle ripple and synthesized click SFX.
5. **Logo Reveal & Settle (55.5% – 100%)**: The left headline wipes in smoothly, the tracked subtitle animates in letter-by-letter with a slanted pop, and the tilted accent badge springs upright with overshoot.

## Features

- **Fully Editable Text**: Customize the left headline, right badge text, optional subtitle (auto-hidden when empty), and opening status word — supports both Latin and CJK characters with automatic sizing.
- **Bilingual UI (EN / 中文)**: One-click language switcher in the top bar (auto-detects browser locale and remembers preference), plus `?lang=en` / `?lang=zh` query parameter support.
- **Scalable Duration**: Adjust total length from `0.8s` to `15s` via slider, exact input, or quick presets. Every keyframe and audio hit scales proportionally.
- **4 Animation Presets**:
  - `Replica` — Full 5-act storyboard intro
  - `Classic Pop` — Clean text entrance + punchy badge pop
  - `Slide & Snap` — Opposing slide-in collision with bounce
  - `Type & Pop` — Typewriter reveal with blinking cursor
- **Aspect Ratios & Layouts**: `16:9` (1920×1080), `9:16` (1080×1920), `1:1` (1080×1080), plus horizontal / vertical layouts.
- **Visual Customization**: 6 built-in themes + 4 custom color pickers (background, left text, badge background, badge text), font scale, badge corner radius, spacing, sheen sweep, fade-out, subtle breathing, and vignette toggles.
- **Built-in Web Audio SFX**: Procedurally synthesized kick, snare, hi-hat, crash, and mouse click sounds — no external audio files required.
- **Ready-to-Use Exports**: Timeline scrubbing, distraction-free fullscreen recording mode, **PNG** snapshot, and **60fps WebM video export** (with mixed audio track when sound is enabled).

## Quick Start

### Run Locally

No Node.js, bundler, or build step required:

1. Clone or download this repository:
   ```bash
   git clone https://github.com/bigsevenfox-hue/hub-logo-intro.git
   ```
2. Open `index.html` directly in a modern browser (Chrome or Edge recommended).

### Deploy on GitHub Pages

Since this is a pure static site:

1. Go to **Settings → Pages** in your GitHub repository.
2. Under **Source**, choose `Deploy from a branch`, select `main` and `/ (root)`.
3. Save — your live demo will be available at `https://bigsevenfox-hue.github.io/hub-logo-intro/?lang=en`.

## Keyboard Shortcuts

| Key | Action |
| --- | --- |
| `Space` | Play / Pause |
| `R` | Replay from start |
| `F` | Toggle fullscreen mode |
| `ESC` | Exit fullscreen |
| Double-click canvas | Toggle fullscreen mode |

## Project Structure

```text
hub-logo-intro/
├── index.html      # Markup, SEO metadata & inspector controls
├── style.css       # Dark studio UI & responsive layout
├── app.js          # Canvas rendering engine, Web Audio synth & exports
├── assets/
│   ├── preview.png     # UI screenshot
│   └── keyframes.png   # Keyframe storyboard preview
├── LICENSE         # MIT License
├── README.md       # Chinese documentation
└── README_EN.md    # English documentation
```

## Browser Notes & MP4 Conversion

- Recommended browsers: latest **Chrome** or **Edge**.
- Video export relies on `canvas.captureStream()` and `MediaRecorder`, outputting `.webm` using the best supported codec (`vp9/vp8`).
- To convert an exported `.webm` to `.mp4` with `ffmpeg`:
  ```bash
  ffmpeg -i input.webm -c:v libx264 -pix_fmt yuv420p -c:a aac output.mp4
  ```
- Sound is muted by default to respect browser autoplay policies. Click the speaker icon on the transport bar to enable audio and replay.

## License

[MIT](LICENSE)
