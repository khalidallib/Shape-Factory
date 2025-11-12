'use strict'

const colorCodes = {
  Blue: "#09f",
  Green: "#9f0",
  Orange: "#f90",
  Pink: "#f09",
  Purple: "#90f"
}

class Shape {
  constructor(name, color) {
    this._name = name,
    this._color = color;
  }
  get name() {
    return this._name;
  }
  get color() {
    return this._color;
  }
  getInfo () {
    return `Shape: ${this.name}, Color: ${this.color}`;
  }
}

const shapesArray = [];
const grid = document.querySelector(".grid");
const createBtn = document.getElementById("create");

function createShape() {
  if (shapesArray.length >= 24) {
    switchToReset();
    return;
  }

  const shapeType = document.getElementById("shapes").value;
  const colorName = document.getElementById("color").value;
  const colorHex = colorCodes[colorName];

  const shape = new Shape(shapeType, colorName);
  shapesArray.push(shape);

  const shapeDiv = document.createElement("div");
  shapeDiv.classList.add("shape", shapeType.toLowerCase());
  shapeDiv.style.backgroundColor = colorHex;

  shapeDiv.addEventListener("click", () => {
    alert(shape.getInfo());
  });

  grid.appendChild(shapeDiv);

  if (shapesArray.length >= 24) {
    switchToReset();
  }
}

function switchToReset() {
  createBtn.value = "Reset";
  createBtn.removeEventListener("click", createShape);
  createBtn.addEventListener("click", resetShapes);
}

function resetShapes() {
  shapesArray.length = 0;
  grid.innerHTML = "";
  createBtn.value = "Create";
  createBtn.removeEventListener("click", resetShapes);
  createBtn.addEventListener("click", createShape);


}
createBtn.addEventListener("click", createShape)