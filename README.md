# ASCII Studio

Turn images into ASCII art in your browser. Everything runs locally; images are never uploaded.

**Run it:** open `index.html` in any browser (no build step, no server). Works as-is on GitHub Pages.

## Layout
Header (name, Export menu) · tool rail · canvas (Preview / Code, zoom, Fit) · Render settings · status bar.
On phones the tool rail becomes a bottom bar and the settings open as a bottom sheet.

## Features
- Image input: choose, drag and drop, paste, or a labelled sample image
- Character sets: classic, minimal, detailed, blocks, binary, `@ # $`, dots, custom, reverse order
- Size and tone: width, aspect ratio (Auto, 1:1, 16:9, 4:3), character height, brightness, contrast, flip, reset
- Color: mono, single, two-tone, gradient presets (incl. gold), full color, background color
- Presets, live preview toggle, zoom/fit, plain-text Code view
- Export: copy text, `.txt`, `.png` (file name comes from the artwork name)
- Shortcuts: Ctrl/Cmd+O open, Ctrl/Cmd+C copy, `+` `-` zoom, `0` fit

## Structure
```
index.html        markup
css/style.css     navy and gold design tokens, responsive layout
js/script.js      state, render engine, zoom, import, export
ascii_art.py      optional command-line converter (pip install pillow)
```

## Not implemented yet
Undo/redo, saved projects, Text Art, Layers, dithering.
