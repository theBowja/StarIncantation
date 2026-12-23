import { itemsMap } from "./items.js";
import { addCraftableItem } from "./display.js";

export function unlockRecipe(itemId) {
    const recipe = recipes[itemId];
    recipe.unlocked = true;
    addCraftableItem(itemId);
}


export const recipes = {}

recipes["tinystarcore"] = {
    unlocked: false,
    ingredients: {
        "stardust": 10
    }
}

recipes["starseed"] = {
    unlocked: false,
    ingredients: {
        "tinystarcore": 1,
        "stardust": 5
    }
}