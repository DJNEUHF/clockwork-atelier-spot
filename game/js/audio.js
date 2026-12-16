"use strict";
/* WebAudio beeps — no audio files. Pentatonic chime climbs per find. */
const Sfx = (() => {
  let ctx = null;
  function ensure() {
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      ctx = new AC();
    }
    if (ctx.state === "suspended") ctx.resume();
    return ctx;
  }
  function tone(freq, dur, type, vol, delay) {
    const ac = ensure(); if (!ac) return;
    const t = ac.currentTime + (delay || 0);
    const osc = ac.createOscillator(), gain = ac.createGain();
    osc.type = type || "sine"; osc.frequency.setValueAtTime(freq, t);
    gain.gain.setValueAtTime(vol || 0.16, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + dur);
    osc.connect(gain).connect(ac.destination);
    osc.start(t); osc.stop(t + dur + 0.02);
  }
  const SCALE = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5, 1174.66];
  return {
    unlock() { ensure(); },
    find(n) { // n = how many found so far (1..7)
      const f = SCALE[Math.min(n - 1, SCALE.length - 1)];
      tone(f, 0.22, "sine", 0.18);
      tone(f * 2, 0.3, "triangle", 0.1, 0.07);
    },
    wrong() { tone(140, 0.18, "square", 0.07); tone(98, 0.24, "sine", 0.14, 0.02); },
    hint() { tone(1318.5, 0.16, "sine", 0.1); tone(1760, 0.22, "sine", 0.08, 0.1); },
    click() { tone(740, 0.07, "triangle", 0.1); },
    win() {
      [523.25, 659.25, 783.99, 1046.5, 1318.5].forEach((f, i) =>
        tone(f, 0.34, "triangle", 0.15, i * 0.12));
    },
  };
})();

/* AudioContext must start from a user gesture; game.js calls Sfx.unlock()
   on the first click/keypress, so shot staging stays silent. */
