// uses season.js — "Fim de ano" desktop home banner 1920×960: same offer and layout as the clean Black banner
// (3 partner athletes left, offer column right, CTA clear of the cookie bar), re-dressed for December:
// emerald night, champagne-gold lights and fireworks, serif line, no Black seal or dates.
const CUT = 763, COL = 1560;
function render() {
  bgSeason([[560, 380, 0.09, 640], [COL, 420, 0.10, 620], [1900, 0, 0.08, 520]]);
  burst(250, 150, 230, 26, 0.22, 3); burst(1000, 120, 150, 20, 0.16, 9); burst(1915, 10, 160, 28, 0.18, 17);
  bokeh([[80, 70, 34, 0.30], [170, 330, 18, 0.22], [640, 60, 26, 0.26], [960, 300, 40, 0.16], [1080, 90, 16, 0.30],
         [1225, 245, 22, 0.20], [1880, 330, 30, 0.22], [1835, 600, 18, 0.20], [1240, 690, 26, 0.14], [1890, 880, 40, 0.14]]);
  grain();
  athleteGroup(1.3, 0, 100, 1, CUT, { rimCol: GOLD, rimA: 0.40 });
  // floor panel
  const pg = ctx.createLinearGradient(0, CUT, 0, H); pg.addColorStop(0, 'rgba(4,20,14,0.96)'); pg.addColorStop(1, 'rgba(2,12,8,0.98)');
  ctx.fillStyle = pg; ctx.fillRect(0, CUT, W, H - CUT);
  goldLine(0, 1100, CUT, 3); sparkle(1040, CUT, 16, 0.9);
  // offer column
  kicker('EDIÇÃO FIM DE ANO', COL, 92, 21, GOLD, 64);
  serif('Feche o ano na areia.', COL, 178, 70, WHITE);
  txt('3 SUNGAS POR', COL, 268, '700 62px Syne', WHITE, 'center');
  foilTxt('R$ 179', COL, 425, 160);
  sparkle(COL + 292, 300, 20, 0.95); sparkle(COL - 300, 410, 12, 0.8);
  ctx.font = '600 31px Inter'; const dw = ctx.measureText('De R$ 209,70').width; ctx.font = '800 26px Inter';
  const pw = ctx.measureText('ECONOMIZE R$ 30').width + 39, x0 = COL - (dw + 28 + pw) / 2;
  strike('De R$ 209,70', x0, 501, '600 31px Inter', '#A9B8B0', '#D9E2DD');
  pill('ECONOMIZE R$ 30', x0 + dw + 28, 491, 26);
  sunga('blackout', COL - 222, 617, 200, -0.05, { spot: 0.22 });
  sunga('graffiti', COL, 609, 200, 0, { spot: 0.22 });
  sunga('allblack', COL + 222, 617, 200, 0.05, { spot: 0.22 });
  cta('APROVEITAR OFERTA  →', COL, 762, 580, 94, 34);
  txt('Só em dezembro ou enquanto durar o estoque', COL, 853, '500 21px Inter', MUTED, 'center');
}
window.ready = (async () => { await loadCommon(); await loadSeason(); render(); return true; })();
