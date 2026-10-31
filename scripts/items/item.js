export class Item {
    constructor(data, name) {
        this.data = data;
        this.name = name;
        this.elements = [];
        this.hasChanged = false;
    }

    init() {
        for (const element of document.querySelectorAll(`.item-${this.name}`)) {
            this.addElement(element);
        }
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

    updateData(amount) {
        this.data += amount;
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
