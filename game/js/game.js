"use strict";
/* Clockwork Atelier — game state, input, scoring, shot staging. */
const $ = (id) => document.getElementById(id);
const canvasA = $("panel-a"), canvasB = $("panel-b");
const ctxA = canvasA.getContext("2d"), ctxB = canvasB.getContext("2d");
const params = new URLSearchParams(location.search);
const SHOT = params.get("shot");

const state = {
  mode: "title",            // title | playing | clear | variety
  scene: 0,
  found: new Set(),
  score: 0, sceneStartScore: 0,
  hintsLeft: 3, hintsUsedTotal: 0,
  elapsed: 0, startedAt: 0, frozen: false,
  combo: 0, lastFindAt: 0,
  hover: null,              // {panel,x,y}
  hintIdx: -1, hintUntil: 0,
  pulses: [],               // {x,y,t0}
  cross: { panel: 0, x: 310, y: 280, visible: false },
  totalTime: 0,
};

function fmtTime(sec) {
  sec = Math.max(0, Math.floor(sec));
  return Math.floor(sec / 60) + ":" + String(sec % 60).padStart(2, "0");
}
function currentElapsed() {
  if (state.mode !== "playing" || state.frozen) return state.elapsed;
  return state.elapsed + (Date.now() - state.startedAt) / 1000;
}

/* ---------- rendering ---------- */
function drawMarker(g, d) {
  g.beginPath(); g.arc(d.x, d.y, 31, 0, Math.PI * 2);
  g.strokeStyle = PAL.ink; g.lineWidth = 11; g.stroke();
  g.beginPath(); g.arc(d.x, d.y, 31, 0, Math.PI * 2);
  g.strokeStyle = PAL.brass; g.lineWidth = 7; g.stroke();
  circ(g, d.x + 25, d.y - 25, 15, PAL.brass, 3.5);   // medallion stamp
  star(g, d.x + 25, d.y - 25, 8.5, PAL.deepWood, 5);
}
function drawPanel(g, variant, panelIdx) {
  SCENES[state.scene].draw(g, variant);
  const diffs = SCENES[state.scene].diffs;
  for (const i of state.found) drawMarker(g, diffs[i]);
  const now = performance.now();
  if (state.hintIdx >= 0 && now < state.hintUntil) {
    const d = diffs[state.hintIdx];
    const r = 52 + Math.sin(now / 130) * 9;
    g.beginPath(); g.arc(d.x, d.y, r + 14, 0, Math.PI * 2);
    g.fillStyle = "rgba(255,233,138,.35)"; g.fill();
    g.beginPath(); g.arc(d.x, d.y, r, 0, Math.PI * 2);
    g.strokeStyle = PAL.teal; g.lineWidth = 7; g.setLineDash([14, 10]); g.stroke();
    g.setLineDash([]);
  }
  for (const p of state.pulses) {
    const t = (now - p.t0) / 650;
    if (t > 1) continue;
    g.beginPath(); g.arc(p.x, p.y, 26 + t * 46, 0, Math.PI * 2);
    g.strokeStyle = "rgba(232,178,58," + (1 - t) + ")";
    g.lineWidth = 8 - t * 5; g.stroke();
  }
  if (state.hover && state.hover.panel === panelIdx && state.mode === "playing") {
    const { x, y } = state.hover;
    g.beginPath(); g.arc(x, y, 34, 0, Math.PI * 2);
    g.strokeStyle = "rgba(255,246,227,.95)"; g.lineWidth = 9; g.stroke();
    g.beginPath(); g.arc(x, y, 34, 0, Math.PI * 2);
    g.strokeStyle = PAL.brass; g.lineWidth = 5; g.stroke();
    if (SHOT === "2") { // frozen mid-pulse ring for the screenshot
      g.beginPath(); g.arc(x, y, 52, 0, Math.PI * 2);
      g.strokeStyle = "rgba(232,178,58,.65)"; g.lineWidth = 7; g.stroke();
    }
  }
  if (state.cross.visible && state.cross.panel === panelIdx) {
    const { x, y } = state.cross;
    g.beginPath(); g.arc(x, y, 26, 0, Math.PI * 2);
    g.strokeStyle = PAL.tealDark; g.lineWidth = 6; g.stroke();
    line(g, x - 38, y, x - 14, y, PAL.tealDark, 6);
    line(g, x + 14, y, x + 38, y, PAL.tealDark, 6);
    line(g, x, y - 38, x, y - 14, PAL.tealDark, 6);
    line(g, x, y + 14, x, y + 38, PAL.tealDark, 6);
    circ(g, x, y, 4, PAL.coral, 0);
  }
}
let rafId = 0;
function render() {
  drawPanel(ctxA, 0, 0);
  drawPanel(ctxB, 1, 1);
}
function animate() {
  render();
  const now = performance.now();
  state.pulses = state.pulses.filter((p) => now - p.t0 < 680);
  if (state.pulses.length || now < state.hintUntil) rafId = requestAnimationFrame(animate);
  else rafId = 0;
}
function kick() { if (!rafId) rafId = requestAnimationFrame(animate); }

/* ---------- HUD ---------- */
function updateHUD() {
  const sc = SCENES[state.scene];
  $("scene-icon").textContent = sc.icon;
  $("scene-name").textContent = sc.name;
  $("scene-sub").textContent =
    "Scene " + (state.scene + 1) + " of 6 · find " + (7 - state.found.size) + " more";
  $("timer").textContent = fmtTime(currentElapsed());
  $("score").textContent = state.score;
  $("hint-count").textContent = "×" + state.hintsLeft;
  $("hint-btn").disabled = state.hintsLeft <= 0;
  const dots = $("dots");
  dots.innerHTML = "";
  for (let i = 0; i < 7; i++) {
    const d = document.createElement("div");
    d.className = "dot" + (state.found.has(i) ? " found" : "");
    d.textContent = state.found.has(i) ? "✓" : "";
    dots.appendChild(d);
  }
}
let toastTimer = 0;
function toast(msg, ms) {
  const el = $("toast");
  el.textContent = msg; el.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { el.hidden = true; }, ms || 1700);
}
function comboPop(n) {
  const el = $("combo-pop");
  el.textContent = "x" + n + "!";
  el.hidden = false;
  if (!SHOT) setTimeout(() => { el.hidden = true; }, 1100);
}

/* ---------- scene flow ---------- */
function setupScene(idx) {
  state.scene = idx;
  state.found = new Set();
  state.hintsLeft = 3;
  state.combo = 0; state.lastFindAt = 0;
  state.hintIdx = -1; state.pulses = []; state.hover = null;
  state.cross.visible = false;
  state.elapsed = 0; state.startedAt = Date.now();
  state.sceneStartScore = state.score;
  $("combo-pop").hidden = true;
  $("toast").hidden = true;
  render(); updateHUD();
}
function startPlaying(idx) {
  $("title-overlay").hidden = true;
  $("clear-overlay").hidden = true;
  $("variety-overlay").hidden = true;
  state.mode = "playing";
  setupScene(idx);
}
function drawClearPip(final) {
  const c = $("clear-pip"), g = c.getContext("2d");
  g.clearRect(0, 0, c.width, c.height);
  const cols = [PAL.coral, PAL.brass, PAL.teal, PAL.plum, PAL.pink, PAL.blue];
  const r = rng(final ? 7 : state.scene + 3);
  for (let i = 0; i < 46; i++) {
    g.save();
    g.translate(r() * c.width, r() * 120); g.rotate(r() * Math.PI);
    rect(g, -7, -3, 14, 6, cols[i % 6], 0);
    g.restore();
  }
  pip(g, 100, 118, 0.92, final
    ? { goggles: true, pawUp: true, eyes: "surprised" }
    : { pawUp: true });
}
function levelClear() {
  state.elapsed = currentElapsed();
  state.totalTime += state.elapsed;
  state.mode = "clear";
  const final = state.scene === SCENES.length - 1;
  const timeBonus = Math.max(0, 300 - Math.floor(state.elapsed) * 2);
  state.score += 250 + timeBonus;
  const stars = state.elapsed < 100 && state.hintsLeft >= 2 ? 3
    : state.elapsed < 180 ? 2 : 1;
  $("clear-title").textContent = final ? "🎉 You Win!" : "Scene Clear!";
  $("clear-stars").textContent = "★★★".slice(0, stars) + "☆☆☆".slice(0, 3 - stars);
  $("clear-stats").innerHTML = final
    ? "All 42 differences found!<br>Total score <b>" + state.score +
      "</b> · total time <b>" + fmtTime(state.totalTime) + "</b>"
    : SCENES[state.scene].name + " solved in <b>" + fmtTime(state.elapsed) +
      "</b><br>Score <b>" + state.score + "</b> (clear bonus +" + (250 + timeBonus) + ")";
  $("next-btn").textContent = final ? "↻ Play Again" : "Next Scene ▶";
  drawClearPip(final);
  $("clear-overlay").hidden = false;
  Sfx.win();
  updateHUD(); render();
}
function nextScene() {
  if (state.scene >= SCENES.length - 1) { // play again
    state.score = 0; state.totalTime = 0; state.hintsUsedTotal = 0;
    startPlaying(0);
  } else startPlaying(state.scene + 1);
}

/* ---------- marking ---------- */
function mark(panel, x, y) {
  if (state.mode !== "playing") return;
  const diffs = SCENES[state.scene].diffs;
  let hit = -1;
  diffs.forEach((d, i) => {
    const near = (px, py) => Math.hypot(x - px, y - py) <= d.r;
    if (near(d.x, d.y) || (d.alt && near(d.alt.x, d.alt.y))) hit = i;
  });
  if (hit >= 0 && state.found.has(hit)) {
    toast("Already found that one ✓");
    return;
  }
  if (hit >= 0) {
    state.found.add(hit);
    const now = Date.now();
    state.combo = now - state.lastFindAt < 6000 ? state.combo + 1 : 1;
    state.lastFindAt = now;
    const mult = Math.min(state.combo, 5);
    const pts = 100 * mult;
    state.score += pts;
    if (mult >= 2) comboPop(mult);
    state.pulses.push({ x: diffs[hit].x, y: diffs[hit].y, t0: performance.now() });
    if (state.hintIdx === hit) state.hintIdx = -1;
    Sfx.find(state.found.size);
    toast("Found: " + diffs[hit].label + "  (+" + pts + ")");
    render(); kick(); updateHUD();
    if (state.found.size === 7) setTimeout(levelClear, SHOT ? 0 : 750);
  } else {
    state.combo = 0;
    state.score = Math.max(0, state.score - 25);
    const wrap = panel === 0 ? $("panel-a-wrap") : $("panel-b-wrap");
    wrap.classList.remove("shake"); void wrap.offsetWidth;
    wrap.classList.add("shake");
    Sfx.wrong();
    toast("Not there — Pip shakes his head (−25)");
    updateHUD();
  }
}
function useHint() {
  if (state.mode !== "playing" || state.hintsLeft <= 0) return;
  const left = SCENES[state.scene].diffs
    .map((_, i) => i).filter((i) => !state.found.has(i));
  if (!left.length) return;
  state.hintIdx = left[Math.floor(Math.random() * left.length)];
  state.hintUntil = performance.now() + 1900;
  state.hintsLeft--; state.hintsUsedTotal++;
  Sfx.hint();
  toast("Hint: look inside the dashed ring 🔧");
  kick(); updateHUD();
}
function restartScene() {
  if (state.mode !== "playing" && state.mode !== "clear") return;
  state.score = state.sceneStartScore;
  $("clear-overlay").hidden = true;
  state.mode = "playing";
  setupScene(state.scene);
  toast("Scene restarted — fresh eyes!");
}

/* ---------- input ---------- */
function panelPos(canvas, ev) {
  const r = canvas.getBoundingClientRect();
  return {
    x: (ev.clientX - r.left) * (PW / r.width),
    y: (ev.clientY - r.top) * (PH / r.height),
  };
}
[canvasA, canvasB].forEach((canvas, panel) => {
  canvas.addEventListener("pointermove", (ev) => {
    const p = panelPos(canvas, ev);
    state.hover = { panel, x: p.x, y: p.y };
    if (state.mode === "playing") render();
  });
  canvas.addEventListener("pointerleave", () => {
    if (state.hover && state.hover.panel === panel) state.hover = null;
    render();
  });
  canvas.addEventListener("pointerdown", (ev) => {
    Sfx.unlock();
    const p = panelPos(canvas, ev);
    mark(panel, p.x, p.y);
  });
});
$("hint-btn").addEventListener("click", () => { Sfx.unlock(); useHint(); });
$("play-btn").addEventListener("click", () => { Sfx.unlock(); Sfx.click(); startPlaying(0); });
$("next-btn").addEventListener("click", () => { Sfx.unlock(); Sfx.click(); nextScene(); });

document.addEventListener("keydown", (ev) => {
  Sfx.unlock();
  const k = ev.key;
  if (k === "h" || k === "H") { useHint(); return; }
  if (k === "r" || k === "R") { restartScene(); return; }
  if (k === "n" || k === "N") {
    if (state.mode === "clear") nextScene();
    else if (state.mode === "playing") toast("Find all 7 differences first! (" + state.found.size + "/7)");
    return;
  }
  if (k === "Enter") {
    if (state.mode === "title") startPlaying(0);
    else if (state.mode === "clear") nextScene();
    else if (state.mode === "playing" && state.cross.visible)
      mark(state.cross.panel, state.cross.x, state.cross.y);
    return;
  }
  if (k === " " || k === "Spacebar") {
    ev.preventDefault();
    if (state.mode === "playing") {
      state.cross.visible = true;
      mark(state.cross.panel, state.cross.x, state.cross.y);
      render();
    }
    return;
  }
  if (k.startsWith("Arrow")) {
    ev.preventDefault();
    if (state.mode !== "playing") return;
    const step = ev.shiftKey ? 6 : 20;
    const c = state.cross;
    c.visible = true;
    if (k === "ArrowLeft") c.x -= step;
    if (k === "ArrowRight") c.x += step;
    if (k === "ArrowUp") c.y -= step;
    if (k === "ArrowDown") c.y += step;
    if (c.x < 0 && c.panel === 1) { c.panel = 0; c.x = PW - 10; }
    if (c.x > PW && c.panel === 0) { c.panel = 1; c.x = 10; }
    c.x = Math.max(6, Math.min(PW - 6, c.x));
    c.y = Math.max(6, Math.min(PH - 6, c.y));
    render();
  }
});

/* ---------- title / variety art ---------- */
function drawTitlePip() {
  const c = $("title-pip"), g = c.getContext("2d");
  g.clearRect(0, 0, c.width, c.height);
  gear(g, 42, 52, 30, 9, PAL.brass, 0.4);
  gear(g, 182, 40, 22, 8, PAL.teal, 1);
  groundShadow(g, 110, 208, 74);
  pip(g, 110, 122, 1.02, { eyes: "wink", pawUp: true });
}
function buildPostcards() {
  const wrap = $("postcards");
  wrap.innerHTML = "";
  SCENES.forEach((sc, i) => {
    const fig = document.createElement("figure");
    fig.className = "postcard";
    const c = document.createElement("canvas");
    c.width = 350; c.height = 238;
    const g = c.getContext("2d");
    g.scale(350 / PW, 238 / PH);
    sc.draw(g, 0);
    const cap = document.createElement("figcaption");
    cap.textContent = sc.icon + " " + (i + 1) + ". " + sc.name;
    fig.appendChild(c); fig.appendChild(cap);
    wrap.appendChild(fig);
  });
}

/* ---------- boot + deterministic shot staging ---------- */
setInterval(() => {
  if (state.mode === "playing" && !state.frozen)
    $("timer").textContent = fmtTime(currentElapsed());
}, 250);

drawTitlePip();
if (SHOT === "1") {                 // money shot: title over Scene 1
  state.mode = "title"; state.frozen = true;
  setupScene(0); state.mode = "title"; updateHUD();
} else if (SHOT === "2") {          // gameplay: Scene 1, 0 found, 0:07
  startPlaying(0);
  state.frozen = true; state.elapsed = 7;
  state.hover = { panel: 0, x: 310, y: 356 };   // ring over pendulum bob
  $("hint-btn").classList.add("glow");
  render(); updateHUD();
} else if (SHOT === "3") {          // progress: Night Shift, 5/7, combo
  startPlaying(3);
  state.frozen = true; state.elapsed = 84;
  state.found = new Set([0, 1, 2, 3, 4]);
  state.score = 850; state.hintsLeft = 2;
  comboPop(3);
  toast("Found: Lantern changed colour  (+300)", 60000);
  render(); updateHUD();
} else if (SHOT === "4") {          // variety: six postcards
  state.mode = "variety"; state.frozen = true;
  setupScene(0); state.mode = "variety";
  $("title-overlay").hidden = true;
  buildPostcards();
  $("variety-overlay").hidden = false;
  updateHUD();
} else if (params.get("level")) {   // testing jump: ?level=1..6
  const lv = Math.max(1, Math.min(6, parseInt(params.get("level"), 10) || 1));
  $("title-overlay").hidden = true;
  startPlaying(lv - 1);
} else {                            // normal boot: title screen
  state.mode = "title";
  setupScene(0); state.mode = "title"; updateHUD();
}
