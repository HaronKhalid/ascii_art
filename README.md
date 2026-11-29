# ASCII Studio

Turn any photo into text art, right in your browser. Nothing is uploaded; it runs fully offline.

## Run it
Open `index.html` in any browser. No install or server needed.

## Features
- Photo input: choose, drag and drop, paste, or try the built-in sample
- Character sets: Classic, Detailed, Blocks, `0 and 1`, `@ # $`, Dots, Letters, or your own
- Color: gradient palettes, single color, two-tone, or the photo's own colors, plus background color
- Controls: width, character height, brightness, contrast, flip light/dark
- Export: copy text, save `.txt`, save PNG
- Responsive layout for mobile and desktop, with light and dark mode

## Structure
```
index.html        page markup
css/style.css     styles
js/script.js      image-to-ASCII logic and UI
ascii_art.py      optional command-line converter (needs pillow)
```

## Command-line version
```
pip install pillow
python ascii_art.py photo.jpg 110 > out.txt
```
