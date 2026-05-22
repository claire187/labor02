import { MEDALS } from "./questions.js";

export function createMedalCanvas({ score, total, theme = "base" }) {
  const canvas = document.createElement("canvas");
  const size = 900;
  canvas.width = size;
  canvas.height = size;
  canvas.className = "medal-canvas";

  const ctx = canvas.getContext("2d");
  const cx = size / 2;
  const cy = size / 2;
  const r = size * 0.42;

  const isFull = score === total;
  const meta = isFull ? MEDALS.full : MEDALS.base;

  // 背景圆盘
  const grad = ctx.createRadialGradient(cx - r * 0.3, cy - r * 0.35, r * 0.1, cx, cy, r * 1.2);
  grad.addColorStop(0, "#fff6d5");
  grad.addColorStop(0.45, isFull ? "#ffd35a" : "#ffcf4b");
  grad.addColorStop(1, isFull ? "#f7b72a" : "#f0a91c");
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.fill();

  // 外环
  ctx.lineWidth = size * 0.035;
  ctx.strokeStyle = "rgba(59, 47, 0, 0.22)";
  ctx.beginPath();
  ctx.arc(cx, cy, r * 1.02, 0, Math.PI * 2);
  ctx.stroke();

  // 麦穗装饰（满分）
  if (isFull) {
    drawWheat(ctx, cx, cy, r * 1.04);
  }

  // 中心图标（劳动双手简化）
  drawHands(ctx, cx, cy - r * 0.08, r * 0.58, isFull);

  // 标题
  ctx.textAlign = "center";
  ctx.fillStyle = "#3b2f00";
  ctx.font = `900 ${Math.floor(size * 0.06)}px ui-sans-serif, system-ui, "PingFang SC", "Microsoft YaHei"`;
  ctx.fillText(meta.title, cx, cy + r * 0.56);

  // 副标题
  ctx.fillStyle = "rgba(59, 47, 0, 0.78)";
  ctx.font = `700 ${Math.floor(size * 0.032)}px ui-sans-serif, system-ui, "PingFang SC", "Microsoft YaHei"`;
  wrapText(ctx, meta.subtitle, cx, cy + r * 0.68, r * 1.55, Math.floor(size * 0.044));

  // 分数
  ctx.fillStyle = "rgba(21, 48, 42, 0.78)";
  ctx.font = `800 ${Math.floor(size * 0.032)}px ui-sans-serif, system-ui, "PingFang SC", "Microsoft YaHei"`;
  ctx.fillText(`本次得分：${score} / ${total}`, cx, cy + r * 0.9);

  return canvas;
}

export function downloadCanvasPng(canvas, filename = "labor-medal.png") {
  const link = document.createElement("a");
  link.download = filename;
  link.href = canvas.toDataURL("image/png");
  link.click();
}

function wrapText(ctx, text, x, y, maxWidth, lineHeight) {
  const words = String(text).split("");
  let line = "";
  let row = 0;
  for (const ch of words) {
    const testLine = line + ch;
    const metrics = ctx.measureText(testLine);
    if (metrics.width > maxWidth && line) {
      ctx.fillText(line, x, y + row * lineHeight);
      line = ch;
      row += 1;
    } else {
      line = testLine;
    }
  }
  if (line) ctx.fillText(line, x, y + row * lineHeight);
}

function drawHands(ctx, cx, cy, size, isFull) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.fillStyle = isFull ? "rgba(255,255,255,0.95)" : "rgba(255,255,255,0.92)";
  ctx.strokeStyle = "rgba(59, 47, 0, 0.26)";
  ctx.lineWidth = 8;

  // 左手掌
  roundedRect(ctx, -size * 0.55, -size * 0.12, size * 0.52, size * 0.46, size * 0.18);
  ctx.fill();
  ctx.stroke();

  // 右手掌
  roundedRect(ctx, size * 0.03, -size * 0.12, size * 0.52, size * 0.46, size * 0.18);
  ctx.fill();
  ctx.stroke();

  // 合作心形
  ctx.fillStyle = isFull ? "rgba(31,179,138,0.85)" : "rgba(31,179,138,0.72)";
  ctx.beginPath();
  const heartSize = size * 0.16;
  ctx.moveTo(0, size * 0.1);
  ctx.bezierCurveTo(-heartSize, 0, -heartSize, -heartSize, 0, -heartSize * 0.55);
  ctx.bezierCurveTo(heartSize, -heartSize, heartSize, 0, 0, heartSize);
  ctx.fill();

  // 手指（简单线条）
  ctx.strokeStyle = "rgba(59, 47, 0, 0.18)";
  ctx.lineWidth = 6;
  for (let i = 0; i < 4; i += 1) {
    ctx.beginPath();
    ctx.moveTo(-size * 0.46 + i * size * 0.12, -size * 0.08);
    ctx.lineTo(-size * 0.46 + i * size * 0.12, -size * 0.16);
    ctx.stroke();
  }
  for (let i = 0; i < 4; i += 1) {
    ctx.beginPath();
    ctx.moveTo(size * 0.1 + i * size * 0.12, -size * 0.08);
    ctx.lineTo(size * 0.1 + i * size * 0.12, -size * 0.16);
    ctx.stroke();
  }

  ctx.restore();
}

function drawWheat(ctx, cx, cy, radius) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.strokeStyle = "rgba(59, 47, 0, 0.22)";
  ctx.lineWidth = 6;
  ctx.lineCap = "round";

  for (let side = -1; side <= 1; side += 2) {
    ctx.save();
    ctx.scale(side, 1);
    ctx.rotate(-0.18);
    ctx.beginPath();
    ctx.moveTo(radius * 0.56, -radius * 0.38);
    ctx.quadraticCurveTo(radius * 0.86, 0, radius * 0.56, radius * 0.42);
    ctx.stroke();

    ctx.fillStyle = "rgba(59, 47, 0, 0.18)";
    for (let i = 0; i < 8; i += 1) {
      const t = -0.34 + i * 0.095;
      const x = radius * (0.62 + i * 0.03);
      const y = radius * t;
      ctx.beginPath();
      ctx.ellipse(x, y, radius * 0.06, radius * 0.025, -0.6, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }
  ctx.restore();
}

function roundedRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

