// uses season.js sun.js — "Fim de ano" home banner options (desktop 1920×960 / mobile 1920×3948 = 960×1974 at 2×).
// ?v=1  Pôr do sol, classic structure: athletes left against the setting sun, offer column right, sea below.
// ?v=2  Pôr do sol, horizon structure: sun centred on the horizon, offer centred above it, athletes at both sides.
// ?v=3  Sol de verão: brand yellow with sun rays, athletes left, black offer panel right.
// Offer: 3 sungas por R$ 179 · de R$ 209,70 · sai por R$ 59,67 cada · até 31/12 ou enquanto durar o estoque.
const V = new URLSearchParams(location.search).get('v') || '1';
const MOB = H > W;
const NOTE = 'Válido até 31/12 ou enquanto durar o estoque';
let K = 1;
function setup() { if (MOB) { K = W / 960; ctx.setTransform(K, 0, 0, K, 0, 0); FX = K; W = 960; H = 1974; } }

function sungas3(cx, cy, w, gap, spot = 0.2) {
  sunga('blackout', cx - gap, cy + 8, w, -0.05, { spot }); sunga('graffiti', cx, cy, w, 0, { spot }); sunga('allblack', cx + gap, cy + 8, w, 0.05, { spot });
}
function fimDeAno(x, y, size, col = WHITE, line = YEL) {   // "FIM DE ANO" label with a short yellow line each side
  const w = spaced('FIM DE ANO', x, y, `700 ${size}px Syne`, col, size * 0.28);
  ctx.fillStyle = line; for (const d of [-1, 1]) ctx.fillRect(x + d * (w / 2 + size * 0.7) - (d < 0 ? size * 1.6 : 0), y - size * 0.38, size * 1.6, 3);
}

// ---------------- 1: pôr do sol, clássico ----------------
function v1() {
  if (!MOB) {
    const HZ = 763, COL = 1505;
    sky(0, HZ); sunDisc(560, HZ - 10, 250); sea(HZ, H, 560, 250);
    athleteGroup(1.3, 0, 100, 1, HZ, { rimCol: '#FFC15A', rimA: 0.55 });
    ctx.fillStyle = 'rgba(255,190,90,0.9)'; ctx.fillRect(0, HZ - 1, W, 2);
    sea(HZ, H, 560, 250);   // redraw sea over the athletes' cut edge
    fimDeAno(COL, 104, 30);
    txt('3 SUNGAS POR', COL, 214, '700 74px Syne', WHITE, 'center');
    glowTxt('R$ 179', COL, 384, '700 172px Syne', YEL, 50, 0.45, 'center');
    anchorUnit(COL, 450, 28, '#C9B9D6', '#E6DDEE', YEL, DARK);
    sungas3(COL, 598, 200, 222, 0.16);
    cta('APROVEITAR OFERTA  →', COL, 812, 580, 94, 34);
    txt(NOTE, COL, 897, '500 21px Inter', '#8E97B3', 'center');
  } else {
    const HZ = 830;
    sky(0, HZ); sunDisc(480, HZ - 10, 270); sea(HZ, H, 480, 270);
    athleteGroup(1.137, 0, 250, K, HZ, { dx: [0, 35, 0], rimCol: '#FFC15A', rimA: 0.55 });
    sea(HZ, H, 480, 270); ctx.fillStyle = 'rgba(255,190,90,0.9)'; ctx.fillRect(0, HZ - 1, W, 2);
    logoCol(480, 78, 300, WHITE, 'center');
    fimDeAno(480, 190, 34);
    txt('3 SUNGAS POR', 480, 960, '700 90px Syne', WHITE, 'center');
    glowTxt('R$ 179', 480, 1165, '700 212px Syne', YEL, 55, 0.45, 'center');
    anchorUnit(480, 1250, 32, '#9AA3BF', '#C9CFE0', YEL, DARK);
    sungas3(480, 1420, 262, 305, 0.2);
    cta('APROVEITAR OFERTA  →', 480, 1610, 680, 110, 40);
    txt(NOTE, 480, 1718, '500 26px Inter', '#8E97B3', 'center');
  }
}
// ---------------- 2: pôr do sol, horizonte central ----------------
function v2() {
  if (!MOB) {
    const HZ = 730, CX = 960;
    sky(0, HZ); sunDisc(CX, HZ - 20, 270, 1.1); sea(HZ, H, CX, 270);
    const G2 = 1.08, B2 = 175;
    athletesAt([[0, -30, B2], [2, 1450, B2 + 30], [1, -30 + 80 * G2, B2 - 32 * G2]], G2, 1, HZ);
    sea(HZ, H, CX, 270); ctx.fillStyle = 'rgba(255,190,90,0.9)'; ctx.fillRect(0, HZ - 1, W, 2);
    fimDeAno(CX, 86, 28);
    txt('3 SUNGAS POR', CX, 190, '700 80px Syne', WHITE, 'center');
    glowTxt('R$ 179', CX, 360, '700 180px Syne', YEL, 50, 0.45, 'center');
    anchorUnit(CX, 428, 28, '#E9D3E0', '#F5E9F0', DARK, YEL);
    sungas3(CX, 600, 185, 205, 0);
    cta('APROVEITAR OFERTA  →', CX, 820, 580, 94, 34);
    txt(NOTE, CX, 903, '500 21px Inter', '#8E97B3', 'center');
  } else {
    const HZ = 1150, CX = 480;
    sky(0, HZ); sunDisc(CX, HZ - 20, 300, 1.1); sea(HZ, H, CX, 300);
    athleteGroup(1.137, 0, 560, K, HZ, { dx: [0, 35, 0], rimCol: '#FFC15A', rimA: 0.55 });
    sea(HZ, H, CX, 300); ctx.fillStyle = 'rgba(255,190,90,0.9)'; ctx.fillRect(0, HZ - 1, W, 2);
    logoCol(CX, 70, 280, WHITE, 'center');
    fimDeAno(CX, 170, 32);
    txt('3 SUNGAS POR', CX, 290, '700 90px Syne', WHITE, 'center');
    glowTxt('R$ 179', CX, 490, '700 210px Syne', YEL, 55, 0.45, 'center');
    anchorUnit(CX, 572, 32, '#C9B9D6', '#E6DDEE', YEL, DARK);
    sungas3(CX, 1310, 262, 305, 0.2);
    cta('APROVEITAR OFERTA  →', CX, 1505, 680, 110, 40);
    txt(NOTE, CX, 1612, '500 26px Inter', '#8E97B3', 'center');
  }
}
// ---------------- 3: sol de verão (amarelo) ----------------
function rays(cx, cy, n, a) {
  ctx.save(); ctx.fillStyle = '#FFFFFF'; ctx.globalAlpha = a;
  for (let i = 0; i < n; i++) { const a0 = i / n * Math.PI * 2, a1 = a0 + Math.PI / n; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.arc(cx, cy, 4000, a0, a1); ctx.closePath(); ctx.fill(); }
  ctx.restore();
  const g = ctx.createRadialGradient(cx, cy, 20, cx, cy, 520); g.addColorStop(0, 'rgba(255,255,255,0.55)'); g.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
}
function chip(s, x, y, size, bg, fg, rot = -0.03, align = 'center') {
  ctx.save(); ctx.font = `800 ${size}px Inter`; ctx.letterSpacing = `${size * 0.12}px`; const w = ctx.measureText(s).width + size * 1.4, h = size * 1.85;
  ctx.translate(align === 'center' ? x : x + w / 2, y); ctx.rotate(rot); ctx.fillStyle = bg; ctx.fillRect(-w / 2, -h / 2, w, h);
  ctx.fillStyle = fg; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(s, size * 0.06, 2); ctx.restore();
}
function v3() {
  if (!MOB) {
    const HZ = 860, COL = 1500, PX = 1040;
    ctx.fillStyle = YEL; ctx.fillRect(0, 0, W, H); rays(520, 520, 30, 0.13);
    athleteGroup(1.3, 0, 100, 1, 763, { rimCol: '#7A5A00', rimA: 0.28 });
    ctx.fillStyle = DARK; ctx.fillRect(0, 763, W, H - 763); ctx.fillStyle = '#FFFFFF'; ctx.fillRect(0, 761, PX, 6);
    // black slanted panel
    ctx.fillStyle = DARK; ctx.beginPath(); ctx.moveTo(PX + 70, 0); ctx.lineTo(W, 0); ctx.lineTo(W, H); ctx.lineTo(PX - 70, H); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.moveTo(PX + 70, 0); ctx.lineTo(PX + 80, 0); ctx.lineTo(PX - 60, H); ctx.lineTo(PX - 70, H); ctx.closePath(); ctx.fill();
    grain();
    chip('OFERTA DE FIM DE ANO', COL, 100, 24, YEL, DARK);
    txt('3 SUNGAS POR', COL, 225, '700 74px Syne', WHITE, 'center');
    glowTxt('R$ 179', COL, 392, '700 172px Syne', YEL, 45, 0.4, 'center');
    anchorUnit(COL, 458, 28, '#8C8C8C', '#BDBDBD', YEL, DARK);
    sungas3(COL, 605, 200, 222, 0.24);
    cta('APROVEITAR OFERTA  →', COL, 800, 580, 94, 34);
    txt(NOTE, COL, 885, '500 21px Inter', '#8C8C8C', 'center');
  } else {
    const HZ = 860;
    ctx.fillStyle = YEL; ctx.fillRect(0, 0, W, H); rays(480, 560, 28, 0.13);
    athleteGroup(1.137, 0, 250, K, 830, { dx: [0, 35, 0], rimCol: '#7A5A00', rimA: 0.28 });
    ctx.fillStyle = DARK; ctx.beginPath(); ctx.moveTo(0, 826); ctx.lineTo(W, 786); ctx.lineTo(W, H); ctx.lineTo(0, H); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.moveTo(0, 820); ctx.lineTo(W, 780); ctx.lineTo(W, 788); ctx.lineTo(0, 828); ctx.closePath(); ctx.fill();
    grain();
    logoCol(480, 72, 300, DARK, 'center');
    chip('OFERTA DE FIM DE ANO', 480, 178, 28, DARK, YEL);
    txt('3 SUNGAS POR', 480, 960, '700 90px Syne', WHITE, 'center');
    glowTxt('R$ 179', 480, 1165, '700 210px Syne', YEL, 50, 0.4, 'center');
    anchorUnit(480, 1250, 32, '#8C8C8C', '#BDBDBD', YEL, DARK);
    sungas3(480, 1420, 262, 305, 0.24);
    cta('APROVEITAR OFERTA  →', 480, 1610, 680, 110, 40);
    txt(NOTE, 480, 1718, '500 26px Inter', '#8C8C8C', 'center');
  }
}
function render() { setup(); ({ 1: v1, 2: v2, 3: v3 })[V](); }
window.ready = (async () => { await loadCommon(); render(); return true; })();
