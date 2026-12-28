// Capas de destaques do Instagram (identidade azul), 1080x1920 cada.
// Uso: node destaques.js   ->  ../out/instagram/destaques/
const { chromium } = require('/opt/node-tools/node_modules/playwright');
const path = require('path');
const fs = require('fs');

const OUT = path.join(__dirname, '..', 'out', 'instagram', 'destaques');
fs.mkdirSync(OUT, { recursive: true });
const NOMES = { estoque: '1_Estoque', vendidos: '2_Vendidos', clientes: '3_Clientes', financie_troca: '4_Financie_e_Troca', local: '5_Onde_estamos', contato: '6_Contato', sobre: '7_Sobre_nos' };

(async () => {
  const b = await chromium.launch({ executablePath: process.env.CHROME || '/opt/pw-browsers/chromium', args: ['--allow-file-access-from-files'] });
  const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  await p.goto('file://' + path.join(__dirname, 'destaques.html'));
  for (const [k, nome] of Object.entries(NOMES)) {
    await p.evaluate((x) => window.render(x), k);
    await p.screenshot({ path: path.join(OUT, `Destaque_${nome}.png`), clip: { x: 0, y: 0, width: 1080, height: 1920 } });
    console.log(nome);
  }
  // prévia de como fica a fileira de destaques no perfil (círculos de 300px, fundo transparente)
  const ks = Object.values(NOMES);
  const tiles = ks.map((n) => `<div style="width:300px;height:300px;border-radius:50%;overflow:hidden;margin:15px;flex:none;
    background:url('file://${OUT}/Destaque_${n}.png') center 50%/392px auto no-repeat"></div>`).join('');
  const pv = await b.newPage({ viewport: { width: 330 * ks.length, height: 330 } });
  await pv.goto('file://' + path.join(__dirname, 'destaques.html')); // página file:// para poder ler os PNGs locais
  await pv.evaluate((t) => { document.body.style.cssText = 'margin:0;background:transparent;display:flex'; document.body.innerHTML = t; }, tiles);
  await pv.waitForFunction(() => document.fonts.status === 'loaded');
  await pv.waitForTimeout(500);
  await pv.screenshot({ path: path.join(OUT, '..', 'Previa_Destaques.png'), omitBackground: true });
  await b.close();
})().catch((e) => { console.error(e); process.exit(1); });
