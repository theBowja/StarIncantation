import { itemsMap } from "./items.js";
import { unlockDisplay, addCraftableItem, updateStarFieldSize } from "./display.js";
import { unlockRecipe } from "./crafting.js";

let unlockStarcore = false;

function unlockStardust10(stardust) {
    if (stardust.data >= 10) {
        unlockStarcore = true;
        stardust.listeners.delete(unlockStardust10);
        unlockDisplay("stardust10");

        unlockRecipe("tinystarcore");
    }
}
itemsMap.get("stardust").listeners.add(unlockStardust10);

function unlockTinyStarcore1(tinystarcore) {
    if (tinystarcore.data >= 1) {
        tinystarcore.listeners.delete(unlockTinyStarcore1);
        unlockDisplay("tinystarcore1");

        unlockRecipe("starseed");
        updateStarFieldSize(1, 1);
    }
}
itemsMap.get("tinystarcore").listeners.add(unlockTinyStarcore1);

function unlockStarseed1(starseed) {
    if (starseed.data >= 1) {
        starseed.listeners.delete(unlockStarseed1);
        unlockDisplay("starseed1");

        updateStarFieldSize(1, 1);
    }
}
itemsMap.get("starseed").listeners.add(unlockStarseed1);
