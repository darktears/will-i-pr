import { LitElement, html, css } from 'lit';

import '@shoelace-style/shoelace/dist/components/radio-group/radio-group.js';
import '@shoelace-style/shoelace/dist/components/radio-button/radio-button.js';
import '@shoelace-style/shoelace/dist/components/button/button.js';
import { loadSettings, saveSettings } from './settings.js';

export class SettingsPanel extends LitElement {
    static styles = css`
        .root {
            --sl-color-primary-500: var(--sl-color-teal-500);
            --sl-color-primary-600: var(--theme-color);
            --sl-color-primary-700: var(--sl-color-teal-700);
            position: fixed;
            inset: var(--top, 0) 0 0 0;
            z-index: 30;
            overflow-y: auto;
            box-sizing: border-box;
            padding: 24px 16px;
            background: black;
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
        };
    }

    constructor() {
        super();
        this.open = false;
        this._units = loadSettings().units;
    }

    _unitsChanged(event) {
        this._units = event.target.value;
        saveSettings({ units: this._units });
        this.dispatchEvent(new CustomEvent('units-changed', {
            detail: { units: this._units },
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
                    <sl-button variant="primary" size="large" @click="${this._close}">Done</sl-button>
                </div>
            </div>
        `;
    }
}

customElements.define("settings-panel", SettingsPanel);
