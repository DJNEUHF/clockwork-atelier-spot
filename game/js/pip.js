"use strict";
/* Pip the tabby apprentice + shared props.
   Pip: stocky body, big white oval eyes, gold collar medallion.
   opts: { eyes:'open'|'wink'|'closed'|'surprised', tool:'wrench'|'hammer'|null,
           hold:'cup'|null, pawUp:bool, crown:bool, goggles:bool,
           sleep:bool, tail:'up'|'down', flip:bool }                  */
function pip(g, x, y, s, opts) {
  const o = opts || {};
  g.save(); g.translate(x, y); g.scale((o.flip ? -1 : 1) * s, s);
  const fur = "#f2a65a", furDark = "#d97f36", belly = "#fff1dc";

  /* tail (behind body) */
  g.beginPath();
  if (o.tail === "down") { g.moveTo(38, 46); g.quadraticCurveTo(88, 62, 96, 26); }
  else { g.moveTo(38, 40); g.quadraticCurveTo(92, 30, 84, -38); }
  g.strokeStyle = fur; g.lineWidth = 21; g.lineCap = "round"; g.stroke();
  const tailTip = o.tail === "down" ? [96, 26] : [84, -38];
  circ(g, tailTip[0], tailTip[1], 12, furDark, 3.5);

  /* feet + body */
  ell(g, -30, 78, 24, 13, fur, 4); ell(g, 30, 78, 24, 13, fur, 4);
  ell(g, 0, 34, 56, 52, fur, 4.5);
  ell(g, 0, 48, 34, 34, belly, 0);
  /* body stripes */
  arcLine(g, -46, 18, 16, -0.6, 0.9, furDark, 6);
  arcLine(g, 46, 18, 16, Math.PI - 0.9, Math.PI + 0.6, furDark, 6);

  /* left paw (resting) */
  ell(g, -52, 44, 15, 24, fur, 4, 0.35);

  /* right paw: raised / holding tool / holding cup / resting */
  if (o.pawUp) {
    line(g, 44, 22, 76, -22, fur, 24);
    circ(g, 78, -26, 15, fur, 4);
    line(g, 70, -34, 68, -24, PAL.ink, 3); line(g, 80, -37, 79, -26, PAL.ink, 3);
  } else if (o.tool || o.hold === "cup") {
    line(g, 44, 26, 74, 2, fur, 24);
    circ(g, 76, 0, 15, fur, 4);
    if (o.tool === "wrench") {
      g.save(); g.translate(84, -16); g.rotate(-0.5);
      rrect(g, -6, -6, 12, 52, 6, "#9aa7b4", 3.5);
      circ(g, 0, -14, 15, "#9aa7b4", 3.5);
      poly(g, [[-4, -30], [14, -22], [2, -8]], PAL.parchment, 0);
      g.restore();
    } else if (o.tool === "hammer") {
      g.save(); g.translate(84, -14); g.rotate(-0.5);
      rrect(g, -6, -4, 12, 50, 6, PAL.deepWood, 3.5);
      rrect(g, -26, -26, 52, 24, 6, "#7d8a99", 3.5);
      g.restore();
    } else if (o.hold === "cup") {
      rrect(g, 58, -30, 38, 30, 7, PAL.teal, 4);
      arcLine(g, 100, -15, 11, -1.2, 1.2, PAL.tealDark, 6);
      ell(g, 77, -30, 19, 6, "#6b4423", 3);
      arcLine(g, 70, -44, 7, Math.PI, Math.PI * 1.8, "#c9b8a3", 3.5);
      arcLine(g, 84, -46, 7, Math.PI, Math.PI * 1.8, "#c9b8a3", 3.5);
    }
  } else {
    ell(g, 52, 44, 15, 24, fur, 4, -0.35);
  }

  /* head */
  poly(g, [[-44, -52], [-52, -96], [-12, -72]], fur, 4.5);       // ears
  poly(g, [[44, -52], [52, -96], [12, -72]], fur, 4.5);
  poly(g, [[-40, -62], [-44, -86], [-20, -70]], PAL.pink, 0);
  poly(g, [[40, -62], [44, -86], [20, -70]], PAL.pink, 0);
  circ(g, 0, -38, 52, fur, 4.5);
  /* forehead stripes */
  line(g, -18, -86, -16, -70, furDark, 6);
  line(g, 0, -90, 0, -72, furDark, 6);
  line(g, 18, -86, 16, -70, furDark, 6);
  ell(g, 0, -14, 30, 20, belly, 0);                               // muzzle

  /* eyes */
  const eyes = o.sleep ? "closed" : (o.eyes || "open");
  for (const side of [-1, 1]) {
    const ex = side * 21, ey = -44;
    if (eyes === "closed" || (eyes === "wink" && side === 1)) {
      arcLine(g, ex, ey - 3, 11, 0.15 * Math.PI, 0.85 * Math.PI, PAL.ink, 4.5);
    } else {
      ell(g, ex, ey, 12.5, eyes === "surprised" ? 16 : 14.5, "#ffffff", 3.5);
      circ(g, ex + (o.lookX || 0), ey + 2, eyes === "surprised" ? 4 : 5.5, PAL.ink, 0);
      circ(g, ex + 2 + (o.lookX || 0), ey - 1, 2, "#ffffff", 0);
    }
  }
  /* nose + V mouth + whiskers */
  poly(g, [[-6, -24], [6, -24], [0, -16]], PAL.coral, 3);
  arcLine(g, -7, -15, 8, 0.1, Math.PI * 0.75, PAL.ink, 3.5);
  arcLine(g, 7, -15, 8, Math.PI * 0.25, Math.PI - 0.1, PAL.ink, 3.5);
  line(g, -34, -22, -58, -28, PAL.ink, 2.5); line(g, -34, -14, -57, -10, PAL.ink, 2.5);
  line(g, 34, -22, 58, -28, PAL.ink, 2.5); line(g, 34, -14, 57, -10, PAL.ink, 2.5);
  ell(g, -38, -24, 9, 6, "rgba(244,154,193,.75)", 0);              // blush
  ell(g, 38, -24, 9, 6, "rgba(244,154,193,.75)", 0);

  /* collar + medallion */
  arcLine(g, 0, -2, 40, 0.25 * Math.PI, 0.75 * Math.PI, PAL.coral, 11);
  circ(g, 0, 30, 12, PAL.brass, 3.5);
  star(g, 0, 30, 7, PAL.deepWood, 5);

  if (o.crown) { // flower crown
    const cols = [PAL.coral, PAL.pink, PAL.brass, PAL.plum, PAL.teal];
    for (let i = 0; i < 7; i++) {
      const a = Math.PI * (1.08 + i * 0.14);
      const fx = Math.cos(a) * 46, fy = -52 + Math.sin(a) * 30;
      for (let p = 0; p < 5; p++) {
        const pa = (p / 5) * Math.PI * 2;
        circ(g, fx + Math.cos(pa) * 7, fy + Math.sin(pa) * 7, 6.5, cols[i % 5], 2.5);
      }
      circ(g, fx, fy, 5, PAL.brassLight, 2.5);
    }
  }
  if (o.goggles) {
    line(g, -52, -56, 52, -56, PAL.deepWood, 9);
    circ(g, -21, -44, 19, "rgba(174,227,221,.85)", 5);
    circ(g, 21, -44, 19, "rgba(174,227,221,.85)", 5);
    line(g, -2, -48, 2, -48, PAL.deepWood, 7);
    circ(g, -27, -51, 5, "rgba(255,255,255,.9)", 0);
    circ(g, 15, -51, 5, "rgba(255,255,255,.9)", 0);
  }
  if (o.sleep) {
    text(g, "Z", 62, -86, 34, PAL.plum);
    text(g, "z", 84, -112, 26, PAL.plum);
    text(g, "z", 100, -132, 19, PAL.plum);
  }
  g.restore();
}

/* ---------- shared props ---------- */
function clockface(g, cx, cy, r, hourAngle, minAngle, skipXII) {
  circ(g, cx, cy, r, PAL.cream, 5);
  circ(g, cx, cy, r * 0.88, "none", 0);
  const numerals = ["XII", "I", "II", "III", "IIII", "V", "VI", "VII", "VIII", "IX", "X", "XI"];
  for (let i = 0; i < 12; i++) {
    if (skipXII && i === 0) continue;
    const a = (i / 12) * Math.PI * 2 - Math.PI / 2;
    text(g, numerals[i], cx + Math.cos(a) * r * 0.72, cy + Math.sin(a) * r * 0.72,
         Math.max(13, r * 0.26), PAL.ink);
  }
  line(g, cx, cy, cx + Math.cos(hourAngle) * r * 0.48, cy + Math.sin(hourAngle) * r * 0.48, PAL.ink, 7);
  line(g, cx, cy, cx + Math.cos(minAngle) * r * 0.68, cy + Math.sin(minAngle) * r * 0.68, PAL.coral, 5);
  circ(g, cx, cy, r * 0.1, PAL.brass, 3);
}
function shelf(g, x, y, w, items) {
  rrect(g, x, y, w, 14, 5, PAL.deepWood, 4);
  poly(g, [[x + 12, y + 14], [x + 30, y + 14], [x + 12, y + 34]], PAL.deepWood, 3);
  poly(g, [[x + w - 12, y + 14], [x + w - 30, y + 14], [x + w - 12, y + 34]], PAL.deepWood, 3);
  let cx = x + 26;
  for (const it of items) { trinket(g, cx, y, it); cx += it === "books" ? 62 : 52; }
}
function trinket(g, x, baseY, kind) {
  if (kind === "jar") {
    rrect(g, x - 15, baseY - 44, 30, 44, 8, PAL.teal, 3.5);
    rrect(g, x - 17, baseY - 54, 34, 12, 5, PAL.brass, 3.5);
    circ(g, x, baseY - 22, 7, PAL.cream, 0);
  } else if (kind === "teapot") {
    ell(g, x, baseY - 20, 24, 19, PAL.coral, 3.5);
    poly(g, [[x - 20, baseY - 26], [x - 38, baseY - 38], [x - 30, baseY - 14]], PAL.coral, 3.5);
    arcLine(g, x + 26, baseY - 22, 11, -1.3, 1.3, PAL.coral, 6);
    circ(g, x, baseY - 42, 6, PAL.brass, 3);
  } else if (kind === "books") {
    const cols = [PAL.plum, PAL.teal, PAL.coral];
    cols.forEach((c, i) => rrect(g, x - 24 + i * 17, baseY - 48 + (i % 2) * 6, 15, 48 - (i % 2) * 6, 3, c, 3));
  } else if (kind === "bird") {
    ell(g, x, baseY - 18, 17, 14, PAL.blue, 3.5);
    circ(g, x + 13, baseY - 32, 10, PAL.blue, 3.5);
    poly(g, [[x + 22, baseY - 32], [x + 34, baseY - 28], [x + 22, baseY - 25]], PAL.brass, 3);
    circ(g, x + 16, baseY - 34, 2.6, PAL.ink, 0);
    poly(g, [[x - 15, baseY - 20], [x - 30, baseY - 30], [x - 27, baseY - 12]], PAL.tealDark, 3);
  } else if (kind === "plant") {
    poly(g, [[x - 16, baseY - 26], [x + 16, baseY - 26], [x + 11, baseY], [x - 11, baseY]], "#c96f4a", 3.5);
    for (const a of [-0.9, -0.4, 0, 0.4, 0.9])
      ell(g, x + Math.sin(a) * 18, baseY - 40 - Math.cos(a) * 8, 8, 17, PAL.leaf, 3, a);
  } else if (kind === "gear") {
    gear(g, x, baseY - 24, 23, 8, PAL.brass, 0.4);
  } else if (kind === "mug") {
    rrect(g, x - 14, baseY - 36, 28, 36, 6, PAL.plum, 3.5);
    arcLine(g, x + 19, baseY - 18, 9, -1.2, 1.2, PAL.plum, 5);
    star(g, x, baseY - 18, 8, PAL.brassLight, 5);
  }
}
function windowPane(g, x, y, w, h, skyColor, night) {
  rrect(g, x - 10, y - 10, w + 20, h + 20, 14, PAL.deepWood, 5);
  rect(g, x, y, w, h, skyColor, 0);
  if (night) {
    const r = rng(77);
    for (let i = 0; i < 26; i++)
      sparkle(g, x + 12 + r() * (w - 24), y + 12 + r() * (h - 24), 4 + r() * 5, PAL.brassLight);
  } else {
    circ(g, x + w - 44, y + 42, 24, PAL.brassLight, 4);
    cloud(g, x + 62, y + 48, 0.75, "#ffffff");
    cloud(g, x + w - 96, y + 92, 0.55, "#ffffff");
  }
  line(g, x + w / 2, y, x + w / 2, y + h, PAL.deepWood, 8);
  line(g, x, y + h / 2, x + w, y + h / 2, PAL.deepWood, 8);
  /* curtains */
  poly(g, [[x - 4, y - 6], [x + 34, y - 6], [x + 18, y + h * 0.62], [x - 4, y + h * 0.5]], PAL.coral, 4);
  poly(g, [[x + w + 4, y - 6], [x + w - 34, y - 6], [x + w - 18, y + h * 0.62], [x + w + 4, y + h * 0.5]], PAL.coral, 4);
}
function lamp(g, x, y, color) { // hanging lamp, cord from y-90
  line(g, x, y - 92, x, y - 26, PAL.ink, 4);
  poly(g, [[x - 36, y + 8], [x + 36, y + 8], [x + 16, y - 28], [x - 16, y - 28]], color, 4);
  circ(g, x, y + 14, 13, PAL.brassLight, 3.5);
  ell(g, x, y + 34, 44, 14, "rgba(255,217,104,.35)", 0);
}
function stool(g, x, y) {
  ell(g, x, y, 46, 15, PAL.teal, 4);
  line(g, x - 32, y + 8, x - 40, y + 58, PAL.deepWood, 9);
  line(g, x + 32, y + 8, x + 40, y + 58, PAL.deepWood, 9);
  line(g, x - 36, y + 40, x + 36, y + 40, PAL.deepWood, 6);
}
function portrait(g, x, y, w, h, withHat) {
  rrect(g, x, y, w, h, 8, PAL.brass, 5);
  rect(g, x + 10, y + 10, w - 20, h - 20, PAL.plum, 0);
  const cx = x + w / 2;
  ell(g, cx, y + h - 26, 30, 24, PAL.teal, 3.5);          // shoulders
  circ(g, cx, y + h * 0.44, 26, "#f6c79b", 4);            // face
  ell(g, cx - 10, y + h * 0.44, 5, 7, "#fff", 2.5);
  ell(g, cx + 10, y + h * 0.44, 5, 7, "#fff", 2.5);
  circ(g, cx - 10, y + h * 0.46, 2.4, PAL.ink, 0);
  circ(g, cx + 10, y + h * 0.46, 2.4, PAL.ink, 0);
  arcLine(g, cx, y + h * 0.52, 10, 0.2, Math.PI - 0.2, PAL.ink, 3.5);
  ell(g, cx, y + h * 0.62, 12, 16, "#e8e3da", 3);         // beard
  if (withHat) {
    ell(g, cx, y + h * 0.44 - 24, 36, 9, PAL.coral, 4);
    rrect(g, cx - 20, y + h * 0.44 - 58, 40, 36, 7, PAL.coral, 4);
    rect(g, cx - 20, y + h * 0.44 - 32, 40, 9, PAL.brass, 0);
  } else {
    arcLine(g, cx, y + h * 0.44 - 8, 25, Math.PI * 1.05, Math.PI * 1.95, "#e8e3da", 10);
  }
}
