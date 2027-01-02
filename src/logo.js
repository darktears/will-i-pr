// Track logo (finish line, pacing lights and name) in a 512x512 space, shown through LOGO_VIEWBOX.
import { PR_PATH, CHASER_PATH } from './logo-text.js';

export const LOGO_VIEWBOX = '48 116 416 300';

const CENTER = { xl: 188, xr: 324, r: 110, cy: 256 };
const LIGHT_COUNT = 28;
const COMET = [
    { index: 27, r: 13, opacity: 1 },
    { index: 26, r: 11, opacity: 0.8 },
    { index: 25, r: 9, opacity: 0.55 },
    { index: 24, r: 7, opacity: 0.35 },
];

// Point on the ring's center line, starting at the finish line and running counter-clockwise.
function lightPoint(index) {
    const { xl, xr, r, cy } = CENTER;
    const straight = xr - xl;
    const arc = Math.PI * r;
    let d = (index / LIGHT_COUNT) * (2 * straight + 2 * arc);
    if (d < arc) {
        const a = Math.PI / 2 - d / r;
        return [xr + r * Math.cos(a), cy + r * Math.sin(a)];
    }
    d -= arc;
    if (d < straight) {
        return [xr - d, cy - r];
    }
    d -= straight;
    if (d < arc) {
        const a = -Math.PI / 2 - d / r;
        return [xl + r * Math.cos(a), cy + r * Math.sin(a)];
    }
    d -= arc;
    return [xl + d, cy + r];
}

const circle = ([x, y], r, extra = '') => `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}"${extra}/>`;

// ring is a CSS color, or a var() when the logo is inlined in the page.
// Skip the lettering for tiny sizes where it would only be noise.
export function logoShapes(ring = 'var(--theme-color)', withName = true, name = 'var(--theme-color-light)') {
    const dim = Array.from({ length: COMET[COMET.length - 1].index - 1 }, (_, i) => circle(lightPoint(i + 1), 6)).join('');
    const comet = COMET.map(l => circle(lightPoint(l.index), l.r, l.opacity < 1 ? ` opacity="${l.opacity}"` : '')).join('');
    return `<rect x="78" y="146" width="356" height="220" rx="110" fill="none" stroke="${ring}" stroke-width="40"/>` +
        `<g fill="white" opacity="0.35">${dim}</g>` +
        '<rect x="317" y="326" width="14" height="80" rx="7" fill="white"/>' +
        `<g fill="#22c55e" stroke="black" stroke-width="4">${comet}</g>` +
        (withName ? `<path d="${PR_PATH}" fill="white"/><path d="${CHASER_PATH}" fill="${name}"/>` : '');
}
