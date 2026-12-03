// uses season.js — catalog frame / image-template layers for the "Fim de ano" sungas offer (same look as the
// fim-de-ano home banners: emerald night, champagne gold, Instrument Serif line; no gift, no bow, no Black seal).
// Offer: 3 sungas por R$ 179 (sai por R$ 59,67 cada) · de R$ 209,70.
//   frame   — transparent PNG overlay (emerald bands, logo, serif line, offer; transparent rounded product window)
//   bg      — background layer (emerald + warm-white window, matching the white catalog photos)
//   preview — bg + sample sunga + frame
// 9:16: logo, product and offer inside the Reels safe area (y 270–1250).
const R = H === 1080 ? '1x1' : H === 1350 ? '4x5' : '9x16';
const LAY = {
  '1x1':  { top: 70, win: [36, 128, 1008, 640], off: 812 },
  '4x5':  { top: 78, win: [36, 148, 1008, 830], off: 1030 },
  '9x16': { top: 318, win: [50, 380, 980, 640], off: 1068 },
};
const Lc = LAY[R];
function bands() {
  const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#062018'); g.addColorStop(0.5, '#05190F'); g.addColorStop(1, '#030F0A');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
}
function drawBg() {
  // emerald around, clean warm-white window (the catalog photos are on white, so the product blends in)
  bands(); grain();
  const [x, y, w, h] = Lc.win, cx = x + w / 2, cy = y + h / 2;
  ctx.save(); ctx.beginPath(); ctx.roundRect(x, y, w, h, 30); ctx.clip();
  ctx.fillStyle = '#FFFFFF'; ctx.fillRect(x, y, w, h);
  const g = ctx.createRadialGradient(cx, cy, Math.min(w, h) * 0.35, cx, cy, Math.max(w, h) * 0.75);
  g.addColorStop(0, 'rgba(251,231,176,0)'); g.addColorStop(1, 'rgba(233,199,123,0.16)');
  ctx.fillStyle = g; ctx.fillRect(x, y, w, h); ctx.restore();
}
function drawFrame() {
  // drawn on its own layer (the window is cut out with destination-out), then composited
  const main = ctx, off = document.createElement('canvas'); off.width = W; off.height = H; ctx = off.getContext('2d');
  frameLayer(); ctx = main; ctx.drawImage(off, 0, 0);
}
function frameLayer() {
  const [x, y, w, h] = Lc.win;
  // emerald bands with a little réveillon light, then cut the window
  bands();
  if (R === '9x16') {
    burst(130, 150, 190, 24, 0.20, 3); burst(950, 180, 200, 26, 0.20, 17); burst(540, 1640, 260, 30, 0.14, 9);
    bokeh([[80, 70, 28, 0.22], [1000, 60, 22, 0.20], [520, 220, 16, 0.18], [90, 1500, 30, 0.14], [990, 1560, 26, 0.14], [300, 1820, 34, 0.12], [820, 1840, 24, 0.12]]);
  } else {
    bokeh([[1030, 40, 18, 0.20], [20, H - 40, 26, 0.14], [1050, H - 60, 30, 0.12]]);
  }
  ctx.save(); ctx.globalCompositeOperation = 'destination-out'; ctx.beginPath(); ctx.roundRect(x, y, w, h, 30); ctx.fill(); ctx.restore();
  // gold hairline on the window + a sparkle on its top-right corner
  ctx.save(); ctx.beginPath(); ctx.roundRect(x, y, w, h, 30);
  const gl = ctx.createLinearGradient(x, y, x + w, y + h); gl.addColorStop(0, 'rgba(251,231,176,0.85)'); gl.addColorStop(0.5, 'rgba(233,199,123,0.35)'); gl.addColorStop(1, 'rgba(251,231,176,0.85)');
  ctx.strokeStyle = gl; ctx.lineWidth = 3; ctx.stroke(); ctx.restore();
  sparkle(x + w - 12, y + 12, 22, 1);
  // top band: logo left, serif line right
  const ty = Lc.top;
  logo(52, ty - 13, 280);
  serif('Feche o ano na areia.', W - 52, ty + 14, 46, GOLD_HI, 'right');
  // offer under the window
  const y0 = Lc.off;
  kicker('EDIÇÃO FIM DE ANO  ·  ATÉ 31/12', 540, y0, 21, GOLD, 50);
  ctx.font = '700 72px Syne'; const a = '3 SUNGAS POR ', aw = ctx.measureText(a).width, bw = ctx.measureText('R$ 179').width, x0 = 540 - (aw + bw) / 2;
  txt(a, x0, y0 + 96, '700 72px Syne', WHITE); foilTxt('R$ 179', x0 + aw, y0 + 96, 72, 'left', 26);
  // anchor + per-unit price
  ctx.font = '600 32px Inter'; const s1 = 'De R$ 209,70', w1 = ctx.measureText(s1).width;
  ctx.font = '800 32px Inter'; const p = 'SAI POR R$ 59,67 CADA', pw = ctx.measureText(p).width + 48;
  const x1 = 540 - (w1 + 26 + pw) / 2, py = y0 + 163;
  strike(s1, x1, py + 12, '600 32px Inter', '#A9B8B0', '#D9E2DD');
  pill(p, x1 + w1 + 26, py, 32, true);
}
function render(mode) {
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, W, H);
  if (mode === 'bg') drawBg();
  else if (mode === 'frame') drawFrame();
  else {   // as in the catalog ad: the product photo (white background) inside the window, frame on top
    drawBg(); const [x, y, w, h] = Lc.win, im = IMG.photo, [sx, sy, sw, sh] = [0, 860, 2000, 1540];
    const k = Math.min(w * 0.84 / sw, h * 0.84 / sh), dw = sw * k, dh = sh * k;
    ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.drawImage(im, sx, sy, sw, sh, x + (w - dw) / 2, y + (h - dh) / 2, dw, dh); ctx.restore();
    drawFrame(); }
}
window.ready = (async () => { await loadCommon({ photo: '../src/sungas/shadow.jpg' }); await loadSeason(); render('preview'); return true; })();
window.renderMode = m => { render(m); return document.getElementById('c').toDataURL('image/png'); };
