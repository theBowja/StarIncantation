import { itemsMap } from "./items/items.js";

export function executeAction(actionName) {
    const action = actions[actionName];
    if (action) {
        action();
    } else {
        console.warn(`Action "${actionName}" not found.`);
    }
}

const actions = {
    collectStardust() {
        const stardust = itemsMap.get("stardust");
        stardust.data += 1;
        stardust.notifyListeners();
    },

    craftStarcore() {
        const stardust = itemsMap.get("stardust");
        const starcore = itemsMap.get("starcore");

        if (stardust.data >= 10) {
            stardust.data -= 10;
            starcore.data += 1;
            stardust.notifyListeners();
            starcore.notifyListeners();
        }
    },

    setStarcoreInStarfield() {
        const starcore = itemsMap.get("starcore");
    }
}