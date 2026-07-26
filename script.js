const sketchContainer = document.querySelector(".sketch-container");
const changeGridBtn = document.querySelector(".change-grid-btn");

function createGrid() {
  for (let i = 0; i < 16; i++) {
    const row = document.createElement("div");
    for (let j = 0; j < 16; j++) {
      const box = document.createElement("div");
      box.classList.add("box");
      row.appendChild(box);
    }
    row.classList.add("row");
    sketchContainer.appendChild(row);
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
  for (let i = 0; i < input; i++) {
    const row = document.createElement("div");
    for (let j = 0; j < input; j++) {
      const box = document.createElement("div");
      box.classList.add("box");
      row.appendChild(box);
    }
    row.classList.add("row");
    sketchContainer.appendChild(row);
  }
});
