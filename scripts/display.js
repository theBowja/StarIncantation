import { items } from "./items/items.js";

export function updateDisplay() {
    for (const item of items) {
        item.updateDisplay();
    }
}