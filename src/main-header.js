import { LitElement, html, css } from 'lit';

import '@shoelace-style/shoelace/dist/components/button/button.js';
import '@shoelace-style/shoelace/dist/components/icon-button/icon-button.js';

export class MainHeader extends LitElement {
static styles = css`
    :host {
        width: 100%;
        height: 100%;
        color: white;
    }

    *,
    *::after,
    *::before {
        margin: 0;
        padding: 0;
        box-sizing: inherit;
    }

    .root {
        background-color: var(--theme-color);
        font-size: 1.5rem;
        text-align: center;
        font-style: italic;
        display: flex;
        flex-direction: row;
        align-items: center;
        color: white;
    }

    .header {
        flex: 1;
        user-select: none;
        -webkit-user-select: none;
        -webkit-touch-callout: none;
        touch-action: manipulation;
        cursor: pointer;
        -webkit-tap-highlight-color: transparent;
    }

    sl-icon-button {
        color: white;
    }

    sl-icon-button::part(base):hover,
    sl-icon-button::part(base):focus {
        color: white;
    }

    sl-icon-button::part(base):active {
        color: white;
    }
`;

static get properties() {
    return { 
        isMainScreen: {type: Boolean, reflectToAttribute: true, attribute: true },
        settingsOpen: { type: Boolean }
    };
}

set isMainScreen(mainScreen) {
    let oldIsMainScreen = this._isMainScreen;
    this._isMainScreen = mainScreen;
    this.requestUpdate('isMainScreen', oldIsMainScreen);
}

get isMainScreen() { return this._isMainScreen; }

_backClicked() {
    // Back only closes the settings screen when it is open; it doesn't leave the race.
    const closingSettings = this.settingsOpen;
    this.dispatchEvent(new CustomEvent('back-clicked', { bubbles: true, composed: true }));
    if (!closingSettings) {
        this.isMainScreen = true;
    }
}

_settingsClicked() {
    this.dispatchEvent(new CustomEvent('settings-clicked', { bubbles: true, composed: true }));
}

// Seven quick taps on the title is the hidden switch.
_titleClicked() {
    const now = Date.now();
    this._taps = [...this._taps.filter(time => now - time < 3000), now];
    if (this._taps.length >= 7) {
        this._taps = [];
        this.dispatchEvent(new CustomEvent('easter-egg', { bubbles: true, composed: true }));
    }
}

firstUpdated() {}

_isMainScreen;

constructor() {
    super();
    this._isMainScreen = true;
    this.settingsOpen = false;
    this._taps = [];
}

render() {
    return html`
    <div class="root">
        <sl-icon-button name="arrow-left-square" label="Back" ?disabled=${this.isMainScreen && !this.settingsOpen}
            @click="${this._backClicked}"></sl-icon-button>
        <div class="header" @click="${this._titleClicked}">PR Chaser</div>
        <sl-icon-button name="gear" label="Settings" @click="${this._settingsClicked}"></sl-icon-button>
    </div>
    `;
}
}

customElements.define("main-header", MainHeader);