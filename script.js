const sketchContainer = document.querySelector(".sketch-container");
const changeGridBtn = document.querySelector(".change-grid-btn");

function createGrid() {
  for (let i = 0; i <= 16 * 16; i++) {
    const div = document.createElement("div");
    div.classList.add("box");
    sketchContainer.appendChild(div);
  }
}

function changeGrid() {
  let input = Number(prompt("Input new grid value"));
  if (input <= 0 || input >= 100) {
    alert("Invalid entry.");
    input = changeGrid();
  }
  return input;
}

createGrid();

document.addEventListener("mouseover", (e) => {
  if (!e.target.matches(".box")) return;
  e.target.style.backgroundColor = `rgb(${Math.floor(Math.random() * 255)}, ${Math.floor(Math.random() * 255)}, ${Math.floor(Math.random() * 255)} )`;
});

changeGridBtn.addEventListener("click", () => {
  let input = changeGrid();
  [...sketchContainer.children].forEach((child) => child.remove());
  for (let i = 0; i <= input * input; i++) {
    const div = document.createElement("div");
    div.classList.add("box");
    sketchContainer.appendChild(div);
  }
});
