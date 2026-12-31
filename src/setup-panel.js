import { LitElement, html, css } from 'lit';

import '@shoelace-style/shoelace/dist/components/radio-group/radio-group.js';
import '@shoelace-style/shoelace/dist/components/button/button.js';
import '@shoelace-style/shoelace/dist/components/radio-button/radio-button.js';
import '@shoelace-style/shoelace/dist/components/input/input.js';

const DISTANCES = ['800', '1500', '1600', '3000', '3200'];
const STORAGE_KEY = 'will-i-pr:setup';

export class SetupPanel extends LitElement {
    static styles = css`
        :host {
            width: 100%;
            height: 100%;
            z-index: 2;
        }

        .root {
            background-color: black;
            width: 100%;
            height: 100%;
            --sl-color-primary-50: var(--sl-color-teal-50);
            --sl-color-primary-100: var(--sl-color-teal-100);
            --sl-color-primary-200: var(--sl-color-teal-200);
            --sl-color-primary-300: var(--sl-color-teal-300);
            --sl-color-primary-400: var(--sl-color-teal-400);
            --sl-color-primary-500: var(--sl-color-teal-500);
            --sl-color-primary-600: var(--theme-color);
            --sl-color-primary-700: var(--sl-color-teal-700);
            --sl-color-primary-800: var(--sl-color-teal-800);
            --sl-color-primary-900: var(--sl-color-teal-900);
            --sl-color-primary-950: var(--sl-color-teal-950);
            --sl-input-focus-ring-color: color-mix(in srgb, var(--theme-color) 40%, transparent);
            --sl-input-border-color-focus: var(--theme-color);
        }

        .content {
            box-sizing: border-box;
            display: flex;
            flex-direction: column;
            justify-content: space-evenly;
            height: 100%;
            width: 100%;
            max-width: 420px;
            margin: 0 auto;
            padding: 16px;
        }

        .logo {
            align-self: center;
            flex-shrink: 0;
            width: min(60vw, 240px);
        }

        .section {
            display: flex;
            flex-direction: column;
            align-items: stretch;
            gap: 12px;
        }

        .pr-panel-title {
            font-size: 1.4rem;
            text-align: center;
        }

        .time-inputs {
            display: flex;
            justify-content: center;
            align-items: flex-end;
            gap: 8px;
        }

        .time-separator {
            display: flex;
            align-items: center;
            height: 40px;
            font-size: 2rem;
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

        sl-input {
            width: 130px;
        }

        sl-input::part(form-control-label) {
            display: block;
            text-align: center;
        }

        sl-input::part(input) {
            font-size: 1.8rem;
            text-align: center;
        }

        .error {
            color: var(--sl-color-red-400);
            text-align: center;
        }

        sl-button {
            width: 100%;
        }
    `;

    static get properties() {
        return {
            distance: {type: Number, reflectToAttribute: true, attribute: true },
            pr: {type: Number, reflectToAttribute: true, attribute: true },
            _error: { state: true },
        };
    }

    set distance(distance) {
        let oldDistance = this._distance;
        this._distance = distance;
        this.requestUpdate('distance', oldDistance);
    }
    
    get distance() { return this._distance; }

    set pr(pr) {
        let oldPr = this._pr;
        this._pr = pr;
        this.requestUpdate('pr', oldPr);
    }
    
    get pr() { return this._pr; }

    firstUpdated() {
        this._distanceGroup = this.shadowRoot.querySelector('#distance');
        this._minutesInput = this.shadowRoot.querySelector('#minutes-pr');
        this._secondsInput = this.shadowRoot.querySelector('#seconds-pr');
    }

    constructor() {
        super();
        this._distance = 0;
        this._pr = 0;
        this._error = '';
        this._saved = this._loadSaved();
    }

    _loadSaved() {
        const saved = { distance: '1600', minutes: '5', seconds: '29' };
        try {
            Object.assign(saved, JSON.parse(localStorage.getItem(STORAGE_KEY)));
        } catch {
            // Storage unavailable or corrupt; fall back to defaults.
        }
        if (!DISTANCES.includes(saved.distance)) {
            saved.distance = '1600';
        }
        return saved;
    }

    _onTimeInput(event) {
        this._error = '';
        // Two digits is a complete minutes value, so move on to seconds.
        if (event.target === this._minutesInput && event.target.value.length >= 2) {
            this._secondsInput.focus();
        }
    }

    _onTimeKeydown(event) {
        if (event.key !== 'Enter') {
            return;
        }
        if (event.target === this._minutesInput) {
            this._secondsInput.focus();
        } else {
            this._moveToRace();
        }
    }

    _moveToRace() {
        const distance = this._distanceGroup.value;
        const minutes = Number(this._minutesInput.value);
        const seconds = Number(this._secondsInput.value);

        if (!Number.isInteger(minutes) || !Number.isInteger(seconds) ||
            minutes < 0 || minutes >= 60 || seconds < 0 || seconds >= 60) {
            this._error = 'Enter minutes and seconds between 0 and 59.';
            return;
        }

        if (minutes === 0 && seconds === 0) {
            this._error = 'Enter a PR time greater than zero.';
            return;
        }

        this._error = '';
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify({
                distance,
                minutes: String(minutes),
                seconds: String(seconds),
            }));
        } catch {
            // Persisting the last choice is optional.
        }

        this.shadowRoot.host.style.display = "none";
        this.distance = distance;
        this.pr = this._calculatePRinMilliseconds(minutes, seconds);
        let event = new CustomEvent('distance-changed', {
            detail: { message: 'distance changed', distance: this.distance },
            bubbles: true,
            composed: true });
        this.dispatchEvent(event);
        event = new CustomEvent('pr-changed', {
            detail: { message: 'pr changed', pr: this.pr },
            bubbles: true,
            composed: true });
        this.dispatchEvent(event);
    }

    _calculatePRinMilliseconds(minutes, seconds) {
        return (minutes * 60 + seconds) * 1000;
    }

    render() {
        return html`
            <div class="root">
                <div class="content">
                    <svg class="logo" viewBox="48 116 416 300" role="img" aria-label="Will I PR?">
                        <rect x="78" y="146" width="356" height="220" rx="110" fill="none" stroke="var(--theme-color)" stroke-width="40"/>
                        <g fill="white" opacity="0.35">
                            <circle cx="357.8" cy="360.7" r="6"/><circle cx="388.4" cy="345.2" r="6"/><circle cx="412.7" cy="321" r="6"/><circle cx="428.4" cy="290.6" r="6"/><circle cx="434" cy="256.8" r="6"/><circle cx="428.9" cy="222.9" r="6"/><circle cx="413.6" cy="192.2" r="6"/><circle cx="389.7" cy="167.8" r="6"/>
                            <circle cx="359.4" cy="151.8" r="6"/><circle cx="325.6" cy="146" r="6"/><circle cx="291.2" cy="146" r="6"/><circle cx="256.8" cy="146" r="6"/><circle cx="222.4" cy="146" r="6"/><circle cx="188" cy="146" r="6"/><circle cx="154.2" cy="151.3" r="6"/><circle cx="123.6" cy="166.8" r="6"/>
                            <circle cx="99.3" cy="191" r="6"/><circle cx="83.6" cy="221.4" r="6"/><circle cx="78" cy="255.2" r="6"/><circle cx="83.1" cy="289.1" r="6"/><circle cx="98.4" cy="319.8" r="6"/><circle cx="122.3" cy="344.2" r="6"/><circle cx="152.6" cy="360.2" r="6"/>
                        </g>
                        <rect x="317" y="326" width="14" height="80" rx="7" fill="white"/>
                        <g fill="#22c55e" stroke="black" stroke-width="4">
                            <circle cx="289.6" cy="366" r="13"/>
                            <circle cx="255.2" cy="366" r="11" opacity="0.8"/>
                            <circle cx="220.8" cy="366" r="9" opacity="0.55"/>
                            <circle cx="186.4" cy="366" r="7" opacity="0.35"/>
                        </g>
                    </svg>
                    <div class="section">
                        <div class="pr-panel-title">Select Distance (m):</div>
                        <sl-radio-group id="distance" value="${this._saved.distance}">
                            ${DISTANCES.map(d => html`<sl-radio-button value="${d}">${d}</sl-radio-button>`)}
                        </sl-radio-group>
                    </div>
                    <div class="section">
                        <div class="pr-panel-title">What's your PR target?</div>
                        <div class="time-inputs">
                            <sl-input id="minutes-pr" label="Minutes" type="text" inputmode="numeric" pattern="[0-9]*" maxlength="2"
                                value="${this._saved.minutes}"
                                @sl-focus="${e => e.target.select()}"
                                @sl-input="${this._onTimeInput}"
                                @keydown="${this._onTimeKeydown}"></sl-input>
                            <span class="time-separator">:</span>
                            <sl-input id="seconds-pr" label="Seconds" type="text" inputmode="numeric" pattern="[0-9]*" maxlength="2"
                                value="${this._saved.seconds}"
                                @sl-focus="${e => e.target.select()}"
                                @sl-input="${this._onTimeInput}"
                                @keydown="${this._onTimeKeydown}"></sl-input>
                        </div>
                    </div>
                    ${this._error ? html`<div class="error" role="alert">${this._error}</div>` : ''}
                    <sl-button variant="primary" size="large" @click="${this._moveToRace}">Next</sl-button>
                </div>
            </div>
        `;
    }
}
customElements.define("setup-panel", SetupPanel);