// uses season.js sun.js — Fim de ano version of E6 (best Black performer), same structure and copy logic:
// "menos de R$ 60 por sunga", avulsa R$ 69,90 vs. 3 por R$ 179 (= R$ 59,67 cada), de R$ 209,70 / economize R$ 30.
// Theme = the chosen catalog frame: sunset sky with a few stars over a navy sea, cards on the sea.
const TALL = H > 1500, D = TALL ? 63 : 0;   // reels: everything 63 px lower (inside y 270–1250)
const HZ = (TALL ? 515 : 455);
function card(x, y, w, h, hi) {
  ctx.save();
  if (hi) { ctx.shadowColor = 'rgba(255,204,41,0.45)'; ctx.shadowBlur = 40; }
  ctx.fillStyle = hi ? '#17142B' : '#0F1630'; ctx.strokeStyle = hi ? YEL : '#2B3660'; ctx.lineWidth = hi ? 4 : 2;
  ctx.beginPath(); ctx.roundRect(x, y, w, h, 22); ctx.fill(); ctx.stroke(); ctx.restore();
}
function backdrop() {
  // night-to-sunset sky down to the horizon (kept dark behind the headline), glow on the horizon, navy sea
  const g = ctx.createLinearGradient(0, 0, 0, HZ);
  g.addColorStop(0, '#111839'); g.addColorStop(0.55, '#33235A'); g.addColorStop(0.86, '#8A3452'); g.addColorStop(1, '#E2563A');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, HZ);
  const hg = ctx.createRadialGradient(540, HZ, 10, 540, HZ, 560); hg.addColorStop(0, 'rgba(255,170,70,0.75)'); hg.addColorStop(0.35, 'rgba(255,120,60,0.30)'); hg.addColorStop(1, 'rgba(255,120,60,0)');
  ctx.save(); ctx.beginPath(); ctx.rect(0, 0, W, HZ); ctx.clip(); ctx.fillStyle = hg; ctx.fillRect(0, 0, W, HZ); ctx.restore();
  sea(HZ, H, 540, 260);
  ctx.fillStyle = 'rgba(255,190,90,0.85)'; ctx.fillRect(0, HZ - 1, W, 2);
  // a few stars in the upper sky
  for (const [x, y, r, a] of [[90, 70, 9, 0.8], [210, 190, 5, 0.6], [880, 90, 7, 0.7], [1000, 230, 10, 0.8], [140, 330, 6, 0.5], [960, 380, 5, 0.5], [610, 40, 5, 0.5]])
    sparkle(x, y + D * 0.6, r, a);
  grain();
}
function render() {
  backdrop();
  logo(540, 50 + D * 0.65, 260, 'center');
  seal(540, 150 + D * 0.65, 'FIM DE ANO SAND WALK', 30, -0.03, YEL, INK, 'center');
  txt('MENOS DE R$ 60', 540, 292 + D, '700 84px Syne', WHITE, 'center');
  txt('POR SUNGA', 540, 382 + D, '700 84px Syne', YEL, 'center');
  const s = TALL ? 0.9 : 1, top = TALL ? 525 : 470;   // reels: cards a bit shorter
  // left: avulsa
  card(60, top, 420, 560 * s, false);
  txt('AVULSA', 270, top + 60, '700 30px Inter', '#8E97B3', 'center');
  sunga('allblack', 270, top + 205 * s, 290 * s, 0, { spot: 0.16, alpha: 0.75 });
  txt('1 sunga', 270, top + 400 * s, '600 32px Inter', '#8E97B3', 'center');
  txt('R$ 69,90', 270, top + 480 * s, '700 66px Syne', '#C2C8DA', 'center');
  // right: no fim de ano
  const rt = top - 30, ch = 620 * s;
  card(510, rt, 510, ch, true);
  ctx.fillStyle = YEL; ctx.beginPath(); ctx.roundRect(615, rt - 22, 300, 46, 23); ctx.fill();
  txt('NO FIM DE ANO', 765, rt + 1, '800 24px Inter', INK, 'center', 'middle');
  sunga('graffiti', 640, rt + 200 * s, 220 * s, -0.12, { spot: 0.15 });
  sunga('hupi_fire', 890, rt + 200 * s, 220 * s, 0.12, { spot: 0.15 });
  sunga('blackout', 765, rt + 170 * s, 240 * s, 0, { spot: 0.25 });
  txt('3 sungas por', 765, rt + 380 * s, '600 34px Inter', WHITE, 'center');
  glowTxt('R$ 179', 765, rt + 485 * s, `700 ${112 * s}px Syne`, YEL, 40, 0.6, 'center');
  txt('= R$ 59,67 cada', 765, rt + 565 * s, '800 36px Inter', WHITE, 'center');
  // savings line + CTA + validity
  const y2 = rt + ch;
  ctx.font = '600 32px Inter'; const dw = ctx.measureText('De R$ 209,70').width; ctx.font = '800 28px Inter';
  const pw = ctx.measureText('ECONOMIZE R$ 30').width + 42, x0 = 540 - (dw + 28 + pw) / 2;
  strike('De R$ 209,70', x0, y2 + 58, '600 32px Inter', '#8E97B3', '#C2C8DA');
  pill('ECONOMIZE R$ 30', x0 + dw + 28, y2 + 47, 28);
  cta('APROVEITAR OFERTA  →', 540, y2 + 150, 640, 90, 35);
  txt('Válido até 31/12 ou enquanto durar o estoque', 540, y2 + (TALL ? 232 : 240), '500 23px Inter', '#8E97B3', 'center');
  if (TALL) tape(0, 1760, 1080, 1690, YEL, INK, 'FIM DE ANO SAND WALK  •  3 SUNGAS POR R$ 179  •  ', 54, 25);
}
window.ready = (async () => { await loadCommon(); render(); return true; })();
