import { variables } from "./variables/index.js";

export function updateDisplay() {
    for (const variable of variables) {
        variable.updateDisplay();
    }
}