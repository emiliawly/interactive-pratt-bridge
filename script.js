// 1. Real bridge dimensions in metres
const span = 104.5;
const panelCount = 22;
const trussDepth = 10;

// 2. Drawing coordinates inside the SVG
const startX = 50;
const endX = 910;
const deckY = 153;
const scale = (endX - startX) / span;
const topY = deckY - trussDepth * scale;
const panelWidth = (endX - startX) / panelCount;

const members = document.querySelector("#members");
const supports = document.querySelector("#supports");
const arrows = document.querySelector("#arrows");

const positionInput = document.querySelector("#position");
const loadInput = document.querySelector("#load");
const positionValue = document.querySelector("#position-value");
const loadValue = document.querySelector("#load-value");
const leftResult = document.querySelector("#left-result");
const rightResult = document.querySelector("#right-result");
const resetButton = document.querySelector("#reset");

// 3. Add an element to the SVG drawing
function addShape(parent, tagName, attributes) {
  const element = document.createElementNS(
    "http://www.w3.org/2000/svg",
    tagName
  );

  for (const [name, value] of Object.entries(attributes)) {
    element.setAttribute(name, String(value));
  }

  parent.appendChild(element);
  return element;
}

function drawLine(parent, x1, y1, x2, y2, color, width) {
  addShape(parent, "line", {
    x1, y1, x2, y2,
    stroke: color,
    "stroke-width": width,
    "stroke-linecap": "round"
  });
}

// 4. Draw the bridge once
function drawBridge() {
  const steel = "#b9d1e2";

  // Bottom chord and top chord
  drawLine(members, startX, deckY, endX, deckY, steel, 4);
  drawLine(members, startX, topY, endX, topY, steel, 4);

  // 22 panels have 23 vertical grid lines.
  for (let i = 0; i <= panelCount; i++) {
    const x = startX + i * panelWidth;
    drawLine(members, x, topY, x, deckY, steel, 2);
  }

  // Pratt diagonals slope down towards the center.
  for (let i = 0; i < panelCount; i++) {
    const x = startX + i * panelWidth;
    const nextX = x + panelWidth;

    if (i < panelCount / 2) {
      drawLine(members, x, topY, nextX, deckY, steel, 2);
    } else {
      drawLine(members, x, deckY, nextX, topY, steel, 2);
    }
  }

  // Support symbols: pin on the left, roller on the right.
  for (const x of [startX, endX]) {
    addShape(supports, "polygon", {
      points: `${x},${deckY + 2} ${x - 10},${deckY + 17} ${x + 10},${deckY + 17}`,
      fill: "#91a7b9"
    });
  }

  drawLine(supports, startX - 13, deckY + 19,
           startX + 13, deckY + 19, steel, 2);

  for (const offset of [-6, 6]) {
    addShape(supports, "circle", {
      cx: endX + offset,
      cy: deckY + 21,
      r: 3,
      fill: steel
    });
  }
}

// 5. Draw a vertical arrow from its tail to its tip
function drawArrow(x, tailY, tipY, color) {
  const length = Math.abs(tailY - tipY);
  if (length === 0) return;

  const direction = Math.sign(tipY - tailY);
  const headHeight = Math.min(10, length);
  const headWidth = headHeight * 0.55;
  const baseY = tipY - direction * headHeight;

  drawLine(arrows, x, tailY, x, baseY, color, 3);

  addShape(arrows, "polygon", {
    points: `${x},${tipY} ${x - headWidth},${baseY} ${x + headWidth},${baseY}`,
    fill: color
  });
}

// 6. Calculate the reactions using static equilibrium
function calculateReactions(load, position) {
  const right = load * position / span;
  const left = load - right;
  return { left, right };
}

// 7. Update the drawing and the displayed values
function updateModel() {
  const position = Number(positionInput.value);
  const load = Number(loadInput.value);
  const { left, right } = calculateReactions(load, position);

  positionValue.textContent = `${position.toFixed(2)} m`;
  loadValue.textContent = `${load} kN`;
  leftResult.textContent = `${left.toFixed(2)} kN`;
  rightResult.textContent = `${right.toFixed(2)} kN`;

  // Keep the bridge in place and redraw only the arrows.
  arrows.replaceChildren();

  const loadX = startX + position * scale;
  if (load > 0) {
    drawArrow(loadX, deckY - 14 - load, deckY - 3, "#ffb86b");
  }

  const reactionTipY = deckY + 29;
  drawArrow(startX, reactionTipY + left * 1.4, reactionTipY, "#69dfc0");
  drawArrow(endX, reactionTipY + right * 1.4, reactionTipY, "#69dfc0");
}

// 8. Connect the controls to the model
positionInput.addEventListener("input", updateModel);
loadInput.addEventListener("input", updateModel);

resetButton.addEventListener("click", () => {
  positionInput.value = span / 2;
  loadInput.value = 10;
  updateModel();
});

drawBridge();
updateModel();