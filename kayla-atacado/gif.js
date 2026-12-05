// Remarketing GIFs for shop owners who signed up on kaylaatacado.com.br but have not ordered yet (4:5, 1080×1350;
// 6–10 also in 9:16 for Stories, see STORY_GIFS).
// Each GIF opens on "LOJISTA," and pushes one advantage toward the first order (1–5 animate the message; 6–10 keep
// one direct message on screen from frame 0 and rotate the pieces). Products come from the client's
// focus list (full size runs, stock); prices are the logged-in site's on 05/12/2026. Text kept 60 px from the edges.
// gif.html?n=1..5 picks the creative; render_gif.mjs renders it and builds the GIF.
// Photos hold still (no push-in): only type and graphics move, which keeps each GIF small.
// ?story renders the 9:16 Stories version (6–10 only): 1080×1920, everything to read inside Meta's safe zone
const STORY = new URLSearchParams(location.search).has('story');
const W = 1080, H = STORY ? 1920 : 1350, FPS = 15;
const cv = document.getElementById('c'); cv.height = H;
const ctx = cv.getContext('2d');
const C = { bg1: '#EEE5DC', bg2: '#D8CABD', ink: '#211C19', cream: '#F7E8DA', mute: '#6E625A', line: 'rgba(33,28,25,0.22)', green: '#3E6B4A', red: '#9E3B32' };
const SERIF = '"Playfair Display", serif', COND = 'Oswald, sans-serif', SANS = 'Montserrat, sans-serif';
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const lerp = (a, b, t) => a + (b - a) * t;
const eout = t => 1 - Math.pow(1 - t, 3);
const eio = t => t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
const eback = t => { const c1 = 1.6, c3 = c1 + 1; return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2); };
const prog = (t, a, b) => clamp((t - a) / (b - a));
const brl = v => 'R$ ' + v.toFixed(2).replace('.', ',');

// product, size run, wholesale price, sale "from" price (null when not on sale), PIX price as the site shows it
const P = {
  cindy:   { img: 'cindy-0',   type: 'BLUSA', grade: '44 AO 54', w: 45.00, de: 69.00, pix: 42.75, fy: 0.12 },
  clara:   { img: 'clara-0',   type: 'BLUSA', grade: '44 AO 52', w: 69.00, de: null,  pix: 65.55, fy: 0.12 },
  julia:   { img: 'julia-2',   type: 'BLUSA', grade: '42 AO 54', w: 79.90, de: null,  pix: 75.91, fy: 0.14 },
  olivia:  { img: 'olivia-0',  type: 'BLUSA', grade: '44 AO 54', w: 55.00, de: 79.00, pix: 52.25, fy: 0.12 },
  luna:    { img: 'luna-0',    type: 'BLUSA', grade: '44 AO 52', w: 45.00, de: 69.00, pix: 42.75, fy: 0.12 },
  ellen:   { img: 'ellen-1',   type: 'BLUSA', grade: '42 AO 54', w: 79.90, de: null,  pix: 75.91, fy: 0.14 },
  diana:   { img: 'diana-2',   type: 'BLUSA', grade: '42 AO 54', w: 59.90, de: null,  pix: 56.91, fy: 0.14 },
  clarice: { img: 'clarice-0', type: 'SHORTS', grade: '42 AO 54', w: 69.90, de: null, pix: 66.41, fy: 0.3 },
};

const IMG = {};
// images are decoded and drawn once up front: a large photo first drawn mid-render could otherwise come out blank
const load = (n, s) => new Promise((ok, er) => { const i = new Image(); i.onload = async () => { await i.decode(); IMG[n] = i; ok(); }; i.onerror = er; i.src = s; });
function warm() { const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d'); for (const im of Object.values(IMG)) x.drawImage(im, 0, 0, 64, 64); }

// ---------- drawing helpers ----------
function cover(img, x, y, w, h, fx = 0.5, fy = 0.5, zoom = 1) {
  const r = Math.max(w / img.width, h / img.height) * zoom, sw = w / r, sh = h / r;
  ctx.drawImage(img, (img.width - sw) * fx, (img.height - sh) * fy, sw, sh, x, y, w, h);
}
function bg() {
  const g = ctx.createRadialGradient(540, 560, 100, 540, 700, 1000);
  g.addColorStop(0, C.bg1); g.addColorStop(1, C.bg2);
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
}
function logo(y = 58, w = 170, color) {
  const h = w * 76 / 196;
  ctx.save();
  if (color === 'light') ctx.filter = 'invert(1) brightness(1.08)';
  ctx.drawImage(IMG.logo, 540 - w / 2, y, w, h); ctx.restore();
}
function text(str, x, y, font, color, align = 'center', spacing = 0) {
  ctx.save(); ctx.font = font; ctx.fillStyle = color; ctx.textAlign = align; ctx.textBaseline = 'alphabetic';
  ctx.letterSpacing = spacing + 'px'; ctx.fillText(str, align === 'center' ? x + spacing / 2 : x, y); ctx.restore();
}
function label(str, x, y, color = C.mute, size = 26, align = 'center') { text(str, x, y, `600 ${size}px ${SANS}`, color, align, 6); }
function typed(str, t, at, dur) { return str.slice(0, Math.floor(clamp((t - at) / dur) * str.length + 0.0001)); }
function shadow(fn, blur = 18, a = 0.3) { ctx.save(); ctx.shadowColor = `rgba(0,0,0,${a})`; ctx.shadowBlur = blur; ctx.shadowOffsetY = 3; fn(); ctx.restore(); }
// near-zero alphas are skipped: Chrome can drop a tiny globalAlpha and draw the layer fully opaque
function fade(a, fn) { if (a < 0.004) return; ctx.save(); ctx.globalAlpha *= a; fn(); ctx.restore(); }
function card(img, x, y, w, h, fx = 0.5, fy = 0.15, s = 1, r = 18) { // photo card with white mat and soft shadow
  ctx.save(); ctx.translate(x + w / 2, y + h / 2); ctx.scale(s, s);
  ctx.shadowColor = 'rgba(40,25,15,0.25)'; ctx.shadowBlur = 26; ctx.shadowOffsetY = 10;
  ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.roundRect(-w / 2 - 9, -h / 2 - 9, w + 18, h + 18, r + 6); ctx.fill();
  ctx.shadowColor = 'transparent'; ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, r); ctx.clip();
  cover(img, -w / 2, -h / 2, w, h, fx, fy); ctx.restore();
}
function topGrad(h = 700, a = 0.55) { const g = ctx.createLinearGradient(0, 0, 0, h); g.addColorStop(0, `rgba(25,17,12,${a})`); g.addColorStop(1, 'rgba(25,17,12,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, h); }
function botGrad(y = 700, a = 0.7) { const g = ctx.createLinearGradient(0, y, 0, H); g.addColorStop(0, 'rgba(25,17,12,0)'); g.addColorStop(1, `rgba(25,17,12,${a})`); ctx.fillStyle = g; ctx.fillRect(0, y, W, H - y); }
// "LOJISTA," hook line over a photo
function hook(t, line2, line3, y = 250) {
  shadow(() => {
    text('LOJISTA,', 540, y, `700 150px ${COND}`, C.cream, 'center', 4);
    text(typed(line2, t, 0.1, 0.5), 540, y + 95, `400 64px ${SERIF}`, '#fff');
    if (line3) text(typed(line3, t, 0.5, 0.5), 540, y + 170, `italic 400 64px ${SERIF}`, '#fff');
  });
}
// the call to action every GIF ends on
function cta(t, at, btn, sub) {
  const b = eback(prog(t, at, at + 0.35));
  if (b <= 0) return;
  ctx.save(); ctx.translate(540, 1196); ctx.scale(b, b);
  ctx.fillStyle = C.ink; ctx.beginPath(); ctx.roundRect(-400, -50, 800, 100, 50); ctx.fill();
  text(btn, 0, 13, `600 34px ${SANS}`, '#fff', 'center', 3);
  ctx.restore();
  fade(eout(prog(t, at + 0.2, at + 0.5)), () => label(sub, 540, 1290, C.mute, 22));
}
function priceBlock(p, cx, y, t, at, light = false) { // sale: "de R$ 69,00" struck through, then the price; PIX line below
  const ink = light ? '#fff' : C.ink, mute = light ? 'rgba(255,255,255,0.85)' : C.mute;
  const a = eout(prog(t, at, at + 0.3));
  fade(a, () => {
    if (p.de) { // "de R$ 69,00" with only the old price struck through
      const s = `de ${brl(p.de)}`, yy = y - 132;
      text(s, cx, yy, `500 40px ${SANS}`, mute);
      ctx.save(); ctx.font = `500 40px ${SANS}`; const tw = ctx.measureText(s).width, dw = ctx.measureText('de ').width;
      ctx.strokeStyle = mute; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(cx - tw / 2 + dw, yy - 13); ctx.lineTo(cx + tw / 2, yy - 13); ctx.stroke(); ctx.restore();
    }
    text(brl(p.w), cx, y, `700 128px ${COND}`, ink, 'center', 1);
    text(`${brl(p.pix)} no PIX`, cx, y + 62, `italic 400 42px ${SERIF}`, ink);
  });
}
function checkIcon(x, y, r, color, p = 1) {
  ctx.save(); ctx.strokeStyle = color; ctx.lineWidth = r * 0.16; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  ctx.beginPath(); ctx.arc(x, y, r, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * clamp(p * 1.6)); ctx.stroke();
  const q = prog(p, 0.55, 1);
  if (q > 0) { ctx.beginPath(); ctx.moveTo(x - r * 0.42, y + r * 0.02); const mx = x - r * 0.1, my = y + r * 0.34; ctx.lineTo(lerp(x - r * 0.42, mx, clamp(q * 2)), lerp(y + r * 0.02, my, clamp(q * 2))); if (q > 0.5) ctx.lineTo(lerp(mx, x + r * 0.46, (q - 0.5) * 2), lerp(my, y - r * 0.32, (q - 0.5) * 2)); ctx.stroke(); }
  ctx.restore();
}
function badge(str, x, y, bgc, fg, s = 1) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.font = `700 28px ${SANS}`; ctx.letterSpacing = '4px';
  const w = ctx.measureText(str).width + 48; ctx.fillStyle = bgc; ctx.beginPath(); ctx.roundRect(-w / 2, -28, w, 56, 28); ctx.fill();
  ctx.fillStyle = fg; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(str, 2, 2); ctx.restore();
}

// ---------- the five creatives ----------
const GIFS = {
  // 1 — the account is approved and the prices are unlocked: blurred prices sharpen one product at a time
  1: { dur: 9.0, draw(t) {
    if (t < 2.4) {
      cover(IMG['julia-2'], 0, 0, W, H, 0.5, 0.12, 1.04); topGrad(900, 0.62); botGrad(900, 0.5);
      hook(t, 'seu cadastro foi aprovado', null, 300);
      const s = eback(prog(t, 1.0, 1.35));
      if (s > 0) { ctx.save(); ctx.translate(540, 560); ctx.scale(s, s); badge('PREÇOS DE ATACADO LIBERADOS', 0, 0, C.cream, C.ink); ctx.restore(); }
      logo(1200, 150, 'light');
      return;
    }
    const L = [['diana', 2.4], ['cindy', 4.2], ['luna', 6.0]];
    if (t < 7.8) {
      let k = 0; for (let i = 0; i < 3; i++) if (t >= L[i][1]) k = i;
      const [n, at] = L[k], p = P[n], l = t - at;
      bg(); logo(46, 140);
      card(IMG[p.img], 90, 150, 900 * 0.62, 760, 0.5, p.fy);
      // right column: type, size run, price that sharpens from a blur
      const rx = 90 + 558 + 40, cx = rx + (990 - rx) / 2;
      text(p.type, cx, 330, `700 64px ${COND}`, C.ink, 'center', 3);
      label(p.grade, cx, 380, C.mute, 24);
      ctx.save(); ctx.filter = `blur(${lerp(22, 0, eout(prog(l, 0.35, 0.95)))}px)`;
      text(brl(p.w), cx, 560, `700 96px ${COND}`, C.ink); ctx.restore();
      fade(eout(prog(l, 0.95, 1.2)), () => { text('no PIX', cx, 640, `italic 400 40px ${SERIF}`, C.mute); text(brl(p.pix), cx, 690, `500 40px ${SANS}`, C.ink); });
      if (p.de) fade(eout(prog(l, 0.95, 1.2)), () => badge(`${Math.round((1 - p.w / p.de) * 100)}% OFF`, cx, 450, C.red, '#fff', 0.85));
      fade(eout(prog(t, 2.4, 2.8)), () => { text('Seus preços de atacado', 540, 1010, `400 60px ${SERIF}`, C.ink); text('já estão liberados.', 540, 1082, `italic 400 60px ${SERIF}`, C.ink); });
      cta(t, 2.9, 'ENTRAR E COMPRAR', 'PEDIDO MÍNIMO 6 PEÇAS · 3X SEM JUROS');
      return;
    }
    bg(); logo(46, 140);
    [['diana', 0], ['cindy', 1], ['luna', 2]].forEach(([n, i]) => card(IMG[P[n].img], 90 + i * 310, 160, 280, 420, 0.5, P[n].fy));
    fade(eout(prog(t, 7.8, 8.1)), () => { text('Seu cadastro está aprovado.', 540, 720, `400 58px ${SERIF}`, C.ink); text('Falta só o primeiro pedido.', 540, 795, `italic 400 58px ${SERIF}`, C.ink); });
    checkIcon(540, 930, 56, C.green, prog(t, 7.9, 8.5));
    cta(t, 0, 'ENTRAR E COMPRAR', 'PEDIDO MÍNIMO 6 PEÇAS · 3X SEM JUROS');
  } },

  // 2 — the first order is only 6 mixed pieces: six cards fill the site's own "pedido mínimo" bar, total adds up
  2: { dur: 9.0, draw(t) {
    bg(); logo(46, 140);
    const six = ['cindy', 'luna', 'olivia', 'diana', 'clara', 'clarice'];
    fade(1, () => {
      text('LOJISTA,', 540, 225, `700 110px ${COND}`, C.ink, 'center', 3);
      text('seu 1º pedido é de só', 540, 300, `400 56px ${SERIF}`, C.ink);
      text('6 peças variadas', 540, 366, `italic 400 56px ${SERIF}`, C.ink);
    });
    const tw = 250, th = 260, x0 = 540 - (3 * tw + 2 * 40) / 2, y0 = 400;
    let n = 0, total = 0;
    six.forEach((k, i) => {
      const at = 1.3 + i * 0.55, s = eback(prog(t, at, at + 0.35)); if (s <= 0) return;
      n++; total += P[k].w;
      const x = x0 + (i % 3) * (tw + 40), y = y0 + Math.floor(i / 3) * (th + 76);
      card(IMG[P[k].img], x, y, tw, th, 0.5, P[k].fy, s);
      fade(clamp(s) * (1 - prog(t, 5.3, 5.5)), () => text(brl(P[k].w), x + tw / 2, y + th + 44, `600 28px ${SANS}`, C.ink)); // per-piece prices give way to the total
    });
    // the site's minimum-order bar
    const by = 1110, bw = 860, bx = 540 - bw / 2, done = n >= 6;
    if (t < 5.4) {
      ctx.fillStyle = 'rgba(33,28,25,0.12)'; ctx.beginPath(); ctx.roundRect(bx, by, bw, 22, 11); ctx.fill();
      ctx.fillStyle = done ? C.green : C.ink; ctx.beginPath(); ctx.roundRect(bx, by, bw * n / 6, 22, 11); ctx.fill();
      label('PEDIDO MÍNIMO: 6 PEÇAS', bx, by - 22, C.mute, 22, 'left');
      text(done ? 'Pedido mínimo atingido ✓' : `Faltam ${6 - n} peças`, bx + bw, by - 20, `600 26px ${SANS}`, done ? C.green : C.red, 'right');
      text(`Total: ${brl(total)}`, 540, 1260, `700 54px ${COND}`, C.ink, 'center', 1);
    } else {
      fade(eout(prog(t, 5.4, 5.8)), () => text(`6 peças = ${brl(total)}`, 540, 1080, `700 64px ${COND}`, C.ink, 'center', 1));
      fade(eout(prog(t, 5.8, 6.1)), () => label('SEM VALOR MÍNIMO DE COMPRA', 540, 1124, C.green, 24));
      cta(t, 6.1, 'MONTAR MEU PEDIDO', 'CORES E TAMANHOS À SUA ESCOLHA');
    }
  } },

  // 3 — welcome coupon for the first order, plus how to pay
  3: { dur: 8.5, draw(t) {
    cover(IMG['ellen-1'], 0, 0, W, H, 0.5, 0.15, 1.03); topGrad(820, 0.6); botGrad(650, 0.82);
    hook(t, 'um presente pra sua', '1ª compra', 230);
    // coupon ticket drops in
    const d = eback(prog(t, 1.5, 1.95));
    if (d > 0) {
      ctx.save(); ctx.translate(540, lerp(-300, 690, d)); ctx.rotate(-0.025);
      ctx.shadowColor = 'rgba(0,0,0,0.35)'; ctx.shadowBlur = 30; ctx.shadowOffsetY = 12;
      ctx.fillStyle = C.cream; ctx.beginPath(); ctx.roundRect(-400, -150, 800, 300, 26); ctx.fill(); ctx.shadowColor = 'transparent';
      ctx.fillStyle = 'rgba(25,17,12,0.55)'; for (const sx of [-400, 400]) { ctx.beginPath(); ctx.arc(sx, 0, 34, 0, Math.PI * 2); ctx.fill(); }
      ctx.setLineDash([14, 10]); ctx.strokeStyle = C.ink; ctx.lineWidth = 3; ctx.beginPath(); ctx.roundRect(-360, -118, 720, 236, 16); ctx.stroke(); ctx.setLineDash([]);
      text('5% OFF', 0, -12, `700 120px ${COND}`, C.ink, 'center', 3);
      text('na sua primeira compra', 0, 48, `italic 400 40px ${SERIF}`, C.ink);
      text(typed('CUPOM: BEMVINDAKAYLA', t, 2.2, 0.8), 0, 104, `700 30px ${SANS}`, C.red, 'center', 4);
      ctx.restore();
    }
    // payment options
    const rows = [['3x', 'sem juros no cartão'], ['5%', 'de desconto no PIX']];
    rows.forEach(([big, small], i) => fade(eout(prog(t, 3.6 + i * 0.35, 3.9 + i * 0.35)), () => {
      const x = 300 + i * 480;
      shadow(() => { text(big, x, 990, `700 92px ${COND}`, '#fff'); text(small, x, 1040, `400 34px ${SERIF}`, '#fff'); });
    }));
    if (t >= 4.4) { ctx.save(); ctx.globalAlpha = eout(prog(t, 4.4, 4.7)); ctx.fillStyle = 'rgba(255,255,255,0.5)'; ctx.fillRect(538, 930, 2, 120); ctx.restore(); }
    // CTA on a light band so the button reads over the photo
    fade(eout(prog(t, 4.6, 4.9)), () => { ctx.fillStyle = 'rgba(238,229,220,0.95)'; ctx.fillRect(0, 1110, W, 240); });
    cta(t, 4.8, 'USAR MEU CUPOM', 'VÁLIDO NA 1ª COMPRA · PEDIDO MÍNIMO 6 PEÇAS');
  } },

  // 4 — the shop owners' favourites: the pieces most added to cart, one by one, with price
  4: { dur: 9.0, draw(t) {
    const L = [['clara', 1.8], ['cindy', 3.6], ['olivia', 5.4]];
    if (t < 1.8) {
      bg(); logo(46, 140);
      ['clara', 'cindy', 'olivia'].forEach((n, i) => { const s = eback(prog(t, 0.2 + i * 0.15, 0.55 + i * 0.15)); if (s > 0) card(IMG[P[n].img], 90 + i * 310, 520, 280, 470, 0.5, P[n].fy, s); });
      text('LOJISTA,', 540, 225, `700 110px ${COND}`, C.ink, 'center', 3);
      text(typed('as queridinhas', t, 0.1, 0.45), 540, 305, `400 62px ${SERIF}`, C.ink);
      text(typed('das lojistas', t, 0.5, 0.4), 540, 378, `italic 400 62px ${SERIF}`, C.ink);
      fade(eout(prog(t, 0.9, 1.2)), () => label('AS MAIS COLOCADAS NO CARRINHO', 540, 450, C.mute, 24));
      fade(eout(prog(t, 1.0, 1.3)), () => label('COM GRADE E ESTOQUE', 540, 1080, C.green, 24));
      return;
    }
    if (t < 7.2) {
      let k = 0; for (let i = 0; i < 3; i++) if (t >= L[i][1]) k = i;
      const [n, at] = L[k], p = P[n], l = t - at;
      cover(IMG[p.img], 0, 0, W, H, 0.5, p.fy, 1.02); botGrad(620, 0.85); topGrad(300, 0.35);
      logo(46, 140, 'light');
      const s = eback(prog(l, 0.1, 0.45)); if (s > 0) badge(`QUERIDINHA Nº ${k + 1}`, 540, 760, C.cream, C.ink, s);
      fade(eout(prog(l, 0.2, 0.5)), () => shadow(() => { text(`${p.type} · GRADE ${p.grade}`, 540, 850, `600 30px ${SANS}`, '#fff', 'center', 6); }));
      priceBlock(p, 540, 1050, l, 0.35, true);
      label(`${k + 1} / 3`, 540, 1290, 'rgba(255,255,255,0.8)', 22);
      return;
    }
    bg(); logo(46, 140);
    L.forEach(([n], i) => card(IMG[P[n].img], 90 + i * 310, 170, 280, 430, 0.5, P[n].fy));
    L.forEach(([n], i) => text(brl(P[n].w), 230 + i * 310, 660, `600 32px ${SANS}`, C.ink));
    fade(eout(prog(t, 7.2, 7.5)), () => { text('Garanta as campeãs', 540, 800, `400 60px ${SERIF}`, C.ink); text('no seu primeiro pedido.', 540, 874, `italic 400 60px ${SERIF}`, C.ink); });
    cta(t, 7.4, 'GARANTIR AS MINHAS', 'PEDIDO MÍNIMO 6 PEÇAS VARIADAS');
  } },

  // 5 — full size run 42–54, own production, ships in up to 2 business days to all of Brazil
  5: { dur: 9.0, draw(t) {
    const four = ['diana', 'julia', 'ellen', 'clarice'];
    if (t < 2.0) {
      cover(IMG['diana-2'], 0, 0, W, H, 0.5, 0.14, 1.03); topGrad(820, 0.6);
      hook(t, 'pediu hoje,', 'despachamos em até 2 dias úteis', 240);
      logo(1200, 150, 'light');
      return;
    }
    bg(); logo(46, 140);
    if (t < 5.6) {
      fade(1, () => { text('Grade completa', 540, 225, `400 64px ${SERIF}`, C.ink); text('do 42 ao 54', 540, 300, `italic 400 64px ${SERIF}`, C.ink); });
      four.forEach((k, i) => {
        const at = 2.2 + i * 0.4, s = eback(prog(t, at, at + 0.35)); if (s <= 0) return;
        const x = 120 + (i % 2) * 440, y = 360 + Math.floor(i / 2) * 470;
        card(IMG[P[k].img], x, y, 400, 400, 0.5, P[k].fy, s);
        fade(clamp(s), () => { ctx.save(); ctx.translate(x + 200, y + 400); badge(P[k].grade, 0, 0, C.ink, '#fff', 0.8); ctx.restore(); });
      });
      return;
    }
    const rows = [['Produção própria', 'direto da fábrica, no Brás (SP)'], ['Despacho em até 2 dias úteis', 'depois da confirmação do pagamento'], ['Enviamos para todo o Brasil', 'Correios ou transportadora']];
    rows.forEach(([a, b], i) => {
      const at = 5.6 + i * 0.4, p = eout(prog(t, at, at + 0.35)), y = 290 + i * 230;
      fade(p, () => {
        ctx.save(); ctx.translate((1 - p) * 30, 0);
        checkIcon(190, y, 50, C.green, prog(t, at, at + 0.6));
        text(a, 275, y - 4, `600 46px ${SANS}`, C.ink, 'left');
        text(b, 275, y + 52, `italic 400 38px ${SERIF}`, C.mute, 'left');
        ctx.restore();
      });
    });
    fade(eout(prog(t, 6.9, 7.2)), () => { text('Seu cadastro já está aprovado.', 540, 1010, `400 50px ${SERIF}`, C.ink); });
    cta(t, 7.0, 'FAZER MEU PEDIDO', 'GRADE 42 AO 54 · PEDIDO MÍNIMO 6 PEÇAS');
  } },
};

// ---------- second batch (6–10): one direct message, static from frame 0; only the pieces change ----------
// [product, photo] in rotation order; each piece holds PER seconds and cross-fades into the next.
const PER = 1.2, XF = 0.2;
const ROT = {
  all:  [['diana', 'diana-0'], ['cindy', 'cindy-0'], ['julia', 'julia-0'], ['olivia', 'olivia-0'], ['ellen', 'ellen-0'], ['clarice', 'clarice-0']],
  six:  [['cindy', 'cindy-0'], ['luna', 'luna-0'], ['olivia', 'olivia-0'], ['diana', 'diana-0'], ['clara', 'clara-0'], ['clarice', 'clarice-0']],
  sale: [['cindy', 'cindy-0'], ['luna', 'luna-0'], ['olivia', 'olivia-0'], ['diana', 'diana-0'], ['clara', 'clara-0'], ['julia', 'julia-0']],
  ship: [['julia', 'julia-0'], ['diana', 'diana-0'], ['ellen', 'ellen-0'], ['clarice', 'clarice-0'], ['olivia', 'olivia-0'], ['cindy', 'cindy-0']],
};
// draws the rotating piece with `draw(item, alpha)`; frame 0 shows the first piece clean
function rotate(t, list, draw) {
  const i = Math.min(list.length - 1, Math.floor(t / PER)), l = t - i * PER;
  if (i > 0 && l < XF) { draw(list[i - 1], 1); draw(list[i], eio(l / XF)); } else draw(list[i], 1);
  return i;
}
// the piece on screen right now (price tags and labels switch cleanly at the middle of the photo fade)
function current(t, list) { return list[Math.min(list.length - 1, Math.floor((t + XF / 2) / PER))]; }
function priceTag(key, x, y, a = 1, align = 'left') { // cream tag: garment · size run, then the wholesale price
  const p = P[key];
  fade(a, () => {
    ctx.save(); ctx.font = `700 76px ${COND}`; const pw = ctx.measureText(brl(p.w)).width;
    const w = Math.max(pw + 80, 330), h = p.de ? 196 : 160, x0 = align === 'left' ? x : x - w;
    ctx.shadowColor = 'rgba(0,0,0,0.25)'; ctx.shadowBlur = 24; ctx.shadowOffsetY = 8;
    ctx.fillStyle = C.cream; ctx.beginPath(); ctx.roundRect(x0, y, w, h, 18); ctx.fill(); ctx.restore();
    const cx = x0 + 40;
    label(`${p.type} · ${p.grade}`, cx, y + 46, C.mute, 20, 'left');
    if (p.de) { text(`de ${brl(p.de)}`, cx, y + 88, `500 28px ${SANS}`, C.mute, 'left');
      ctx.save(); ctx.font = `500 28px ${SANS}`; const dw = ctx.measureText('de ').width, tw = ctx.measureText(`de ${brl(p.de)}`).width;
      ctx.strokeStyle = C.mute; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(cx + dw, y + 79); ctx.lineTo(cx + tw, y + 79); ctx.stroke(); ctx.restore(); }
    text(brl(p.w), cx, y + (p.de ? 166 : 130), `700 76px ${COND}`, C.ink, 'left', 1);
  });
}
// layout A: solid message panel on top (static), the piece fills the rest, light button over the photo
function panelTop(lines, sub, extra) {
  ctx.fillStyle = C.bg1; ctx.fillRect(0, 0, W, 450);
  text('LOJISTA,', 540, 84, `700 50px ${COND}`, C.red, 'center', 8);
  lines.forEach((l, i) => text(l, 540, 212 + i * 104, `700 108px ${COND}`, C.ink, 'center', 2));
  text(sub, 540, 414, `italic 400 40px ${SERIF}`, C.ink);
  if (extra) extra();
}
function photoBelow(t, list) {
  return rotate(t, list, ([k, img], a) => fade(a, () => { cover(IMG[img], 0, 450, W, 900, 0.5, P[k].fy + 0.05); }));
}
function lightCta(btn, sub) {
  botGrad(980, 0.65);
  ctx.save(); ctx.translate(540, 1222); ctx.fillStyle = C.cream; ctx.beginPath(); ctx.roundRect(-380, -48, 760, 96, 48); ctx.fill();
  text(btn, 0, 12, `700 32px ${SANS}`, C.ink, 'center', 3); ctx.restore();
  shadow(() => label(sub, 540, 1310, '#fff', 20));
}
function couponBox(o = 0) { // dashed coupon box in place of the sub line (GIF 8)
  ctx.fillStyle = C.bg1; ctx.fillRect(0, 352 + o, W, 98);
  ctx.save(); ctx.setLineDash([12, 9]); ctx.strokeStyle = C.ink; ctx.lineWidth = 3; ctx.beginPath(); ctx.roundRect(230, 360 + o, 620, 72, 14); ctx.stroke(); ctx.restore();
  text('CUPOM: BEMVINDAKAYLA', 540, 409 + o, `700 34px ${SANS}`, C.red, 'center', 5);
}
function layoutA(t, list, lines, sub, btn, ctaSub, extra) {
  bg();
  const i = photoBelow(t, list);
  lightCta(btn, ctaSub);
  priceTag(current(t, list)[0], 60, 900);
  panelTop(lines, sub, extra);
  ctx.fillStyle = C.ink; ctx.fillRect(0, 448, W, 4); // hairline under the panel
  return i;
}

Object.assign(GIFS, {
  // 6 — the account is approved, prices are unlocked
  6: { dur: 7.2, draw(t) { layoutA(t, ROT.all, ['SEU CADASTRO', 'ESTÁ APROVADO'], 'Os preços de atacado já estão liberados pra você', 'FINALIZAR MEU PEDIDO', 'PEDIDO MÍNIMO 6 PEÇAS · 3X SEM JUROS'); } },

  // 7 — only 6 pieces: each piece fills one of six slots under the headline
  7: { dur: 7.2, draw(t) {
    bg();
    text('LOJISTA,', 540, 84, `700 50px ${COND}`, C.red, 'center', 8);
    text('PEDIDO MÍNIMO:', 540, 212, `700 108px ${COND}`, C.ink, 'center', 2);
    text('SÓ 6 PEÇAS', 540, 316, `700 108px ${COND}`, C.ink, 'center', 2);
    text('Sem valor mínimo de compra · cores e tamanhos variados', 540, 384, `italic 400 36px ${SERIF}`, C.ink);
    const i = rotate(t, ROT.six, ([k, img], a) => fade(a, () => { card(IMG[img], 250, 420, 580, 600, 0.5, P[k].fy); }));
    priceTag(current(t, ROT.six)[0], 870, 830, 1, 'right');
    // six slots: one fills per piece shown
    for (let s = 0; s < 6; s++) {
      const x = 540 + (s - 2.5) * 110, y = 1090, on = s <= i;
      ctx.fillStyle = on ? C.ink : 'rgba(33,28,25,0.12)'; ctx.beginPath(); ctx.arc(x, y, 36, 0, Math.PI * 2); ctx.fill();
      text(String(s + 1), x, y + 12, `700 34px ${COND}`, on ? '#fff' : C.mute);
    }
    cta(t, -1, 'MONTAR MEU PEDIDO', 'SEU CADASTRO JÁ ESTÁ APROVADO');
  } },

  // 8 — 5% off the first order with the welcome coupon
  8: { dur: 7.2, draw(t) {
    layoutA(t, ROT.all, ['5% OFF NA SUA', '1ª COMPRA'], '', 'USAR MEU CUPOM', 'VÁLIDO NA 1ª COMPRA · PEDIDO MÍNIMO 6 PEÇAS', couponBox);
  } },

  // 9 — blouses from R$ 45 at wholesale
  9: { dur: 7.2, draw(t) { layoutA(t, ROT.sale, ['BLUSAS A PARTIR', 'DE R$ 45'], 'Preço de atacado, grade do 42 ao 54', 'VER TODAS AS PEÇAS', '5% OFF NO PIX · 3X SEM JUROS'); } },

  // 10 — ships fast: three fixed benefits beside the rotating piece
  10: { dur: 7.2, draw(t) {
    bg();
    text('LOJISTA,', 540, 84, `700 50px ${COND}`, C.red, 'center', 8);
    text('DESPACHO EM ATÉ', 540, 212, `700 104px ${COND}`, C.ink, 'center', 2);
    text('2 DIAS ÚTEIS', 540, 314, `700 104px ${COND}`, C.ink, 'center', 2);
    text('Pediu hoje, sai da fábrica no Brás (SP)', 540, 386, `italic 400 38px ${SERIF}`, C.ink);
    rotate(t, ROT.ship, ([k, img], a) => fade(a, () => card(IMG[img], 80, 440, 450, 620, 0.5, P[k].fy)));
    { const k = current(t, ROT.ship)[0]; ctx.save(); ctx.translate(305, 1060); badge(`${P[k].type} · ${brl(P[k].w)}`, 0, 0, C.ink, '#fff', 0.85); ctx.restore(); }
    [['Enviamos para', 'todo o Brasil'], ['3x sem juros', 'ou 5% no PIX'], ['Grade', 'do 42 ao 54']].forEach(([a, b], i) => {
      const y = 540 + i * 190;
      checkIcon(620, y, 34, C.green, 1);
      text(a, 672, y - 6, `600 36px ${SANS}`, C.ink, 'left');
      text(b, 672, y + 40, `italic 400 34px ${SERIF}`, C.mute, 'left');
    });
    cta(t, -1, 'FINALIZAR MEU PEDIDO', 'SEU CADASTRO JÁ ESTÁ APROVADO');
  } },
});

// ---------- Stories versions of 6–10 (9:16, 1080×1920) ----------
// Meta's Stories/Reels safe zone: nothing to read in the top 270 px, the bottom 670 px (y > 1250) or 65 px at the sides.
// The same message, pieces, rotation and timing as the 4:5 versions; photos and background run on into the margins.
const SAFE = { top: 270, bottom: 1250, side: 65 };
const SO = 246; // the 4:5 message panel moved down by this much, so "LOJISTA," starts just under the top margin
const S_BTN = 1162, S_SUB = 1240; // button centre and the small line under it, both above y 1250
function storyLettering() { // faint repeated KAYLA in the bottom margin, as in the 9:16 videos; nothing to read there
  ctx.save(); ctx.fillStyle = 'rgba(33,28,25,0.04)'; ctx.font = `700 132px ${COND}`; ctx.letterSpacing = '18px'; ctx.textAlign = 'left';
  for (let r = 0; r < 5; r++) { const y = 1395 + r * 150, x0 = r % 2 ? -260 : -40; for (let x = x0; x < W; x += 560) ctx.fillText('KAYLA', x, y); }
  ctx.restore();
}
function storyCta(btn, sub) { // dark button on the beige layouts
  ctx.save(); ctx.translate(540, S_BTN); ctx.fillStyle = C.ink; ctx.beginPath(); ctx.roundRect(-400, -50, 800, 100, 50); ctx.fill();
  text(btn, 0, 13, `600 34px ${SANS}`, '#fff', 'center', 3); ctx.restore();
  label(sub, 540, S_SUB, C.mute, 22);
}
function storyHead(l1, l2, sub, size = 100) { // "LOJISTA," + two-line headline + italic line, from y 289
  text('LOJISTA,', 540, 330, `700 50px ${COND}`, C.red, 'center', 8);
  text(l1, 540, 446, `700 ${size}px ${COND}`, C.ink, 'center', 2);
  text(l2, 540, 543, `700 ${size}px ${COND}`, C.ink, 'center', 2);
  if (sub) text(sub, 540, 602, `italic 400 34px ${SERIF}`, C.ink);
}
// layout A in 9:16: message panel down to y 696, the piece fills the rest of the screen (into the bottom margin)
function storyA(t, list, lines, sub, btn, ctaSub, extra) {
  bg();
  rotate(t, list, ([k, img], a) => fade(a, () => cover(IMG[img], 0, 450 + SO, W, H - 450 - SO, 0.5, P[k].fy + 0.05)));
  const g = ctx.createLinearGradient(0, 960, 0, H); g.addColorStop(0, 'rgba(25,17,12,0)'); g.addColorStop(0.3, 'rgba(25,17,12,0.6)'); g.addColorStop(1, 'rgba(25,17,12,0.8)');
  ctx.fillStyle = g; ctx.fillRect(0, 960, W, H - 960);
  ctx.save(); ctx.translate(540, S_BTN); ctx.fillStyle = C.cream; ctx.beginPath(); ctx.roundRect(-380, -48, 760, 96, 48); ctx.fill();
  text(btn, 0, 12, `700 32px ${SANS}`, C.ink, 'center', 3); ctx.restore();
  shadow(() => label(ctaSub, 540, S_SUB, '#fff', 20));
  priceTag(current(t, list)[0], 80, 880);
  ctx.fillStyle = C.bg1; ctx.fillRect(0, 0, W, 450 + SO);
  text('LOJISTA,', 540, 84 + SO, `700 50px ${COND}`, C.red, 'center', 8);
  lines.forEach((l, i) => text(l, 540, 212 + SO + i * 104, `700 108px ${COND}`, C.ink, 'center', 2));
  if (sub) text(sub, 540, 414 + SO, `italic 400 40px ${SERIF}`, C.ink);
  if (extra) extra(SO);
  ctx.fillStyle = C.ink; ctx.fillRect(0, 448 + SO, W, 4);
}
const STORY_GIFS = {
  6: { dur: 7.2, draw(t) { storyA(t, ROT.all, ['SEU CADASTRO', 'ESTÁ APROVADO'], 'Os preços de atacado já estão liberados pra você', 'FINALIZAR MEU PEDIDO', 'PEDIDO MÍNIMO 6 PEÇAS · 3X SEM JUROS'); } },
  7: { dur: 7.2, draw(t) {
    bg(); storyLettering();
    storyHead('PEDIDO MÍNIMO:', 'SÓ 6 PEÇAS', 'Sem valor mínimo de compra · cores e tamanhos variados');
    const i = rotate(t, ROT.six, ([k, img], a) => fade(a, () => card(IMG[img], 90, 640, 450, 450, 0.5, P[k].fy)));
    priceTag(current(t, ROT.six)[0], 1005, 648, 1, 'right');
    // six slots in two rows beside the piece: one fills per piece shown
    label('PEÇAS NO PEDIDO', 790, 900, C.mute, 20);
    for (let s = 0; s < 6; s++) {
      const x = 695 + (s % 3) * 95, y = 966 + Math.floor(s / 3) * 92, on = s <= i;
      ctx.fillStyle = on ? C.ink : 'rgba(33,28,25,0.12)'; ctx.beginPath(); ctx.arc(x, y, 38, 0, Math.PI * 2); ctx.fill();
      text(String(s + 1), x, y + 12, `700 34px ${COND}`, on ? '#fff' : C.mute);
    }
    storyCta('MONTAR MEU PEDIDO', 'SEU CADASTRO JÁ ESTÁ APROVADO');
  } },
  8: { dur: 7.2, draw(t) { storyA(t, ROT.all, ['5% OFF NA SUA', '1ª COMPRA'], '', 'USAR MEU CUPOM', 'VÁLIDO NA 1ª COMPRA · PEDIDO MÍNIMO 6 PEÇAS', couponBox); } },
  9: { dur: 7.2, draw(t) { storyA(t, ROT.sale, ['BLUSAS A PARTIR', 'DE R$ 45'], 'Preço de atacado, grade do 42 ao 54', 'VER TODAS AS PEÇAS', '5% OFF NO PIX · 3X SEM JUROS'); } },
  10: { dur: 7.2, draw(t) {
    bg(); storyLettering();
    storyHead('DESPACHO EM ATÉ', '2 DIAS ÚTEIS', 'Pediu hoje, sai da fábrica no Brás (SP)');
    rotate(t, ROT.ship, ([k, img], a) => fade(a, () => card(IMG[img], 90, 640, 420, 440, 0.5, P[k].fy)));
    { const k = current(t, ROT.ship)[0]; ctx.save(); ctx.translate(300, 1080); badge(`${P[k].type} · ${brl(P[k].w)}`, 0, 0, C.ink, '#fff', 0.85); ctx.restore(); }
    [['Enviamos para', 'todo o Brasil'], ['3x sem juros', 'ou 5% no PIX'], ['Grade', 'do 42 ao 54']].forEach(([a, b], i) => {
      const y = 712 + i * 150;
      checkIcon(600, y, 32, C.green, 1);
      text(a, 650, y - 6, `600 34px ${SANS}`, C.ink, 'left');
      text(b, 650, y + 38, `italic 400 32px ${SERIF}`, C.mute, 'left');
    });
    storyCta('FINALIZAR MEU PEDIDO', 'SEU CADASTRO JÁ ESTÁ APROVADO');
  } },
};
function guides() { // ?safe draws the safe zone, for checking stills
  if (!location.search.includes('safe')) return;
  ctx.save(); ctx.strokeStyle = 'rgba(255,0,0,0.85)'; ctx.lineWidth = 3; ctx.setLineDash([16, 10]);
  ctx.strokeRect(SAFE.side, SAFE.top, W - 2 * SAFE.side, SAFE.bottom - SAFE.top); ctx.restore();
}

const N = +(new URLSearchParams(location.search).get('n') || 1);
const G = (STORY ? STORY_GIFS : GIFS)[N];
window.DUR = G.dur; window.FPS = FPS;
window.renderAt = t => { ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.filter = 'none'; G.draw(t); guides(); };
window.ready = (async () => {
  const imgs = ['julia-2', 'ellen-1', 'diana-2', ...Object.values(P).map(p => p.img), ...Object.values(ROT).flat().map(r => r[1])];
  await Promise.all([load('logo', 'src/logo-kayla.svg'), ...[...new Set(imgs)].map(n => load(n, `src/rmk/${n}.${/clarice|diana/.test(n) ? 'jpg' : 'jpeg'}`))]);
  for (const f of ['700 40px Oswald', '400 40px "Playfair Display"', 'italic 400 40px "Playfair Display"', '500 40px Montserrat', '600 40px Montserrat', '700 40px Montserrat']) await document.fonts.load(f);
  await document.fonts.ready;
  warm();
  window.renderAt(0); return true;
})();
