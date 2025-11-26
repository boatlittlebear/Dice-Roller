const diceDisplay = document.getElementById("diceDisplay");
const rollButton = document.getElementById("rollButton");
const historyList = document.getElementById("historyList");
const noHistoryMessage = document.getElementById("noHistoryMessage");

const dotPositions = {
  1: [{ cx: 50, cy: 50 }],
  2: [
    { cx: 25, cy: 25 },
    { cx: 75, cy: 75 },
  ],
  3: [
    { cx: 25, cy: 25 },
    { cx: 50, cy: 50 },
    { cx: 75, cy: 75 },
  ],
  4: [
    { cx: 25, cy: 25 },
    { cx: 75, cy: 25 },
    { cx: 25, cy: 75 },
    { cx: 75, cy: 75 },
  ],
  5: [
    { cx: 25, cy: 25 },
    { cx: 75, cy: 25 },
    { cx: 50, cy: 50 },
    { cx: 25, cy: 75 },
    { cx: 75, cy: 75 },
  ],
  6: [
    { cx: 25, cy: 25 },
    { cx: 75, cy: 25 },
    { cx: 25, cy: 50 },
    { cx: 75, cy: 50 },
    { cx: 25, cy: 75 },
    { cx: 75, cy: 75 },
  ],
};

// ---------- สร้าง SVG ลูกเต๋า ----------
function createDiceSVG(value) {
  const dots = dotPositions[value] || dotPositions[1];
  const circles = dots
    .map(
      (dot) =>
        `<circle cx="${dot.cx}" cy="${dot.cy}" r="10" fill="#4ADE80"></circle>`
    )
    .join("");

  return `
    <svg viewBox="0 0 100 100" class="w-full h-full">
      <rect width="100" height="100" rx="15" ry="15" fill="#333"></rect>
      ${circles}
    </svg>
  `;
}

// ---------- Render ลูกเต๋าตอนเขย่า ----------
function renderDiceSet(count) {
  const diceHTML = Array.from({ length: count })
    .map(() => {
      const temp = Math.floor(Math.random() * 6) + 1;
      return `
        <div class="w-12 h-12">
          ${createDiceSVG(temp)}
        </div>
      `;
    })
    .join("");

  diceDisplay.innerHTML = diceHTML;
}

// ---------- Render ผลสุดท้ายเป๊ะ ----------
function renderDiceSetExact(values) {
  const diceHTML = values
    .map(
      (v) => `
      <div class="w-12 h-12">
        ${createDiceSVG(v)}
      </div>
    `
    )
    .join("");

  diceDisplay.innerHTML = diceHTML;
}

// ---------- History ----------
function addRollToHistory(results) {
  if (noHistoryMessage) noHistoryMessage.remove();

  const item = document.createElement("div");
  item.className =
    "flex items-center justify-between py-2 border-b border-gray-200 text-gray-700";

  const now = new Date();
  const time = now.toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });

  const label = results.join(", ");

  item.innerHTML = `
    <span class="font-medium">Roll: ${label}</span>
    <span class="text-gray-500 text-sm">${time}</span>
  `;

  historyList.prepend(item);
  if (historyList.children.length > 10) historyList.lastChild.remove();
}

// ---------- ระบบเขย่าลูกเต๋า ----------
function rollDice() {
  rollButton.disabled = true;
  diceDisplay.classList.add("animate-shake");

  let count = 0;

  const interval = setInterval(() => {
    renderDiceSet(20); // 20 ลูกตอนกำลังเขย่า

    if (++count >= 10) {
      clearInterval(interval);

      const finals = Array.from({ length: 20 }, () =>
        Math.floor(Math.random() * 6) + 1
      );

      renderDiceSetExact(finals);
      diceDisplay.classList.remove("animate-shake");
      rollButton.disabled = false;
      addRollToHistory(finals);
    }
  }, 100);
}

// ---------- Event ----------
rollButton.addEventListener("click", rollDice);

// แสดงลูกเต๋าเริ่มต้น 20 ลูกหน้า 1
renderDiceSetExact(Array(20).fill(1));
