import { itemsMap } from "./items/items.js";

for (const item of itemsMap.values()) {
    item.listeners.push(updateItemDisplay);
}

function updateItemDisplay(item) {
    if (item.data === item.previousData) {
        return;
    }

    for (const element of item.displayElements) {
        element.textContent = `${item.data}`;
    }

    item.previousData = item.data;
}

export function updateStarFieldSize(columns, rows) {
    const grid = document.getElementById("starfieldGrid");

    if (!Number.isInteger(columns) || !Number.isInteger(rows) || columns < 0 || rows < 0) {
        throw new RangeError("Grid columns and rows must be non-negative integers.");
    }

    grid.style.gridTemplateColumns = columns > 0 ? `repeat(${columns}, var(--box-size))` : "none";
    grid.style.gridTemplateRows = rows > 0 ? `repeat(${rows}, var(--box-size))` : "none";

    const fragment = document.createDocumentFragment();

    for (let i = 0; i < columns * rows; i++) {
        const row = Math.floor(i / columns);
        const col = i % columns;

        const box = createStarfieldGridBox();
        fragment.appendChild(box);
    }

    grid.replaceChildren(fragment);
}

function createStarfieldGridBox() {
    const box = document.createElement("div");
    box.className = "grid-box";

    const placeholder = document.createElement("span");
    placeholder.textContent = "O";

    box.appendChild(placeholder);
    return box;
}