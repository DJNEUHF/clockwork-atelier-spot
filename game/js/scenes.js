"use strict";
/* Six scenes x 7 object-level differences.
   draw(g, v): v=0 is panel A (original), v=1 is panel B (changed).
   Every diff coordinate below matches the object drawn at that spot;
   `alt` covers flipped/moved diffs so either position counts. */

function scene1(g, v) { // The Grandfather Clock
  room(g, PAL.parchment, 470, PAL.coral);
  poly(g, [[430, 0], [620, 0], [620, 300], [500, 470]], "rgba(255,224,150,.28)", 0);
  bunting(g, 26, 11);

  /* gear cluster, top-left — diff 4: plum gear missing in B */
  gear(g, 66, 76, 35, 9, PAL.brass, 0.3);
  gear(g, 132, 56, 24, 8, PAL.teal, 0.9);
  if (v === 0) gear(g, 114, 116, 27, 8, PAL.plum, 0.1);
  else circ(g, 114, 116, 7, PAL.deepWood, 3); // bare peg left behind

  /* portrait — diff 6: hat on/off */
  portrait(g, 28, 156, 104, 142, v === 0);

  /* grandfather clock, centerpiece */
  groundShadow(g, 310, 498, 105);
  rrect(g, 238, 44, 144, 448, 18, PAL.deepWood, 5);
  rrect(g, 252, 58, 116, 420, 12, "#a06a3b", 4);
  poly(g, [[232, 52], [310, 8], [388, 52]], PAL.coral, 5);
  circ(g, 310, 20, 11, PAL.brass, 4);
  /* face — diff 2: XII missing in B */
  clockface(g, 310, 130, 57, -2.2, -0.5, v === 1);
  gear(g, 262, 200, 17, 8, PAL.brass, 0.5);
  gear(g, 358, 200, 17, 8, PAL.teal, 1.1);
  /* pendulum window — diff 1: bob gold vs red */
  rrect(g, 270, 222, 80, 196, 34, "#5b3d22", 4);
  rrect(g, 278, 230, 64, 180, 28, "#ffe9bd", 0);
  line(g, 286, 238, 286, 330, PAL.brass, 5); circ(g, 286, 344, 11, PAL.brass, 3.5);
  line(g, 334, 238, 334, 318, PAL.brass, 5); circ(g, 334, 332, 11, PAL.brass, 3.5);
  line(g, 310, 234, 310, 352, PAL.ink, 6);
  circ(g, 310, 356, 27, v === 0 ? PAL.brass : PAL.coral, 5);
  star(g, 310, 356, 13, PAL.cream, 5);
  rrect(g, 252, 436, 116, 40, 8, PAL.deepWood, 4);
  gear(g, 310, 456, 15, 8, PAL.brass, 0.2);

  /* cuckoo clock, right — diff 3: door open (bird out) vs closed */
  poly(g, [[446, 92], [514, 44], [582, 92]], PAL.tealDark, 5);
  rrect(g, 456, 92, 116, 128, 10, "#c98d54", 5);
  rrect(g, 486, 112, 56, 66, 26, "#5b3d22", 4);
  if (v === 0) {
    trinket(g, 514, 168, "bird");
    poly(g, [[486, 118], [458, 100], [462, 150], [486, 160]], PAL.coral, 4);
  } else {
    rrect(g, 490, 116, 48, 58, 22, PAL.coral, 4);
    circ(g, 528, 146, 5, PAL.brass, 3);
    heart(g, 514, 140, 11, PAL.cream);
  }
  circ(g, 514, 200, 15, PAL.cream, 4);
  line(g, 514, 200, 514, 190, PAL.ink, 4); line(g, 514, 200, 522, 204, PAL.coral, 3.5);
  line(g, 492, 220, 486, 262, PAL.ink, 4); circ(g, 485, 270, 9, PAL.brass, 3.5);
  line(g, 536, 220, 542, 262, PAL.ink, 4); circ(g, 543, 270, 9, PAL.brass, 3.5);

  shelf(g, 438, 308, 164, ["jar", "plant", "mug"]);

  /* stool — diff 7: present vs absent */
  if (v === 0) { groundShadow(g, 140, 516, 58); stool(g, 140, 452); }
  else { ell(g, 140, 500, 40, 10, "rgba(58,42,26,.18)", 0); }

  /* floor clutter */
  trinket(g, 196, 512, "books");
  gear(g, 404, 512, 20, 8, PAL.plum, 0.7);
  circ(g, 428, 528, 13, PAL.teal, 3.5);
  trinket(g, 586, 516, "plant");

  /* Pip oiling hinges — diff 5: wrench vs hammer */
  groundShadow(g, 458, 512, 72);
  pip(g, 458, 424, 1.05, { tool: v === 0 ? "wrench" : "hammer", lookX: -3 });
}

function gearFlower(g, x, y, r, color, stemBaseY) {
  g.beginPath(); g.moveTo(x, stemBaseY);
  g.quadraticCurveTo(x + 10, (y + stemBaseY) / 2, x, y + r * 0.7);
  g.strokeStyle = PAL.leafDark; g.lineWidth = 8; g.lineCap = "round"; g.stroke();
  ell(g, x - 20, (y + stemBaseY) / 2 + 16, 20, 10, PAL.leaf, 3.5, -0.6);
  ell(g, x + 20, (y + stemBaseY) / 2 + 44, 20, 10, PAL.leaf, 3.5, 0.6);
  gear(g, x, y, r, 9, color, x * 0.01);
  circ(g, x, y, r * 0.3, PAL.brassLight, 3.5);
}
function scene2(g, v) { // The Gear Garden
  rect(g, 0, 0, PW, PH, "#bfe8dd", 0);
  circ(g, 548, 66, 38, PAL.brassLight, 5);
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    line(g, 548 + Math.cos(a) * 48, 66 + Math.sin(a) * 48,
            548 + Math.cos(a) * 62, 66 + Math.sin(a) * 62, PAL.brass, 6);
  }
  cloud(g, 110, 62, 0.9, "#ffffff"); cloud(g, 330, 44, 0.65, "#ffffff");
  ell(g, 90, 372, 210, 74, "#8fd08a", 0); ell(g, 540, 378, 220, 80, "#8fd08a", 0);
  /* tree, top-left */
  rrect(g, 26, 150, 30, 210, 12, PAL.deepWood, 4);
  circ(g, 42, 118, 62, PAL.leaf, 5); circ(g, 96, 146, 46, PAL.leaf, 5);
  circ(g, 6, 160, 42, PAL.leafDark, 5);
  for (const [ax, ay] of [[30, 96], [72, 128], [18, 152], [96, 168], [52, 176]])
    circ(g, ax, ay, 10, PAL.coral, 3.5);
  /* picket fence */
  for (let x = 128; x < PW; x += 46) {
    poly(g, [[x, 330], [x + 15, 312], [x + 30, 330], [x + 30, 392], [x, 392]], PAL.cream, 3.5);
  }
  rect(g, 120, 344, PW - 120, 12, PAL.wood, 3);
  rect(g, 0, 392, PW, PH - 392, "#6fbf63", 0);
  line(g, 0, 392, PW, 392, PAL.leafDark, 5);
  const gr = rng(5);
  for (let i = 0; i < 40; i++) {
    const x = gr() * PW, y = 410 + gr() * 140;
    line(g, x, y, x - 5, y - 14, PAL.leafDark, 3.5);
    line(g, x + 6, y, x + 11, y - 12, PAL.leafDark, 3.5);
  }
  /* stepping stones */
  ell(g, 250, 540, 42, 13, "#cfc4ae", 3.5); ell(g, 350, 548, 46, 13, "#cfc4ae", 3.5);

  /* gear-flowers in the planter */
  gearFlower(g, 238, 306, 42, PAL.coral, 452);
  gearFlower(g, 322, 258, 49, PAL.brass, 452);
  gearFlower(g, 406, 310, 40, PAL.plum, 452);
  /* diff 1: blue gear-flower missing in B (stem + leaves remain) */
  if (v === 0) gearFlower(g, 152, 218, 37, PAL.blue, 452);
  else {
    g.beginPath(); g.moveTo(152, 452); g.quadraticCurveTo(162, 340, 152, 248);
    g.strokeStyle = PAL.leafDark; g.lineWidth = 8; g.stroke();
    ell(g, 132, 330, 20, 10, PAL.leaf, 3.5, -0.6);
    ell(g, 172, 368, 20, 10, PAL.leaf, 3.5, 0.6);
  }
  /* small round flowers */
  for (const [fx, fy, c] of [[196, 372, PAL.pink], [282, 392, PAL.teal],
                             [362, 386, PAL.coral], [448, 376, PAL.brass]]) {
    line(g, fx, 452, fx, fy + 12, PAL.leafDark, 6);
    for (let p = 0; p < 6; p++) {
      const a = (p / 6) * Math.PI * 2;
      circ(g, fx + Math.cos(a) * 13, fy + Math.sin(a) * 13, 10, c, 3);
    }
    circ(g, fx, fy, 8, PAL.brassLight, 3);
  }
  /* planter — diff 4: stripe teal vs coral */
  groundShadow(g, 320, 534, 150);
  poly(g, [[188, 448], [452, 448], [432, 528], [208, 528]], "#c96f4a", 5);
  rect(g, 182, 436, 276, 24, "#a8552f", 4);
  poly(g, [[196, 478], [444, 478], [440, 500], [200, 500]],
       v === 0 ? PAL.teal : PAL.coral, 3.5);
  gear(g, 320, 490, 13, 8, PAL.cream, 0.3);

  /* diff 2: butterfly vs dragonfly */
  if (v === 0) {
    ell(g, 472, 118, 26, 17, PAL.plum, 4, -0.6);
    ell(g, 520, 118, 26, 17, PAL.plum, 4, 0.6);
    ell(g, 476, 152, 20, 14, PAL.pink, 4, 0.5);
    ell(g, 516, 152, 20, 14, PAL.pink, 4, -0.5);
    ell(g, 496, 138, 9, 26, PAL.ink, 0);
    circ(g, 496, 108, 10, PAL.ink, 0);
    arcLine(g, 488, 100, 12, Math.PI, Math.PI * 1.7, PAL.ink, 3.5);
    arcLine(g, 504, 100, 12, Math.PI * 1.3, Math.PI * 2, PAL.ink, 3.5);
  } else {
    ell(g, 462, 122, 34, 11, "rgba(174,227,221,.9)", 3.5, -0.35);
    ell(g, 530, 122, 34, 11, "rgba(174,227,221,.9)", 3.5, 0.35);
    ell(g, 466, 148, 28, 9, "rgba(174,227,221,.9)", 3.5, 0.3);
    ell(g, 526, 148, 28, 9, "rgba(174,227,221,.9)", 3.5, -0.3);
    rrect(g, 489, 104, 14, 78, 7, PAL.tealDark, 3.5);
    circ(g, 489, 102, 10, PAL.coral, 3.5); circ(g, 503, 102, 10, PAL.coral, 3.5);
  }
  /* bee */
  ell(g, 420, 168, 17, 13, PAL.brass, 3.5);
  line(g, 414, 157, 414, 179, PAL.ink, 6); line(g, 426, 157, 426, 179, PAL.ink, 6);
  ell(g, 420, 148, 13, 8, "rgba(255,255,255,.85)", 3, -0.4);

  /* watering can — diff 3: spout flipped */
  groundShadow(g, 512, 522, 66);
  const dir = v === 0 ? -1 : 1;
  poly(g, [[512 + dir * 34, 452], [512 + dir * 92, 404], [512 + dir * 104, 422],
           [512 + dir * 44, 478]], PAL.teal, 4.5);
  ell(g, 512 + dir * 100, 412, 17, 12, PAL.tealDark, 4, dir * 0.7);
  rrect(g, 468, 428, 88, 82, 16, PAL.teal, 5);
  arcLine(g, 512, 428, 34, Math.PI, Math.PI * 2, PAL.tealDark, 9);
  circ(g, 512, 470, 17, PAL.brass, 4); star(g, 512, 470, 10, PAL.cream, 5);
  if (v === 0) for (const [dx, dy] of [[398, 436], [386, 458], [404, 472]])
    ell(g, dx, dy, 5, 9, PAL.blue, 2.5);

  /* snail — diff 5: shell spiral direction */
  ell(g, 112, 522, 52, 17, "#a8d89a", 4);
  circ(g, 158, 502, 15, "#a8d89a", 4);
  line(g, 152, 492, 144, 470, PAL.leafDark, 4); circ(g, 143, 467, 6, PAL.ink, 0);
  line(g, 164, 492, 164, 468, PAL.leafDark, 4); circ(g, 164, 465, 6, PAL.ink, 0);
  circ(g, 92, 494, 34, "#e8913a", 5);
  if (v === 0) {
    arcLine(g, 92, 494, 24, 0.4, Math.PI * 1.7, PAL.deepWood, 6);
    arcLine(g, 92, 494, 14, 1.2, Math.PI * 2.1, PAL.deepWood, 6);
    circ(g, 92, 494, 6, PAL.coral, 3);
  } else {
    arcLine(g, 92, 494, 24, Math.PI * 0.6, Math.PI * 2.3, PAL.deepWood, 6);
    arcLine(g, 92, 494, 14, Math.PI * 1.1, Math.PI * 2.9, PAL.deepWood, 6);
    circ(g, 92, 494, 6, PAL.teal, 3);
  }

  /* diff 6: extra mushroom in B */
  if (v === 1) {
    rrect(g, 556, 512, 17, 26, 7, PAL.cream, 3.5);
    poly(g, [[536, 516], [565, 478], [594, 516]], PAL.coral, 4.5);
    circ(g, 556, 502, 6, "#fff", 0); circ(g, 576, 496, 5, "#fff", 0);
    circ(g, 565, 488, 4.5, "#fff", 0);
  } else {
    for (const dx of [-14, 0, 14]) line(g, 565 + dx, 538, 565 + dx * 1.6, 508, PAL.leafDark, 5);
  }

  /* Pip with/without flower crown — diff 7 */
  groundShadow(g, 108, 466, 66);
  pip(g, 108, 378, 1.0, { crown: v === 0, lookX: 3 });
}

function cup(g, x, y, color) { // teacup, base at y
  poly(g, [[x - 27, y - 30], [x + 27, y - 30], [x + 19, y], [x - 19, y]], color, 4);
  arcLine(g, x + 31, y - 16, 10, -1.2, 1.2, color, 6);
  ell(g, x, y - 30, 27, 7, "#6b4423", 3);
  ell(g, x, y + 4, 32, 7, PAL.cream, 3.5);
}
function scene3(g, v) { // Tea Time Trouble
  room(g, "#f7dfba", 482, PAL.teal);
  windowPane(g, 44, 52, 142, 168, PAL.sky, false);
  bunting(g, 24, 23);
  lamp(g, 492, 108, PAL.plum);
  /* wall clock */
  circ(g, 392, 92, 36, PAL.cream, 5);
  gear(g, 392, 92, 44, 10, PAL.brass, 0.2);
  circ(g, 392, 92, 33, PAL.cream, 4);
  line(g, 392, 92, 392, 70, PAL.ink, 5); line(g, 392, 92, 408, 100, PAL.coral, 4);

  /* hanging mugs rail — diff 5: rightmost mug missing in B */
  rrect(g, 428, 176, 168, 12, 5, PAL.deepWood, 4);
  for (const mx of [462, 522, 578]) {
    line(g, mx, 188, mx, 202, PAL.ink, 4);
    if (mx === 578 && v === 1) continue;
    rrect(g, mx - 19, 202, 38, 44, 8, mx === 462 ? PAL.teal : mx === 522 ? PAL.coral : PAL.plum, 4);
    arcLine(g, mx + 24, 224, 10, -1.2, 1.2, PAL.ink, 5);
    star(g, mx, 224, 10, PAL.brassLight, 5);
  }

  /* pocket watch on a chain — diff 2: chain cut in B */
  if (v === 0) {
    for (let y = 6; y < 118; y += 15) circ(g, 310, y, 6.5, "none", 3.5);
  } else {
    for (let y = 6; y < 52; y += 15) circ(g, 310, y, 6.5, "none", 3.5);
    for (let y = 96; y < 118; y += 15) circ(g, 310, y, 6.5, "none", 3.5);
    arcLine(g, 302, 58, 10, 0.4, Math.PI * 1.5, PAL.ink, 4);
    arcLine(g, 318, 88, 10, Math.PI * 1.1, Math.PI * 2.4, PAL.ink, 4);
    sparkle(g, 282, 74, 13, PAL.coral); sparkle(g, 340, 70, 10, PAL.brass);
  }
  circ(g, 310, 128, 12, PAL.brass, 4);
  gear(g, 310, 172, 47, 12, PAL.brass, 0.15);
  clockface(g, 310, 172, 38, -1.1, 0.6, false);

  /* shelf left with jars */
  shelf(g, 36, 286, 150, ["jar", "teapot", "books"]);

  /* chairs behind table */
  for (const chx of [150, 452]) {
    rrect(g, chx - 42, 300, 84, 96, 16, PAL.plum, 4.5);
    rrect(g, chx - 28, 314, 56, 66, 12, "#9668a8", 0);
    circ(g, chx, 330, 12, PAL.brass, 3.5);
  }

  /* table + cloth */
  groundShadow(g, 310, 522, 250);
  poly(g, [[86, 378], [534, 378], [502, 478], [118, 478]], PAL.cream, 5);
  for (let x = 130; x < 510; x += 54)
    line(g, x, 392, x - 8, 466, "#e5cfa8", 6);
  poly(g, [[86, 378], [534, 378], [526, 402], [94, 402]], PAL.coral, 4);
  line(g, 140, 478, 132, 522, PAL.deepWood, 11);
  line(g, 480, 478, 488, 522, PAL.deepWood, 11);

  /* diff 1: teacup stack 3 vs 2 */
  cup(g, 148, 374, PAL.teal);
  cup(g, 148, 340, PAL.coral);
  if (v === 0) cup(g, 148, 306, PAL.plum);

  /* big teapot */
  ell(g, 240, 338, 46, 38, PAL.coral, 5);
  poly(g, [[202, 326], [166, 300], [180, 352]], PAL.coral, 4.5);
  arcLine(g, 292, 334, 20, -1.3, 1.3, PAL.coral, 10);
  rrect(g, 218, 292, 44, 14, 6, PAL.brass, 4);
  circ(g, 240, 288, 9, PAL.brass, 3.5);
  heart(g, 240, 340, 15, PAL.cream);
  arcLine(g, 226, 272, 9, Math.PI, Math.PI * 1.8, "#c9b8a3", 4);
  arcLine(g, 248, 268, 9, Math.PI, Math.PI * 1.8, "#c9b8a3", 4);

  /* sugar bowl — diff 4: cubes pink vs yellow */
  poly(g, [[288, 346], [354, 346], [342, 378], [300, 378]], PAL.blue, 4.5);
  ell(g, 321, 346, 33, 9, PAL.cream, 3.5);
  const cube = v === 0 ? PAL.pink : "#ffd23e";
  rrect(g, 296, 322, 24, 24, 5, cube, 4);
  rrect(g, 322, 320, 24, 24, 5, cube, 4);
  rrect(g, 309, 300, 24, 24, 5, cube, 4);

  /* cookie plate — diff 3: bite mirrored */
  ell(g, 438, 378, 56, 13, PAL.cream, 4);
  circ(g, 438, 346, 37, "#d99a55", 5);
  for (const [cx, cy] of [[422, 330], [450, 326], [436, 352], [456, 356], [418, 358]])
    circ(g, cx, cy, 5.5, "#5b3d22", 0);
  circ(g, v === 0 ? 404 : 472, 332, 17, "#f7dfba", 0); // the bite
  circ(g, v === 0 ? 412 : 464, 356, 12, "#f7dfba", 0);

  /* cupcakes front row */
  for (const [cx, c] of [[196, PAL.pink], [262, PAL.teal]]) {
    poly(g, [[cx - 20, 446], [cx + 20, 446], [cx + 14, 474], [cx - 14, 474]], PAL.brass, 3.5);
    ell(g, cx, 440, 23, 15, c, 3.5);
    circ(g, cx, 424, 8, PAL.coral, 3);
  }
  /* diff 6: napkin folded triangle vs unfolded rectangle */
  if (v === 0) {
    poly(g, [[322, 452], [392, 452], [357, 404]], PAL.teal, 4.5);
    line(g, 357, 404, 357, 452, PAL.tealDark, 4);
    star(g, 357, 438, 9, PAL.brassLight, 5);
  } else {
    rrect(g, 316, 412, 84, 44, 6, PAL.teal, 4.5);
    line(g, 316, 434, 400, 434, PAL.tealDark, 4);
    star(g, 358, 434, 9, PAL.brassLight, 5);
  }
  /* spoons + jam jar */
  line(g, 120, 452, 152, 430, "#9aa7b4", 7); ell(g, 158, 426, 11, 8, "#9aa7b4", 3.5, -0.7);
  rrect(g, 498, 420, 34, 44, 8, PAL.coral, 4);
  rrect(g, 495, 408, 40, 14, 5, PAL.brass, 3.5);

  /* Pip — diff 7: holding cup vs paw raised (flipped, paw to the left) */
  groundShadow(g, 522, 526, 64);
  pip(g, 522, 442, 0.95, v === 0
    ? { hold: "cup", flip: true, lookX: -3 }
    : { pawUp: true, flip: true, eyes: "surprised" });
}

function firefly(g, x, y, r) {
  circ(g, x, y, r * 2.6, "rgba(255,230,130,.28)", 0);
  circ(g, x, y, r, "#ffe98a", 2.5);
}
function scene4(g, v) { // The Night Shift
  room(g, PAL.nightWall, 482, PAL.plum);
  const sr = rng(31);
  for (let i = 0; i < 34; i++)
    sparkle(g, 14 + sr() * (PW - 28), 14 + sr() * 300, 3.5 + sr() * 4, "rgba(255,233,138,.75)");

  /* window with moon + constellation */
  windowPane(g, 218, 44, 186, 204, "#16264a", true);
  /* diff 6: crescent vs full moon */
  if (v === 0) {
    circ(g, 362, 92, 27, PAL.brassLight, 4);
    circ(g, 376, 84, 23, "#16264a", 0);
  } else {
    circ(g, 362, 92, 27, PAL.brassLight, 4);
    circ(g, 352, 84, 6, "#e8c96a", 0); circ(g, 370, 100, 5, "#e8c96a", 0);
    ell(g, 362, 92, 46, 46, "rgba(255,217,104,.18)", 0);
  }
  /* diff 3: constellation 5-point star vs 4-point sparkle */
  if (v === 0) star(g, 266, 158, 30, PAL.brassLight, 5);
  else sparkle(g, 266, 158, 34, PAL.teal);
  line(g, 266, 128, 240, 104, "rgba(255,246,227,.65)", 3);
  line(g, 266, 158, 296, 196, "rgba(255,246,227,.65)", 3);
  sparkle(g, 238, 102, 9, PAL.cream); sparkle(g, 298, 198, 9, PAL.cream);

  /* hanging lantern — diff 5: green vs orange */
  lamp(g, 92, 140, v === 0 ? "#3fae6a" : "#f08a2e");
  /* wall clock, left */
  gear(g, 178, 238, 40, 10, PAL.brass, 0.3);
  clockface(g, 178, 238, 32, 2.4, -1.4, false);

  /* candle on side table — diff 1: tall vs short */
  groundShadow(g, 110, 524, 66);
  rrect(g, 52, 424, 116, 16, 6, PAL.deepWood, 4);
  line(g, 68, 440, 62, 518, PAL.deepWood, 10);
  line(g, 152, 440, 158, 518, PAL.deepWood, 10);
  const candleTop = v === 0 ? 330 : 382;
  rrect(g, 92, candleTop, 36, 424 - candleTop, 8, PAL.cream, 4.5);
  rect(g, 92, candleTop + 16, 36, 10, PAL.coral, 0);
  ell(g, 110, candleTop - 20, 13, 24, "#ffb03a", 3.5);
  ell(g, 110, candleTop - 14, 6, 13, "#ffe98a", 0);
  ell(g, 110, candleTop - 22, 52, 52, "rgba(255,176,58,.20)", 0);
  trinket(g, 148, 424, "books");

  /* armchair */
  rrect(g, 186, 378, 104, 108, 22, PAL.plum, 5);
  rrect(g, 202, 394, 72, 66, 16, "#9668a8", 0);
  ell(g, 238, 478, 58, 20, "#9668a8", 4);
  heart(g, 238, 428, 16, PAL.pink);

  /* shelf + owl — diff 4: eyes open vs closed */
  shelf(g, 440, 300, 162, ["jar", "gear"]);
  ell(g, 540, 252, 34, 42, "#8a5a33", 5);            // owl body
  ell(g, 540, 264, 21, 27, PAL.parchment, 0);
  poly(g, [[514, 222], [508, 196], [532, 212]], "#8a5a33", 4);
  poly(g, [[566, 222], [572, 196], [548, 212]], "#8a5a33", 4);
  circ(g, 526, 238, 13, "#fff", 3.5); circ(g, 554, 238, 13, "#fff", 3.5);
  if (v === 0) {
    circ(g, 526, 240, 6, PAL.ink, 0); circ(g, 554, 240, 6, PAL.ink, 0);
    circ(g, 528, 237, 2, "#fff", 0); circ(g, 556, 237, 2, "#fff", 0);
  } else {
    arcLine(g, 526, 234, 8, 0.15 * Math.PI, 0.85 * Math.PI, PAL.ink, 4);
    arcLine(g, 554, 234, 8, 0.15 * Math.PI, 0.85 * Math.PI, PAL.ink, 4);
  }
  poly(g, [[532, 252], [548, 252], [540, 262]], PAL.brass, 3);
  line(g, 526, 296, 526, 304, PAL.brass, 5); line(g, 554, 296, 554, 304, PAL.brass, 5);

  /* bookshelf bottom-right */
  rrect(g, 452, 392, 142, 118, 10, PAL.deepWood, 5);
  rect(g, 464, 404, 118, 42, "#5b3d22", 0);
  rect(g, 464, 456, 118, 42, "#5b3d22", 0);
  const bookCols = [PAL.coral, PAL.teal, PAL.brass, PAL.plum, PAL.blue, PAL.pink];
  bookCols.forEach((c, i) => rrect(g, 470 + i * 19, 408, 16, 38, 3, c, 3));
  bookCols.slice().reverse().forEach((c, i) => rrect(g, 470 + i * 19, 460, 16, 38, 3, c, 3));

  /* fireflies — diff 2: big one present vs absent */
  firefly(g, 452, 108, 7); firefly(g, 150, 330, 6); firefly(g, 428, 352, 6);
  firefly(g, 64, 252, 6); firefly(g, 566, 330, 5);
  if (v === 0) firefly(g, 508, 150, 11);
  else sparkle(g, 508, 150, 7, "rgba(255,246,227,.5)");

  /* slippers + mug on floor */
  ell(g, 352, 528, 26, 11, PAL.coral, 3.5); ell(g, 402, 532, 26, 11, PAL.coral, 3.5);
  trinket(g, 428, 522, "mug");

  /* Pip — diff 7: asleep vs awake */
  groundShadow(g, 322, 530, 72);
  pip(g, 322, 450, 1.02, v === 0 ? { sleep: true } : { eyes: "surprised" });
}

function house(g, x, y, w, h, wall, roof) { // rooftop house, y = eaves line
  rect(g, x, y, w, h, wall, 4);
  poly(g, [[x - 12, y], [x + w / 2, y - 58], [x + w + 12, y]], roof, 4.5);
  for (let i = 0; i < 3; i++)
    rrect(g, x + 14 + i * (w - 28) / 3, y + 20, 22, 30, 5, PAL.brassLight, 3.5);
  rrect(g, x + w / 2 - 14, y + h - 52, 28, 52, 12, PAL.deepWood, 3.5);
}
function scene5(g, v) { // The Workshop Window
  rect(g, 0, 0, PW, PH, "#e8c9a0", 0);                    // interior wall
  rrect(g, 22, 18, PW - 44, 478, 18, PAL.deepWood, 6);    // window frame
  rect(g, 38, 34, PW - 76, 446, PAL.sky, 0);
  circ(g, 108, 96, 30, PAL.brassLight, 4);                // sun (behind kite zone edge)
  cloud(g, 250, 76, 0.8, "#ffffff"); cloud(g, 430, 60, 0.6, "#ffffff");
  ell(g, 120, 470, 240, 90, "#8fd08a", 0);                // distant hills
  ell(g, 520, 476, 240, 96, "#7cc476", 0);

  /* diff 5: kite present vs absent */
  if (v === 0) {
    poly(g, [[84, 44], [122, 88], [84, 140], [46, 88]], PAL.coral, 4.5);
    poly(g, [[84, 44], [122, 88], [84, 88]], PAL.brass, 3);
    poly(g, [[84, 88], [46, 88], [84, 140]], PAL.teal, 3);
    g.beginPath(); g.moveTo(84, 140); g.quadraticCurveTo(64, 190, 96, 226);
    g.strokeStyle = PAL.ink; g.lineWidth = 3; g.stroke();
    for (const [bx, by] of [[76, 168], [72, 196], [88, 220]])
      poly(g, [[bx - 11, by], [bx + 11, by], [bx, by + 13]], PAL.plum, 3);
  }
  /* diff 6: balloon coral vs teal */
  const bal = v === 0 ? PAL.coral : PAL.teal;
  ell(g, 508, 102, 42, 50, bal, 5);
  poly(g, [[478, 66], [496, 58], [492, 146], [474, 132]], PAL.cream, 3);
  poly(g, [[524, 58], [542, 66], [546, 132], [528, 146]], PAL.cream, 3);
  star(g, 508, 100, 17, PAL.brassLight, 5);
  line(g, 486, 146, 496, 172, PAL.ink, 3.5); line(g, 530, 146, 520, 172, PAL.ink, 3.5);
  rrect(g, 492, 172, 32, 26, 5, PAL.deepWood, 4);

  /* rooftops */
  house(g, 52, 356, 128, 124, "#f6d8a8", PAL.coral);
  house(g, 440, 362, 132, 118, "#cfe8d8", PAL.tealDark);
  /* center clock tower */
  rect(g, 262, 268, 96, 212, "#f2c894", 4.5);
  poly(g, [[248, 268], [310, 188], [372, 268]], PAL.plum, 5);
  clockface(g, 310, 322, 34, -2.6, 0.9, false);
  rrect(g, 292, 396, 36, 62, 16, PAL.deepWood, 4);
  rrect(g, 276, 368, 20, 26, 5, PAL.brassLight, 3.5);
  rrect(g, 326, 368, 20, 26, 5, PAL.brassLight, 3.5);
  /* diff 1: weather vane rooster vs arrow */
  line(g, 310, 188, 310, 128, PAL.ink, 5);
  circ(g, 310, 156, 7, PAL.brass, 3);
  if (v === 0) { // rooster
    ell(g, 312, 122, 24, 16, PAL.brass, 4);
    circ(g, 334, 104, 11, PAL.brass, 4);
    poly(g, [[344, 104], [358, 110], [344, 116]], PAL.coral, 3);
    circ(g, 330, 90, 7, PAL.coral, 3); circ(g, 340, 92, 6, PAL.coral, 3);
    poly(g, [[292, 116], [264, 92], [272, 124], [258, 128], [290, 134]], PAL.teal, 4);
    line(g, 306, 136, 306, 148, PAL.ink, 4); line(g, 318, 136, 318, 148, PAL.ink, 4);
  } else {       // arrow
    line(g, 262, 118, 356, 118, PAL.brass, 9);
    poly(g, [[356, 100], [392, 118], [356, 136]], PAL.coral, 4.5);
    poly(g, [[262, 100], [262, 136], [238, 118]], PAL.teal, 4.5);
    star(g, 310, 118, 13, PAL.brassLight, 5);
  }

  /* chimney + smoke — diff 2: 3 puffs vs 2 */
  rrect(g, 140, 282, 30, 52, 4, "#b0623f", 4);
  cloud(g, 152, 252, 0.62, "#ffffff");
  cloud(g, 138, 214, 0.52, "#ffffff");
  if (v === 0) cloud(g, 126, 176, 0.44, "#ffffff");

  /* bird wire — diff 3: 3 birds vs 2 */
  g.beginPath(); g.moveTo(386, 196); g.quadraticCurveTo(492, 228, 596, 188);
  g.strokeStyle = PAL.ink; g.lineWidth = 3.5; g.stroke();
  const birdAt = (bx, by) => {
    ell(g, bx, by - 14, 16, 13, PAL.blue, 3.5);
    circ(g, bx + 12, by - 26, 9, PAL.blue, 3.5);
    poly(g, [[bx + 20, by - 26], [bx + 31, by - 22], [bx + 20, by - 19]], PAL.brass, 3);
    circ(g, bx + 15, by - 28, 2.4, PAL.ink, 0);
    poly(g, [[bx - 14, by - 16], [bx - 28, by - 26], [bx - 25, by - 8]], PAL.tealDark, 3);
    line(g, bx - 4, by - 2, bx - 4, by + 6, PAL.ink, 3);
    line(g, bx + 5, by - 2, bx + 5, by + 6, PAL.ink, 3);
  };
  birdAt(428, 208);
  if (v === 0) birdAt(492, 216);
  birdAt(556, 202);

  /* curtains over the view (kept narrow so diffs stay visible) */
  poly(g, [[30, 26], [72, 26], [52, 286], [30, 258]], PAL.coral, 4.5);
  poly(g, [[590, 26], [548, 26], [568, 286], [590, 258]], PAL.coral, 4.5);
  circ(g, 50, 262, 10, PAL.brass, 3.5); circ(g, 570, 262, 10, PAL.brass, 3.5);

  /* sill + tulip box — diff 4: tulips red vs purple */
  rect(g, 8, 492, PW - 16, 26, PAL.deepWood, 5);
  rect(g, 0, 518, PW, PH - 518, "#e8c9a0", 0);
  rrect(g, 196, 486, 228, 42, 8, "#a8552f", 4.5);
  const tulip = v === 0 ? PAL.coral : PAL.plum;
  for (let i = 0; i < 7; i++) {
    const tx = 222 + i * 30;
    line(g, tx, 490, tx, 462, PAL.leafDark, 6);
    ell(g, tx - 10, 476, 12, 6, PAL.leaf, 3, -0.6);
    poly(g, [[tx - 12, 436], [tx - 5, 452], [tx, 438], [tx + 5, 452],
             [tx + 12, 436], [tx + 10, 464], [tx - 10, 464]], tulip, 3.5);
  }
  trinket(g, 96, 492, "plant");
  trinket(g, 152, 492, "mug");

  /* Pip on the sill — diff 7: tail up vs down */
  groundShadow(g, 486, 500, 58);
  pip(g, 486, 424, 0.84, { tail: v === 0 ? "up" : "down", lookX: -3 });
}

function sparkBurst(g, x, y) {
  circ(g, x, y, 40, "rgba(255,217,104,.35)", 0);
  sparkle(g, x, y, 34, PAL.brassLight);
  sparkle(g, x - 34, y - 22, 15, PAL.coral);
  sparkle(g, x + 36, y - 14, 13, PAL.teal);
  sparkle(g, x + 26, y + 28, 12, PAL.brass);
  sparkle(g, x - 30, y + 26, 11, PAL.pink);
}
function mouse(g, x, y) {
  ell(g, x, y, 30, 20, "#b9c2cc", 4);
  circ(g, x + 26, y - 12, 16, "#b9c2cc", 4);
  circ(g, x + 18, y - 28, 10, "#b9c2cc", 3.5);
  circ(g, x + 18, y - 28, 5, PAL.pink, 0);
  circ(g, x + 32, y - 14, 3, PAL.ink, 0);
  circ(g, x + 42, y - 6, 4.5, PAL.coral, 2.5);
  g.beginPath(); g.moveTo(x - 28, y + 8);
  g.quadraticCurveTo(x - 62, y + 16, x - 70, y - 14);
  g.strokeStyle = PAL.pink; g.lineWidth = 6; g.lineCap = "round"; g.stroke();
  line(g, x + 36, y - 2, x + 56, y - 8, PAL.ink, 2.5);
  line(g, x + 36, y + 2, x + 55, y + 4, PAL.ink, 2.5);
}
function scene6(g, v) { // The Midnight Launch
  rect(g, 0, 0, PW, PH, "#35477d", 0);
  const sr = rng(97);
  for (let i = 0; i < 46; i++)
    sparkle(g, 12 + sr() * (PW - 24), 12 + sr() * 330, 3.5 + sr() * 4.5, "rgba(255,246,227,.85)");
  /* moon + skylight arch */
  circ(g, 76, 74, 36, PAL.brassLight, 5);
  circ(g, 90, 64, 30, "#35477d", 0);
  g.beginPath(); g.arc(310, 560, 430, Math.PI * 1.18, Math.PI * 1.82);
  g.strokeStyle = PAL.deepWood; g.lineWidth = 16; g.stroke();
  g.beginPath(); g.arc(310, 560, 392, Math.PI * 1.2, Math.PI * 1.8);
  g.strokeStyle = "rgba(255,246,227,.35)"; g.lineWidth = 5; g.stroke();
  cloud(g, 150, 150, 0.7, "rgba(255,246,227,.85)");
  cloud(g, 512, 300, 0.8, "rgba(255,246,227,.8)");
  cloud(g, 96, 330, 0.6, "rgba(255,246,227,.75)");

  /* searchlight beams */
  poly(g, [[60, 560], [250, 250], [330, 290], [170, 560]], "rgba(255,233,138,.16)", 0);
  poly(g, [[560, 560], [400, 270], [470, 240], [620, 520]], "rgba(255,233,138,.13)", 0);

  /* airship balloon */
  ell(g, 318, 178, 192, 96, PAL.coral, 6);
  poly(g, [[180, 116], [226, 94], [226, 262], [180, 240]], PAL.brass, 4);
  poly(g, [[410, 94], [456, 116], [456, 240], [410, 262]], PAL.brass, 4);
  ell(g, 318, 178, 192, 30, "rgba(255,246,227,.35)", 0);
  gear(g, 318, 178, 44, 10, PAL.brass, 0.25);
  circ(g, 318, 178, 20, PAL.cream, 4);
  for (const px of [238, 398]) {
    circ(g, px, 178, 17, PAL.sky, 4.5);
    circ(g, px - 5, 172, 5, "#fff", 0);
  }
  /* tail fins */
  poly(g, [[140, 150], [86, 104], [96, 168], [132, 182]], PAL.teal, 4.5);
  poly(g, [[140, 208], [88, 254], [100, 192], [132, 178]], PAL.tealDark, 4.5);

  /* diff 1: propeller 3 blades vs 2 */
  const blades = v === 0 ? [0.4, 0.4 + 2.09, 0.4 + 4.19] : [0.4, 0.4 + Math.PI];
  for (const a of blades)
    ell(g, 104 + Math.cos(a) * 34, 238 + Math.sin(a) * 34, 15, 34, PAL.wood, 4, a + Math.PI / 2);
  circ(g, 104, 238, 15, PAL.brass, 4.5);
  line(g, 118, 238, 152, 228, PAL.deepWood, 9);

  /* mast + flag — diff 3: star vs moon emblem */
  line(g, 356, 96, 356, 34, PAL.deepWood, 7);
  circ(g, 356, 30, 8, PAL.brass, 3.5);
  poly(g, [[356, 38], [436, 52], [356, 78]], PAL.teal, 4.5);
  if (v === 0) star(g, 386, 56, 15, PAL.brassLight, 5);
  else {
    circ(g, 386, 56, 14, PAL.brassLight, 3);
    circ(g, 393, 51, 11, PAL.teal, 0);
  }

  /* rigging + basket */
  line(g, 210, 248, 268, 352, PAL.ink, 4);
  line(g, 426, 248, 368, 352, PAL.ink, 4);
  line(g, 318, 272, 318, 352, PAL.ink, 4);
  /* Pip in the basket — diff 7: goggles on vs off */
  pip(g, 318, 392, 0.88, { goggles: v === 0, eyes: "surprised" });
  poly(g, [[246, 380], [390, 380], [372, 452], [264, 452]], "#a06a3b", 5);
  for (let x = 262; x < 384; x += 24) line(g, x, 384, x - 4, 448, PAL.deepWood, 5);
  rect(g, 240, 368, 156, 20, PAL.deepWood, 4);
  gear(g, 318, 418, 19, 8, PAL.brass, 0.4);
  /* sandbags + anchor rope */
  ell(g, 252, 462, 20, 26, PAL.teal, 4); ell(g, 384, 462, 20, 26, PAL.plum, 4);
  g.beginPath(); g.moveTo(272, 452); g.quadraticCurveTo(240, 510, 282, 540);
  g.strokeStyle = PAL.ink; g.lineWidth = 4; g.stroke();

  /* rope ladder — diff 2: 5 rungs vs 4 (middle rung missing) */
  line(g, 404, 392, 404, 528, PAL.ink, 4.5);
  line(g, 440, 392, 440, 528, PAL.ink, 4.5);
  [404, 436, 468, 500, 524].forEach((ry, i) => {
    if (v === 1 && i === 2) return;
    rrect(g, 400, ry, 44, 11, 5, PAL.wood, 3.5);
  });

  /* rooftop launch pad */
  rect(g, 0, 528, PW, 32, "#5b3d22", 0);
  line(g, 0, 528, PW, 528, PAL.ink, 5);
  rrect(g, 452, 486, 54, 44, 6, PAL.deepWood, 4);       // crate
  line(g, 452, 486, 506, 530, PAL.ink, 4); line(g, 506, 486, 452, 530, PAL.ink, 4);
  gear(g, 566, 500, 26, 9, PAL.brass, 0.6);

  /* diff 4: spark burst moved (either spot counts) */
  sparkBurst(g, v === 0 ? 182 : 492, 408);

  /* toolbox — diff 5: open vs closed */
  groundShadow(g, 128, 534, 62);
  rrect(g, 76, 492, 104, 42, 8, PAL.coral, 5);
  if (v === 0) {
    poly(g, [[76, 492], [60, 438], [164, 438], [180, 492]], "#c74338", 5);
    line(g, 104, 492, 96, 452, "#9aa7b4", 9); circ(g, 95, 446, 11, "#9aa7b4", 3.5);
    line(g, 140, 492, 152, 454, PAL.deepWood, 9);
    rrect(g, 138, 434, 34, 18, 4, "#7d8a99", 3.5);
    gear(g, 128, 512, 13, 8, PAL.brass, 0.3);
  } else {
    rrect(g, 72, 468, 112, 28, 9, "#c74338", 5);
    arcLine(g, 128, 468, 22, Math.PI, Math.PI * 2, PAL.ink, 7);
    rrect(g, 116, 488, 24, 20, 4, PAL.brass, 3.5);
  }

  /* diff 6: mouse companion present vs absent */
  if (v === 0) mouse(g, 522, 508);
  else { gear(g, 522, 512, 17, 8, PAL.teal, 0.5); gear(g, 552, 520, 12, 8, PAL.plum, 1); }
}

const SCENES = [
  { name: "The Grandfather Clock", icon: "🕰", draw: scene1, diffs: [
    { x: 310, y: 356, r: 44, label: "Pendulum bob turned red" },
    { x: 310, y: 88, r: 36, label: "Numeral XII vanished" },
    { x: 514, y: 146, r: 46, label: "Cuckoo door shut" },
    { x: 114, y: 116, r: 40, label: "Plum gear missing" },
    { x: 542, y: 390, r: 48, label: "Wrench became a hammer" },
    { x: 80, y: 172, r: 46, label: "Portrait lost its hat" },
    { x: 140, y: 472, r: 50, label: "Stool disappeared" },
  ]},
  { name: "The Gear Garden", icon: "🌻", draw: scene2, diffs: [
    { x: 152, y: 218, r: 48, label: "Blue gear-flower missing" },
    { x: 496, y: 134, r: 50, label: "Butterfly became a dragonfly" },
    { x: 420, y: 414, r: 46, alt: { x: 604, y: 414 }, label: "Watering-can spout flipped" },
    { x: 320, y: 489, r: 52, label: "Planter stripe changed colour" },
    { x: 92, y: 494, r: 44, label: "Snail shell spirals the other way" },
    { x: 565, y: 508, r: 42, label: "A mushroom popped up" },
    { x: 108, y: 302, r: 50, label: "Pip lost the flower crown" },
  ]},
  { name: "Tea Time Trouble", icon: "🫖", draw: scene3, diffs: [
    { x: 148, y: 292, r: 42, label: "Top teacup missing" },
    { x: 310, y: 74, r: 44, label: "Pocket-watch chain cut" },
    { x: 406, y: 342, r: 42, alt: { x: 470, y: 342 }, label: "Cookie bite mirrored" },
    { x: 321, y: 322, r: 42, label: "Sugar cubes changed colour" },
    { x: 578, y: 224, r: 44, label: "Hanging mug missing" },
    { x: 357, y: 432, r: 48, label: "Napkin unfolded" },
    { x: 450, y: 420, r: 48, label: "Pip put the cup down" },
  ]},
  { name: "The Night Shift", icon: "🌙", draw: scene4, diffs: [
    { x: 110, y: 316, r: 46, alt: { x: 110, y: 368 }, label: "Candle burned down" },
    { x: 508, y: 150, r: 44, label: "Big firefly gone" },
    { x: 266, y: 158, r: 46, label: "Constellation changed shape" },
    { x: 540, y: 240, r: 46, label: "Owl closed its eyes" },
    { x: 92, y: 140, r: 48, label: "Lantern changed colour" },
    { x: 362, y: 92, r: 44, label: "Moon became full" },
    { x: 322, y: 405, r: 52, label: "Pip woke up" },
  ]},
  { name: "The Workshop Window", icon: "🪟", draw: scene5, diffs: [
    { x: 314, y: 116, r: 52, label: "Rooster became an arrow" },
    { x: 126, y: 176, r: 42, label: "One smoke puff missing" },
    { x: 492, y: 198, r: 42, label: "A bird flew away" },
    { x: 310, y: 452, r: 54, label: "Tulips changed colour" },
    { x: 84, y: 92, r: 50, label: "Kite disappeared" },
    { x: 508, y: 102, r: 54, label: "Balloon changed colour" },
    { x: 560, y: 420, r: 50, alt: { x: 557, y: 392 }, label: "Pip's tail drooped" },
  ]},
  { name: "The Midnight Launch", icon: "🎈", draw: scene6, diffs: [
    { x: 104, y: 238, r: 56, label: "Propeller lost a blade" },
    { x: 422, y: 473, r: 44, label: "Ladder rung missing" },
    { x: 386, y: 56, r: 44, label: "Flag emblem changed" },
    { x: 182, y: 408, r: 48, alt: { x: 492, y: 408 }, label: "Spark burst moved" },
    { x: 128, y: 472, r: 52, label: "Toolbox closed" },
    { x: 522, y: 508, r: 46, label: "Mouse stowaway gone" },
    { x: 318, y: 353, r: 50, label: "Pip took the goggles off" },
  ]},
];
