// "Fim de ano" kit for the Sand Walk banners (December edition of the 3-sungas offer, no Black seal).
// Look: deep emerald night + champagne gold (réveillon lights, fireworks, a few sparkles) — festive without
// Christmas clichés. Brand stays: #FFCC29 on price/CTA, Syne bold titles, Inter support, + Instrument Serif
// italic for one editorial line.
const EM0 = '#020C08', EM1 = '#072118', EM2 = '#0B2E22', GOLD = '#E9C77B', GOLD_HI = '#FBE7B0', MUTED = '#8FA89C';
const rnd = (() => { let s = 7; return () => (s = (s * 16807) % 2147483647) / 2147483647; })();

function bgSeason(glows) {
  // emerald night: lighter centre-top, near black at the edges
  const g0 = ctx.createRadialGradient(W * 0.5, H * 0.35, 20, W * 0.5, H * 0.4, Math.max(W, H) * 0.85);
  g0.addColorStop(0, EM2); g0.addColorStop(0.45, EM1); g0.addColorStop(1, EM0);
  ctx.fillStyle = g0; ctx.fillRect(0, 0, W, H);
  for (const [x, y, a, r, col] of glows) {
    const c = col || '233,199,123', g = ctx.createRadialGradient(x, y, 10, x, y, r);
    g.addColorStop(0, `rgba(${c},${a})`); g.addColorStop(0.5, `rgba(${c},${a * 0.3})`); g.addColorStop(1, `rgba(${c},0)`);
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  }
}
// out-of-focus string lights: soft gold discs with a brighter rim, blurred
function bokeh(items) {
  for (const [x, y, r, a] of items) {
    ctx.save(); ctx.filter = `blur(${Math.max(1, r * 0.08) * FX}px)`;
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, `rgba(251,231,176,${a * 0.55})`); g.addColorStop(0.82, `rgba(233,199,123,${a * 0.7})`); g.addColorStop(1, 'rgba(233,199,123,0)');
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill(); ctx.restore();
  }
}
// four-point twinkle
function sparkle(x, y, r, a = 1) {
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y);
  const h = ctx.createRadialGradient(0, 0, 0, 0, 0, r * 1.6); h.addColorStop(0, 'rgba(251,231,176,0.55)'); h.addColorStop(1, 'rgba(251,231,176,0)');
  ctx.fillStyle = h; ctx.beginPath(); ctx.arc(0, 0, r * 1.6, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = GOLD_HI; ctx.beginPath();
  const k = r * 0.16;
  ctx.moveTo(0, -r); ctx.quadraticCurveTo(k, -k, r, 0); ctx.quadraticCurveTo(k, k, 0, r); ctx.quadraticCurveTo(-k, k, -r, 0); ctx.quadraticCurveTo(-k, -k, 0, -r);
  ctx.fill(); ctx.restore();
}
// réveillon firework: thin tapered rays ending in small dots, gold, low opacity
function burst(cx, cy, R, n, a = 0.5, seed = 0) {
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  for (let i = 0; i < n; i++) {
    const ang = i / n * Math.PI * 2 + hash(seed + i) * 0.12, len = R * (0.62 + hash(seed + i * 3.1) * 0.38), r0 = R * 0.16;
    const x0 = cx + Math.cos(ang) * r0, y0 = cy + Math.sin(ang) * r0, x1 = cx + Math.cos(ang) * len, y1 = cy + Math.sin(ang) * len;
    const g = ctx.createLinearGradient(x0, y0, x1, y1); g.addColorStop(0, 'rgba(233,199,123,0)'); g.addColorStop(1, `rgba(251,231,176,${a})`);
    ctx.strokeStyle = g; ctx.lineWidth = Math.max(1.2, R * 0.006); ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.stroke();
    ctx.fillStyle = `rgba(251,231,176,${a})`; ctx.beginPath(); ctx.arc(x1, y1, Math.max(1.6, R * 0.009), 0, Math.PI * 2); ctx.fill();
  }
  ctx.restore();
}
// letterspaced gold caps between two hairlines
function kicker(s, x, y, size, color = GOLD, line = 70) {
  ctx.save(); ctx.font = `700 ${size}px Inter`; ctx.letterSpacing = `${size * 0.32}px`;
  const w = ctx.measureText(s).width - size * 0.32; ctx.fillStyle = color; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
  ctx.fillText(s, x - w / 2, y); ctx.restore();
  for (const d of [-1, 1]) {
    const xa = x + d * (w / 2 + size * 0.9), xb = xa + d * line, g = ctx.createLinearGradient(xa, 0, xb, 0);
    g.addColorStop(0, color); g.addColorStop(1, 'rgba(233,199,123,0)'); ctx.fillStyle = g; ctx.fillRect(Math.min(xa, xb), y - 1, line, 2);
  }
  return w;
}
function serif(s, x, y, size, color = WHITE, align = 'center') {
  return txt(s, x, y, `italic 400 ${size}px "Instrument Serif"`, color, align);
}
// brand-yellow price with a soft gold-foil gradient and glow
function foilTxt(s, x, y, size, align = 'center', glow = 50) {
  ctx.save(); ctx.font = `700 ${size}px Syne`; ctx.textAlign = align; ctx.textBaseline = 'alphabetic';
  const g = ctx.createLinearGradient(0, y - size * 0.75, 0, y);
  g.addColorStop(0, '#FFE58F'); g.addColorStop(0.5, YEL); g.addColorStop(1, '#F2B705');
  ctx.shadowColor = 'rgba(255,204,41,0.45)'; ctx.shadowBlur = glow * FX; ctx.fillStyle = g; ctx.fillText(s, x, y); ctx.restore();
}
// gold hairline where the athletes end (fades out at the far end)
function goldLine(x0, x1, y, h = 3) {
  const g = ctx.createLinearGradient(x0, 0, x1, 0);
  g.addColorStop(0, 'rgba(233,199,123,0.9)'); g.addColorStop(0.7, 'rgba(251,231,176,0.9)'); g.addColorStop(1, 'rgba(233,199,123,0)');
  ctx.fillStyle = g; ctx.fillRect(x0, y - h / 2, x1 - x0, h);
}
async function loadSeason() { await document.fonts.load('italic 400 40px "Instrument Serif"', 'Feche o ano ÁÃ'); }
