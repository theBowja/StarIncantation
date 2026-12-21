import { itemsMap } from "./items/items.js";
import { updateStarFieldSize } from "./display.js";

let unlockStarcore = false;

itemsMap.get("stardust").listeners.push(checkStarcoreUnlock);
itemsMap.get("starcore").listeners.push(checkStarFieldUnlock);

function checkStarcoreUnlock(stardust) {
    if (stardust.data >= 10) {
        unlockStarcore = true;
        stardust.removeListener(checkStarcoreUnlock);
        unlock("starcore");
    }
}

function checkStarFieldUnlock(starcore) {
    if (starcore.data >= 1) {
        starcore.removeListener(checkStarFieldUnlock);
        unlock("starfield");

        updateStarFieldSize(1, 1);
    }
}

function unlock(id) {
    const elements = document.querySelectorAll(`.locked[data-unlock="${id}"]`);
    if (elements) {
        elements.forEach(el => {
            el.classList.remove('locked');
        });
    }
}