import { stardust } from "./items/stardust.js";
import { updateDisplay } from "./display.js";

export function collectStardust() {
    stardust.updateData(1);
    updateDisplay();
}