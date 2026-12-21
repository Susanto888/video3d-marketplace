// Render frame dari scene.html lewat Chrome/Edge headless (WebGL2 SwiftShader).
// Pakai:  node render.mjs prev scene.html 0.5,5,12,20        -> prev/tNNNNN.png
//         node render.mjs run  scene.html START END frames    -> frames/NNNNN.png (frame yang sudah ada dilewati)
import fs from 'fs'; import path from 'path'; import os from 'os'; import { pathToFileURL } from 'url';
const TOOLS = process.env.VIDEO3D_TOOLS || path.join(os.homedir(), '.claude', 'video3d-tools');
const pw = path.join(TOOLS, 'node_modules', 'playwright-core', 'index.mjs');
if (!fs.existsSync(pw)) { console.error('Alat belum siap. Jalankan dulu: bash setup.sh'); process.exit(2); }
const { chromium } = await import(pathToFileURL(pw).href);
const [mode, scene, a, b, outDir] = process.argv.slice(2);
const exe = [process.env.CHROME, 'C:/Program Files/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', 'C:/Program Files/Microsoft/Edge/Application/msedge.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge',
  '/usr/bin/google-chrome', '/usr/bin/chromium', '/usr/bin/chromium-browser'].find(p => p && fs.existsSync(p));
if (!exe) { console.error('Chrome/Edge tidak ditemukan. Set env CHROME=path\\chrome.exe'); process.exit(2); }
const br = await chromium.launch({ executablePath: exe, args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--allow-file-access-from-files', '--no-first-run', '--disable-background-networking'] });
const pg = await br.newPage({ viewport: { width: 1080, height: 1920 } });
pg.on('console', m => { const t = m.text(); if (!t.includes('GL Driver')) console.log('PAGE:', t); });
pg.on('pageerror', e => console.log('ERR:', e.message));
await pg.goto('file:///' + path.resolve(scene).replace(/\\/g, '/')); await pg.evaluate(() => window.ready);
const save = async (t, p) => { const url = await pg.evaluate(t => window.renderFrame(t), t); fs.writeFileSync(p + '.tmp', Buffer.from(url.split(',')[1], 'base64')); fs.renameSync(p + '.tmp', p); };
const t0 = Date.now(); let n = 0;
if (mode === 'prev') { fs.mkdirSync('prev', { recursive: true }); for (const t of a.split(',').map(Number)) { await save(t, `prev/t${String(Math.round(t * 100)).padStart(5, '0')}.png`); n++; } }
else { fs.mkdirSync(outDir, { recursive: true }); for (let i = +a; i < +b; i++) { const p = `${outDir}/${String(i).padStart(5, '0')}.png`; if (fs.existsSync(p)) continue; await save(i / 30, p); n++; } }
console.log('selesai', n, 'frame, detik/frame', ((Date.now() - t0) / 1000 / Math.max(1, n)).toFixed(2));
await br.close();
