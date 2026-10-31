import { collectStardust } from "./scripts/actions.js";
import { items } from "./scripts/items/index.js";

function init() {
    for (const item of items) {
        item.init();
    }

    document
        .getElementById("clickButton")
        .addEventListener("click", collectStardust);
}

init();