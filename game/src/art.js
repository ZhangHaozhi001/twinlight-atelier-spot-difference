// art.js — shared procedural painters for the twin paintings.
// Every shape is drawn with canvas paths; the game ships no image assets.
// A seeded generator keeps both panels pixel-identical apart from the
// nine deliberate differences each scene painter applies.

export function seededRandom(seed) {
  let state = seed >>> 0;
  return function next() {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function verticalGradient(ctx, x, y, w, h, stops) {
  const grad = ctx.createLinearGradient(x, y, x, y + h);
  for (const [offset, color] of stops) grad.addColorStop(offset, color);
  ctx.fillStyle = grad;
  ctx.fillRect(x, y, w, h);
}

export function circle(ctx, x, y, r, fill) {
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fillStyle = fill;
  ctx.fill();
}

export function ring(ctx, x, y, r, stroke, width) {
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.strokeStyle = stroke;
  ctx.lineWidth = width;
  ctx.stroke();
}

export function ellipse(ctx, x, y, rx, ry, fill, rotation) {
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, rotation || 0, 0, Math.PI * 2);
  ctx.fillStyle = fill;
  ctx.fill();
}

export function roundedRect(ctx, x, y, w, h, r, fill) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
  ctx.fillStyle = fill;
  ctx.fill();
}

export function polygon(ctx, points, fill) {
  ctx.beginPath();
  ctx.moveTo(points[0][0], points[0][1]);
  for (let i = 1; i < points.length; i += 1) ctx.lineTo(points[i][0], points[i][1]);
  ctx.closePath();
  ctx.fillStyle = fill;
  ctx.fill();
}

export function line(ctx, x1, y1, x2, y2, stroke, width) {
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.strokeStyle = stroke;
  ctx.lineWidth = width;
  ctx.lineCap = "round";
  ctx.stroke();
}

export function star(ctx, x, y, r, fill, points) {
  const spikes = points || 5;
  ctx.beginPath();
  for (let i = 0; i < spikes * 2; i += 1) {
    const radius = i % 2 === 0 ? r : r * 0.45;
    const angle = (i / (spikes * 2)) * Math.PI * 2 - Math.PI / 2;
    const px = x + Math.cos(angle) * radius;
    const py = y + Math.sin(angle) * radius;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fillStyle = fill;
  ctx.fill();
}

export function sparkle(ctx, x, y, r, fill) {
  star(ctx, x, y, r, fill, 4);
}

export function gear(ctx, x, y, r, teeth, fill, holeFill, rotation) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rotation || 0);
  ctx.beginPath();
  const steps = teeth * 4;
  for (let i = 0; i <= steps; i += 1) {
    const phase = i % 4;
    const radius = phase === 1 || phase === 2 ? r : r * 0.82;
    const angle = (i / steps) * Math.PI * 2;
    const px = Math.cos(angle) * radius;
    const py = Math.sin(angle) * radius;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fillStyle = fill;
  ctx.fill();
  circle(ctx, 0, 0, r * 0.34, holeFill);
  circle(ctx, 0, 0, r * 0.14, fill);
  ctx.restore();
}

export function lantern(ctx, x, y, scale, bodyColor, glowColor) {
  const s = scale || 1;
  if (glowColor) {
    const grad = ctx.createRadialGradient(x, y, 2, x, y, 34 * s);
    grad.addColorStop(0, glowColor);
    grad.addColorStop(1, "rgba(255,190,80,0)");
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(x, y, 34 * s, 0, Math.PI * 2);
    ctx.fill();
  }
  ellipse(ctx, x, y, 13 * s, 16 * s, bodyColor);
  ctx.strokeStyle = "rgba(60,30,10,0.55)";
  ctx.lineWidth = 1.4 * s;
  for (const dx of [-8, -4, 0, 4, 8]) {
    ctx.beginPath();
    ctx.ellipse(x, y, Math.max(2, (13 - Math.abs(dx)) * s), 16 * s, 0, 0, Math.PI * 2);
    ctx.stroke();
  }
  roundedRect(ctx, x - 6 * s, y - 20 * s, 12 * s, 5 * s, 2, "#5a3a14");
  roundedRect(ctx, x - 6 * s, y + 15 * s, 12 * s, 5 * s, 2, "#5a3a14");
  line(ctx, x, y + 20 * s, x, y + 30 * s, "#e8b93e", 2 * s);
  circle(ctx, x, y + 32 * s, 2.6 * s, "#e8b93e");
}

export function leaf(ctx, x, y, len, angle, fill) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.quadraticCurveTo(len * 0.5, -len * 0.34, len, 0);
  ctx.quadraticCurveTo(len * 0.5, len * 0.34, 0, 0);
  ctx.fillStyle = fill;
  ctx.fill();
  line(ctx, 2, 0, len - 3, 0, "rgba(20,60,25,0.45)", 1.4);
  ctx.restore();
}

export function flower(ctx, x, y, r, petal, centre) {
  for (let i = 0; i < 6; i += 1) {
    const angle = (i / 6) * Math.PI * 2;
    ellipse(ctx, x + Math.cos(angle) * r * 0.72, y + Math.sin(angle) * r * 0.72,
      r * 0.62, r * 0.42, petal, angle);
  }
  circle(ctx, x, y, r * 0.42, centre);
}

export function butterfly(ctx, x, y, scale, wingColor, spotColor) {
  const s = scale || 1;
  ellipse(ctx, x - 9 * s, y - 6 * s, 10 * s, 7 * s, wingColor, -0.6);
  ellipse(ctx, x + 9 * s, y - 6 * s, 10 * s, 7 * s, wingColor, 0.6);
  ellipse(ctx, x - 8 * s, y + 6 * s, 8 * s, 6 * s, wingColor, 0.5);
  ellipse(ctx, x + 8 * s, y + 6 * s, 8 * s, 6 * s, wingColor, -0.5);
  circle(ctx, x - 10 * s, y - 7 * s, 2.6 * s, spotColor);
  circle(ctx, x + 10 * s, y - 7 * s, 2.6 * s, spotColor);
  ellipse(ctx, x, y, 2.6 * s, 10 * s, "#33241a");
  line(ctx, x, y - 9 * s, x - 7 * s, y - 16 * s, "#33241a", 1.4 * s);
  line(ctx, x, y - 9 * s, x + 7 * s, y - 16 * s, "#33241a", 1.4 * s);
}

export function catSilhouette(ctx, x, y, scale, fill, eyeColor) {
  const s = scale || 1;
  ellipse(ctx, x, y + 8 * s, 17 * s, 12 * s, fill);
  circle(ctx, x - 12 * s, y - 6 * s, 10 * s, fill);
  polygon(ctx, [[x - 20 * s, y - 12 * s], [x - 17 * s, y - 22 * s], [x - 11 * s, y - 14 * s]], fill);
  polygon(ctx, [[x - 10 * s, y - 15 * s], [x - 5 * s, y - 23 * s], [x - 2 * s, y - 13 * s]], fill);
  ctx.beginPath();
  ctx.moveTo(x + 15 * s, y + 12 * s);
  ctx.quadraticCurveTo(x + 30 * s, y + 4 * s, x + 26 * s, y - 12 * s);
  ctx.strokeStyle = fill;
  ctx.lineWidth = 5 * s;
  ctx.lineCap = "round";
  ctx.stroke();
  circle(ctx, x - 15 * s, y - 7 * s, 1.8 * s, eyeColor);
  circle(ctx, x - 8 * s, y - 7 * s, 1.8 * s, eyeColor);
}

export function text(ctx, value, x, y, size, fill, align, weight) {
  ctx.font = `${weight || "bold"} ${size}px Georgia, serif`;
  ctx.textAlign = align || "center";
  ctx.textBaseline = "middle";
  ctx.fillStyle = fill;
  ctx.fillText(value, x, y);
}

export function vignette(ctx, w, h, strength) {
  const grad = ctx.createRadialGradient(w / 2, h / 2, h * 0.42, w / 2, h / 2, w * 0.72);
  grad.addColorStop(0, "rgba(0,0,0,0)");
  grad.addColorStop(1, `rgba(10,6,16,${strength || 0.32})`);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);
}

export function framePanel(ctx, w, h, accent) {
  ctx.strokeStyle = "#0f0a16";
  ctx.lineWidth = 6;
  ctx.strokeRect(3, 3, w - 6, h - 6);
  ctx.strokeStyle = accent;
  ctx.lineWidth = 2.4;
  ctx.strokeRect(7, 7, w - 14, h - 14);
  for (const [cx, cy] of [[14, 14], [w - 14, 14], [14, h - 14], [w - 14, h - 14]]) {
    circle(ctx, cx, cy, 3.4, accent);
  }
}
