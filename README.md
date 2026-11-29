# ASCII Studio

Turn images and text into ASCII art in your browser. Everything runs locally; images are never uploaded.

**Run it:** open `index.html` in any browser (no build step, no server). Works as-is on GitHub Pages.

## Layout
Header (artwork name, project menu, Undo/Redo, Save, Export) · tool rail · canvas (zoom, Fit, Copy ASCII) · Render settings · status bar.
On phones the tool rail becomes a bottom bar and the settings open as a bottom sheet.

## Features
- **Image input**: choose, drag and drop, paste from clipboard, or use a sample image
- **Video & GIF**: load MP4, WebM, MOV, or OGG clips, scrub or play live ASCII playback (8–24 fps) with optional preview audio, and export full ASCII video **with sound** or **without sound** (`.webm`) or animated `.gif` locally
- **Text Art**: convert typed text into ASCII banners (5×7 Pixel Block, Bold Sans, Classic Serif, Terminal Mono) with left/center/right alignment
- **Character sets**: classic, minimal, detailed, blocks, binary, `@ # $`, dots, custom, reverse order
- **Size and tone**: width, contrast, brightness, saturation, aspect ratio (`Auto`, `1:1`, `16:9`, `4:3`), character height, reset
- **Effects**: dithering (`None`, `Floyd–Steinberg`, `Atkinson`, `Ordered Bayer 4×4`), flip light and dark
- **Color**: mono, single, two-tone, gradient presets (Aurora, Gold, Sunset, Matrix, Ice, Custom), full color, background color
- **Workflow**: Undo/Redo history, local project saving (`localStorage`), named presets, live preview toggle, zoom/fit
- **Export**: copy text, `.txt`, `.png`, `.svg`, `.html`, plus animated `.gif` and full `.webm` video (with or without sound)
- **Shortcuts**: `Ctrl/Cmd+O` open, `Ctrl/Cmd+S` save, `Ctrl/Cmd+Z` / `Ctrl/Cmd+Shift+Z` undo/redo, `Ctrl/Cmd+C` copy, `+` `-` zoom, `0` fit

## Structure
```
index.html        markup
css/style.css     navy and gold design tokens, responsive layout
js/script.js      state, render engine, dithering, text art, history, projects, export
ascii_art.py      optional command-line converter (pip install pillow)
```
