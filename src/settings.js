const STORAGE_KEY = 'pr-chaser:settings';

// meters per distance unit, plus the labels shown next to a pace
export const UNITS = {
    miles: { meters: 1609.344, short: '/mi', long: 'min/mile' },
    km: { meters: 1000, short: '/km', long: 'min/km' },
};

export function loadSettings() {
    const settings = { units: 'miles' };
    try {
        Object.assign(settings, JSON.parse(localStorage.getItem(STORAGE_KEY)));
    } catch {
        // Storage unavailable or corrupt; fall back to defaults.
    }
    if (!UNITS[settings.units]) {
        settings.units = 'miles';
    }
    return settings;
}

export function saveSettings(settings) {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
    } catch {
        // Persisting settings is optional.
    }
}
