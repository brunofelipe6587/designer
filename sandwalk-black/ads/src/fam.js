// uses season.js — "Fim de ano" mobile home banner 1920×3948 (480×987 at 4×), same layout as the clean Black
// mobile banner: header (kicker + serif line), the 3 partner athletes, offer, 3 sungas, CTA well above the cookie bar.
// Layout in 960×1974 units.
const K = W / 960, LW = 960, LH = H / K, CUT = 830;
function render() {
  ctx.setTransform(K, 0, 0, K, 0, 0); FX = K; W = LW; H = LH;
  bgSeason([[480, 520, 0.09, 700], [480, 1250, 0.09, 650], [960, 0, 0.08, 520]]);
  burst(95, 410, 185, 24, 0.20, 3); burst(880, 400, 185, 26, 0.20, 17);
  bokeh([[60, 60, 30, 0.28], [905, 75, 24, 0.26], [150, 520, 18, 0.18], [830, 560, 26, 0.16], [930, 880, 30, 0.12],
         [40, 1120, 34, 0.14], [925, 1160, 22, 0.16], [70, 1520, 26, 0.12], [900, 1560, 34, 0.12], [480, 1880, 40, 0.10]]);
  grain();
  athleteGroup(1.137, 0, 250, K, CUT, { dx: [0, 35, 0], rimCol: GOLD, rimA: 0.40 });
  // lower panel
  const pg = ctx.createLinearGradient(0, CUT, 0, LH); pg.addColorStop(0, 'rgba(4,20,14,0.96)'); pg.addColorStop(1, 'rgba(2,12,8,0.98)');
  ctx.fillStyle = pg; ctx.fillRect(0, CUT, LW, LH - CUT);
  const g = ctx.createRadialGradient(480, 1200, 40, 480, 1200, 640); g.addColorStop(0, 'rgba(233,199,123,0.10)'); g.addColorStop(1, 'rgba(233,199,123,0)');
  ctx.fillStyle = g; ctx.fillRect(0, CUT, LW, LH - CUT);
  goldLine(0, LW + 200, CUT, 3); sparkle(880, CUT, 16, 0.9);
  bokeh([[60, 1060, 22, 0.14], [905, 1330, 28, 0.12], [80, 1660, 30, 0.10]]);
  // header
  kicker('EDIÇÃO FIM DE ANO', 480, 98, 23, GOLD, 70);
  serif('Feche o ano na areia.', 480, 192, 84, WHITE);
  // offer
  txt('3 SUNGAS POR', 480, 950, '700 88px Syne', WHITE, 'center');
  foilTxt('R$ 179', 480, 1155, 210);
  sparkle(870, 1000, 22, 0.95); sparkle(92, 1135, 14, 0.8);
  ctx.font = '600 38px Inter'; const dw = ctx.measureText('De R$ 209,70').width; ctx.font = '800 31px Inter';
  const pw = ctx.measureText('ECONOMIZE R$ 30').width + 46, x0 = 480 - (dw + 32 + pw) / 2;
  strike('De R$ 209,70', x0, 1258, '600 38px Inter', '#A9B8B0', '#D9E2DD');
  pill('ECONOMIZE R$ 30', x0 + dw + 32, 1245, 31);
  sunga('blackout', 175, 1410, 265, -0.05, { spot: 0.22 });
  sunga('graffiti', 480, 1400, 265, 0, { spot: 0.22 });
  sunga('allblack', 785, 1410, 265, 0.05, { spot: 0.22 });
  cta('APROVEITAR OFERTA  →', 480, 1595, 680, 110, 40);
  txt('Só em dezembro ou enquanto durar o estoque', 480, 1708, '500 27px Inter', MUTED, 'center');
}
window.ready = (async () => { await loadCommon(); await loadSeason(); render(); return true; })();
