import { items } from "./items/index.js";

export function updateDisplay() {
    for (const item of items) {
        item.updateDisplay();
    }
}