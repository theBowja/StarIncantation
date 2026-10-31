const SAVE_STORAGE_KEY = "starIncantationSave";

function saveData(data) {
	if (!data || typeof data !== "object" || Array.isArray(data)) {
		throw new TypeError("Save data must be an object.");
	}

	try {
		localStorage.setItem(SAVE_STORAGE_KEY, JSON.stringify(data));
		return true;
	} catch (error) {
		console.error("Could not save game data:", error);
		return false;
	}
}

function loadData(data = {}) {
	if (!data || typeof data !== "object" || Array.isArray(data)) {
		throw new TypeError("Load data must be an object.");
	}

	try {
		const saved = localStorage.getItem(SAVE_STORAGE_KEY);
		if (saved === null) return data;

		const parsed = JSON.parse(saved);
		if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) {
			Object.assign(data, parsed);
		}
	} catch (error) {
		console.error("Could not load game data:", error);
	}

	return data;
}

globalThis.saveData = saveData;
globalThis.loadData = loadData;
