# Etch-a-Sketch 🎨

A browser-based drawing application that mimics a classic Etch-a-Sketch toy, with modern painting tools.

## Features

✨ **Click-and-Drag Drawing** — Draw on the grid only while holding down the mouse button or touch.

🎨 **Color Picker** — Select any color from a full spectrum color picker.

🔲 **Brush Size Slider** — Adjust the visual brush size (10–50px), with a live preview circle.

🧹 **Eraser Tool** — Toggle the eraser to remove colors from the canvas.

🪣 **Fill Bucket** — Instantly fill the entire canvas with the selected color or eraser.

📐 **Resizable Grid** — Click "New Grid" to create grids from 1×1 up to 100×100 squares.

🧹 **Clear Canvas** — Clear all drawings with one click or press `C`.

⌨️ **Keyboard Shortcuts:**
- **E** — Toggle eraser
- **C** — Clear canvas

📱 **Responsive Design** — Works on desktop and mobile; sidebar repositions on smaller screens.

## How to Use

1. **Draw:** Click and drag your mouse over the grid to paint.
2. **Change Color:** Use the color picker on the right sidebar.
3. **Adjust Brush Size:** Slide the brush size slider to change the preview circle size.
4. **Erase:** Click the 🧹 Eraser button to toggle eraser mode, or press **E**.
5. **Fill:** Click the 🪣 Fill button to fill the entire canvas with the current color/eraser.
6. **New Grid:** Click "New Grid" and enter the desired grid size (1–100).
7. **Clear:** Click "Clear" or press **C** to reset the canvas.

## Project Structure

```
etch-a-sketchh/
├── index.html          # HTML structure with sidebar and grid
├── styles.css          # Two-column layout, sidebar styling, and responsive design
├── script.js           # Drawing logic, tool handlers, and event listeners
└── README.md           # This file
```

## Technical Details

- **Language:** HTML5, CSS3, JavaScript (Vanilla)
- **Browser Support:** Modern browsers (Chrome, Firefox, Safari, Edge)
- **Touch Support:** Yes, with `touchstart` and `touchmove` events
- **No Dependencies:** Runs entirely in the browser with no external libraries

## Layout

```
┌─────────────────────────────┬─────────────┐
│                             │   Tools     │
│    Canvas Area              │  Sidebar    │
│  (Grid + Controls)          │             │
│                             │  - Color    │
│                             │  - Brush    │
│                             │  - Eraser   │
│                             │  - Fill     │
└─────────────────────────────┴─────────────┘
```

On mobile (viewport < 768px), the sidebar moves below the canvas.

## Files Modified

- **index.html:** Added `#main-wrapper`, `#canvas-area`, and `#sidebar` with tools
- **styles.css:** Complete redesign with flexbox two-column layout and sidebar styling
- **script.js:** Replaced hover-based drawing with click-drag logic, added tool handlers

Enjoy drawing! 🎨
