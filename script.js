const container = document.querySelector('#container');
const resetButton = document.querySelector('#reset-button');
const clearButton = document.querySelector('#clear-button');
const colorPicker = document.querySelector('#color-picker');
const brushSizeSlider = document.querySelector('#brush-size');
const brushSizeValue = document.querySelector('#brush-size-value');
const eraserButton = document.querySelector('#eraser-btn');
const fillButton = document.querySelector('#fill-btn');
const brushPreview = document.querySelector('#brush-preview');

let currentSize = 16;
let isDrawing = false;
let currentColor = '#000000';
let isErasing = false;

function removeGrid() {
  container.innerHTML = '';
}

function createGrid(size) {
  currentSize = size;
  removeGrid();

  const containerSize = container.clientWidth;
  const squareSize = Math.floor(containerSize / size);
  const total = size * size;

  for (let i = 0; i < total; i++) {
    const div = document.createElement('div');
    div.classList.add('grid-square');
    div.style.width = `${squareSize}px`;
    div.style.height = `${squareSize}px`;

    // Draw only on mousedown + move, not on hover
    div.addEventListener('mousedown', (e) => {
      isDrawing = true;
      colorSquare(div);
    });

    div.addEventListener('mousemove', () => {
      if (isDrawing) {
        colorSquare(div);
      }
    });

    div.addEventListener('touchstart', (e) => {
      isDrawing = true;
      e.preventDefault();
      colorSquare(div);
    });

    div.addEventListener('touchmove', () => {
      if (isDrawing) {
        colorSquare(div);
      }
    });

    container.appendChild(div);
  }

  container.style.height = `${squareSize * size}px`;
}

function colorSquare(div) {
  if (isErasing) {
    div.style.backgroundColor = 'white';
    div.style.opacity = '1';
  } else {
    div.style.backgroundColor = currentColor;
    div.style.opacity = '1';
  }
}

function updateBrushPreview() {
  if (isErasing) {
    brushPreview.style.backgroundColor = 'white';
    brushPreview.style.border = '2px dashed #999';
  } else {
    brushPreview.style.backgroundColor = currentColor;
    brushPreview.style.border = '2px solid #333';
  }
}

// Global mouseup and touchend to stop drawing
document.addEventListener('mouseup', () => {
  isDrawing = false;
});

document.addEventListener('touchend', () => {
  isDrawing = false;
});

// Color picker
colorPicker.addEventListener('change', (e) => {
  currentColor = e.target.value;
  isErasing = false;
  eraserButton.classList.remove('active');
  updateBrushPreview();
});

colorPicker.addEventListener('input', (e) => {
  currentColor = e.target.value;
  updateBrushPreview();
});

// Brush size slider
brushSizeSlider.addEventListener('input', (e) => {
  brushSizeValue.textContent = e.target.value;
  brushPreview.style.width = `${e.target.value}px`;
  brushPreview.style.height = `${e.target.value}px`;
});

// Eraser toggle
eraserButton.addEventListener('click', () => {
  isErasing = !isErasing;
  eraserButton.classList.toggle('active');
  updateBrushPreview();
});

// Fill canvas
fillButton.addEventListener('click', () => {
  const squares = container.children;
  for (let i = 0; i < squares.length; i++) {
    squares[i].style.backgroundColor = isErasing ? 'white' : currentColor;
    squares[i].style.opacity = '1';
  }
});

// Reset grid size
resetButton.addEventListener('click', () => {
  let newSize = prompt('Enter number of squares per side (1-100):', String(currentSize));
  newSize = parseInt(newSize, 10);
  if (isNaN(newSize) || newSize < 1 || newSize > 100) {
    alert('Please enter a valid number between 1 and 100');
    return;
  }
  createGrid(newSize);
});

// Clear grid
clearButton.addEventListener('click', () => {
  const squares = container.children;
  for (let i = 0; i < squares.length; i++) {
    squares[i].style.backgroundColor = 'white';
    squares[i].style.opacity = '1';
  }
});

// Keyboard shortcuts
document.addEventListener('keydown', (e) => {
  if (e.key.toLowerCase() === 'e') {
    isErasing = !isErasing;
    eraserButton.classList.toggle('active');
    updateBrushPreview();
  }
  if (e.key.toLowerCase() === 'c') {
    const squares = container.children;
    for (let i = 0; i < squares.length; i++) {
      squares[i].style.backgroundColor = 'white';
      squares[i].style.opacity = '1';
    }
  }
});

// On resize, recompute square sizes
function adjustSquareSizes() {
  const containerSize = container.clientWidth;
  const squareSize = Math.floor(containerSize / currentSize);
  const squares = container.children;
  for (let i = 0; i < squares.length; i++) {
    squares[i].style.width = `${squareSize}px`;
    squares[i].style.height = `${squareSize}px`;
  }
  container.style.height = `${squareSize * currentSize}px`;
}

window.addEventListener('resize', () => {
  if (container.children.length) adjustSquareSizes();
});

// Initialize
updateBrushPreview();
createGrid(16);
