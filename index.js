// SN76489 Synth - Custom Cmajor Patch UI (index.js)
// Styled after the Figma mockup: #1A1A1A dark outer frame, "SN76489 SYNTH" header,
// vibrant #FA2D2D red panel with thin #8A7A50 gold outer border, light-grey vertical faders,
// dark/olive rectangular stacked toggle switches, and compact black rotary knobs with red pointers.

export default function createPatchView(patchConnection) {
    const root = document.createElement("div");
    root.style.cssText = `
        width: 100%;
        height: 100%;
        min-width: 1060px;
        min-height: 520px;
        background-color: #1A1A1A;
        color: #FFFFFF;
        font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: center;
        padding: 18px 24px;
        box-sizing: border-box;
        user-select: none;
        -webkit-user-select: none;
    `;

    const style = document.createElement("style");
    style.textContent = `
        .sn-wrapper {
            width: 100%;
            max-width: 1040px;
            display: flex;
            flex-direction: column;
            gap: 12px;
        }
        .sn-title {
            font-size: 20px;
            font-weight: 400;
            letter-spacing: 0.06em;
            color: #F5F5F5;
            margin-left: 16px;
            text-transform: uppercase;
        }
        /* Gold outer frame with thin dark gap around vibrant red panel */
        .sn-gold-frame {
            border: 1.5px solid #8A7A50;
            padding: 3px;
            background-color: #1A1A1A;
            box-sizing: border-box;
        }
        .sn-red-panel {
            background-color: #FA2D2D;
            padding: 18px 20px;
            display: grid;
            grid-template-columns: 310px 250px 1fr;
            gap: 20px;
            align-items: stretch;
        }
        .sn-col {
            display: flex;
            flex-direction: column;
            justify-content: space-between;
            gap: 14px;
        }
        .sn-section-label {
            font-size: 9px;
            font-weight: 700;
            letter-spacing: 0.1em;
            color: rgba(25, 10, 10, 0.8);
            text-transform: uppercase;
            border-bottom: 1px solid rgba(25, 10, 10, 0.25);
            padding-bottom: 3px;
            margin-bottom: 6px;
        }
        /* Vertical Faders (Left Column - matching mockup's 5 faders + ADSR/Master) */
        .sn-fader-bank {
            display: flex;
            justify-content: space-between;
            align-items: flex-start;
            gap: 6px;
        }
        .sn-fader-unit {
            display: flex;
            flex-direction: column;
            align-items: center;
            width: 34px;
            cursor: ns-resize;
        }
        .sn-fader-track-area {
            position: relative;
            width: 32px;
            height: 156px;
            display: flex;
            justify-content: center;
            align-items: center;
        }
        .sn-fader-track-area.compact {
            height: 118px;
        }
        .sn-fader-rail {
            width: 3px;
            height: 100%;
            background-color: #DCDCDC;
        }
        .sn-fader-cap {
            position: absolute;
            width: 28px;
            height: 7px;
            background-color: #DCDCDC;
            left: 2px;
            pointer-events: none;
            box-shadow: 0 1px 2px rgba(0,0,0,0.35);
        }
        .sn-ctrl-label {
            margin-top: 6px;
            font-size: 9px;
            font-weight: 600;
            letter-spacing: 0.04em;
            color: #1A1A1A;
            text-align: center;
            text-transform: uppercase;
            line-height: 1.1;
        }
        .sn-ctrl-val {
            font-size: 8px;
            color: rgba(26, 26, 26, 0.75);
            margin-top: 1px;
        }

        /* Stacked Rectangular Switches (Middle Column - matching mockup's OFF/ON dark & olive boxes) */
        .sn-switch-grid {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 10px 12px;
        }
        .sn-switch-group {
            display: flex;
            flex-direction: column;
            gap: 3px;
        }
        .sn-switch-title {
            font-size: 8.5px;
            font-weight: 700;
            letter-spacing: 0.05em;
            color: #1A1A1A;
            text-transform: uppercase;
        }
        .sn-switch-box {
            border: 1px solid #1A1A1A;
            padding: 1.5px;
            background: transparent;
            cursor: pointer;
            display: flex;
            flex-direction: column;
            gap: 2px;
        }
        .sn-switch-btn {
            height: 17px;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 8.5px;
            font-weight: 500;
            letter-spacing: 0.04em;
            color: #F2F2F2;
            background-color: #1C1919;
            border: 1px solid #1A1A1A;
            transition: background-color 0.08s ease;
            text-transform: uppercase;
            padding: 0 4px;
            white-space: nowrap;
            overflow: hidden;
            text-overflow: ellipsis;
        }
        .sn-switch-btn.active {
            background-color: #88744B;
            color: #FFFFFF;
        }

        /* Compact Black Rotary Knobs with Dark Red Pointer (Right Column - matching mockup's 4x2 knobs) */
        .sn-knob-grid {
            display: grid;
            grid-template-columns: repeat(4, 1fr);
            gap: 12px 10px;
            justify-items: center;
        }
        .sn-knob-unit {
            display: flex;
            flex-direction: column;
            align-items: center;
            cursor: ns-resize;
            width: 66px;
        }
        .sn-knob-dial {
            position: relative;
            width: 24px;
            height: 24px;
            border-radius: 50%;
            background-color: #181616;
            box-shadow: 0 1px 3px rgba(0,0,0,0.45);
        }
        .sn-knob-pointer {
            position: absolute;
            width: 1.5px;
            height: 9px;
            background-color: #9E1F1F;
            left: 50%;
            top: -3px;
            transform-origin: 50% 15px;
            margin-left: -0.75px;
        }
    `;
    root.appendChild(style);

    const wrapper = document.createElement("div");
    wrapper.className = "sn-wrapper";

    const title = document.createElement("div");
    title.className = "sn-title";
    title.textContent = "SN76489 SYNTH";
    wrapper.appendChild(title);

    const goldFrame = document.createElement("div");
    goldFrame.className = "sn-gold-frame";

    const redPanel = document.createElement("div");
    redPanel.className = "sn-red-panel";

    // Parameter metadata matching SN76489 Synth.cmajor
    const params = {
        slider1:  { label: "VOICING",   min: 0, max: 1, init: 0, step: 1, opts: ["6V POLY", "MONO 303"] },
        slider2:  { label: "GLIDE",     min: 0, max: 500, init: 35, step: 1, unit: "ms" },
        slider3:  { label: "CLOCK",     min: 0, max: 1, init: 0, step: 1, opts: ["NTSC", "PAL"] },
        slider4:  { label: "QUANTIZE",  min: 0, max: 1, init: 0, step: 1, opts: ["SMOOTH", "10-BIT"] },
        slider5:  { label: "4-BIT ATT", min: 0, max: 1, init: 1, step: 1, opts: ["OFF", "ON"] },

        slider6:  { label: "LFO RATE",  min: 0.1, max: 30, init: 4.5, step: 0.1, log: true, unit: "Hz" },
        slider7:  { label: "LFO DLY",   min: 0, max: 3000, init: 250, step: 1, unit: "ms" },
        slider8:  { label: "LFO PTCH",  min: 0, max: 100, init: 8, step: 1, unit: "%" },
        slider9:  { label: "LFO FLT",   min: 0, max: 100, init: 15, step: 1, unit: "%" },

        slider10: { label: "T1 OCT",    min: 0, max: 2, init: 1, step: 1, opts: ["16'", "8'", "4'"] },
        slider11: { label: "T1 SEMI",   min: -24, max: 24, init: 0, step: 1, unit: "st" },
        slider12: { label: "T1 FINE",   min: -50, max: 50, init: 0, step: 1, unit: "ct" },
        slider13: { label: "TONE 1",    min: 0, max: 100, init: 85, step: 1, unit: "%" },

        slider14: { label: "T2 OCT",    min: 0, max: 2, init: 1, step: 1, opts: ["16'", "8'", "4'"] },
        slider15: { label: "T2 SEMI",   min: -24, max: 24, init: 0, step: 1, unit: "st" },
        slider16: { label: "T2 FINE",   min: -50, max: 50, init: 6, step: 1, unit: "ct" },
        slider17: { label: "TONE 2",    min: 0, max: 100, init: 70, step: 1, unit: "%" },

        slider18: { label: "T3 OCT",    min: 0, max: 2, init: 0, step: 1, opts: ["16'", "8'", "4'"] },
        slider19: { label: "T3 SEMI",   min: -24, max: 24, init: 0, step: 1, unit: "st" },
        slider20: { label: "T3 FINE",   min: -50, max: 50, init: -6, step: 1, unit: "ct" },
        slider21: { label: "TONE 3",    min: 0, max: 100, init: 65, step: 1, unit: "%" },

        slider22: { label: "CH4 MODE",  min: 0, max: 1, init: 0, step: 1, opts: ["WHITE", "PERIOD"] },
        slider23: { label: "CH4 RATE",  min: 0, max: 3, init: 3, step: 1, opts: ["/512", "/1024", "/2048", "TONE 3"] },
        slider24: { label: "LFSR",      min: 0, max: 1, init: 0, step: 1, opts: ["15-BIT", "16-BIT"] },
        slider25: { label: "NOISE",     min: 0, max: 100, init: 20, step: 1, unit: "%" },

        slider26: { label: "CUTOFF",    min: 20, max: 20000, init: 950, step: 1, log: true, unit: "Hz" },
        slider27: { label: "RESON",     min: 0, max: 100, init: 58, step: 1, unit: "%" },
        slider28: { label: "ENV MOD",   min: 0, max: 100, init: 65, step: 1, unit: "%" },
        slider29: { label: "ENV POL",   min: 0, max: 1, init: 1, step: 1, opts: ["NEG (-)", "POS (+)"] },
        slider30: { label: "303 DEC",   min: 30, max: 3000, init: 280, step: 1, log: true, unit: "ms" },
        slider31: { label: "ACCENT",    min: 0, max: 100, init: 55, step: 1, unit: "%" },
        slider32: { label: "KEY TRK",   min: 0, max: 100, init: 50, step: 1, unit: "%" },
        slider33: { label: "FLT ENV",   min: 0, max: 1, init: 0, step: 1, opts: ["303 DEC", "ADSR"] },

        slider34: { label: "ATTACK",    min: 1, max: 2000, init: 4, step: 1, log: true, unit: "ms" },
        slider35: { label: "DECAY",     min: 1, max: 4000, init: 320, step: 1, log: true, unit: "ms" },
        slider36: { label: "SUSTAIN",   min: 0, max: 100, init: 60, step: 1, unit: "%" },
        slider37: { label: "RELEASE",   min: 1, max: 4000, init: 240, step: 1, log: true, unit: "ms" },
        slider38: { label: "VCA MODE",  min: 0, max: 1, init: 0, step: 1, opts: ["ADSR", "GATE"] },

        slider39: { label: "HPF",       min: 0, max: 3, init: 0, step: 1, opts: ["BASS+", "110Hz", "220Hz", "450Hz"] },
        slider40: { label: "CHORUS",    min: 0, max: 3, init: 1, step: 1, opts: ["OFF", "MODE I", "MODE II", "I + II"] },
        slider41: { label: "MASTER",    min: -36, max: 6, init: -6, step: 0.1, unit: "dB" }
    };

    const state = {};
    const updaters = {};
    Object.keys(params).forEach(id => {
        state[id] = params[id].init;
        updaters[id] = [];
    });

    function setParam(id, val, notifyHost = true) {
        const p = params[id];
        if (!p) return;
        let v = Math.max(p.min, Math.min(p.max, val));
        if (p.step) {
            v = Math.round(v / p.step) * p.step;
            v = Number(v.toFixed(4));
        }
        state[id] = v;
        updaters[id].forEach(fn => fn(v));
        if (notifyHost && patchConnection) {
            patchConnection.sendEventOrValue(id, v);
        }
    }

    function toNorm(p, v) {
        if (p.log) {
            const minL = Math.log(Math.max(0.0001, p.min));
            const maxL = Math.log(p.max);
            return (Math.log(Math.max(0.0001, v)) - minL) / (maxL - minL);
        }
        return (v - p.min) / (p.max - p.min);
    }

    function fromNorm(p, n) {
        const nc = Math.max(0, Math.min(1, n));
        if (p.log) {
            const minL = Math.log(Math.max(0.0001, p.min));
            const maxL = Math.log(p.max);
            return Math.exp(minL + nc * (maxL - minL));
        }
        return p.min + nc * (p.max - p.min);
    }

    function formatVal(p, v) {
        if (p.opts) return p.opts[Math.round(v)] || "";
        if (p.step < 1) return v.toFixed(1) + (p.unit || "");
        return Math.round(v) + (p.unit || "");
    }

    // Component 1: Vertical Light-Grey Fader (matching left side of mockup)
    function createFader(id, compact = false) {
        const p = params[id];
        const unit = document.createElement("div");
        unit.className = "sn-fader-unit";

        const area = document.createElement("div");
        area.className = "sn-fader-track-area" + (compact ? " compact" : "");

        const rail = document.createElement("div");
        rail.className = "sn-fader-rail";

        const cap = document.createElement("div");
        cap.className = "sn-fader-cap";

        area.appendChild(rail);
        area.appendChild(cap);

        const lbl = document.createElement("div");
        lbl.className = "sn-ctrl-label";
        lbl.textContent = p.label;

        const valEl = document.createElement("div");
        valEl.className = "sn-ctrl-val";

        unit.appendChild(area);
        unit.appendChild(lbl);
        unit.appendChild(valEl);

        const updateVisual = (v) => {
            const norm = toNorm(p, v);
            const h = compact ? 118 : 156;
            const topPx = (1 - norm) * (h - 7);
            cap.style.top = `${topPx}px`;
            valEl.textContent = formatVal(p, v);
        };
        updaters[id].push(updateVisual);
        updateVisual(state[id]);

        const updateFromPointer = (clientY) => {
            const rect = area.getBoundingClientRect();
            const norm = 1 - (clientY - rect.top) / rect.height;
            setParam(id, fromNorm(p, norm), true);
        };

        unit.addEventListener("pointerdown", (e) => {
            e.preventDefault();
            unit.setPointerCapture(e.pointerId);
            updateFromPointer(e.clientY);
            const onMove = (ev) => updateFromPointer(ev.clientY);
            const onUp = () => {
                unit.removeEventListener("pointermove", onMove);
                unit.removeEventListener("pointerup", onUp);
            };
            unit.addEventListener("pointermove", onMove);
            unit.addEventListener("pointerup", onUp);
        });

        return unit;
    }

    // Component 2: Stacked Dark / Olive Toggle Box (matching center of mockup)
    function createSwitch(id) {
        const p = params[id];
        const group = document.createElement("div");
        group.className = "sn-switch-group";

        const titleEl = document.createElement("div");
        titleEl.className = "sn-switch-title";
        titleEl.textContent = p.label;

        const box = document.createElement("div");
        box.className = "sn-switch-box";

        const buttons = p.opts.map((optText, idx) => {
            const btn = document.createElement("div");
            btn.className = "sn-switch-btn";
            btn.textContent = optText;
            btn.addEventListener("click", (e) => {
                e.stopPropagation();
                setParam(id, idx, true);
            });
            box.appendChild(btn);
            return btn;
        });

        const updateVisual = (v) => {
            const activeIdx = Math.round(v);
            buttons.forEach((btn, idx) => {
                btn.classList.toggle("active", idx === activeIdx);
            });
        };
        updaters[id].push(updateVisual);
        updateVisual(state[id]);

        group.appendChild(titleEl);
        group.appendChild(box);
        return group;
    }

    // Component 3: Black Rotary Knob with Dark Red Pointer (matching right side of mockup)
    function createKnob(id) {
        const p = params[id];
        const unit = document.createElement("div");
        unit.className = "sn-knob-unit";

        const dial = document.createElement("div");
        dial.className = "sn-knob-dial";

        const ptr = document.createElement("div");
        ptr.className = "sn-knob-pointer";
        dial.appendChild(ptr);

        const lbl = document.createElement("div");
        lbl.className = "sn-ctrl-label";
        lbl.textContent = p.label;

        const valEl = document.createElement("div");
        valEl.className = "sn-ctrl-val";

        unit.appendChild(dial);
        unit.appendChild(lbl);
        unit.appendChild(valEl);

        const updateVisual = (v) => {
            const norm = toNorm(p, v);
            const deg = -135 + norm * 270;
            ptr.style.transform = `rotate(${deg}deg)`;
            valEl.textContent = formatVal(p, v);
        };
        updaters[id].push(updateVisual);
        updateVisual(state[id]);

        unit.addEventListener("pointerdown", (e) => {
            e.preventDefault();
            unit.setPointerCapture(e.pointerId);
            const startY = e.clientY;
            const startNorm = toNorm(p, state[id]);

            const onMove = (ev) => {
                const delta = (startY - ev.clientY) / 130;
                setParam(id, fromNorm(p, startNorm + delta), true);
            };
            const onUp = () => {
                unit.removeEventListener("pointermove", onMove);
                unit.removeEventListener("pointerup", onUp);
            };
            unit.addEventListener("pointermove", onMove);
            unit.addEventListener("pointerup", onUp);
        });

        return unit;
    }

    // =====================================================================
    // LEFT COLUMN: 5 Primary Faders (Tone 1, Tone 2, Tone 3, Noise, Master)
    //              + Juno ADSR Faders
    // =====================================================================
    const leftCol = document.createElement("div");
    leftCol.className = "sn-col";

    const psgMixSec = document.createElement("div");
    const psgMixTitle = document.createElement("div");
    psgMixTitle.className = "sn-section-label";
    psgMixTitle.textContent = "SN76489 MIXER & MASTER";
    const psgFaders = document.createElement("div");
    psgFaders.className = "sn-fader-bank";
    ["slider13", "slider17", "slider21", "slider25", "slider41"].forEach(id => {
        psgFaders.appendChild(createFader(id, false));
    });
    psgMixSec.appendChild(psgMixTitle);
    psgMixSec.appendChild(psgFaders);

    const envSec = document.createElement("div");
    const envTitle = document.createElement("div");
    envTitle.className = "sn-section-label";
    envTitle.textContent = "JUNO ENVELOPE & GLIDE";
    const envFaders = document.createElement("div");
    envFaders.className = "sn-fader-bank";
    ["slider34", "slider35", "slider36", "slider37", "slider2"].forEach(id => {
        envFaders.appendChild(createFader(id, true));
    });
    envSec.appendChild(envTitle);
    envSec.appendChild(envFaders);

    leftCol.appendChild(psgMixSec);
    leftCol.appendChild(envSec);

    // =====================================================================
    // MIDDLE COLUMN: Stacked Rectangular Switches (OFF/ON, Clock, Mode, Chorus, HPF)
    // =====================================================================
    const midCol = document.createElement("div");
    midCol.className = "sn-col";

    const swSec = document.createElement("div");
    const swTitle = document.createElement("div");
    swTitle.className = "sn-section-label";
    swTitle.textContent = "CHIP & VOICE MODES";
    const swGrid = document.createElement("div");
    swGrid.className = "sn-switch-grid";

    [
        "slider5", "slider1",
        "slider3", "slider4",
        "slider22", "slider24",
        "slider29", "slider33",
        "slider38", "slider23",
        "slider39", "slider40"
    ].forEach(id => {
        swGrid.appendChild(createSwitch(id));
    });

    swSec.appendChild(swTitle);
    swSec.appendChild(swGrid);
    midCol.appendChild(swSec);

    // =====================================================================
    // RIGHT COLUMN: Black Rotary Knobs with Red Pointers (303 Filter, LFO, Tuning)
    // =====================================================================
    const rightCol = document.createElement("div");
    rightCol.className = "sn-col";

    // Top 4x2 Rotary Knob Grid (TB-303 Filter + LFO)
    const fltSec = document.createElement("div");
    const fltTitle = document.createElement("div");
    fltTitle.className = "sn-section-label";
    fltTitle.textContent = "TB-303 FILTER & LFO";
    const fltKnobs = document.createElement("div");
    fltKnobs.className = "sn-knob-grid";
    [
        "slider26", "slider27", "slider28", "slider30",
        "slider31", "slider32", "slider6",  "slider9"
    ].forEach(id => {
        fltKnobs.appendChild(createKnob(id));
    });
    fltSec.appendChild(fltTitle);
    fltSec.appendChild(fltKnobs);

    // Bottom Rotary Knob Grid (Oscillator Octaves, Coarse, Fine & LFO Pitch/Delay)
    const oscSec = document.createElement("div");
    const oscTitle = document.createElement("div");
    oscTitle.className = "sn-section-label";
    oscTitle.textContent = "OSCILLATOR TUNING & LFO MOD";
    const oscKnobs = document.createElement("div");
    oscKnobs.className = "sn-knob-grid";
    [
        "slider10", "slider11", "slider12", "slider7",
        "slider14", "slider15", "slider16", "slider8",
        "slider18", "slider19", "slider20"
    ].forEach(id => {
        oscKnobs.appendChild(createKnob(id));
    });
    oscSec.appendChild(oscTitle);
    oscSec.appendChild(oscKnobs);

    rightCol.appendChild(fltSec);
    rightCol.appendChild(oscSec);

    redPanel.appendChild(leftCol);
    redPanel.appendChild(midCol);
    redPanel.appendChild(rightCol);
    goldFrame.appendChild(redPanel);
    wrapper.appendChild(goldFrame);
    root.appendChild(wrapper);

    // Sync parameters from Cmajor host
    if (patchConnection) {
        Object.keys(params).forEach(id => {
            patchConnection.addParameterListener(id, (value) => {
                setParam(id, value, false);
            });
            patchConnection.requestParameterValue(id);
        });
    }

    return root;
}
