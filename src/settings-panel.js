import { LitElement, html, css } from 'lit';

import '@shoelace-style/shoelace/dist/components/radio-group/radio-group.js';
import '@shoelace-style/shoelace/dist/components/radio-button/radio-button.js';
import '@shoelace-style/shoelace/dist/components/button/button.js';
import '@shoelace-style/shoelace/dist/components/color-picker/color-picker.js';
import { DEFAULT_ACCENT, applyAppearance, loadSettings, saveSettings } from './settings.js';

const SWATCHES = ['#008080', '#2563eb', '#7c3aed', '#db2777', '#dc2626', '#ea580c', '#ca8a04', '#16a34a'];

export class SettingsPanel extends LitElement {
    static styles = css`
        .root {
            position: fixed;
            inset: var(--top, 0) 0 0 0;
            z-index: 30;
            overflow-y: auto;
            box-sizing: border-box;
            padding: 24px 16px;
            background: var(--app-bg);
            color: white;
            display: flex;
            justify-content: center;
        }

        .content {
            width: 100%;
            max-width: 420px;
            display: flex;
            flex-direction: column;
            gap: 32px;
        }

        .title {
            font-size: 1.8rem;
            text-align: center;
        }

        .setting {
            display: flex;
            flex-direction: column;
            gap: 12px;
        }

        .label {
            font-size: 1.2rem;
        }

        .hint {
            color: #9ca3af;
            font-size: 0.9rem;
        }

        sl-radio-group::part(form-control-input),
        sl-radio-group::part(button-group),
        sl-radio-group::part(button-group__base) {
            display: flex;
            width: 100%;
        }

        sl-radio-button {
            flex: 1;
        }

        sl-radio-button::part(button) {
            width: 100%;
        }

        sl-radio-button::part(button--checked) {
            color: white;
        }

        .accent-row {
            display: flex;
            align-items: center;
            gap: 16px;
        }

        .accent-row sl-button {
            flex: 1;
            width: auto;
        }

        sl-color-picker {
            --grid-width: 240px;
        }

        sl-button {
            width: 100%;
        }

        sl-button[variant="primary"]::part(base) {
            background-color: var(--theme-color);
            border-color: var(--theme-color);
            color: white;
        }
    `;

    static get properties() {
        return {
            open: { type: Boolean, reflect: true },
            _units: { state: true },
            _projection: { state: true },
            _accent: { state: true },
        };
    }

    constructor() {
        super();
        this.open = false;
        const settings = loadSettings();
        this._units = settings.units;
        this._projection = settings.projection;
        this._accent = settings.accent;
    }

    _setAccent(color) {
        this._accent = color;
        saveSettings({ accent: color });
        applyAppearance(loadSettings());
    }

    _accentChanged(event) {
        this._setAccent(event.target.value);
    }

    _resetAccent() {
        // Resetting also leaves the hidden Oz theme.
        const wasOz = loadSettings().oz;
        this._accent = DEFAULT_ACCENT;
        saveSettings({ accent: DEFAULT_ACCENT, oz: false });
        applyAppearance(loadSettings());
        if (wasOz) {
            this.dispatchEvent(new CustomEvent('oz-off', { bubbles: true, composed: true }));
        }
    }

    _unitsChanged(event) {
        this._units = event.target.value;
        saveSettings({ units: this._units });
        this.dispatchEvent(new CustomEvent('units-changed', {
            detail: { units: this._units },
            bubbles: true,
            composed: true }));
    }

    _projectionChanged(event) {
        this._projection = event.target.value;
        saveSettings({ projection: this._projection });
        this.dispatchEvent(new CustomEvent('projection-changed', {
            detail: { projection: this._projection },
            bubbles: true,
            composed: true }));
    }

    _close() {
        this.open = false;
        this.dispatchEvent(new CustomEvent('settings-closed', { bubbles: true, composed: true }));
    }

    render() {
        if (!this.open) {
            return html``;
        }
        return html`
            <div class="root">
                <div class="content">
                    <div class="title">Settings</div>
                    <div class="setting">
                        <div class="label">Pace units</div>
                        <sl-radio-group value="${this._units}" @sl-change="${this._unitsChanged}">
                            <sl-radio-button value="miles">Miles</sl-radio-button>
                            <sl-radio-button value="km">Kilometers</sl-radio-button>
                        </sl-radio-group>
                        <div class="hint">Used for the pace shown during and after a race.</div>
                    </div>
                    <div class="setting">
                        <div class="label">Projection based on</div>
                        <sl-radio-group value="${this._projection}" @sl-change="${this._projectionChanged}">
                            <sl-radio-button value="last">Last lap</sl-radio-button>
                            <sl-radio-button value="last2">Last two laps</sl-radio-button>
                        </sl-radio-group>
                        <div class="hint">The pace assumed for the laps still to run. Until two laps are done, the last lap is used.</div>
                    </div>
                    <div class="setting">
                        <div class="label">Accent color</div>
                        <div class="accent-row">
                            <sl-color-picker hoist size="large" no-format-toggle format="hex" value="${this._accent}" .swatches="${SWATCHES}"
                                @sl-input="${this._accentChanged}" @sl-change="${this._accentChanged}"></sl-color-picker>
                            <sl-button @click="${this._resetAccent}">Reset to default</sl-button>
                        </div>
                    </div>
                    <sl-button variant="primary" size="large" @click="${this._close}">Done</sl-button>
                </div>
            </div>
        `;
    }
}

customElements.define("settings-panel", SettingsPanel);
