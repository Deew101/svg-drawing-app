const svg = document.getElementById("drawingBoard");

let isDrawing = false;
let currentLine = null;

svg.addEventListener("mousedown", (e) => {
  isDrawing = true;

  currentLine = document.createElementNS("http://www.w3.org/2000/svg", "polyline");
  currentLine.setAttribute("stroke", "black");
  currentLine.setAttribute("stroke-width", "2");
  currentLine.setAttribute("fill", "none");

  const startPoint = `${e.offsetX},${e.offsetY}`;
  currentLine.setAttribute("points", startPoint);

  svg.appendChild(currentLine);
});

svg.addEventListener("mousemove", (e) => {
  if (!isDrawing) return;

  const points = currentLine.getAttribute("points");
  const newPoint = `${e.offsetX},${e.offsetY}`;
  currentLine.setAttribute("points", points + " " + newPoint);
});

svg.addEventListener("mouseup", () => isDrawing = false);
svg.addEventListener("mouseleave", () => isDrawing = false);
