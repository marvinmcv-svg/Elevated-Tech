// node stills.mjs KEY LANG -> out/KEY-LANG-check.png at the meaningful moments of a service explainer
import { chromium } from 'playwright';
import { execFileSync } from 'node:child_process';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
const [, , key, lang = 'es'] = process.argv;
const b = await chromium.launch({ args: ['--allow-file-access-from-files'] });
const p = await b.newPage();
await p.goto(pathToFileURL(path.resolve('service.html')).href + `?render&svc=${key}&lang=${lang}`);
const TL = await p.evaluate(() => window.TL);
await b.close();
const ts = [];
TL.arrive.forEach((a, i) => { ts.push(a + TL.dwell[i] * 0.35, a + TL.dwell[i] * 0.9); });
ts.push(TL.arrive[1] - 0.4, TL.REVEAL + 1.3, TL.END + 2.2);
console.log('duration', TL.DUR.toFixed(1));
execFileSync('node', ['render.mjs', 'service.html', `out/${key}-${lang}-check.png`, '--stills', ts.map(t => t.toFixed(2)).join(','), `svc=${key}&lang=${lang}`], { stdio: 'inherit' });
