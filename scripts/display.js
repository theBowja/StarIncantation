export function initializeItemDisplay(items) {
    for (const item of items.values()) {
        item.listeners.add(updateItemDisplay);
    }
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

export function unlockDisplay(id) {
    const elements = document.querySelectorAll(`.locked[data-unlock="${id}"]`);
    if (elements) {
        elements.forEach(el => {
            el.classList.remove('locked');
        });
    }
}

export function getCraftSelector() {
    return document.getElementById("craftSelector");
}

export function getSelectedCraftItem() {
    const craftSelector = getCraftSelector();
    return craftSelector.value;
}

export function addCraftableItem(itemId) {
    const craftSelector = getCraftSelector();
    craftSelector.innerHTML += `<option value="${itemId}">${itemId}</option>`;

    // Automatically trigger a change event if this is the first craftable item added
    if (craftSelector.options.length === 1) {
        craftSelector.dispatchEvent(new Event("change"));
    }
}

export function updateCraftRecipeDisplay(itemId, recipe) {
    const recipeDisplay = document.getElementById("craftRecipeDisplay");
    for (const [ingredient, amount] of Object.entries(recipe.ingredients)) {
        const ingredientElement = document.createElement("div");
        ingredientElement.textContent = `- ${ingredient} x${amount}`;
        recipeDisplay.replaceChildren(ingredientElement);
    }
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