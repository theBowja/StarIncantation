import { collectStardust } from "./scripts/actions.js";
import { findItemById } from "./scripts/items/items.js";


document.addEventListener('DOMContentLoaded', () => {
    // Initialize item elements
    const itemElements = document.getElementsByClassName('item');
    for (const itemElement of itemElements) {
        const itemId = itemElement.dataset.item;
        const item = findItemById(itemId);
        item.addElement(itemElement);
    }

    // Set up onclick event for the collect button
    const collectButton = document.getElementById('clickButton');
    collectButton.addEventListener('click', () => {
        console.log("Collect button clicked");
        collectStardust();
    });
});

function init() {

}

init();

