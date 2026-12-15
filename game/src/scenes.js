// scenes.js — five procedural twin paintings, one painter per level.
// Each painter receives `right` (false = original, true = altered twin)
// and applies exactly the nine changes listed in differences.js. Seeded
// decoration is re-seeded per panel so both twins match everywhere else.

import {
  seededRandom, verticalGradient, circle, ring, ellipse, roundedRect,
  polygon, line, star, sparkle, gear, lantern, leaf, flower, butterfly,
  catSilhouette, text, vignette, framePanel,
} from "./art.js";

const W = 612;
const H = 352;

function clouds(ctx, seed, color, count, maxY) {
  const rand = seededRandom(seed);
  for (let i = 0; i < count; i += 1) {
    const x = 30 + rand() * (W - 60);
    const y = 22 + rand() * maxY;
    const s = 0.7 + rand() * 0.9;
    ellipse(ctx, x, y, 34 * s, 11 * s, color);
    ellipse(ctx, x - 20 * s, y + 4 * s, 22 * s, 8 * s, color);
    ellipse(ctx, x + 22 * s, y + 4 * s, 24 * s, 9 * s, color);
  }
}

function gull(ctx, x, y, s, color) {
  ctx.beginPath();
  ctx.moveTo(x - 13 * s, y);
  ctx.quadraticCurveTo(x - 5 * s, y - 8 * s, x, y);
  ctx.quadraticCurveTo(x + 5 * s, y - 8 * s, x + 13 * s, y);
  ctx.strokeStyle = color;
  ctx.lineWidth = 2.6 * s;
  ctx.lineCap = "round";
  ctx.stroke();
  circle(ctx, x, y + 1 * s, 2.4 * s, color);
}

function paintHarbor(ctx, right) {
  verticalGradient(ctx, 0, 0, W, H, [
    [0, "#f7c8a0"], [0.42, "#f2a18c"], [0.62, "#7fb5b0"], [1, "#2e6f79"],
  ]);
  clouds(ctx, 101, "rgba(255,236,214,0.75)", 6, 70);

  // Difference 3: the rising sun cools into a pale ringed disc.
  if (right) {
    circle(ctx, 505, 60, 30, "#e8e4f2");
    ring(ctx, 505, 60, 30, "#8d84b8", 4);
    circle(ctx, 494, 52, 6, "#c9c2de");
    circle(ctx, 515, 70, 4.5, "#c9c2de");
  } else {
    const glow = ctx.createRadialGradient(505, 60, 4, 505, 60, 58);
    glow.addColorStop(0, "rgba(255,214,110,0.95)");
    glow.addColorStop(1, "rgba(255,170,80,0)");
    ctx.fillStyle = glow;
    ctx.beginPath(); ctx.arc(505, 60, 58, 0, Math.PI * 2); ctx.fill();
    circle(ctx, 505, 60, 29, "#ffd94d");
    circle(ctx, 505, 60, 23, "#ffe98a");
  }

  // Difference 2: two extra gulls join the dawn flight.
  gull(ctx, 262, 48, 1.05, "#3d4a5c");
  gull(ctx, 300, 62, 1.25, "#2f3d4f");
  gull(ctx, 338, 46, 0.95, "#3d4a5c");
  if (right) {
    gull(ctx, 282, 84, 0.9, "#2f3d4f");
    gull(ctx, 322, 82, 0.85, "#3d4a5c");
  }
  gull(ctx, 168, 66, 0.8, "rgba(61,74,92,0.75)");
  gull(ctx, 428, 92, 0.75, "rgba(61,74,92,0.7)");

  // Distant headland and sea sparkle (identical on both twins).
  polygon(ctx, [[0, 208], [150, 176], [300, 200], [612, 188], [612, 226], [0, 226]], "#5d7d84");
  const rand = seededRandom(202);
  for (let i = 0; i < 70; i += 1) {
    const x = rand() * W;
    const y = 226 + rand() * 112;
    line(ctx, x, y, x + 8 + rand() * 20, y, "rgba(255,240,200,0.35)", 2);
  }
  verticalGradient(ctx, 0, 318, W, 34, [[0, "rgba(20,60,70,0)"], [1, "rgba(14,44,54,0.55)"]]);

  // Difference 1: lighthouse lamp and stripes change colour family.
  const stripe = right ? "#2e7f9e" : "#c94f43";
  const lampColor = right ? "#7fe3ff" : "#ffd94d";
  polygon(ctx, [[52, 238], [108, 238], [98, 118], [62, 118]], "#f6ead2");
  for (let i = 0; i < 3; i += 1) {
    const y = 132 + i * 36;
    polygon(ctx, [[60 - i * 1.5, y], [100 + i * 1.5, y], [102 + i * 1.5, y + 17], [58 - i * 1.5, y + 17]], stripe);
  }
  roundedRect(ctx, 54, 106, 52, 12, 3, "#3d3a4a");
  roundedRect(ctx, 63, 76, 34, 32, 4, "#3d3a4a");
  const lampGlow = ctx.createRadialGradient(80, 92, 2, 80, 92, 46);
  lampGlow.addColorStop(0, right ? "rgba(127,227,255,0.9)" : "rgba(255,217,77,0.9)");
  lampGlow.addColorStop(1, "rgba(255,217,77,0)");
  ctx.fillStyle = lampGlow;
  ctx.beginPath(); ctx.arc(80, 92, 46, 0, Math.PI * 2); ctx.fill();
  circle(ctx, 80, 92, 13, lampColor);
  polygon(ctx, [[58, 76], [102, 76], [80, 56]], "#3d3a4a");
  roundedRect(ctx, 73, 196, 14, 24, 6, "#3d3a4a");
  polygon(ctx, [[30, 244], [132, 244], [116, 226], [46, 226]], "#4a5a63");

  // Difference 6: cottage windows — three lit becomes one lit.
  roundedRect(ctx, 478, 150, 100, 66, 4, "#f2ddba");
  polygon(ctx, [[468, 152], [588, 152], [528, 116]], "#8a4a3a");
  roundedRect(ctx, 516, 182, 22, 34, 3, "#6b4230");
  const litWindows = right ? [false, true, false] : [true, true, true];
  [490, 528, 562].forEach((wx, i) => {
    roundedRect(ctx, wx - 10, 160, 20, 20, 2, litWindows[i] ? "#ffd94d" : "#42506b");
    line(ctx, wx, 160, wx, 180, "#6b4230", 2);
    line(ctx, wx - 10, 170, wx + 10, 170, "#6b4230", 2);
  });
  roundedRect(ctx, 548, 122, 14, 26, 2, "#9a6a55");
  ellipse(ctx, 556, 112, 9, 6, "rgba(255,255,255,0.65)");
  ellipse(ctx, 564, 100, 12, 8, "rgba(255,255,255,0.5)");

  // Main sailboat. Difference 4: sail emblem star becomes a crescent.
  line(ctx, 200, 140, 200, 256, "#5a3a22", 5);
  polygon(ctx, [[206, 148], [206, 242], [262, 242]], "#fdf6e0");
  polygon(ctx, [[194, 158], [194, 242], [146, 242]], right ? "#bfe3ea" : "#f6d9a8");
  if (right) {
    circle(ctx, 226, 205, 17, "#2e7f9e");
    circle(ctx, 234, 199, 14, "#fdf6e0");
  } else {
    star(ctx, 224, 205, 19, "#c94f43");
  }
  polygon(ctx, [[138, 256], [268, 256], [244, 282], [162, 282]], "#7a4630");
  roundedRect(ctx, 138, 250, 130, 10, 4, "#96603c");
  circle(ctx, 182, 268, 6, "#ffd94d");
  circle(ctx, 206, 268, 6, "#ffd94d");
  circle(ctx, 230, 268, 6, "#ffd94d");

  // Second boat. Difference 5: pennant flips side and colour.
  line(ctx, 360, 118, 360, 238, "#5a3a22", 4);
  polygon(ctx, [[365, 150], [365, 230], [412, 230]], "#eef3e8");
  polygon(ctx, [[355, 162], [355, 230], [318, 230]], "#d9e8dd");
  if (right) {
    polygon(ctx, [[360, 118], [360, 138], [324, 128]], "#2e9e7f");
  } else {
    polygon(ctx, [[360, 118], [360, 138], [398, 128]], "#c94f43");
  }
  polygon(ctx, [[312, 238], [418, 238], [398, 260], [330, 260]], "#4a6b7a");
  roundedRect(ctx, 312, 233, 106, 9, 4, "#63879a");

  // Dock planks across the foreground.
  roundedRect(ctx, 250, 306, 362, 14, 3, "#7a5a38");
  for (let x = 262; x < 606; x += 28) line(ctx, x, 307, x, 319, "#5f4529", 3);
  for (const px of [282, 392, 502, 592]) roundedRect(ctx, px, 318, 12, 30, 3, "#5f4529");

  // Difference 8: three barrels become two.
  const barrelAt = (x) => {
    roundedRect(ctx, x - 15, 268, 30, 40, 7, "#96603c");
    line(ctx, x - 15, 280, x + 15, 280, "#5f4529", 4);
    line(ctx, x - 15, 296, x + 15, 296, "#5f4529", 4);
    ellipse(ctx, x, 268, 15, 5, "#b57f4e");
  };
  barrelAt(300);
  barrelAt(334);
  if (!right) barrelAt(368);

  // Difference 9: the dock lantern is missing on the twin.
  line(ctx, 492, 306, 492, 244, "#3d3a4a", 5);
  line(ctx, 492, 244, 512, 244, "#3d3a4a", 4);
  if (right) {
    ring(ctx, 504, 262, 10, "rgba(61,58,74,0.8)", 3);
  } else {
    lantern(ctx, 504, 268, 0.95, "#ffb84d", "rgba(255,190,80,0.55)");
  }
  roundedRect(ctx, 440, 282, 34, 26, 3, "#a9743f");
  line(ctx, 440, 282, 474, 308, "#7a5228", 3);
  line(ctx, 474, 282, 440, 308, "#7a5228", 3);

  // Difference 7: buoy number and band colour change.
  polygon(ctx, [[104, 316], [136, 316], [128, 284], [112, 284]], right ? "#2e9e7f" : "#c94f43");
  roundedRect(ctx, 108, 296, 24, 9, 2, "#fdf6e0");
  text(ctx, right ? "9" : "7", 120, 300, 15, "#3d3a4a");
  circle(ctx, 120, 278, 7, "#ffd94d");
  ellipse(ctx, 120, 320, 30, 6, "rgba(255,255,255,0.35)");

  vignette(ctx, W, H, 0.22);
  framePanel(ctx, W, H, "#c9962e");
}

function paintClockmaker(ctx, right) {
  verticalGradient(ctx, 0, 0, W, H, [[0, "#4a3428"], [0.68, "#5d4230"], [1, "#3a281c"]]);
  const rand = seededRandom(303);
  for (let i = 0; i < 9; i += 1) line(ctx, 0, 34 + i * 26, W, 34 + i * 26, "rgba(30,18,10,0.35)", 2);
  for (let i = 0; i < 26; i += 1) {
    sparkle(ctx, rand() * W, rand() * 210, 2.4, "rgba(255,220,150,0.28)");
  }

  // Difference 1: the great wall gear turns verdigris.
  gear(ctx, 92, 80, 40, 12, right ? "#3f9e8a" : "#c9962e", "#4a3428", 0.2);
  gear(ctx, 158, 52, 22, 9, "#a87c34", "#4a3428", 0.7);
  gear(ctx, 44, 142, 20, 9, "#8a6428", "#4a3428", 0.4);
  gear(ctx, 168, 128, 15, 8, "#c9a44e", "#4a3428", 1.1);

  // Difference 2: clock hands jump from ten-past-ten to twenty-to-four.
  circle(ctx, 306, 92, 52, "#2e2018");
  circle(ctx, 306, 92, 46, "#f6ead2");
  ring(ctx, 306, 92, 46, "#c9962e", 4);
  for (let i = 0; i < 12; i += 1) {
    const a = (i / 12) * Math.PI * 2;
    const inner = i % 3 === 0 ? 34 : 39;
    line(ctx, 306 + Math.cos(a) * inner, 92 + Math.sin(a) * inner,
      306 + Math.cos(a) * 43, 92 + Math.sin(a) * 43, "#5a3a22", i % 3 === 0 ? 4 : 2);
  }
  text(ctx, "XII", 306, 62, 13, "#5a3a22");
  const hourAngle = right ? 3.75 / 12 * Math.PI * 2 - Math.PI / 2 : 10.17 / 12 * Math.PI * 2 - Math.PI / 2;
  const minAngle = right ? 40 / 60 * Math.PI * 2 - Math.PI / 2 : 10 / 60 * Math.PI * 2 - Math.PI / 2;
  line(ctx, 306, 92, 306 + Math.cos(hourAngle) * 24, 92 + Math.sin(hourAngle) * 24, "#2e2018", 6);
  line(ctx, 306, 92, 306 + Math.cos(minAngle) * 36, 92 + Math.sin(minAngle) * 36, "#2e2018", 4);
  circle(ctx, 306, 92, 5, "#c94f43");
  roundedRect(ctx, 288, 146, 36, 10, 4, "#2e2018");

  // Difference 3: wall chart year flips its digits.
  roundedRect(ctx, 474, 36, 92, 84, 4, "#e8d9b8");
  roundedRect(ctx, 474, 36, 92, 84, 4, "rgba(0,0,0,0)");
  ctx.strokeStyle = "#8a6428"; ctx.lineWidth = 3; ctx.strokeRect(474, 36, 92, 84);
  text(ctx, right ? "1897" : "1879", 520, 62, 25, "#5a3a22");
  gear(ctx, 500, 96, 13, 8, "#a87c34", "#e8d9b8", 0.3);
  gear(ctx, 534, 96, 10, 8, "#c9962e", "#e8d9b8", 0.9);
  line(ctx, 488, 116, 552, 116, "#8a6428", 2);

  // Shelf of jars and a small plant (identical twins).
  roundedRect(ctx, 24, 214, 210, 10, 3, "#2e2018");
  [52, 92, 132].forEach((jx, i) => {
    roundedRect(ctx, jx - 14, 178, 28, 36, 6, ["#7fb5b0", "#d9a05b", "#b57fa8"][i]);
    roundedRect(ctx, jx - 10, 170, 20, 9, 3, "#5a3a22");
    circle(ctx, jx, 196, 7, "rgba(255,255,255,0.5)");
  });
  roundedRect(ctx, 182, 192, 30, 22, 4, "#a85a3a");
  leaf(ctx, 197, 192, 30, -1.9, "#4a8a4f");
  leaf(ctx, 197, 192, 34, -1.2, "#5da362");
  leaf(ctx, 197, 192, 28, -0.5, "#4a8a4f");

  // Difference 4: pendulum bob swings to the other side, teal for brass.
  roundedRect(ctx, 118, 150, 64, 84, 8, "#33241a");
  ctx.strokeStyle = "#c9962e"; ctx.lineWidth = 3; ctx.strokeRect(118, 150, 64, 84);
  const bobX = right ? 172 : 130;
  const bobY = right ? 208 : 200;
  line(ctx, 150, 158, bobX, bobY, "#c9a44e", 3);
  circle(ctx, bobX, bobY + 8, 14, right ? "#3f9e8a" : "#e8b93e");
  ring(ctx, bobX, bobY + 8, 14, "#7a5a14", 3);

  // Difference 5: blueprint sketch swaps gear drawing for a tower.
  roundedRect(ctx, 376, 142, 108, 86, 4, "#2e5a7a");
  ctx.strokeStyle = "#bfe3ea"; ctx.lineWidth = 2; ctx.strokeRect(384, 150, 92, 70);
  if (right) {
    polygon(ctx, [[414, 214], [446, 214], [438, 166], [422, 166]], "rgba(191,227,234,0.85)");
    circle(ctx, 430, 158, 9, "#bfe3ea");
    line(ctx, 430, 158, 430, 150, "#2e5a7a", 3);
    line(ctx, 430, 158, 437, 161, "#2e5a7a", 3);
  } else {
    gear(ctx, 430, 185, 27, 10, "rgba(191,227,234,0.9)", "#2e5a7a", 0.15);
    ring(ctx, 430, 185, 36, "rgba(191,227,234,0.55)", 2);
  }
  line(ctx, 392, 162, 410, 162, "#bfe3ea", 2);
  line(ctx, 392, 170, 404, 170, "#bfe3ea", 2);

  // Bench surface.
  verticalGradient(ctx, 0, 252, W, 100, [[0, "#7a5230"], [1, "#54371f"]]);
  line(ctx, 0, 252, W, 252, "#96683c", 4);
  for (let i = 0; i < 4; i += 1) line(ctx, 0, 276 + i * 22, W, 276 + i * 22, "rgba(40,24,12,0.4)", 2);

  // Difference 6: teacup turns from rose to blue, steam curls vanish.
  ellipse(ctx, 88, 312, 34, 8, "#e8d9b8");
  polygon(ctx, [[62, 278], [114, 278], [106, 308], [70, 308]], right ? "#3a6ea8" : "#c95a6b");
  ellipse(ctx, 88, 278, 26, 6, right ? "#5a8ec9" : "#e08a97");
  ellipse(ctx, 88, 278, 19, 4, "#6b4230");
  ctx.beginPath();
  ctx.arc(118, 292, 11, -1.1, 1.1);
  ctx.strokeStyle = right ? "#3a6ea8" : "#c95a6b";
  ctx.lineWidth = 5; ctx.stroke();
  if (!right) {
    for (const sx of [76, 92]) {
      ctx.beginPath();
      ctx.moveTo(sx, 266);
      ctx.quadraticCurveTo(sx - 6, 254, sx, 242);
      ctx.strokeStyle = "rgba(255,246,224,0.75)";
      ctx.lineWidth = 3; ctx.stroke();
    }
  }

  // Difference 7: screwdriver slides and changes handle colour.
  const toolX = right ? 282 : 228;
  ctx.save();
  ctx.translate(toolX, 292);
  ctx.rotate(-0.32);
  roundedRect(ctx, -34, -8, 40, 16, 7, right ? "#3f9e8a" : "#c94f43");
  roundedRect(ctx, 6, -3, 38, 6, 3, "#c9ccd4");
  polygon(ctx, [[44, -3], [56, 0], [44, 3]], "#9aa0ac");
  ctx.restore();
  gear(ctx, 206, 316, 13, 8, "#c9962e", "#6b4a2a", 0.5);
  gear(ctx, 318, 320, 10, 8, "#a87c34", "#6b4a2a", 1.0);

  // Difference 8: a third pocket watch appears.
  const watchAt = (x, y, face) => {
    circle(ctx, x, y, 17, "#c9962e");
    circle(ctx, x, y, 13, face);
    line(ctx, x, y, x, y - 9, "#33241a", 2.4);
    line(ctx, x, y, x + 7, y + 3, "#33241a", 2.4);
    ring(ctx, x, y - 21, 5, "#c9962e", 3);
  };
  watchAt(378, 296, "#f6ead2");
  watchAt(416, 296, "#e8f0e8");
  if (right) watchAt(400, 268, "#f6e2e2");

  // Difference 9: oil lamp flame goes out.
  polygon(ctx, [[516, 312], [554, 312], [546, 292], [524, 292]], "#8a6428");
  ellipse(ctx, 535, 312, 24, 6, "#6b4d1e");
  roundedRect(ctx, 526, 262, 18, 32, 7, "rgba(220,235,240,0.35)");
  if (right) {
    line(ctx, 535, 288, 535, 276, "#33241a", 3);
    ellipse(ctx, 538, 268, 4, 7, "rgba(200,200,210,0.5)");
  } else {
    const glow = ctx.createRadialGradient(535, 278, 2, 535, 278, 42);
    glow.addColorStop(0, "rgba(255,200,90,0.9)");
    glow.addColorStop(1, "rgba(255,170,60,0)");
    ctx.fillStyle = glow;
    ctx.beginPath(); ctx.arc(535, 278, 42, 0, Math.PI * 2); ctx.fill();
    ellipse(ctx, 535, 278, 6, 12, "#ffb84d");
    ellipse(ctx, 535, 282, 3, 7, "#fff0b8");
  }

  vignette(ctx, W, H, 0.3);
  framePanel(ctx, W, H, "#c9962e");
}

function paintGlasshouse(ctx, right) {
  verticalGradient(ctx, 0, 0, W, H, [[0, "#cfeef2"], [0.55, "#a8dcc0"], [1, "#5d9a6b"]]);
  // Glass roof panes and mullions.
  ctx.strokeStyle = "rgba(70,120,110,0.55)";
  ctx.lineWidth = 4;
  for (let x = 0; x <= W; x += 102) line(ctx, x, 0, x - 30, 150, "rgba(70,120,110,0.5)", 4);
  line(ctx, 0, 74, W, 74, "rgba(70,120,110,0.45)", 4);
  line(ctx, 0, 150, W, 150, "rgba(70,120,110,0.45)", 4);
  clouds(ctx, 404, "rgba(255,255,255,0.55)", 4, 46);
  circle(ctx, 408, 44, 24, "#ffe98a");
  ring(ctx, 408, 44, 31, "rgba(255,217,77,0.6)", 5);

  // Difference 3: one pane gains a crack star.
  if (right) {
    ctx.strokeStyle = "rgba(40,80,90,0.9)";
    ctx.lineWidth = 2.4;
    for (let i = 0; i < 7; i += 1) {
      const a = (i / 7) * Math.PI * 2;
      line(ctx, 515, 72, 515 + Math.cos(a) * (18 + (i % 3) * 7), 72 + Math.sin(a) * (15 + (i % 2) * 8),
        "rgba(40,80,90,0.9)", 2.4);
    }
    circle(ctx, 515, 72, 4, "#eaf7f7");
  } else {
    sparkle(ctx, 515, 72, 13, "rgba(255,255,255,0.85)");
    sparkle(ctx, 540, 96, 8, "rgba(255,255,255,0.6)");
  }

  // Difference 1: hanging blooms turn from coral to violet.
  line(ctx, 90, 0, 90, 34, "#4a6b4f", 3);
  polygon(ctx, [[62, 34], [118, 34], [108, 62], [72, 62]], "#a85a3a");
  const bloom = right ? "#8a5fc9" : "#f2785c";
  const bloomCore = right ? "#ffd94d" : "#fff0b8";
  flower(ctx, 66, 74, 13, bloom, bloomCore);
  flower(ctx, 92, 84, 15, bloom, bloomCore);
  flower(ctx, 116, 72, 12, bloom, bloomCore);
  leaf(ctx, 74, 58, 26, 2.6, "#3f7d4a");
  leaf(ctx, 108, 58, 26, 0.5, "#4a8a4f");
  line(ctx, 196, 0, 196, 26, "#4a6b4f", 3);
  polygon(ctx, [[174, 26], [218, 26], [210, 48], [182, 48]], "#8a6b4a");
  flower(ctx, 196, 58, 11, "#f2b8c6", "#fff0b8");

  // Difference 2: a third butterfly joins the pair.
  butterfly(ctx, 272, 66, 1.15, "#f28c3c", "#5a3a8a");
  butterfly(ctx, 330, 50, 0.95, "#5a8ec9", "#fff0b8");
  if (right) butterfly(ctx, 300, 88, 1.0, "#c95a8a", "#fff0b8");

  // Background shrub row.
  const rand = seededRandom(505);
  for (let i = 0; i < 16; i += 1) {
    const x = 16 + i * 38 + rand() * 12;
    circle(ctx, x, 238 + rand() * 16, 24 + rand() * 14,
      ["#3f7d4a", "#4a8a4f", "#356b40"][i % 3]);
  }
  verticalGradient(ctx, 0, 252, W, 100, [[0, "#8a6b4a"], [1, "#66492e"]]);
  for (let i = 0; i < 40; i += 1) {
    ellipse(ctx, rand() * W, 262 + rand() * 80, 7, 3, "rgba(60,40,22,0.35)");
  }

  // Difference 4: tall plant loses two great leaves.
  roundedRect(ctx, 122, 228, 56, 42, 6, "#a85a3a");
  roundedRect(ctx, 116, 220, 68, 14, 5, "#c06a44");
  line(ctx, 150, 224, 150, 150, "#356b40", 6);
  leaf(ctx, 150, 196, 58, -2.7, "#3f7d4a");
  leaf(ctx, 150, 196, 58, -0.45, "#4a8a4f");
  leaf(ctx, 150, 168, 50, -2.9, "#4a8a4f");
  if (!right) {
    leaf(ctx, 150, 168, 50, -0.25, "#3f7d4a");
    leaf(ctx, 150, 146, 42, -1.57, "#5da362");
  } else {
    leaf(ctx, 150, 150, 34, -1.9, "#5da362");
  }
  flower(ctx, 118, 150, 10, "#f2b8c6", "#fff0b8");

  // Difference 5: watering can changes from teal to coral.
  const canColor = right ? "#f2785c" : "#2e8a9e";
  const canDark = right ? "#c95a40" : "#226b7a";
  roundedRect(ctx, 326, 146, 68, 50, 10, canColor);
  ellipse(ctx, 360, 146, 34, 8, canDark);
  polygon(ctx, [[330, 158], [292, 190], [304, 200], [336, 178]], canColor);
  ellipse(ctx, 296, 196, 13, 8, canDark, 0.7);
  ctx.beginPath();
  ctx.arc(402, 170, 20, -1.2, 1.2);
  ctx.strokeStyle = canDark; ctx.lineWidth = 7; ctx.stroke();
  circle(ctx, 360, 172, 11, "rgba(255,255,255,0.75)");
  flower(ctx, 360, 172, 8, "#f2b8c6", "#ffd94d");
  for (const dx of [-8, 0, 8]) {
    line(ctx, 292 + dx, 206, 286 + dx, 224, "rgba(90,160,220,0.8)", 3);
  }

  // Difference 6: seed sign number changes.
  line(ctx, 530, 238, 530, 196, "#6b4a2a", 6);
  roundedRect(ctx, 496, 164, 68, 42, 6, "#f2ddba");
  ctx.strokeStyle = "#8a6428"; ctx.lineWidth = 3; ctx.strokeRect(496, 164, 68, 42);
  text(ctx, right ? "No. 12" : "No. 7", 530, 186, 21, "#5a3a22");
  flower(ctx, 508, 176, 6, "#f2785c", "#ffd94d");
  flower(ctx, 552, 196, 6, "#8a5fc9", "#ffd94d");

  // Difference 7: three terracotta pots become four.
  const potAt = (x, s, bloomColor) => {
    polygon(ctx, [[x - 17 * s, 282], [x + 17 * s, 282], [x + 12 * s, 314], [x - 12 * s, 314]], "#b56545");
    roundedRect(ctx, x - 19 * s, 274, 38 * s, 11 * s, 4, "#c97652");
    leaf(ctx, x, 276, 24 * s, -2.2, "#4a8a4f");
    leaf(ctx, x, 276, 24 * s, -0.9, "#3f7d4a");
    flower(ctx, x, 262, 9 * s, bloomColor, "#ffd94d");
  };
  potAt(66, 1, "#f2785c");
  potAt(108, 1.1, "#f2b8c6");
  potAt(150, 0.95, "#ffd94d");
  if (right) potAt(105, 0.8, "#8a5fc9");

  // Difference 8: the seedling sprout is gone, only soil remains.
  polygon(ctx, [[268, 282], [332, 282], [322, 320], [278, 320]], "#7a5230");
  roundedRect(ctx, 262, 274, 76, 13, 5, "#96683c");
  ellipse(ctx, 300, 280, 30, 6, "#4a3420");
  if (!right) {
    line(ctx, 300, 278, 300, 252, "#4a8a4f", 5);
    leaf(ctx, 300, 258, 30, -2.5, "#5da362");
    leaf(ctx, 300, 258, 30, -0.65, "#4a8a4f");
    circle(ctx, 300, 248, 6, "#8fd07f");
  } else {
    ellipse(ctx, 292, 278, 8, 4, "#66492e");
    ellipse(ctx, 310, 279, 7, 4, "#66492e");
  }

  // Difference 9: garden frog turns from green to golden.
  const frog = right ? "#e8b93e" : "#4a9a5f";
  const frogDark = right ? "#b8860b" : "#356b40";
  ellipse(ctx, 490, 300, 30, 19, frog);
  circle(ctx, 472, 282, 10, frog);
  circle(ctx, 508, 282, 10, frog);
  circle(ctx, 472, 282, 5.5, "#fff");
  circle(ctx, 508, 282, 5.5, "#fff");
  circle(ctx, 472, 283, 2.8, "#1d2b1f");
  circle(ctx, 508, 283, 2.8, "#1d2b1f");
  ctx.beginPath();
  ctx.arc(490, 296, 14, 0.25, Math.PI - 0.25);
  ctx.strokeStyle = frogDark; ctx.lineWidth = 3.4; ctx.stroke();
  ellipse(ctx, 462, 314, 13, 6, frogDark);
  ellipse(ctx, 518, 314, 13, 6, frogDark);
  circle(ctx, 478, 302, 4, frogDark);
  circle(ctx, 502, 306, 3.4, frogDark);
  ellipse(ctx, 490, 322, 44, 7, "rgba(70,140,180,0.55)");

  vignette(ctx, W, H, 0.16);
  framePanel(ctx, W, H, "#3f7d4a");
}

function paintMarket(ctx, right) {
  verticalGradient(ctx, 0, 0, W, H, [[0, "#241a3d"], [0.55, "#3d2450"], [1, "#2a1a30"]]);
  const rand = seededRandom(606);
  for (let i = 0; i < 60; i += 1) {
    sparkle(ctx, rand() * W, rand() * 130, 1.6 + rand() * 2, "rgba(255,240,200,0.8)");
  }
  // Rooftop silhouettes.
  polygon(ctx, [[0, 150], [90, 108], [180, 150], [270, 116], [370, 150], [470, 110], [612, 146], [612, 190], [0, 190]], "#1c1330");
  for (let i = 0; i < 14; i += 1) {
    const wx = 22 + i * 43;
    roundedRect(ctx, wx, 152 + (i % 3) * 8, 13, 17, 2, i % 4 === 0 ? "#42506b" : "#ffd94d");
  }

  // Difference 2: extra stars gather over the roofs.
  star(ctx, 272, 52, 9, "#ffe98a");
  star(ctx, 330, 70, 7, "#fff0b8");
  if (right) {
    star(ctx, 300, 38, 11, "#ffd94d");
    star(ctx, 302, 84, 8, "#ffe98a");
    sparkle(ctx, 262, 82, 7, "#fff6da");
    sparkle(ctx, 340, 42, 7, "#fff6da");
  }
  circle(ctx, 428, 48, 17, "#f2e6c8");
  circle(ctx, 436, 43, 14, "#241a3d");

  // Difference 1: string-light bulbs swap warm amber for teal and rose.
  const bulbColors = right
    ? ["#5fe3d0", "#f28cb8", "#5fe3d0", "#f28cb8", "#5fe3d0", "#f28cb8", "#5fe3d0"]
    : ["#ffd94d", "#ffb84d", "#ffd94d", "#ffb84d", "#ffd94d", "#ffb84d", "#ffd94d"];
  ctx.beginPath();
  ctx.moveTo(8, 44);
  ctx.quadraticCurveTo(85, 96, 168, 50);
  ctx.strokeStyle = "rgba(20,12,30,0.9)"; ctx.lineWidth = 3; ctx.stroke();
  bulbColors.forEach((color, i) => {
    const t = (i + 0.5) / bulbColors.length;
    const x = 8 + t * 160;
    const y = 44 + Math.sin(t * Math.PI) * 34 + t * 6;
    const glow = ctx.createRadialGradient(x, y + 8, 1, x, y + 8, 17);
    glow.addColorStop(0, color);
    glow.addColorStop(1, "rgba(255,200,90,0)");
    ctx.fillStyle = glow;
    ctx.beginPath(); ctx.arc(x, y + 8, 17, 0, Math.PI * 2); ctx.fill();
    circle(ctx, x, y + 8, 6.5, color);
  });
  ctx.beginPath();
  ctx.moveTo(180, 40);
  ctx.quadraticCurveTo(310, 84, 452, 42);
  ctx.strokeStyle = "rgba(20,12,30,0.9)"; ctx.lineWidth = 3; ctx.stroke();
  for (let i = 0; i < 9; i += 1) {
    const t = (i + 0.5) / 9;
    const x = 180 + t * 272;
    const y = 40 + Math.sin(t * Math.PI) * 26;
    circle(ctx, x, y + 7, 5, ["#ffd94d", "#f2785c", "#5fe3d0"][i % 3]);
  }

  // Difference 3: stall sign number changes.
  roundedRect(ctx, 482, 48, 76, 54, 7, "#7a2e4a");
  ctx.strokeStyle = "#ffd94d"; ctx.lineWidth = 3; ctx.strokeRect(482, 48, 76, 54);
  text(ctx, right ? "24" : "42", 520, 72, 30, "#ffd94d");
  text(ctx, "TEA", 520, 94, 12, "#f2d9e2");

  // Market ground.
  verticalGradient(ctx, 0, 258, W, 94, [[0, "#4a2e42"], [1, "#331f30"]]);
  for (let i = 0; i < 30; i += 1) {
    ellipse(ctx, rand() * W, 272 + rand() * 68, 12, 3.4, "rgba(255,210,150,0.14)");
  }

  // Left stall. Difference 4: awning stripes swap colour.
  const stripeA = right ? "#2e8a9e" : "#c94f6b";
  for (let i = 0; i < 6; i += 1) {
    polygon(ctx, [[52 + i * 30, 150], [82 + i * 30, 150], [88 + i * 30, 190], [46 + i * 30, 190]],
      i % 2 === 0 ? stripeA : "#f2ddba");
  }
  roundedRect(ctx, 60, 228, 168, 14, 4, "#6b4230");
  line(ctx, 70, 190, 70, 262, "#4a2e20", 6);
  line(ctx, 218, 190, 218, 262, "#4a2e20", 6);
  [92, 128, 164, 198].forEach((jx, i) => {
    roundedRect(ctx, jx - 13, 198, 26, 32, 6, ["#e8a13c", "#c94f6b", "#5da362", "#8a5fc9"][i]);
    roundedRect(ctx, jx - 9, 191, 18, 8, 3, "#f2ddba");
  });

  // Difference 5: the great paper lantern changes colour.
  line(ctx, 350, 96, 350, 128, "#1c1330", 3);
  lantern(ctx, 350, 166, 1.65, right ? "#5fe3d0" : "#f2543c",
    right ? "rgba(95,227,208,0.5)" : "rgba(255,120,80,0.55)");
  lantern(ctx, 272, 196, 0.9, "#ffb84d", "rgba(255,190,80,0.45)");
  lantern(ctx, 432, 200, 0.85, "#f28cb8", "rgba(242,140,184,0.4)");

  // Right stall. Difference 6: spice jars drop from four to three.
  polygon(ctx, [[470, 150], [600, 150], [612, 188], [458, 188]], "#5a3a7a");
  for (let i = 0; i < 5; i += 1) {
    polygon(ctx, [[470 + i * 26, 150], [496 + i * 26, 150], [500 + i * 26, 188], [466 + i * 26, 188]],
      i % 2 === 0 ? "#5a3a7a" : "#e8d9f2");
  }
  roundedRect(ctx, 466, 228, 138, 14, 4, "#6b4230");
  line(ctx, 476, 188, 476, 262, "#4a2e20", 6);
  line(ctx, 594, 188, 594, 262, "#4a2e20", 6);
  const jarColors = ["#e8a13c", "#c94f43", "#5da362", "#f2d13c"];
  const jarCount = right ? 3 : 4;
  for (let i = 0; i < jarCount; i += 1) {
    const jx = 492 + i * 34 + (right ? 16 : 0);
    roundedRect(ctx, jx - 13, 196, 26, 34, 7, jarColors[i]);
    roundedRect(ctx, jx - 9, 189, 18, 8, 3, "#f2ddba");
    circle(ctx, jx, 213, 6, "rgba(255,255,255,0.55)");
  }

  // Difference 7: the market cat is missing on the twin.
  roundedRect(ctx, 58, 308, 104, 12, 4, "#5a3a5e");
  if (right) {
    ellipse(ctx, 110, 304, 26, 7, "#6b4a70");
    circle(ctx, 92, 298, 6, "#8a6a90");
  } else {
    catSilhouette(ctx, 108, 292, 1.25, "#17101f", "#ffd94d");
    ring(ctx, 108, 292, 30, "rgba(255,217,77,0.25)", 2);
  }

  // Difference 8: fruit crate turns from oranges to plums.
  roundedRect(ctx, 252, 272, 106, 46, 5, "#8a5f36");
  line(ctx, 252, 288, 358, 288, "#66492e", 4);
  line(ctx, 252, 304, 358, 304, "#66492e", 4);
  const fruit = right ? "#7a3a8a" : "#f28c3c";
  const fruitHi = right ? "#a86bc9" : "#ffb84d";
  [[276, 268], [304, 262], [332, 268], [290, 252], [318, 252]].forEach(([fx, fy]) => {
    circle(ctx, fx, fy, 14, fruit);
    circle(ctx, fx - 4, fy - 4, 4.5, fruitHi);
    leaf(ctx, fx, fy - 13, 13, -0.7, "#4a8a4f");
  });

  // Difference 9: woven basket pattern gains bold bands.
  polygon(ctx, [[452, 262], [538, 262], [526, 318], [464, 318]], "#b57f4e");
  ctx.beginPath();
  ctx.arc(495, 262, 34, Math.PI, 0);
  ctx.strokeStyle = "#8a5f36"; ctx.lineWidth = 6; ctx.stroke();
  if (right) {
    roundedRect(ctx, 458, 276, 74, 11, 3, "#c94f6b");
    roundedRect(ctx, 462, 296, 66, 11, 3, "#2e8a9e");
  } else {
    for (let i = 0; i < 4; i += 1) line(ctx, 458, 274 + i * 12, 532, 274 + i * 12, "#8a5f36", 3);
    for (let i = 0; i < 6; i += 1) line(ctx, 466 + i * 13, 264, 470 + i * 11, 316, "#96683c", 3);
  }
  ellipse(ctx, 495, 262, 43, 9, "#c9965e");
  circle(ctx, 478, 254, 11, "#e8d9b8");
  circle(ctx, 500, 250, 12, "#f2ddba");
  circle(ctx, 518, 256, 10, "#e8d9b8");

  vignette(ctx, W, H, 0.3);
  framePanel(ctx, W, H, "#a86bc9");
}

function paintObservatory(ctx, right) {
  verticalGradient(ctx, 0, 0, W, H, [[0, "#141c3d"], [0.6, "#24305e"], [1, "#1a2348"]]);
  const rand = seededRandom(707);
  for (let i = 0; i < 110; i += 1) {
    sparkle(ctx, rand() * W, rand() * 210, 1.2 + rand() * 2.2, "rgba(255,246,218,0.85)");
  }
  // Dome ribs.
  ctx.strokeStyle = "rgba(140,160,220,0.35)";
  ctx.lineWidth = 4;
  for (const rx of [120, 260, 400, 530]) {
    ctx.beginPath();
    ctx.arc(306, 240, rx, Math.PI * 1.08, Math.PI * 1.92);
    ctx.stroke();
  }
  line(ctx, 0, 232, W, 232, "rgba(140,160,220,0.4)", 4);

  // Difference 1: full moon becomes a crescent.
  const moonGlow = ctx.createRadialGradient(95, 75, 4, 95, 75, 56);
  moonGlow.addColorStop(0, "rgba(240,236,200,0.8)");
  moonGlow.addColorStop(1, "rgba(240,236,200,0)");
  ctx.fillStyle = moonGlow;
  ctx.beginPath(); ctx.arc(95, 75, 56, 0, Math.PI * 2); ctx.fill();
  circle(ctx, 95, 75, 31, "#f2e6c8");
  if (right) {
    circle(ctx, 112, 66, 27, "#1a2450");
  } else {
    circle(ctx, 84, 64, 6, "#d9cba4");
    circle(ctx, 104, 86, 5, "#d9cba4");
    circle(ctx, 98, 56, 3.6, "#d9cba4");
  }

  // Difference 2: constellation gains two bright stars.
  const constel = [[258, 78], [282, 52], [308, 70], [332, 44], [356, 66]];
  ctx.strokeStyle = "rgba(255,233,168,0.65)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  constel.forEach(([x, y], i) => { if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y); });
  ctx.stroke();
  constel.forEach(([x, y]) => star(ctx, x, y, 7, "#ffe98a"));
  if (right) {
    line(ctx, 308, 70, 305, 96, "rgba(255,233,168,0.65)", 2);
    line(ctx, 305, 96, 282, 52, "rgba(255,233,168,0.4)", 2);
    star(ctx, 305, 100, 9, "#ffd94d");
    star(ctx, 268, 104, 7, "#ffe98a");
    line(ctx, 268, 104, 305, 100, "rgba(255,233,168,0.5)", 2);
  }

  // Difference 3: ringed planet changes colour family.
  circle(ctx, 520, 80, 24, right ? "#5fe3d0" : "#e8a13c");
  ellipse(ctx, 520, 72, 24, 7, right ? "#3ab8a8" : "#c97f2e");
  ellipse(ctx, 520, 90, 24, 7, right ? "#8ff0e0" : "#f2c46b");
  ctx.save();
  ctx.translate(520, 80);
  ctx.rotate(-0.32);
  ctx.beginPath();
  ctx.ellipse(0, 0, 42, 11, 0, 0, Math.PI * 2);
  ctx.strokeStyle = right ? "#f28cb8" : "#f2ddba";
  ctx.lineWidth = 6;
  ctx.stroke();
  ctx.restore();
  circle(ctx, 470, 46, 6, "#bfe3ea");
  circle(ctx, 566, 126, 5, "#f2b8c6");

  // Floor.
  verticalGradient(ctx, 0, 252, W, 100, [[0, "#2e2a4a"], [1, "#1e1a36"]]);
  line(ctx, 0, 252, W, 252, "#4a4470", 4);
  for (let i = 0; i < 7; i += 1) line(ctx, 40 + i * 88, 252, 10 + i * 88, 352, "rgba(120,130,190,0.25)", 3);

  // Difference 4: telescope swings to a steeper angle, brass to teal.
  const tubeColor = right ? "#2e8a9e" : "#c9962e";
  ctx.save();
  ctx.translate(150, 196);
  ctx.rotate(right ? -0.98 : -0.55);
  roundedRect(ctx, -64, -13, 128, 26, 12, tubeColor);
  roundedRect(ctx, 44, -16, 26, 32, 8, right ? "#226b7a" : "#a87c34");
  roundedRect(ctx, -78, -8, 18, 16, 6, "#33241a");
  ring(ctx, -20, 0, 14, "rgba(255,255,255,0.5)", 4);
  ring(ctx, 24, 0, 14, "rgba(255,255,255,0.5)", 4);
  ctx.restore();
  line(ctx, 150, 206, 112, 268, "#8a6428", 7);
  line(ctx, 150, 206, 150, 272, "#8a6428", 7);
  line(ctx, 150, 206, 190, 268, "#8a6428", 7);
  circle(ctx, 150, 204, 10, "#5a3a22");

  // Difference 5: star chart redraws its plotted path.
  roundedRect(ctx, 306, 124, 118, 96, 5, "#e8dcc0");
  ctx.strokeStyle = "#8a6428"; ctx.lineWidth = 3; ctx.strokeRect(306, 124, 118, 96);
  circle(ctx, 365, 172, 34, "#24305e");
  ring(ctx, 365, 172, 34, "#c9962e", 3);
  ring(ctx, 365, 172, 22, "rgba(255,233,168,0.5)", 2);
  const chartStars = right
    ? [[340, 150], [358, 168], [382, 156], [392, 182], [366, 194]]
    : [[338, 188], [354, 166], [374, 180], [390, 152], [352, 146]];
  ctx.strokeStyle = "#ffd94d"; ctx.lineWidth = 2.4;
  ctx.beginPath();
  chartStars.forEach(([x, y], i) => { if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y); });
  ctx.stroke();
  chartStars.forEach(([x, y]) => star(ctx, x, y, 6, "#ffe98a"));
  text(ctx, "CHART IV", 365, 136, 11, "#5a3a22");

  // Difference 6: astrolabe dial numeral changes.
  circle(ctx, 535, 190, 34, "#8a6428");
  circle(ctx, 535, 190, 28, "#e8dcc0");
  ring(ctx, 535, 190, 28, "#c9962e", 3);
  for (let i = 0; i < 12; i += 1) {
    const a = (i / 12) * Math.PI * 2;
    line(ctx, 535 + Math.cos(a) * 22, 190 + Math.sin(a) * 22,
      535 + Math.cos(a) * 27, 190 + Math.sin(a) * 27, "#5a3a22", 2.4);
  }
  text(ctx, right ? "IX" : "VI", 535, 190, 19, "#7a2e2e");
  line(ctx, 535, 156, 535, 142, "#c9962e", 4);
  ring(ctx, 535, 136, 7, "#c9962e", 3.4);

  // Difference 7: book stack grows by one volume.
  const bookAt = (x, y, w, color) => {
    roundedRect(ctx, x, y, w, 17, 3, color);
    roundedRect(ctx, x + 6, y + 3, w - 12, 11, 2, "rgba(255,246,224,0.85)");
    line(ctx, x + 12, y, x + 12, y + 17, "rgba(0,0,0,0.3)", 3);
  };
  bookAt(58, 306, 96, "#7a2e4a");
  bookAt(66, 288, 84, "#2e5a7a");
  bookAt(74, 270, 72, "#3f7d4a");
  if (right) bookAt(84, 252, 56, "#c9962e");
  else star(ctx, 105, 258, 9, "#ffd94d");

  // Difference 8: orrery's great planet turns from amber to violet.
  ellipse(ctx, 300, 322, 62, 12, "#332e52");
  roundedRect(ctx, 288, 296, 24, 24, 4, "#8a6428");
  ring(ctx, 300, 282, 44, "rgba(201,150,46,0.7)", 3);
  ring(ctx, 300, 282, 28, "rgba(201,150,46,0.5)", 2.4);
  circle(ctx, 300, 282, 13, "#ffd94d");
  circle(ctx, 300, 282, 8, "#ffe98a");
  line(ctx, 300, 282, 338, 262, "#c9962e", 3);
  circle(ctx, 342, 260, 11, right ? "#8a5fc9" : "#e8a13c");
  circle(ctx, 338, 256, 3.6, "rgba(255,255,255,0.7)");
  line(ctx, 300, 282, 278, 300, "#c9962e", 2.6);
  circle(ctx, 274, 304, 7, "#5a8ec9");
  circle(ctx, 326, 306, 5.5, "#c95a6b");

  // Difference 9: desk candle is snuffed out.
  roundedRect(ctx, 446, 306, 88, 12, 4, "#4a3420");
  roundedRect(ctx, 480, 272, 20, 36, 4, "#f2e6c8");
  ellipse(ctx, 490, 272, 10, 4, "#e8d9b8");
  if (right) {
    line(ctx, 490, 272, 490, 262, "#33241a", 3);
    ellipse(ctx, 494, 254, 4, 8, "rgba(200,200,220,0.55)");
  } else {
    const glow = ctx.createRadialGradient(490, 258, 2, 490, 258, 44);
    glow.addColorStop(0, "rgba(255,200,90,0.9)");
    glow.addColorStop(1, "rgba(255,170,60,0)");
    ctx.fillStyle = glow;
    ctx.beginPath(); ctx.arc(490, 258, 44, 0, Math.PI * 2); ctx.fill();
    ellipse(ctx, 490, 258, 6.5, 13, "#ffb84d");
    ellipse(ctx, 490, 262, 3.2, 7.5, "#fff0b8");
  }
  roundedRect(ctx, 452, 288, 22, 20, 3, "#7a2e4a");
  circle(ctx, 463, 298, 6, "#ffd94d");

  vignette(ctx, W, H, 0.3);
  framePanel(ctx, W, H, "#8a9ad9");
}

const PAINTERS = [paintHarbor, paintClockmaker, paintGlasshouse, paintMarket, paintObservatory];

export function paintScene(ctx, levelIndex, right) {
  const painter = PAINTERS[levelIndex] || PAINTERS[0];
  painter(ctx, !!right);
}

export const SCENE_NAMES = [
  "Harbor at Dawn",
  "The Clockmaker's Bench",
  "Glasshouse Noon",
  "Night Market",
  "Observatory Dusk",
];
