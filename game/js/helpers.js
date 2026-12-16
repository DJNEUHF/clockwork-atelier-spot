"use strict";
/* Clockwork Atelier — canvas toolkit, palette, seeded RNG.
   Flat solid shapes, thick ink outlines: readable at thumbnail size. */

const PAL = {
  parchment: "#f4e3c8", cream: "#fff6e3", wood: "#b98a5a", deepWood: "#8a5a33",
  brass: "#e8b23a", brassLight: "#ffd968", teal: "#2ea8a0", tealDark: "#1d7a73",
  coral: "#e85a4f", plum: "#7a4a8a", ink: "#3a2a1a", sky: "#aee3dd",
  leaf: "#5da85a", leafDark: "#3f7d3c", pink: "#f49ac1", blue: "#4a90d9",
  night: "#24365e", nightWall: "#2e4470",
};
const PW = 620, PH = 560; // panel logical size

/* Deterministic RNG so both panels (and screenshots) always match. */
function rng(seed) {
  let s = seed >>> 0 || 1;
  return function () {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

function outline(g, w) {
  g.lineWidth = w == null ? 4 : w;
  g.strokeStyle = PAL.ink;
  g.lineJoin = "round"; g.lineCap = "round";
}
function rect(g, x, y, w, h, fill, lw) {
  g.beginPath(); g.rect(x, y, w, h);
  if (fill) { g.fillStyle = fill; g.fill(); }
  if (lw !== 0) { outline(g, lw); g.stroke(); }
}
function rrect(g, x, y, w, h, r, fill, lw) {
  g.beginPath();
  g.moveTo(x + r, y);
  g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r);
  g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r);
  g.closePath();
  if (fill) { g.fillStyle = fill; g.fill(); }
  if (lw !== 0) { outline(g, lw); g.stroke(); }
}
function circ(g, x, y, r, fill, lw) {
  g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2);
  if (fill) { g.fillStyle = fill; g.fill(); }
  if (lw !== 0) { outline(g, lw); g.stroke(); }
}
function ell(g, x, y, rx, ry, fill, lw, rot) {
  g.beginPath(); g.ellipse(x, y, rx, ry, rot || 0, 0, Math.PI * 2);
  if (fill) { g.fillStyle = fill; g.fill(); }
  if (lw !== 0) { outline(g, lw); g.stroke(); }
}
function poly(g, pts, fill, lw) {
  g.beginPath();
  g.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length; i++) g.lineTo(pts[i][0], pts[i][1]);
  g.closePath();
  if (fill) { g.fillStyle = fill; g.fill(); }
  if (lw !== 0) { outline(g, lw); g.stroke(); }
}
function line(g, x1, y1, x2, y2, color, w) {
  g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2);
  g.strokeStyle = color || PAL.ink; g.lineWidth = w || 4;
  g.lineCap = "round"; g.stroke();
}
function arcLine(g, x, y, r, a1, a2, color, w) {
  g.beginPath(); g.arc(x, y, r, a1, a2);
  g.strokeStyle = color || PAL.ink; g.lineWidth = w || 4;
  g.lineCap = "round"; g.stroke();
}
function text(g, str, x, y, size, color, align) {
  g.font = "900 " + size + "px 'Baloo 2','Comic Sans MS',ui-rounded,system-ui,sans-serif";
  g.textAlign = align || "center"; g.textBaseline = "middle";
  g.fillStyle = color || PAL.ink; g.fillText(str, x, y);
}

/* The workhorse: a toothed gear with a hub hole. */
function gear(g, cx, cy, r, teeth, color, rot) {
  g.save(); g.translate(cx, cy); g.rotate(rot || 0);
  g.beginPath();
  const inner = r * 0.78, step = (Math.PI * 2) / teeth;
  for (let i = 0; i < teeth; i++) {
    const a = i * step;
    const pts = [[inner, a], [r, a + step * 0.18], [r, a + step * 0.45],
                 [inner, a + step * 0.63]];
    for (const [rr, aa] of pts) {
      const px = Math.cos(aa) * rr, py = Math.sin(aa) * rr;
      if (i === 0 && rr === inner && aa === a) g.moveTo(px, py);
      else g.lineTo(px, py);
    }
  }
  g.closePath();
  g.fillStyle = color; g.fill(); outline(g, 4); g.stroke();
  circ(g, 0, 0, r * 0.34, PAL.cream, 4);
  circ(g, 0, 0, r * 0.13, PAL.ink, 0);
  g.restore();
}
function star(g, cx, cy, r, color, points) {
  const n = points || 5, pts = [];
  for (let i = 0; i < n * 2; i++) {
    const rr = i % 2 ? r * 0.48 : r;
    const a = -Math.PI / 2 + (i * Math.PI) / n;
    pts.push([cx + Math.cos(a) * rr, cy + Math.sin(a) * rr]);
  }
  poly(g, pts, color, 3.5);
}
function heart(g, cx, cy, s, color) {
  g.beginPath();
  g.moveTo(cx, cy + s * 0.85);
  g.bezierCurveTo(cx - s * 1.5, cy, cx - s * 0.8, cy - s * 1.1, cx, cy - s * 0.35);
  g.bezierCurveTo(cx + s * 0.8, cy - s * 1.1, cx + s * 1.5, cy, cx, cy + s * 0.85);
  g.closePath(); g.fillStyle = color; g.fill(); outline(g, 3.5); g.stroke();
}
function sparkle(g, cx, cy, r, color) { // 4-point twinkle
  poly(g, [[cx, cy - r], [cx + r * .28, cy - r * .28], [cx + r, cy],
           [cx + r * .28, cy + r * .28], [cx, cy + r],
           [cx - r * .28, cy + r * .28], [cx - r, cy],
           [cx - r * .28, cy - r * .28]], color, 3);
}
function cloud(g, x, y, s, color) {
  ell(g, x, y, 42 * s, 24 * s, color, 0);
  ell(g, x - 34 * s, y + 8 * s, 30 * s, 18 * s, color, 0);
  ell(g, x + 36 * s, y + 8 * s, 32 * s, 19 * s, color, 0);
  ell(g, x + 2 * s, y - 14 * s, 30 * s, 22 * s, color, 0);
}
/* Flat offset shadow ellipse under props / Pip. */
function groundShadow(g, x, y, rx) {
  ell(g, x, y, rx, rx * 0.18, "rgba(58,42,26,.22)", 0);
}
/* Room shell shared by indoor scenes: wall, wainscot, plank floor, rug. */
function room(g, wall, floorY, rugColor) {
  rect(g, 0, 0, PW, PH, wall, 0);
  rect(g, 0, floorY - 64, PW, 64, "rgba(255,246,227,.35)", 0);
  line(g, 0, floorY - 64, PW, floorY - 64, PAL.deepWood, 5);
  rect(g, 0, floorY, PW, PH - floorY, PAL.wood, 0);
  for (let x = 30; x < PW; x += 78) line(g, x, floorY, x - 14, PH, PAL.deepWood, 3);
  line(g, 0, floorY, PW, floorY, PAL.ink, 5);
  if (rugColor) {
    ell(g, PW / 2, PH - 42, 235, 40, rugColor, 4);
    ell(g, PW / 2, PH - 42, 185, 28, "rgba(255,246,227,.5)", 0);
    ell(g, PW / 2, PH - 42, 120, 17, rugColor, 0);
  }
}
function bunting(g, y, seed) {
  const cols = [PAL.coral, PAL.brass, PAL.teal, PAL.plum, PAL.pink];
  const r = rng(seed);
  g.beginPath(); g.moveTo(-6, y - 26);
  g.quadraticCurveTo(PW / 2, y + 34, PW + 6, y - 26);
  g.strokeStyle = PAL.ink; g.lineWidth = 3.5; g.stroke();
  for (let i = 0; i < 11; i++) {
    const t = (i + 0.5) / 11;
    const x = (1 - t) * (1 - t) * -6 + 2 * (1 - t) * t * (PW / 2) + t * t * (PW + 6);
    const yy = (1 - t) * (1 - t) * (y - 26) + 2 * (1 - t) * t * (y + 34) + t * t * (y - 26);
    poly(g, [[x - 17, yy], [x + 17, yy], [x, yy + 34]], cols[Math.floor(r() * 5)], 3);
  }
}
