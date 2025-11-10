const container = document.getElementById("container");
const gridSize = document.getElementById("button");

gridSize.addEventListener("click", () => {
  let sign = prompt("What's your sign?");
});

for (let i = 0; i < 16 * 16; i++) {
  const cell = document.createElement("div");
  cell.classList.add("grid-cell");
  container.appendChild(cell);

  cell.addEventListener("mouseover", (event) => {
    cell.style.backgroundColor = "black";
  });
}
