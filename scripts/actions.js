import { findItemById } from "./items/items.js";
import { updateDisplay } from "./display.js";

const stardust = findItemById("stardust");
export function collectStardust() {
    stardust.incrementData(1);
    updateDisplay();
}