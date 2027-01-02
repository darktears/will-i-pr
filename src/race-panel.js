import { LitElement, html, css, svg } from 'lit';
import { unsafeSVG } from 'lit/directives/unsafe-svg.js';
import { LOGO_VIEWBOX, logoShapes } from './logo.js';
import { UNITS, loadSettings, resolveColor } from './settings.js';

import '@shoelace-style/shoelace/dist/components/button/button.js';
import '@shoelace-style/shoelace/dist/components/icon/icon.js';
import '@shoelace-style/shoelace/dist/components/icon-button/icon-button.js';

// Inner edge of the innermost lane in the track SVG's coordinate space.
const RAIL = { x: 36, y: 36, width: 288, height: 138 };
const LIGHT_COUNT = 60;
const LIGHT_TRAIL = 6;

// Point on the rail, starting at the finish line (end of the home straight) and running counter-clockwise.
function railPoint(fraction) {
    const r = RAIL.height / 2;
    const cy = RAIL.y + r;
    const xl = RAIL.x + r;
    const xr = RAIL.x + RAIL.width - r;
    const straight = xr - xl;
    const arc = Math.PI * r;
    let d = (((fraction % 1) + 1) % 1) * (2 * straight + 2 * arc);
    if (d < arc) {
        const a = Math.PI / 2 - d / r;
        return { x: xr + r * Math.cos(a), y: cy + r * Math.sin(a) };
    }
    d -= arc;
    if (d < straight) {
        return { x: xr - d, y: cy - r };
    }
    d -= straight;
    if (d < arc) {
        const a = -Math.PI / 2 - d / r;
        return { x: xl + r * Math.cos(a), y: cy + r * Math.sin(a) };
    }
    d -= arc;
    return { x: xl + d, y: cy + r };
}

const LIGHT_POINTS = Array.from({ length: LIGHT_COUNT }, (_, i) => railPoint(i / LIGHT_COUNT));

export class RacePanel extends LitElement {
    static styles = css`
        :host {
            width: 100%;
            height: 100%;
            z-index: 2;
        }

        .root {
            --gap: clamp(6px, 1.4vh, 14px);
            width: 100vw;
            height: 100%;
            display: flex;
            flex-direction: column;
        }

        .header {
            width: 100vw;
            font-size: 1.3rem;
            display: flex;
            flex-direction: column;
            justify-content: center;
            align-items: center;
            gap: 4px;
            margin-top: var(--gap);
        }

        .split {
            display: flex;
            flex-direction: column;
            align-items: center;
            padding: 4px 2px;
            border: solid 1px var(--state-color);
            border-radius: 12px;
            background: color-mix(in srgb, var(--state-color) 20%, transparent);
            font-size: 0.8rem;
        }

        .split-lap {
            opacity: 0.7;
        }

        .split-time {
            font-size: 1rem;
            font-weight: bold;
        }

        .split-delta {
            color: var(--state-color-light);
        }

        .splits {
            flex: 1;
            box-sizing: border-box;
            width: 100vw;
            border-top: solid 2px white;
            padding-left: 5px;
            padding-right: 5px;
            overflow-x: hidden;
            overflow-y: auto;
        }

        .timer {
            width: 100%;
            font-size: 2.5rem;
            display: flex;
            flex-direction: column;
            justify-content: center;
            align-items: center;
            margin-top: var(--gap);
        }

        .track {
            position: relative;
            width: min(94vw, 340px);
            aspect-ratio: 360 / 210;
        }

        .track svg {
            display: block;
            width: 100%;
            height: 100%;
        }

        .lane {
            fill: none;
            stroke: var(--theme-color);
            stroke-width: 2;
        }

        .lane.surface {
            fill: color-mix(in srgb, var(--theme-color) 30%, transparent);
            stroke-width: 3;
        }

        .lane.infield {
            fill: var(--app-bg);
        }

        /* Hidden Wizard of Oz theme: yellow bricks, an emerald infield and ruby lights. */
        .track.oz .lane {
            stroke: #8a6500;
        }

        .track.oz .lane.surface {
            fill: url(#bricks);
        }

        .track.oz .lane.infield {
            fill: color-mix(in srgb, var(--theme-color) 55%, black);
        }

        .track.oz .light {
            fill: #e11d48;
        }

        .finish-line {
            fill: white;
        }

        .light {
            fill: #22c55e;
        }

        .track-content {
            position: absolute;
            inset: 0;
            display: flex;
            flex-direction: column;
            justify-content: center;
            align-items: center;
        }

        #elapsedTimer {
            font-size: min(2.2rem, 8.5vw);
        }

        .lap-count {
            font-size: 1rem;
            color: var(--theme-color-light);
        }

        .timer-buttons {
            display: flex;
            flex-direction: row;
            justify-content: center;
            align-items: center;
            margin-top: var(--gap);
            width: 100%;
            font-size: 1.9rem;
        }

        /* Quick repeated taps on the buttons must not zoom or select on iOS. */
        .timer-buttons sl-icon-button::part(base) {
            touch-action: manipulation;
            -webkit-user-select: none;
            user-select: none;
            -webkit-touch-callout: none;
        }

        #startButton {
            touch-action: manipulation;
            background-color: var(--theme-color);
            border: solid 1px var(--theme-color-light);
            color: white;
            border-radius: 10px;
            width: 50%;
            display: flex;
            flex-direction: row;
            justify-content: center;
            align-items: center;
        }

        #lapButton {
            touch-action: manipulation;
            background-color: var(--sl-color-neutral-300);
            border: solid 1px var(--theme-color);
            color: white;
            border-radius: 10px;
            width: 25%;
            display: flex;
            flex-direction: row;
            justify-content: center;
            align-items: center;
            margin-left: 10px;
            margin-right: 5px;
        }

        #resetButton {
            touch-action: manipulation;
            background-color: var(--sl-color-red-500);
            border: solid 1px var(--sl-color-red-200);
            color: white;
            border-radius: 10px;
            width: 25%;
            display: flex;
            flex-direction: row;
            justify-content: center;
            align-items: center;
            margin-right: 10px;
            margin-left: 5px;
        }

        .timer-buttons sl-icon-button::part(base):hover,
        .timer-buttons sl-icon-button::part(base):focus {
            color: white;
        }

        .timer-buttons sl-icon-button::part(base):active {
            color: white;
        }

        .projected-time {
            width: 100%;
            box-sizing: border-box;
            padding: 6px 20px 0;
            display: flex;
            flex-direction: column;
            border-top: solid 2px white;
            margin-top: var(--gap);
            margin-bottom: var(--gap);
        }

        .ahead {
            --state-color: #069a17;
            --state-color-light: var(--sl-color-green-400);
        }

        .behind {
            --state-color: #c42b2b;
            --state-color-light: var(--sl-color-red-400);
        }

        .scoreboard {
            display: flex;
            justify-content: space-between;
        }

        .score {
            flex: 1;
            display: flex;
            flex-direction: column;
            align-items: center;
        }

        .caption {
            color: #9ca3af;
            font-size: 0.8rem;
            text-transform: uppercase;
            letter-spacing: 0.05em;
        }

        .value {
            font-size: 1.55rem;
            font-weight: bold;
            line-height: 1.1;
        }

        .score.ahead .value,
        .score.behind .value {
            color: var(--state-color-light);
        }

        .laps {
            display: grid;
            grid-template-columns: repeat(var(--laps), 1fr);
            margin-top: 10px;
        }

        .lap {
            position: relative;
            display: flex;
            flex-direction: column;
            align-items: center;
            gap: 4px;
        }

        /* Joins the lap dots; 20px is the number row, the gap and half a dot. */
        .lap::before {
            content: '';
            position: absolute;
            left: 0;
            right: 0;
            top: 26px;
            height: 2px;
            background: #3f3f46;
        }

        .lap-number {
            height: 16px;
            color: #9ca3af;
            font-size: 0.75rem;
            line-height: 16px;
        }

        .lap-dot {
            position: relative;
            width: 14px;
            height: 14px;
            box-sizing: border-box;
            border-radius: 50%;
            background: var(--state-color);
        }

        .lap.upcoming .lap-dot {
            background: var(--app-bg);
            border: solid 2px #52525b;
        }

        .lap.current .lap-dot {
            border-color: var(--theme-color-light);
        }

        .lap.finish .lap-dot {
            box-shadow: 0 0 0 2px white;
        }

        .lap-delta {
            min-height: 1.2em;
            color: var(--state-color-light);
            font-size: 0.95rem;
            font-weight: bold;
        }

        .lap.upcoming .lap-delta {
            color: #9ca3af;
            font-weight: normal;
            font-style: italic;
        }

        .projected-pace {
            color: var(--theme-color-light);
            font-size: 1.1rem;
        }

        .split-header {
            font-size: 1.5rem;
            margin-top: 10px;
            margin-bottom: 10px;
        }

        .split-list {
            width: 100%;
            display: grid;
            grid-template-columns: repeat(auto-fill, minmax(78px, 1fr));
            gap: 6px;
            padding-bottom: 6px;
        }

        .results {
            position: fixed;
            inset: 0;
            z-index: 20;
            overflow-y: auto;
            box-sizing: border-box;
            padding: 16px;
            background: var(--app-bg);
            display: flex;
            justify-content: center;
        }

        .results-card {
            width: 100%;
            max-width: 420px;
            display: flex;
            flex-direction: column;
            align-items: center;
            gap: 6px;
        }

        .results-logo {
            width: 180px;
        }

        .results-distance {
            color: #9ca3af;
            font-size: 1.1rem;
        }

        .results-time {
            font-size: 3.4rem;
            font-weight: bold;
            line-height: 1.1;
        }

        .results-verdict {
            color: var(--state-color-light);
            font-size: 1.2rem;
            margin-bottom: 10px;
        }

        .results-table {
            width: 100%;
            display: flex;
            flex-direction: column;
            gap: 6px;
        }

        .results-row {
            display: grid;
            grid-template-columns: 3.2rem 1fr 1fr 1fr;
            align-items: center;
            text-align: center;
            padding: 8px 4px;
            border-radius: 10px;
            font-size: 0.95rem;
        }

        .results-row.ahead,
        .results-row.behind {
            border: solid 1px var(--state-color);
            background: color-mix(in srgb, var(--state-color) 20%, transparent);
        }

        .results-row.ahead span:last-child,
        .results-row.behind span:last-child {
            color: var(--state-color-light);
        }

        .results-head {
            color: #9ca3af;
            font-size: 0.8rem;
            padding-top: 0;
            padding-bottom: 0;
        }

        .results-total {
            font-weight: bold;
            margin-top: 6px;
        }

        .results-actions {
            position: sticky;
            bottom: 0;
            width: 100%;
            display: flex;
            gap: 12px;
            padding: 12px 0;
            background: var(--app-bg);
        }

        .results-actions sl-button {
            flex: 1;
        }

        .results-actions sl-button[variant="primary"]::part(base) {
            background-color: var(--theme-color);
            border-color: var(--theme-color);
            color: white;
        }

        /* Short screens (or a browser toolbar) get a tighter track and scoreboard so 8 laps of splits still fit. */
        @media (max-height: 740px) {
            .root {
                --gap: 6px;
            }

            .header {
                font-size: 1.15rem;
            }

            .track {
                width: min(94vw, 280px);
            }

            #elapsedTimer {
                font-size: min(1.9rem, 7.5vw);
            }

            .timer-buttons {
                font-size: 1.6rem;
            }

            .value {
                font-size: 1.3rem;
            }

            .laps {
                margin-top: 6px;
            }
        }
    `;

    static get properties() {
        return { 
            distance: {type: Number, reflectToAttribute: true, attribute: true },
            pr: {type: Number, reflectToAttribute: true, attribute: true },
            splits: {type: Array, reflectToAttribute: false, attribute: true },
            units: { type: String },
            projection: { type: String },
            oz: { type: Boolean },
            _projectedFinish: { state: true },
            _finished: { state: true }
        };
    }

    set distance(distance) {
        let oldDistance = this._distance;
        this._distance = distance;
        this._calculateNumberOfLaps();
        this.requestUpdate('distance', oldDistance);
    }
    
    get distance() { return this._distance; }

    set pr(pr) {
        let oldPr = this._pr;
        this._pr = pr;
        this.requestUpdate('pr', oldPr);
    }
    
    get pr() { return this._pr; }

    set splits(splits) {
        let oldSplits = this._splits;
        this._splits = splits;
        this.requestUpdate('splits', oldSplits);
    }
    
    get splits() { return this._splits; }

    firstUpdated() {
        this._elapsedTimer = this.shadowRoot.querySelector('#elapsedTimer');
        this._startButton = this.shadowRoot.querySelector('#startButton');
        this._resetButton = this.shadowRoot.querySelector('#resetButton');
        this._lapButton = this.shadowRoot.querySelector('#lapButton');
        this._lights = [...this.shadowRoot.querySelectorAll('.light')];
    }

    willUpdate(changed) {
        // Re-project right away when the setting changes during a race.
        if (changed.has('projection') && this._splits.length > 0) {
            this._calculateProjectedFinishTime();
        }
    }

    updated() {
        this._updatePacingLights();
    }

    _distance;
    _pr;
    _numberOfLapsLeft;
    _timer;
    _elapsedTimer;
    _startButton;
    _resetButton;
    _lapButton;
    _splits = [];
    _elapsedTime;
    _startedAt = 0;
    _wakeLock;

    constructor() {
        super();
        this._distance = 0;
        this._pr = 0;
        this._numberOfLapsLeft = 0;
        this._timer = null;
        this._elapsedTime = 0;
        this._wakeLock = null;
        this._projectedFinish = null;
        this._finished = false;
        const settings = loadSettings();
        this.units = settings.units;
        this.projection = settings.projection;
        this.oz = document.documentElement.classList.contains('oz');
    }

    _calculateNumberOfLaps() {
        // 1500m and 3000m start on a partial first lap, so the remainder counts as a lap.
        this._numberOfLapsLeft = Math.ceil(this.distance / 400);
    }

    async _startRace() {
        if (this._timer != null) {
            this._syncElapsedTime();
            this._updatePacingLights();
            clearInterval(this._timer);
            this._timer = null;
            this._startButton.name = "play-circle";
            this._startButton.label = "start";
            this._lapButton.disabled = true;
            if (this._wakeLock) {
                this._wakeLock.release().then(() => {
                    this._wakeLock = null;
                });
            }
            return;
        }
        this._startedAt = performance.now() - this._elapsedTime;
        this._timer = setInterval(() => this._updateTimerDisplay(), 10);
        this._startButton.name = "pause-circle";
        this._startButton.label = "pause";
        this._resetButton.disabled = false;
        this._lapButton.disabled = false;
        if ("wakeLock" in navigator) {
            if (this._wakeLock === null) {
                try {
                    this._wakeLock = await navigator.wakeLock.request("screen");
                } catch (err) {
                    console.log("Error while trying to request Wake Lock : " + err);
                }
            }
        }
    }

    resetRace() {
        clearInterval(this._timer);
        this._timer = null;
        this._elapsedTime = 0;
        this._updatePacingLights();
        this.splits = [];
        this._calculateNumberOfLaps();
        this._elapsedTimer.innerHTML = ` 00 : 00 : 00`;
        this._lapButton.disabled = true;
        this._projectedFinish = null;
        this._finished = false;
        this._startButton.name = "play-circle";
        this._startButton.label = "start";
        if (this._wakeLock) {
            this._wakeLock.release().then(() => {
                this._wakeLock = null;
            });
        }
    }

    // Derive elapsed time from the clock; interval ticks drift and get throttled.
    _syncElapsedTime() {
        this._elapsedTime = Math.round(performance.now() - this._startedAt);
    }

    _updateTimerDisplay() {
        this._syncElapsedTime();
        this._elapsedTimer.innerHTML = this._formatTime(this._elapsedTime);
        this._updatePacingLights();
    }

    // Lights on the rail chase a runner holding the PR pace, like a wavelight system.
    _updatePacingLights() {
        if (!this._lights) {
            return;
        }
        const raceMeters = Number(this.distance);
        const covered = this.pr > 0 ? Math.min(this._elapsedTime / this.pr, 1) * raceMeters : 0;
        // The finish line is where laps are taken, so a partial first lap starts past it.
        const startFraction = 1 - (raceMeters % 400) / 400;
        const head = (startFraction + covered / 400) * LIGHT_COUNT;
        this._lights.forEach((light, i) => {
            let behind = (((head - i) % LIGHT_COUNT) + LIGHT_COUNT) % LIGHT_COUNT;
            if (behind > LIGHT_COUNT / 2) {
                behind -= LIGHT_COUNT;
            }
            const level = behind < 0 ? Math.max(0, 1 + behind) : Math.max(0, 1 - behind / LIGHT_TRAIL);
            light.setAttribute('opacity', 0.18 + 0.82 * level);
            light.setAttribute('r', 1.8 + 1.6 * level);
        });
    }

    _lap() {
        this._syncElapsedTime();
        const elapsedAtLastLap = this._splits.reduce((sum, split) => sum + split, 0);
        this.splits = [...this._splits, this._elapsedTime - elapsedAtLastLap];
        this._numberOfLapsLeft--;
        this._calculateProjectedFinishTime();
        if (this._numberOfLapsLeft === 0) {
            this._lapButton.disabled = true;
            this._startRace();
            this._finished = true;
        } 
    }

    // Pace assumed for the laps still to run, as a 400m lap time.
    _lapEstimate() {
        // Compare laps as 400m times; the first lap of a 1500m/3000m race is shorter.
        const lapTimes = this._splits.map((time, i) => time * 400 / this._splitMeters(i));
        // With a single lap done, the last two laps fall back to that one lap.
        const recent = lapTimes.slice(this.projection === 'last2' ? -2 : -1);
        return recent.reduce((sum, time) => sum + time, 0) / recent.length;
    }

    _calculateProjectedFinishTime() {
        const elapsedAtLastLap = this._splits.reduce((sum, time) => sum + time, 0);
        this._projectedFinish = elapsedAtLastLap + this._lapEstimate() * this._numberOfLapsLeft;
    }

    _formatShortTime(time) {
        const m = Math.floor(time / 60000);
        const s = Math.floor((time % 60000) / 1000);
        const cs = Math.floor((time % 1000) / 10);
        const pad = n => String(n).padStart(2, '0');
        return `${m}:${pad(s)}.${pad(cs)}`;
    }

    _signedSeconds(delta) {
        const seconds = Math.abs(delta) / 1000;
        const sign = delta === 0 ? '' : delta < 0 ? '-' : '+';
        if (seconds >= 60) {
            return `${sign}${Math.floor(seconds / 60)}:${String(Math.floor(seconds % 60)).padStart(2, '0')}`;
        }
        return `${sign}${seconds.toFixed(1)}`;
    }

    // Time ahead (negative) or behind the PR pace at the end of each lap; laps still to run use the projected pace.
    _lapMarks() {
        const distance = Number(this.distance);
        const totalLaps = Math.ceil(distance / 400);
        const done = this._splits.length;
        const estimate = done > 0 ? this._lapEstimate() : null;
        let meters = 0;
        let time = 0;
        return Array.from({ length: totalLaps }, (_, i) => {
            meters += this._splitMeters(i);
            if (i < done) {
                time += this._splits[i];
            } else if (estimate !== null) {
                time += estimate * this._splitMeters(i) / 400;
            }
            const known = i < done || estimate !== null;
            return { lap: i + 1, done: i < done, delta: known ? time - this.pr * meters / distance : null };
        });
    }

    _renderTimeline() {
        const finish = this._projectedFinish;
        const delta = finish === null ? 0 : finish - this.pr;
        const state = finish === null ? '' : delta <= 0 ? 'ahead' : 'behind';
        const marks = this._lapMarks();
        const current = this._splits.length;
        return html`
            <div class="scoreboard">
                <div class="score">
                    <span class="caption">PR</span>
                    <span class="value">${this._formatShortTime(this.pr)}</span>
                </div>
                <div class="score">
                    <span class="caption">Projected</span>
                    <span class="value">${finish === null ? '--' : this._formatShortTime(finish)}</span>
                </div>
                <div class="score ${state}">
                    <span class="caption">${delta <= 0 ? 'Ahead' : 'Behind'}</span>
                    <span class="value">${finish === null ? '--' : this._formatShortTime(Math.abs(delta))}</span>
                </div>
            </div>
            <div class="laps" style="--laps: ${marks.length}">
                ${marks.map((mark, i) => html`
                    <div class="lap ${mark.done ? (mark.delta <= 0 ? 'ahead' : 'behind') : 'upcoming'} ${i === current ? 'current' : ''} ${i === marks.length - 1 ? 'finish' : ''}">
                        <div class="lap-number">${mark.lap}</div>
                        <div class="lap-dot"></div>
                        <div class="lap-delta">${mark.delta === null ? '' : this._signedSeconds(mark.delta)}</div>
                    </div>
                `)}
            </div>
        `;
    }

    _formatPace(paceMinutes, unit) {
        // Round to whole seconds first so 4:59.6 becomes 5:00 rather than 4:60.
        const totalSeconds = Math.round(paceMinutes * 60);
        const minutes = Math.floor(totalSeconds / 60);
        const seconds = totalSeconds % 60;
        return `${minutes}:${seconds < 10 ? '0' : ''}${seconds} ${unit}`;
    }

    // Meters covered by a split; 1500m and 3000m start on a partial first lap.
    _splitMeters(splitIndex) {
        if (splitIndex === 0) {
            if (this._distance === '1500') return 300;
            if (this._distance === '3000') return 200;
        }
        return 400;
    }

    _computePace(splitIndex) {
        const unit = UNITS[this.units];
        const distanceInUnits = this._splitMeters(splitIndex) / unit.meters;
        // Convert milliseconds to minutes
        const timeMin = this._splits[splitIndex] / (1000 * 60);

        return this._formatPace(timeMin / distanceInUnits, unit.short);
    }

    _renderSplit(time, index) {
        // Ahead or behind the time that holding the PR pace would give over this split.
        const target = this.pr * this._splitMeters(index) / Number(this.distance);
        const delta = time - target;
        const state = delta <= 0 ? 'ahead' : 'behind';
        return html`
            <div class="split ${state}">
                <div class="split-lap">${index + 1}</div>
                <div class="split-time">${this._formatShortTime(time)}</div>
                <div>${this._computePace(index)}</div>
                <div class="split-delta">${this._signedTime(delta)}</div>
            </div>
        `;
    }

    _signedTime(delta) {
        return `${delta === 0 ? '' : delta < 0 ? '-' : '+'}${this._formatShortTime(Math.abs(delta))}`;
    }

    _resultSummary() {
        const distance = Number(this.distance);
        const total = this._splits.reduce((sum, split) => sum + split, 0);
        const rows = this._splits.map((time, i) => ({
            lap: i + 1,
            time,
            pace: this._computePace(i),
            // Ahead or behind holding the PR pace over this split.
            delta: time - this.pr * this._splitMeters(i) / distance,
        }));
        const unit = UNITS[this.units];
        const totalPace = this._formatPace(total / 60000 / (distance / unit.meters), unit.short);
        return { distance, total, totalPace, delta: total - this.pr, rows };
    }

    _verdict(summary) {
        if (summary.delta < 0) {
            return `New PR! ${this._formatShortTime(-summary.delta)} faster`;
        }
        return summary.delta === 0 ? 'Matched your PR' : `${this._formatShortTime(summary.delta)} behind PR`;
    }

    _closeResults() {
        this._finished = false;
    }

    _renderResults() {
        const summary = this._resultSummary();
        const state = summary.delta <= 0 ? 'ahead' : 'behind';
        return html`
            <div class="results">
                <div class="results-card">
                    <svg class="results-logo" viewBox="${LOGO_VIEWBOX}" aria-hidden="true">${unsafeSVG(logoShapes())}</svg>
                    <div class="results-distance">${summary.distance} m</div>
                    <div class="results-time">${this._formatShortTime(summary.total)}</div>
                    <div class="results-verdict ${state}">${this._verdict(summary)}</div>
                    <div class="results-table">
                        <div class="results-row results-head"><span>Lap</span><span>Split</span><span>Pace</span><span>+/-</span></div>
                        ${summary.rows.map(row => html`
                            <div class="results-row ${row.delta <= 0 ? 'ahead' : 'behind'}">
                                <span>${row.lap}</span><span>${this._formatShortTime(row.time)}</span><span>${row.pace}</span><span>${this._signedTime(row.delta)}</span>
                            </div>
                        `)}
                        <div class="results-row results-total ${state}">
                            <span>Total</span><span>${this._formatShortTime(summary.total)}</span><span>${summary.totalPace}</span><span>${this._signedTime(summary.delta)}</span>
                        </div>
                    </div>
                    <div class="results-actions">
                        <sl-button variant="primary" size="large" @click="${this._share}">Share</sl-button>
                        <sl-button size="large" @click="${this._closeResults}">Close</sl-button>
                    </div>
                </div>
            </div>
        `;
    }

    async _share() {
        const summary = this._resultSummary();
        const blob = await this._renderShareImage(summary);
        const fileName = `pr-chaser-${summary.distance}m.png`;
        const file = new File([blob], fileName, { type: 'image/png' });
        if (navigator.canShare && navigator.canShare({ files: [file] })) {
            try {
                await navigator.share({
                    files: [file],
                    title: 'PR Chaser',
                    text: `${summary.distance} m in ${this._formatShortTime(summary.total)} - ${this._verdict(summary)}`,
                });
            } catch (err) {
                if (err.name !== 'AbortError') {
                    this._download(blob, fileName);
                }
            }
            return;
        }
        this._download(blob, fileName);
    }

    _download(blob, fileName) {
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = fileName;
        link.click();
        URL.revokeObjectURL(url);
    }

    _loadImage(src) {
        return new Promise((resolve, reject) => {
            const image = new Image();
            image.onload = () => resolve(image);
            image.onerror = reject;
            image.src = src;
        });
    }

    // Draws the results as a portrait image for sharing.
    async _renderShareImage(summary) {
        const WIDTH = 1080;
        const ROW = 84;
        const TABLE_TOP = 830;
        const height = TABLE_TOP + (summary.rows.length + 1) * ROW + 190;
        const canvas = document.createElement('canvas');
        canvas.width = WIDTH;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        const font = (size, weight = 'normal') => `${weight} ${size}px Roboto, system-ui, sans-serif`;
        await document.fonts.ready;

        ctx.fillStyle = resolveColor('var(--app-bg)');
        ctx.fillRect(0, 0, WIDTH, height);

        const accent = resolveColor('var(--theme-color)');
        const accentLight = resolveColor('var(--theme-color-light)');
        const logoSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${LOGO_VIEWBOX}" width="416" height="300">${logoShapes(accent, true, accentLight)}</svg>`;
        const logo = await this._loadImage(`data:image/svg+xml;charset=utf-8,${encodeURIComponent(logoSvg)}`);
        ctx.drawImage(logo, (WIDTH - 520) / 2, 40, 520, 375);

        const aheadLight = '#4ade80';
        const behindLight = '#f87171';
        const lightFor = delta => (delta <= 0 ? aheadLight : behindLight);
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = '#9ca3af';
        ctx.font = font(48);
        ctx.fillText(`${summary.distance} m`, WIDTH / 2, 470);
        ctx.fillStyle = '#fff';
        ctx.font = font(180, 'bold');
        ctx.fillText(this._formatShortTime(summary.total), WIDTH / 2, 600);
        ctx.fillStyle = lightFor(summary.delta);
        ctx.font = font(56);
        ctx.fillText(this._verdict(summary), WIDTH / 2, 720);

        const columns = [110, 340, 650, 915];
        ctx.fillStyle = '#9ca3af';
        ctx.font = font(34);
        ['Lap', 'Split', 'Pace', '+/-'].forEach((label, i) => ctx.fillText(label, columns[i], TABLE_TOP - 40));

        const drawRow = (y, cells, delta, bold) => {
            const ahead = delta <= 0;
            ctx.beginPath();
            if (ctx.roundRect) {
                ctx.roundRect(40, y, WIDTH - 80, ROW - 12, 20);
            } else {
                ctx.rect(40, y, WIDTH - 80, ROW - 12);
            }
            ctx.fillStyle = ahead ? 'rgba(6, 154, 23, 0.22)' : 'rgba(196, 43, 43, 0.22)';
            ctx.fill();
            ctx.lineWidth = 2;
            ctx.strokeStyle = ahead ? '#069a17' : '#c42b2b';
            ctx.stroke();
            cells.forEach((cell, i) => {
                ctx.fillStyle = i === 3 ? lightFor(delta) : '#fff';
                ctx.font = font(i === 1 ? 40 : 36, bold || i === 1 ? 'bold' : 'normal');
                ctx.fillText(cell, columns[i], y + (ROW - 12) / 2);
            });
        };

        summary.rows.forEach((row, i) => {
            drawRow(TABLE_TOP + i * ROW, [String(row.lap), this._formatShortTime(row.time), row.pace, this._signedTime(row.delta)], row.delta, false);
        });
        const totalY = TABLE_TOP + summary.rows.length * ROW + 10;
        ctx.fillStyle = '#fff';
        ctx.fillRect(40, totalY - 14, WIDTH - 80, 3);
        drawRow(totalY, ['Total', this._formatShortTime(summary.total), summary.totalPace, this._signedTime(summary.delta)], summary.delta, true);

        ctx.fillStyle = accentLight;
        ctx.font = font(48, 'bold');
        ctx.fillText('PR Chaser', WIDTH / 2, height - 80);

        return new Promise(resolve => canvas.toBlob(resolve, 'image/png'));
    }

    _computePaceFromDistance(distance, time) {
        const unit = UNITS[this.units];
        if (distance === 0 || time === 0) {
            return `00:00 ${unit.long}`;
        }
        const distanceInUnits = Number(distance) / unit.meters;
        // Convert milliseconds to minutes
        const timeMin = time / (1000 * 60);

        return this._formatPace(timeMin / distanceInUnits, unit.long);
    }

    _lapLabel() {
        const totalLaps = Math.ceil(Number(this.distance) / 400);
        if (totalLaps === 0) {
            return '';
        }
        return this.splits.length >= totalLaps ? 'Finished' : `Lap ${this.splits.length + 1} / ${totalLaps}`;
    }

    _formatTime(time) {
        const pad = n => String(n).padStart(2, '0');
        const m = Math.floor(time / 60000);
        const s = Math.floor((time % 60000) / 1000);
        const cs = Math.floor((time % 1000) / 10);
        return `${pad(m)} : ${pad(s)} : ${pad(cs)}`;
    }

    render() {
        return html`
            <div class="root">
                <div class="header">
                    Distance: ${this.distance}
                    <div class="projected-pace">Pace to PR: ${this._computePaceFromDistance(this.distance, this.pr)}</div>
                </div>
                <div class="timer">
                    <div class="track ${this.oz ? 'oz' : ''}">
                        <svg viewBox="0 0 360 210" aria-hidden="true">
                            <defs>
                                <pattern id="bricks" width="30" height="16" patternUnits="userSpaceOnUse">
                                    <rect width="30" height="16" fill="#f5c518"/>
                                    <rect x="1" y="1" width="13" height="6" fill="#ffe066" opacity="0.55"/>
                                    <rect x="16" y="9" width="13" height="6" fill="#ffe066" opacity="0.35"/>
                                    <path d="M0 .5H30M0 8.5H30M15 0V8M0 8V16" stroke="#a87b00" stroke-width="1.2" fill="none"/>
                                </pattern>
                            </defs>
                            <rect class="lane surface" x="4" y="4" width="352" height="202" rx="101"/>
                            <rect class="lane" x="12" y="12" width="336" height="186" rx="93"/>
                            <rect class="lane" x="20" y="20" width="320" height="170" rx="85"/>
                            <rect class="lane" x="28" y="28" width="304" height="154" rx="77"/>
                            <rect class="lane infield" x="36" y="36" width="288" height="138" rx="69"/>
                            <rect class="finish-line" x="253.5" y="174" width="3" height="32"/>
                            ${LIGHT_POINTS.map(p => svg`<circle class="light" cx="${p.x}" cy="${p.y}" r="1.8" opacity="0.18"/>`)}
                        </svg>
                        <div class="track-content">
                            <div id="elapsedTimer">00 : 00 : 00</div>
                            <div class="lap-count">${this._lapLabel()}</div>
                        </div>
                    </div>
                    <div class="timer-buttons">
                        <sl-icon-button name="arrow-clockwise" @click="${this.resetRace}" disabled id="resetButton" label="reset"></sl-icon-button>
                        <sl-icon-button name="play-circle" @click="${this._startRace}" id="startButton" label="start"></sl-icon-button>
                        <sl-icon-button name="stopwatch" @click="${this._lap}" id="lapButton" label="lap"></sl-icon-button>
                    </div>
                </div>
                <div class="projected-time">
                    ${this._renderTimeline()}
                </div>
                <div class="splits">
                    <div class="split-header">Splits</div>
                    <div class="split-list">
                        ${this.splits.map((time, i) => this._renderSplit(time, i))}
                    </div>
                </div>
                ${this._finished ? this._renderResults() : ''}
            </div>
        `;
    }
}
customElements.define("race-panel", RacePanel);