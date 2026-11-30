const { chromium } = require('playwright');
(async () => {
  const out = process.argv[2] || '/home/user/lumen-glass/screenshots';
  const b = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const p = await b.newPage({ viewport: { width: 1280, height: 900 }, deviceScaleFactor: 1 });
  const errs = [];
  p.on('pageerror', e => errs.push(e.message)); p.on('console', m => m.type()==='error' && errs.push(m.text()));
  for (let i=0;i<20;i++){ try { await p.goto('http://localhost:4173/'); break; } catch { await new Promise(r=>setTimeout(r,500)); } }
  await p.waitForTimeout(2500);
  await p.screenshot({ path: `${out}/home.png`, fullPage: true });
  await p.click('text=Climate'); await p.waitForTimeout(1200);
  await p.screenshot({ path: `${out}/climate.png`, fullPage: true });
  await p.click('text=Devices'); await p.waitForTimeout(1200);
  await p.screenshot({ path: `${out}/devices.png`, fullPage: true });
  const m = await b.newPage({ viewport: { width: 375, height: 812 }, deviceScaleFactor: 1 });
  await m.goto('http://localhost:4173/'); await m.waitForTimeout(2500);
  await m.screenshot({ path: `${out}/mobile_home.png`, fullPage: true });
  const sw = await m.evaluate(() => document.documentElement.scrollWidth);
  console.log(JSON.stringify({ errs, mobileScrollWidth: sw }));
  await b.close();
})();
