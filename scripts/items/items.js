export const itemsMap = new Map();

export class Item {
    constructor(id, data) {
        this.id = id;
        this.data = data;
        this.previousData = data;
        this.displayElements = [];
        this.listeners = [];
    }

    addElement(element) {
        if (!this.displayElements.includes(element)) {
            this.displayElements.push(element);
        }
    }

    removeElement(element) {
        const index = this.displayElements.indexOf(element);
        if (index !== -1) {
            this.displayElements.splice(index, 1);
        }
    }

    notifyListeners() {
        for (const listener of this.listeners) {
            listener(this);
        }
    }

    removeListener(listener) {
        const index = this.listeners.indexOf(listener);
        if (index !== -1) {
            this.listeners.splice(index, 1);
        }
    }
}

function registerItem(item) {
    itemsMap.set(item.id, item);
}

registerItem(new Item("stardust", 0));
registerItem(new Item("starcore", 0));
registerItem(new Item("stardebris", 0));