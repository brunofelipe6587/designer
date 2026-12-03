// uses season.js — 3 alternative "fim de ano" catalog frames (1:1 carousel first), more masculine/sporty than the
// emerald one. Variant from the URL: ?v=a (amarelo esportivo / sol de verão), ?v=b (pôr do sol), ?v=c (preto e dourado).
// frame = transparent PNG (product window cut out); bg = same with a white window; preview = bg + catalog photo + frame.
const V = new URLSearchParams(location.search).get('v') || 'a';
const LAYS = { 1080: { win: [40, 150, 1000, 590], off: 740, top: 0 },
               1350: { win: [40, 150, 1000, 820], off: 970, top: 0 },
               1920: { win: [40, 375, 1000, 610], off: 985, top: 262 } };   // 9:16: logo, product, offer in y 270–1250
const LY = LAYS[H], WIN = LY.win, RAD = 22, OFF = LY.off, TOP = LY.top;
const NAVY = '#0D1630', DARK = '#0A0A0A';

function sunRays(cx, cy, n, a, col) {   // soft radiating wedges (summer sun)
  ctx.save(); ctx.fillStyle = col; ctx.globalAlpha = a;
  for (let i = 0; i < n; i++) {
    const a0 = i / n * Math.PI * 2, a1 = a0 + Math.PI / n;
    ctx.beginPath(); ctx.moveTo(cx, cy); ctx.arc(cx, cy, 2000, a0, a1); ctx.closePath(); ctx.fill();
  }
  ctx.restore();
}
function perUnit(x, y, size, bg, fg) {   // "SAI POR R$ 59,67 CADA" pill, left-aligned at x, centred on y
  ctx.font = `800 ${size}px Inter`; const s1 = 'SAI POR ', s2 = 'R$ 59,67', s3 = ' CADA';
  const w1 = ctx.measureText(s1).width, w3 = ctx.measureText(s3).width; ctx.font = `900 ${size * 1.12}px Inter`; const w2 = ctx.measureText(s2).width; ctx.font = `800 ${size}px Inter`;
  const w = w1 + w2 + w3 + size * 1.4, h = size * 1.75;
  ctx.fillStyle = bg; ctx.beginPath(); ctx.roundRect(x, y - h / 2, w, h, h / 2); ctx.fill();
  ctx.textBaseline = 'middle'; ctx.textAlign = 'left'; let cx = x + size * 0.7;
  ctx.fillStyle = fg; ctx.fillText(s1, cx, y + 2); cx += w1;
  ctx.font = `900 ${size * 1.12}px Inter`; ctx.fillText(s2, cx, y + 2); ctx.font = `800 ${size}px Inter`; cx += w2;
  ctx.fillText(s3, cx, y + 2); return w;
}
function unitW(size) { ctx.font = `800 ${size}px Inter`; const a = ctx.measureText('SAI POR  CADA').width; ctx.font = `900 ${size * 1.12}px Inter`; return a + ctx.measureText('R$ 59,67').width + size * 1.4; }
function anchorRow(y, strikeCol, lineCol, pillBg, pillFg) {
  ctx.font = '600 32px Inter'; const s = 'De R$ 209,70', ws = ctx.measureText(s).width;
  const wp = unitW(32);
  const x0 = 540 - (ws + 26 + wp) / 2;
  strike(s, x0, y + 12, '600 32px Inter', strikeCol, lineCol); perUnit(x0 + ws + 26, y, 32, pillBg, pillFg);
}
function hSize(extra = 0) { ctx.font = '700 100px Syne'; const w = ctx.measureText('3 SUNGAS POR R$ 179').width; return Math.floor(100 * (960 - extra) / w); }
function headline(y, c1, c2, priceBox) {
  const pad = priceBox ? 20 : 0, fs = hSize(pad * 2), F = `700 ${fs}px Syne`;
  ctx.font = F; const a = '3 SUNGAS POR ', aw = ctx.measureText(a).width, bw = ctx.measureText('R$ 179').width, x0 = 540 - (aw + bw + pad * 2) / 2;
  txt(a, x0, y, F, c1);
  if (priceBox) { ctx.fillStyle = priceBox; ctx.save(); ctx.translate(x0 + aw + (bw + pad * 2) / 2, y - fs * 0.34); ctx.rotate(-0.03);
    ctx.fillRect(-(bw + pad * 2) / 2, -fs * 0.5, bw + pad * 2, fs * 1.04); ctx.restore(); }
  txt('R$ 179', x0 + aw + pad, y, F, c2);
}

// ---------- A: amarelo esportivo (sol de verão) ----------
function frameA() {
  // yellow canvas with sun rays rising from the bottom centre, black top band
  ctx.fillStyle = YEL; ctx.fillRect(0, 0, W, H);
  sunRays(540, 1250, 36, 0.10, '#FFFFFF');
  ctx.fillStyle = DARK; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(W, 0); ctx.lineTo(W, 330); ctx.lineTo(0, 380); ctx.closePath(); ctx.fill();
  logo(48, 60, 300);
  ctx.save(); ctx.translate(W - 48, 74); ctx.rotate(-0.03); ctx.font = '800 26px Inter'; ctx.letterSpacing = '3px';
  const t = 'OFERTA DE FIM DE ANO', tw = ctx.measureText(t).width + 40;
  ctx.fillStyle = YEL; ctx.fillRect(-tw, -24, tw, 48); ctx.fillStyle = DARK; ctx.textBaseline = 'middle'; ctx.textAlign = 'left'; ctx.fillText(t, -tw + 20, 2); ctx.restore();
  headline(OFF + 115, DARK, YEL, DARK);
  anchorRow(OFF + 205, '#4A3A00', '#2A2000', DARK, YEL);
  txt('Válido até 31/12 ou enquanto durar o estoque', 540, OFF + 288, '600 22px Inter', '#3A2E00', 'center');
  return { border: DARK, bw: 4 };
}
// ---------- B: pôr do sol ----------
function frameB() {
  const g = ctx.createLinearGradient(0, 0, 0, OFF); g.addColorStop(0, '#141B3C'); g.addColorStop(0.35, '#5A2A5E'); g.addColorStop(0.7, '#E2563A'); g.addColorStop(1, '#FF9B3D');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, OFF);
  // sun setting behind the window
  const sy = WIN[1] + 25, sg = ctx.createRadialGradient(540, sy, 10, 540, sy, 330); sg.addColorStop(0, 'rgba(255,226,120,0.95)'); sg.addColorStop(0.32, 'rgba(255,190,70,0.85)'); sg.addColorStop(0.36, 'rgba(255,170,60,0.35)'); sg.addColorStop(1, 'rgba(255,140,60,0)');
  ctx.fillStyle = sg; ctx.fillRect(0, sy - 340, W, 680);
  const nb = ctx.createLinearGradient(0, OFF - 40, 0, H); nb.addColorStop(0, '#0D1630'); nb.addColorStop(1, '#070C1C');
  ctx.fillStyle = nb; ctx.fillRect(0, OFF - 40, W, H - OFF + 40);
  for (let i = 0; i < 3; i++) {   // thin wave lines (sea) on the dark band
    ctx.strokeStyle = `rgba(255,155,61,${0.20 - i * 0.05})`; ctx.lineWidth = 2; ctx.beginPath();
    for (let x = 0; x <= W; x += 8) { const y = H - 34 - i * 16 + Math.sin(x / 55 + i) * 4; x ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.stroke();
  }
  logo(48, TOP + 52, 300);
  txt('FIM DE ANO', W - 48, TOP + 86, '800 34px Syne', WHITE, 'right');
  headline(OFF + 112, WHITE, YEL, null);
  anchorRow(OFF + 200, '#9AA3BF', '#C9CFE0', YEL, DARK);
  txt('Válido até 31/12 ou enquanto durar o estoque', 540, OFF + 282, '500 22px Inter', '#8E97B3', 'center');
  return { border: 'rgba(255,255,255,0.9)', bw: 4 };
}
// ---------- C: preto e dourado (réveillon) ----------
const GOLDG = (y0, y1) => { const g = ctx.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, '#FBE7B0'); g.addColorStop(0.5, '#E2B85A'); g.addColorStop(1, '#B8862E'); return g; };
function frameC() {
  ctx.fillStyle = '#070707'; ctx.fillRect(0, 0, W, H);
  const rg = ctx.createRadialGradient(540, H, 40, 540, H, 700); rg.addColorStop(0, 'rgba(226,184,90,0.22)'); rg.addColorStop(1, 'rgba(226,184,90,0)');
  ctx.fillStyle = rg; ctx.fillRect(0, 0, W, H);
  burst(70, 1010, 230, 26, 0.30, 3); burst(1010, 1000, 240, 28, 0.30, 17); burst(960, 30, 170, 22, 0.22, 9);
  grain();
  logo(48, 56, 300);
  ctx.save(); ctx.font = '800 24px Inter'; ctx.letterSpacing = '6px'; ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
  ctx.fillStyle = GOLDG(60, 90); ctx.fillText('RÉVEILLON SAND WALK', W - 48 + 6, 76); ctx.restore();
  const fs = hSize(), F = `700 ${fs}px Syne`;
  ctx.font = F; const a = '3 SUNGAS POR ', aw = ctx.measureText(a).width, bw = ctx.measureText('R$ 179').width, x0 = 540 - (aw + bw) / 2, y = OFF + 112;
  txt(a, x0, y, F, WHITE);
  ctx.save(); ctx.shadowColor = 'rgba(226,184,90,0.45)'; ctx.shadowBlur = 30; ctx.font = F; ctx.fillStyle = GOLDG(y - 60, y); ctx.textAlign = 'left'; ctx.fillText('R$ 179', x0 + aw, y); ctx.restore();
  ctx.font = '600 32px Inter'; const s = 'De R$ 209,70', ws = ctx.measureText(s).width;
  const wp = unitW(32);
  const xa = 540 - (ws + 26 + wp) / 2;
  strike(s, xa, OFF + 212, '600 32px Inter', '#8A8A8A', '#BDBDBD');
  ctx.save(); const pg = GOLDG(OFF + 172, OFF + 228); perUnit(xa + ws + 26, OFF + 200, 32, pg, DARK); ctx.restore();
  txt('Válido até 31/12 ou enquanto durar o estoque', 540, OFF + 282, '500 22px Inter', '#8A8A8A', 'center');
  sparkle(WIN[0] + WIN[2] - 14, WIN[1] + 14, 24, 1);
  return { border: GOLDG(WIN[1], WIN[1] + WIN[3]), bw: 3 };
}

function frameLayer() {
  const st = { a: frameA, b: frameB, c: frameC }[V]();
  const [x, y, w, h] = WIN;
  ctx.save(); ctx.globalCompositeOperation = 'destination-out'; ctx.beginPath(); ctx.roundRect(x, y, w, h, RAD); ctx.fill(); ctx.restore();
  ctx.save(); ctx.beginPath(); ctx.roundRect(x, y, w, h, RAD); ctx.strokeStyle = st.border; ctx.lineWidth = st.bw; ctx.stroke(); ctx.restore();
  if (V === 'c') sparkle(x + w - 14, y + 14, 24, 1);
}
function drawFrame() {
  const main = ctx, off = document.createElement('canvas'); off.width = W; off.height = H; ctx = off.getContext('2d');
  frameLayer(); ctx = main; ctx.drawImage(off, 0, 0);
}
function drawBg() { drawFrame(); const [x, y, w, h] = WIN; ctx.save(); ctx.beginPath(); ctx.roundRect(x, y, w, h, RAD); ctx.clip(); ctx.fillStyle = '#FFFFFF'; ctx.fillRect(x, y, w, h); ctx.restore(); }
function render(mode) {
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, W, H);
  if (mode === 'frame') return drawFrame();
  drawBg(); if (mode === 'bg') return;
  const [x, y, w, h] = WIN, im = IMG.photo, [sx, sy, sw, sh] = [0, 860, 2000, 1540];
  const k = Math.min(w * 0.84 / sw, h * 0.84 / sh), dw = sw * k, dh = sh * k;
  ctx.save(); ctx.beginPath(); ctx.roundRect(x, y, w, h, RAD); ctx.clip(); ctx.globalCompositeOperation = 'multiply';
  ctx.drawImage(im, sx, sy, sw, sh, x + (w - dw) / 2, y + (h - dh) / 2, dw, dh); ctx.restore();
  drawFrame();
}
window.ready = (async () => { await loadCommon({ photo: '../src/sungas/shadow.jpg' }); await loadSeason(); render('preview'); return true; })();
window.renderMode = m => { render(m); return document.getElementById('c').toDataURL('image/png'); };
