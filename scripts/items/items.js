export const items = [];

export class Item {
    constructor(name, data) {
        this.name = name;
        this.data = data;
        this.elements = [];
        this.hasChanged = false;
    }

    init() {

    }

    addElement(element) {
        if (!this.elements.includes(element)) {
            this.elements.push(element);
        }
    }

    removeElement(element) {
        const index = this.elements.indexOf(element);
        if (index !== -1) {
            this.elements.splice(index, 1);
        }
    }

    incrementData(amount) {
        this.data += amount;
        this.hasChanged = true;
    }

    setData(amount) {
        this.data = amount;
        this.hasChanged = true;
    }

    updateDisplay() {
        if (!this.hasChanged) {
            return;
        }

        for (const element of this.elements) {
            element.textContent = `${this.data}`;
        }
        this.hasChanged = false;
    }
}

function registerItem(item) {
    if (!items.includes(item)) {
        items.push(item);
    }
}

export function findItemById(id) {
    return items.find(item => item.id === id);
}

registerItem(new Item("stardust", 0));
registerItem(new Item("starcore", 0));
registerItem(new Item("stardebris", 0));
