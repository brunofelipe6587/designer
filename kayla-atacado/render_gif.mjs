// Renders the remarketing GIFs: node render_gif.mjs stills <n> <t...>  |  node render_gif.mjs gif <n...>
// STORY=1 renders the 9:16 Stories versions (6–10); GUIDES=1 draws the safe zone on stills.
import { chromium } from '/opt/node22/lib/node_modules/playwright/index.mjs';
import { execFileSync } from 'child_process';
import fs from 'fs'; import path from 'path'; import { fileURLToPath } from 'url';
const dir = path.dirname(fileURLToPath(import.meta.url));
const [mode, ...rest] = process.argv.slice(2);
const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium', args: ['--allow-file-access-from-files'] });
const STORY = !!process.env.STORY, sfx = STORY ? 's' : '';
const page = await b.newPage({ viewport: { width: 1080, height: STORY ? 1920 : 1350 } });
async function open(n) { await page.goto(`file://${dir}/gif.html?n=${n}${STORY ? '&story' : ''}${process.env.GUIDES ? '&safe' : ''}`); await page.evaluate(() => window.ready); return page.$('#c'); }
fs.mkdirSync(`${dir}/build`, { recursive: true }); fs.mkdirSync(`${dir}/out`, { recursive: true });
if (mode === 'stills') {
  const [n, ...ts] = rest; const c = await open(n);
  for (const t of ts) { await page.evaluate(t => window.renderAt(t), +t); await c.screenshot({ path: `${dir}/build/gif${n}${sfx}_${t}.png` }); }
} else {
  for (const n of rest) {
    const c = await open(n); const { DUR, FPS } = await page.evaluate(() => ({ DUR: window.DUR, FPS: window.FPS }));
    const fd = `${dir}/build/gif${n}${sfx}_frames`; fs.rmSync(fd, { recursive: true, force: true }); fs.mkdirSync(fd);
    const total = Math.round(DUR * FPS);
    for (let i = 0; i < total; i++) { await page.evaluate(t => window.renderAt(t), i / FPS); await c.screenshot({ path: `${fd}/${String(i).padStart(4, '0')}.png` }); }
    const out = `${dir}/out/Kayla_Remarketing_GIF${n}${STORY ? '_Stories' : ''}.gif`;
    execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-framerate', String(FPS), '-i', `${fd}/%04d.png`,
      '-vf', 'split[a][b];[a]palettegen=max_colors=256:stats_mode=full[p];[b][p]paletteuse=dither=bayer:bayer_scale=4:diff_mode=rectangle', '-loop', '0', out]);
    console.log(out, (fs.statSync(out).size / 1e6).toFixed(1) + ' MB');
  }
}
await b.close();
