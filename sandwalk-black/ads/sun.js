// "Sol de fim de ano" kit (chosen direction for the December sungas offer): sunset sky (navy → purple → coral →
// orange), setting sun, navy sea with the sun's reflection; or the yellow "sol de verão" variant. Brand: #FFCC29 on
// price/CTA, Syne titles, Inter support. Per-unit price: R$ 179 ÷ 3 = R$ 59,67.
const SKY = [[0, '#141B3C'], [0.38, '#4E2A5E'], [0.72, '#D9513A'], [1, '#FF9B3D']];
const SEA0 = '#101A38', SEA1 = '#070C1C', NAVY = '#0D1630', DARK = '#0A0A0A';
function sky(y0, y1, x0 = 0, x1 = W) {
  const g = ctx.createLinearGradient(0, y0, 0, y1); for (const [o, c] of SKY) g.addColorStop(o, c);
  ctx.fillStyle = g; ctx.fillRect(x0, y0, x1 - x0, y1 - y0);
}
function sunDisc(cx, cy, r, halo = 1) {
  let g = ctx.createRadialGradient(cx, cy, r * 0.8, cx, cy, r * 2.6);
  g.addColorStop(0, `rgba(255,190,80,${0.55 * halo})`); g.addColorStop(0.4, `rgba(255,140,60,${0.22 * halo})`); g.addColorStop(1, 'rgba(255,120,60,0)');
  ctx.fillStyle = g; ctx.fillRect(cx - r * 2.6, cy - r * 2.6, r * 5.2, r * 5.2);
  g = ctx.createLinearGradient(0, cy - r, 0, cy + r); g.addColorStop(0, '#FFE98F'); g.addColorStop(0.55, '#FFC44D'); g.addColorStop(1, '#FF9A3A');
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fill();
}
// sea from the horizon down: navy gradient, the sun's broken reflection, a few long swells
function sea(y0, y1, sunX, sunR) {
  const g = ctx.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, SEA0); g.addColorStop(1, SEA1);
  ctx.fillStyle = g; ctx.fillRect(0, y0, W, y1 - y0);
  const hg = ctx.createLinearGradient(0, y0, 0, y0 + 60); hg.addColorStop(0, 'rgba(255,155,61,0.35)'); hg.addColorStop(1, 'rgba(255,155,61,0)');
  ctx.fillStyle = hg; ctx.fillRect(0, y0, W, 60);
  for (let i = 0; i < 26; i++) {
    const t = i / 26, y = y0 + 8 + t * t * Math.min((y1 - y0) * 0.75, 230), hw = sunR * (0.95 - t * 0.55) * (0.6 + hash(i * 7.3) * 0.5);
    const xo = (hash(i * 3.7) - 0.5) * sunR * 0.3, a = 0.75 * (1 - t) ** 1.6;
    ctx.fillStyle = `rgba(255,${190 - t * 60},${90 - t * 30},${a})`; ctx.fillRect(sunX - hw + xo, y, hw * 2, 2 + t * 4);
  }
}
function tinted(img, w, h, col) {
  const c = document.createElement('canvas'); c.width = Math.ceil(w * FX); c.height = Math.ceil(h * FX); const g = c.getContext('2d');
  g.drawImage(img, 0, 0, c.width, c.height); g.globalCompositeOperation = 'source-in'; g.fillStyle = col; g.fillRect(0, 0, c.width, c.height); return c;
}
function logoCol(x, y, w, col, align = 'left') {
  const h = w * 30 / 480, c = tinted(IMG.logo, w, h, col); ctx.drawImage(c, align === 'center' ? x - w / 2 : align === 'right' ? x - w : x, y, w, h);
}
function unitW(size) { ctx.font = `800 ${size}px Inter`; const a = ctx.measureText('SAI POR  CADA').width; ctx.font = `900 ${size * 1.12}px Inter`; return a + ctx.measureText('R$ 59,67').width + size * 1.4; }
function unitPill(x, y, size, bg, fg) {
  ctx.font = `800 ${size}px Inter`; const s1 = 'SAI POR ', s3 = ' CADA', w1 = ctx.measureText(s1).width;
  ctx.font = `900 ${size * 1.12}px Inter`; const w2 = ctx.measureText('R$ 59,67').width;
  const w = unitW(size), h = size * 1.75;
  ctx.fillStyle = bg; ctx.beginPath(); ctx.roundRect(x, y - h / 2, w, h, h / 2); ctx.fill();
  ctx.textBaseline = 'middle'; ctx.textAlign = 'left'; ctx.fillStyle = fg; let cx = x + size * 0.7;
  ctx.font = `800 ${size}px Inter`; ctx.fillText(s1, cx, y + 2); cx += w1;
  ctx.font = `900 ${size * 1.12}px Inter`; ctx.fillText('R$ 59,67', cx, y + 2); cx += w2;
  ctx.font = `800 ${size}px Inter`; ctx.fillText(s3, cx, y + 2); return w;
}
// "De R$ 209,70" struck + per-unit pill, centred on cx
function anchorUnit(cx, y, size, strikeCol, lineCol, pillBg, pillFg) {
  ctx.font = `600 ${size}px Inter`; const ws = ctx.measureText('De R$ 209,70').width, wp = unitW(size), gap = size * 0.8, x0 = cx - (ws + gap + wp) / 2;
  strike('De R$ 209,70', x0, y + size * 0.37, `600 ${size}px Inter`, strikeCol, lineCol); unitPill(x0 + ws + gap, y, size, pillBg, pillFg);
}
function spaced(s, x, y, font, col, sp, align = 'center') {
  ctx.save(); ctx.font = font; ctx.letterSpacing = `${sp}px`; const w = ctx.measureText(s).width - sp;
  ctx.fillStyle = col; ctx.textBaseline = 'alphabetic'; ctx.textAlign = 'left';
  ctx.fillText(s, align === 'center' ? x - w / 2 : align === 'right' ? x - w : x, y); ctx.restore(); return w;
}
// individual athletes from the approved group (same crops/scales/rotation as GROUP), placed freely:
// items = [[groupIndex, x, y]] in layout units, drawn in order; G = scale; clipped at cutY
function athletesAt(items, G, K, cutY, rimCol = '#FFC15A', rimA = 0.5) {
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.beginPath(); ctx.rect(0, 0, ctx.canvas.width, cutY * K); ctx.clip();
  const L = items.map(([i, x, y]) => { const [k, crop, s, deg] = GROUP[i]; return { ...groupLayer(k, crop, s * G * K, deg, rimCol), x: x * K, y: y * K }; });
  for (const l of L) { ctx.save(); ctx.globalAlpha = rimA; ctx.filter = `blur(${16 * K}px)`; ctx.drawImage(l.r, l.x + 4 * K, l.y - 6 * K); ctx.restore(); }
  for (const l of L) ctx.drawImage(l.c, l.x, l.y);
  ctx.restore();
}
