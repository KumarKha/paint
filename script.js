let brushColor = "#000000";
let brushSize = 5;
let isEraser = false;

function setup() {
  createCanvas(windowWidth / 2, windowHeight / 2);
  background(255);

  const colorPicker = document.getElementById("colorPicker");
  const brushSizeInput = document.getElementById("brushSize");
  const brushSizeValue = document.getElementById("brushSizeValue");

  colorPicker.addEventListener(
    "input",
    (event) => (brushColor = event.target.value)
  );

  brushSizeInput.addEventListener("input", (event) => {
    brushSize = event.target.value;
    brushSizeValue.textContent = brushSize;
  });
}

function draw() {
  if (mouseIsPressed) {
    if (isEraser) {
      stroke(255);
    } else {
      stroke(brushColor);
    }
    strokeWeight(brushSize);
    line(mouseX, mouseY, pmouseX, pmouseY);
  }
}

function saveDrawing() {
  const fileNameInput = document.getElementById("fileName");
  let fileName = fileNameInput.value.trim();
  if (fileName === "") {
    fileName = "myDrawing";
  }
  saveCanvas(fileName, "png");
}

function toggleEraser() {
  isEraser = !isEraser;
  document.getElementById("eraser-btn").classList.toggle("active", isEraser);
}

function windowResized() {
  resizeCanvas(windowWidth / 2, windowHeight / 2);
  background(255);
}
