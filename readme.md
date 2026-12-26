# SN76489 Synth

A **Cmajor** 6-voice polyphonic / mono-unison hybrid synthesizer combining a **TI SN76489 PSG oscillator bank** with a **Roland TB-303 ZDF diode-ladder filter**, **Juno-style ADSR & static HPF**, and **2x oversampled stereo BBD chorus**—wrapped in a custom red-and-gold **WebView UI** (`1100×540`).

## Features

* **TI SN76489 PSG Bank (3 Tones + Noise):** 3 square-wave tone channels with independent octave (`16'`, `8'`, `4'`), coarse (`-24` to `+24 st`), fine (`-50` to `+50 ct`), and level (`0–100%`) controls, plus a Channel 4 LFSR noise generator (`White Noise` XOR or `Periodic Pulse 6.67%`, shift rates `/512`, `/1024`, `/2048`, or `Linked to Tone 3`, and `15-Bit TI SN76489` / `16-Bit Sega VDP` tap width).
* **Clock & Voicing:** Switch between **6-Voice Poly (Juno)** and **Mono / Unison (303 Glide)** (`0–500 ms`), **NTSC (`3.5795 MHz`)** / **PAL (`3.5469 MHz`)** master clocks, smooth fractional or **10-bit stepped** period quantization, and optional **4-bit step attenuation** (16-step 2 dB scaling with DC thump).
* **8x Oversampled Voice Core & TB-303 Filter:** Exact sub-tick pulse and LFSR integration feeding a TB-303 diode-ladder filter (`20–20000 Hz` cutoff, resonance, bipolar env mod, `30–3000 ms` decay, velocity-triggered accent, key follow, and `303 Decay + Accent` vs. `Juno ADSR` envelope source), followed by a 4-pole Butterworth anti-aliasing decimator.
* **Global LFO, Envelope & VCA:** Triangle LFO (`0.1–30.0 Hz`, `0–3000 ms` fade-in delay) routed to PSG pitch and 303 filter cutoff; Juno ADSR (`Attack 1–2000 ms`, `Decay 1–4000 ms`, `Sustain 0–100%`, `Release 1–4000 ms`) with `ENV (ADSR)` or `GATE` VCA mode.
* **Static HPF & 2x Oversampled BBD Chorus:** Juno static HPF (`Bass Boost`, `110 Hz`, `220 Hz`, `450 Hz`), stereo BBD chorus (`Off`, `Mode I`, `Mode II`, `Mode I + II`) with 4-point Catmull-Rom interpolation, oversampled master saturation (`-36` to `+6 dB`), and a 4th-order Butterworth post-stage decimation filter.
* **MIDI Support:** Note on/off with monophonic held-note stack, pitch bend (`±2` semitones), mod wheel (CC1 → LFO depth), and All Notes Off / All Sound Off (CC123/CC120).
* **Custom Faceplate UI (`index.js`):**
  * **Left Column (10 Vertical Faders):** `TONE 1`, `TONE 2`, `TONE 3`, `NOISE`, `MASTER`, plus `ATTACK`, `DECAY`, `SUSTAIN`, `RELEASE`, and `GLIDE`.
  * **Middle Column (12 Stacked Toggle Switches):** `4-BIT ATT`, `VOICING`, `CLOCK`, `QUANTIZE`, `CH4 MODE`, `LFSR`, `ENV POL`, `FLT ENV`, `VCA MODE`, `CH4 RATE`, `HPF`, and `CHORUS`.
  * **Right Column (19 Rotary Knobs):** TB-303 filter (`CUTOFF`, `RESON`, `ENV MOD`, `303 DEC`, `ACCENT`, `KEY TRK`), LFO (`LFO RATE`, `LFO FLT`, `LFO DLY`, `LFO PTCH`), and oscillator tuning (`T1–T3 OCT/SEMI/FINE`).

## How to Use

1. **In a DAW:** Load the `.cmajorpatch` file inside the **Cmajor VST3/AU plugin** (or any Cmajor-compatible host).
2. **From the CLI:** Run `cmaj play <patch-name>.cmajorpatch` using the Cmajor command-line tools.
3. **Export as a native plugin or web bundle:**
   * VST3/AU/AAX via JUCE: `cmaj generate --target=juce <patch-name>.cmajorpatch`
   * CLAP: `cmaj generate --target=clap <patch-name>.cmajorpatch`
   * WebAudio HTML/JS/WASM: `cmaj generate --target=webaudio-html <patch-name>.cmajorpatch`

## Project Files

* `SN76489 Synth.cmajor` — Main DSP processor (`SN76489Synth`)
* `index.js` — Custom red-and-gold WebView UI
* `*.cmajorpatch` — Cmajor v1 patch manifest (`com.custom.sn76489synth`)

## License

MIT