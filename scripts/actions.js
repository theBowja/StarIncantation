import { itemsMap } from "./items.js";
import { getSelectedCraftItem } from "./display.js";
import { recipes } from "./crafting.js";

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

    craftItem() {
        const selectedItem = getSelectedCraftItem();
        const recipe = recipes[selectedItem];

        if (!recipe) {
            console.warn(`No recipe found for ${selectedItem}.`);
            return;
        }

        // Check if the player has enough ingredients
        for (const ingredient in recipe.ingredients) {
            const requiredAmount = recipe.ingredients[ingredient];
            const item = itemsMap.get(ingredient);
            if (!item || item.data < requiredAmount) {
                console.warn(`Not enough ${ingredient} to craft ${selectedItem}.`);
                return;
            }
        }

        // Deduct ingredients
        for (const ingredient in recipe.ingredients) {
            const requiredAmount = recipe.ingredients[ingredient];
            const item = itemsMap.get(ingredient);
            item.data -= requiredAmount;
            item.notifyListeners();
        }
        
        // Add crafted item
        const craftedItem = itemsMap.get(selectedItem);
        if (craftedItem) {
            craftedItem.data += 1;
            craftedItem.notifyListeners();
        }
    },

    craftStarcore() {
        const stardust = itemsMap.get("stardust");
        const tinystarcore = itemsMap.get("tinystarcore");

        if (stardust.data >= 10) {
            stardust.data -= 10;
            tinystarcore.data += 1;
            stardust.notifyListeners();
            tinystarcore.notifyListeners();
        }
    },

    setStarcoreInStarfield() {
        const tinystarcore = itemsMap.get("tinystarcore");
    }
}