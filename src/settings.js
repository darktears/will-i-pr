const STORAGE_KEY = 'pr-chaser:settings';

export const DEFAULT_ACCENT = '#008080';

// Which recent laps set the pace assumed for the laps still to run.
export const PROJECTIONS = ['last', 'last2'];

// meters per distance unit, plus the labels shown next to a pace
export const UNITS = {
    miles: { meters: 1609.344, short: '/mi', long: 'min/mile' },
    km: { meters: 1000, short: '/km', long: 'min/km' },
};

export function loadSettings() {
    const settings = { units: 'miles', accent: DEFAULT_ACCENT, projection: 'last' };
    try {
        Object.assign(settings, JSON.parse(localStorage.getItem(STORAGE_KEY)));
    } catch {
        // Storage unavailable or corrupt; fall back to defaults.
    }
    if (!UNITS[settings.units]) {
        settings.units = 'miles';
    }
    if (!/^#[0-9a-f]{6}$/i.test(settings.accent)) {
        settings.accent = DEFAULT_ACCENT;
    }
    if (!PROJECTIONS.includes(settings.projection)) {
        settings.projection = 'last';
    }
    return settings;
}

// Merges into the stored settings so callers only pass what changed.
export function saveSettings(changes) {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify({ ...loadSettings(), ...changes }));
    } catch {
        // Persisting settings is optional.
    }
}

export function applyAccent(color) {
    document.documentElement.style.setProperty('--theme-color', color);
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) {
        meta.setAttribute('content', color);
    }
}

// Resolves a CSS color expression (such as a var()) to a concrete color for canvas and SVG images.
export function resolveColor(value) {
    const probe = document.createElement('span');
    probe.style.color = value;
    document.body.appendChild(probe);
    const resolved = getComputedStyle(probe).color;
    probe.remove();
    return resolved;
}
