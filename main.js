import { collectStardust } from "./scripts/actions.js";

function init() {
    document
        .getElementById("clickButton")
        .addEventListener("click", collectStardust);
}

init();