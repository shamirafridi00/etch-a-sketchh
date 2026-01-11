# Etch-a-Sketch Project Documentation

Here is the step-by-step documentation for building the **Etch-a-Sketch**
project. Follow these steps in order to create your browser-based sketchpad.

---

## Step 1: Setup the Project Structure

Create a new Git repository for your project and set up the basic file
structure.

- Create a new folder for your project and initialize a Git repository using
  `git init`
- Create three files:
  - `index.html`
  - `styles.css`
  - `script.js`
- In your HTML file, create a basic HTML structure with a `DOCTYPE`, `head`, and
  `body`
- Link your CSS file in the head section:

  ```html
  <link rel="stylesheet" href="styles.css" />
  ```

- Link your JavaScript file at the end of the body:

```html
<script src="script.js"></script>
```

- Add a container div in your HTML body with an id of `container`
- Test that everything is linked correctly by writing:

```js
console.log("Hello World");
```

- Open your HTML file in a browser and check the console
- Commit your initial setup with a clear commit message

---

## Step 2: Create the Grid Container Structure

Set up the HTML structure and basic CSS for your grid container.

- In your HTML file, create a div with the id `container`
- Optionally, add a heading above the container
- In your CSS file:
- Set the container to a fixed width and height (e.g., `960px x 960px`)
- Add a border to visualize boundaries
- Use Flexbox:

```css
display: flex;
flex-wrap: wrap;
```

- Remove default margins and padding from the body

- Test that the container appears correctly in the browser

---

## Step 3: Generate Grid Squares with JavaScript

Write JavaScript code to dynamically create a `16 × 16` grid.

- Select the container:

```js
const container = document.querySelector("#container");
```

- Create a function to generate grid squares
- Calculate total squares (`16 × 16 = 256`)
- Use a loop to create div elements
- Add a class (e.g., `grid-square`) to each div
- Append each div to the container
- Verify in the browser’s Elements panel that 256 divs exist

### Example Code

```js
const container = document.querySelector("#container");

function createGrid(size) {
  for (let i = 0; i < size * size; i++) {
    const div = document.createElement("div");
    div.classList.add("grid-square");
    container.appendChild(div);
  }
}

createGrid(16);
```

---

## Step 4: Style the Grid with Flexbox

Use CSS to make the grid visually correct.

- Target the `.grid-square` class
- Calculate square size:
- `960 ÷ 16 = 60px`

- Apply width and height:

```css
width: 60px;
height: 60px;
```

- Use:

```css
box-sizing: border-box;
```

- Add a subtle border (e.g., `1px solid lightgray`)
- Ensure Flexbox wrapping is enabled
- Test that the grid appears as a perfect square

> **Note:** Borders and margins affect element sizing.

---

## Step 5: Add Hover Effect to Change Colors

Implement drawing by changing colors on hover.

- Add an event listener (`mouseenter` or `mouseover`)
- Change background color on hover
- Add the listener during grid creation

### Example Code

```js
function createGrid(size) {
  for (let i = 0; i < size * size; i++) {
    const div = document.createElement("div");
    div.classList.add("grid-square");

    div.addEventListener("mouseenter", () => {
      div.style.backgroundColor = "black";
    });

    container.appendChild(div);
  }
}
```

---

## Step 6: Add Button to Reset Grid

Create a button to change grid size.

- Add a button above the container in HTML
- Assign it an id (e.g., `reset-button`)
- Select the button in JavaScript
- Add a click event listener
- Use `prompt()` to get grid size
- Convert input using `parseInt()` or `Number()`
- Validate input (between 1 and 100)

### Example Code

```js
const button = document.querySelector("#reset-button");

button.addEventListener("click", () => {
  let newSize = prompt("Enter number of squares per side (max 100):");
  newSize = parseInt(newSize);

  if (newSize > 100 || newSize < 1) {
    alert("Please enter a number between 1 and 100");
    return;
  }

  // Grid regeneration code will go here
});
```

---

## Step 7: Handle Grid Regeneration

Remove the old grid and generate a new one.

- Clear existing squares:

```js
container.innerHTML = "";
```

- Modify `createGrid()` to accept size
- Calculate square size dynamically:

```js
const squareSize = 960 / size;
```

- Apply width and height using JavaScript
- Recreate the grid with the new size

### Example Code

```js
function removeGrid() {
  container.innerHTML = "";
}

function createGrid(size) {
  removeGrid();
  const squareSize = 960 / size;

  for (let i = 0; i < size * size; i++) {
    const div = document.createElement("div");
    div.classList.add("grid-square");
    div.style.width = `${squareSize}px`;
    div.style.height = `${squareSize}px`;

    div.addEventListener("mouseenter", () => {
      div.style.backgroundColor = "black";
    });

    container.appendChild(div);
  }
}
```

---

## Step 8: Extra Credit – Random RGB Colors

Add random colors on hover.

- Create a function to generate random RGB values
- Use `Math.floor(Math.random() * 256)`
- Return color in `rgb(r, g, b)` format
- Replace fixed color with random color

### Example Code

```js
function getRandomColor() {
  const r = Math.floor(Math.random() * 256);
  const g = Math.floor(Math.random() * 256);
  const b = Math.floor(Math.random() * 256);
  return `rgb(${r}, ${g}, ${b})`;
}

div.addEventListener("mouseenter", () => {
  div.style.backgroundColor = getRandomColor();
});
```

---

## Step 9: Extra Credit – Progressive Darkening Effect

Darken squares progressively after multiple hovers.

- Add a data attribute to track interactions:

```js
div.dataset.interactions = 0;
```

- Increment count on each hover
- Increase opacity by 10% per interaction
- After 10 interactions, the square becomes fully black

### Example Code

```js
div.addEventListener("mouseenter", () => {
  let interactions = parseInt(div.dataset.interactions || 0);
  interactions++;
  div.dataset.interactions = interactions;

  const opacity = Math.min(interactions * 0.1, 1);
  div.style.backgroundColor = "black";
  div.style.opacity = opacity;
});
```

```

```

```

```
