import { executeAction } from "./scripts/actions.js";
import { itemsMap } from "./scripts/items.js";
import { initializeItemDisplay, getCraftSelector, updateCraftRecipeDisplay, updateStarFieldSize } from "./scripts/display.js";
import "./scripts/unlocks.js";
import { recipes } from "./scripts/crafting.js";

document.addEventListener('DOMContentLoaded', () => {
    // Initialize starfield grid
    updateStarFieldSize(0, 0); // Start with an empty grid

    // Initialize item elements
    const itemElements = document.getElementsByClassName('item');
    for (const itemElement of itemElements) {
        const itemId = itemElement.dataset.item;
        console.log(`Found item element for item: ${itemId}`);
        const item = itemsMap.get(itemId);
        item.addElement(itemElement);
    }

    initializeItemDisplay(itemsMap);

    // Set up global action button click listener
    document.addEventListener('click', (event) => {
        const target = event.target.closest('.action');
        if (!target) return;

        const actionName = target.dataset.action;
        executeAction(actionName);
    });

    getCraftSelector().addEventListener("change", (event) => {
        const selectedItem = event.target.value;
        const recipe = recipes[selectedItem];
        updateCraftRecipeDisplay(selectedItem, recipe);
    });
});
