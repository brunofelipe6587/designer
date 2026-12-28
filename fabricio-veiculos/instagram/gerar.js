// Posts de Instagram Fabrício Veículos (identidade azul), 1080x1350 (4:5).
// Uso: node gerar.js posts/<nome>.json   ->  ../out/instagram/<nome>.jpg
// Renderiza em 2x e reduz para 1080x1350 (texto mais nítido).
const { chromium } = require('/opt/node-tools/node_modules/playwright');
const { execFileSync } = require('child_process');
const path = require('path');
const fs = require('fs');

const spec = path.resolve(process.argv[2]);
const d = JSON.parse(fs.readFileSync(spec, 'utf8'));
d.foto = 'file://' + path.resolve(path.dirname(spec), d.foto);
const nome = path.basename(spec, '.json');
const OUT = path.join(__dirname, '..', 'out', 'instagram');
fs.mkdirSync(OUT, { recursive: true });

(async () => {
  const b = await chromium.launch({ executablePath: process.env.CHROME || '/opt/pw-browsers/chromium', args: ['--allow-file-access-from-files'] });
  const p = await b.newPage({ viewport: { width: 1080, height: 1350 }, deviceScaleFactor: 2 });
  await p.goto('file://' + path.join(__dirname, 'post.html'));
  await p.evaluate((x) => window.render(x), d);
  const png2x = path.join(OUT, `${nome}_2x.png`);
  await p.screenshot({ path: png2x, clip: { x: 0, y: 0, width: 1080, height: 1350 } });
  await b.close();
  const jpg = path.join(OUT, `${nome}.jpg`);
  execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-i', png2x, '-vf', 'scale=1080:1350:flags=lanczos', '-q:v', '2', jpg]);
  fs.rmSync(png2x);
  console.log(path.relative(process.cwd(), jpg));
})().catch((e) => { console.error(e); process.exit(1); });
