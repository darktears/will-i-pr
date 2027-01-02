import { LitElement, html, css } from 'lit';
import { Workbox, messageSW} from 'workbox-window';
import '@shoelace-style/shoelace/dist/themes/dark.css';
import '@shoelace-style/shoelace/dist/components/card/card.js';
import '@shoelace-style/shoelace/dist/components/icon/icon.js';
import '@shoelace-style/shoelace/dist/components/alert/alert.js';
import '@shoelace-style/shoelace/dist/components/button/button.js';
import '@shoelace-style/shoelace/dist/components/switch/switch.js';
import './setup-panel.js';
import './race-panel.js';
import './main-header.js';
import './settings-panel.js';
import './rotate-box.js';
import { loadSettings, saveSettings, applyAppearance } from './settings.js';
import { setBasePath } from '@shoelace-style/shoelace/dist/utilities/base-path.js';
setBasePath('/will-i-pr/');
applyAppearance(loadSettings());

export class MainApplication extends LitElement {
  static styles = css`
    :host {
      width: 100vw;
      height: 100vh;
      height: 100dvh;
      display: flex;
      flex-direction: column;
      color: white;
      background-color: var(--app-bg);
    }

    *,
    *::after,
    *::before {
      margin: 0;
      padding: 0;
      box-sizing: inherit;
    }

    .alert-sw {
      position: absolute;
      bottom: 3vh;
      right: 1vw;
      z-index: 5;
    }

    .text-sw {
      padding-bottom: 10px;
    }

    .reload {
      margin-left: 5px;
    }

    main-header {
      flex: none;
      height: auto;
    }

    /* The screens take whatever height is left under the header. */
    setup-panel,
    race-panel {
      flex: 1 1 0;
      min-height: 0;
      height: auto;
    }
  `;

  _swAlert;
  _wb;
  _wbRegistration = undefined;
  _mainHeader;
  _setupPanel;
  _racePanel;

  static get properties() {
    return { viewportWidth: { type: String}, viewportHeight: { type: String} };
  }

  firstUpdated() {
    this._swAlert = this.shadowRoot.querySelector('#sw-alert');
    // Check that service workers are supported
    if ('serviceWorker' in navigator) {
      // Use the window load event to keep the page load performant
      window.addEventListener('load', async () => {
        this._wb = new Workbox('./sw.js');
        this._wb.addEventListener('waiting', () => this._showSWAlert());
        this._wb.addEventListener('externalwaiting', () => this._showSWAlert());
        this._wbRegistration = await this._wb.register();
      });
    }

    this._setupPanel = this.shadowRoot.querySelector('setup-panel');
    this._racePanel = this.shadowRoot.querySelector('race-panel');
    this._mainHeader = this.shadowRoot.querySelector('main-header');
  }

  constructor() {
    super();
  }

  _showSWAlert() {
    this._swAlert.show();
  }

  _reloadSW() {
    this._wb.addEventListener('controlling', () => {
      window.location.reload();
      this._wbRegistration = undefined;
    });
    // Send a message to the waiting service worker instructing
    // it to skip waiting, which will trigger the `controlling`
    // event listener above.
    if (this._wbRegistration && this._wbRegistration.waiting) {
      messageSW(this._wbRegistration.waiting, {type: 'SKIP_WAITING'})
    }
  }

  _distanceChanged(event) {
    this._racePanel.style.display = '';
    this._racePanel.distance = event.detail.distance;
    this._mainHeader.isMainScreen = false;
  }

  _prChanged(event) {
    this._racePanel.pr = event.detail.pr;
  }

  _backClicked() {
    const settingsPanel = this.shadowRoot.querySelector('settings-panel');
    if (settingsPanel.open) {
      settingsPanel.open = false;
      this._mainHeader.settingsOpen = false;
      return;
    }
    this._setupPanel.style.display = "block";
    this._racePanel.resetRace();
    this._racePanel.style.display = 'none';
  }

  _openSettings() {
    const settingsPanel = this.shadowRoot.querySelector('settings-panel');
    // Leave the header visible above the settings screen.
    settingsPanel.style.setProperty('--top', `${this._mainHeader.getBoundingClientRect().bottom}px`);
    settingsPanel.open = true;
    this._mainHeader.settingsOpen = true;
  }

  _settingsClosed() {
    this._mainHeader.settingsOpen = false;
  }

  _unitsChanged(event) {
    this._racePanel.units = event.detail.units;
  }

  _projectionChanged(event) {
    this._racePanel.projection = event.detail.projection;
  }

  _easterEgg() {
    const settings = loadSettings();
    const oz = !settings.oz;
    saveSettings({ oz });
    applyAppearance({ ...settings, oz });
    this._racePanel.oz = oz;
    this._showToast(oz ? "We're not in Kansas anymore." : "There's no place like home.");
  }

  _ozOff() {
    this._racePanel.oz = false;
    this._showToast("There's no place like home.");
  }

  _showToast(message) {
    const alert = document.createElement('sl-alert');
    alert.variant = 'success';
    alert.closable = true;
    alert.duration = 3000;
    alert.textContent = message;
    document.body.append(alert);
    alert.toast();
  }

  render() {
    return html`
      <main-header @back-clicked="${this._backClicked}" @settings-clicked="${this._openSettings}" @easter-egg="${this._easterEgg}"></main-header>
      <rotate-box id="fullscreen-rotate"></rotate-box>
      <setup-panel @distance-changed="${this._distanceChanged}" @pr-changed="${this._prChanged}"></setup-panel>
      <race-panel style="display: none"></race-panel>
      <settings-panel @units-changed="${this._unitsChanged}" @projection-changed="${this._projectionChanged}" @oz-off="${this._ozOff}" @settings-closed="${this._settingsClosed}"></settings-panel>
      <div class="alert-sw">
        <sl-alert id="sw-alert" variant="primary" closable duration="10000">
          <sl-icon slot="icon" name="info-circle"></sl-icon>
          <div class="text-sw">
            <strong>A newer version of the application is available</strong>
          </div>
          Please reload to update: 
          <sl-button class="reload" size="small" @click="${this._reloadSW}">Reload</sl-button>
        </sl-alert>
      </div>
    `;
  }
}

customElements.define("main-application", MainApplication);