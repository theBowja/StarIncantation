export class Variable {
    constructor(data, displayElementId) {
        this.data = data;
        this.displayElementId = displayElementId;
        this.hasChanged = false;
    }

    updateData(amount) {
        this.data += amount;
        this.hasChanged = true;
    }

    updateDisplay() {
        if (!this.hasChanged) {
            return;
        }

        const element = document.getElementById(this.displayElementId);
        if (!element) {
            throw new Error(`Display element "${this.displayElementId}" was not found.`);
        }

        element.textContent = `${this.data}`;
        this.hasChanged = false;
    }
}
