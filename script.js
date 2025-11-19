let gridSize = 16;

//Body Section
const body = document.querySelector("body");
body.style.display = "flex";
body.style.flexDirection = "column";
body.style.alignItems = "center";

//Header Section
const header = document.querySelector(".header");
header.style.display = "flex";
header.style.flexDirection = "column";

let title = document.createElement("h1");
title.textContent = "Welcome to Etch-a-Sketch";
header.appendChild(title);

let button = document.createElement("button");
button.textContent = "Grid Size";
button.style.borderWidth = "2px";
button.style.alignSelf = "center";
header.appendChild(button);

button.addEventListener("click", () => {
  let newSize = prompt("Enter Grid Size (1-100)");
  createGrid(parseInt(newSize));
});

//Grid Container Section
const gridContainer = document.querySelector(".grid-container");
gridContainer.style.display = "flex";
gridContainer.style.flexWrap = "wrap";
gridContainer.style.width = "500px";
gridContainer.style.height = "500px";

function createGrid(size) {
  gridContainer.innerHTML = ""; // CLEAR OLD GRID

  const squareSize = 500 / size + "px"; // FIXED

  for (let i = 0; i < size; i++) {
    for (let j = 0; j < size; j++) {
      let square = document.createElement("div");
      square.style.border = "1px solid black";
      square.style.width = squareSize;
      square.style.height = squareSize;

      square.addEventListener("mouseenter", () => {
        square.style.backgroundColor = getRandomColor();
      });

      gridContainer.appendChild(square);
    }
  }
}

function getRandomColor() {
  var letters = "0123456789ABCDEF";
  var color = "#";
  for (var i = 0; i < 6; i++) {
    color += letters[Math.floor(Math.random() * 16)];
  }
  return color;
}

createGrid(16);
