import { chromium } from 'playwright';
import { spawn } from 'node:child_process';
import { createRequire } from 'node:module';
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';
const require = createRequire(import.meta.url);
const output = new URL(process.argv.find(arg => arg.startsWith('--output='))?.slice(9) || 'docs/stage-3/evidence/', new URL('../', import.meta.url));
await mkdir(output, { recursive: true });
const serve = process.argv.includes('--serve');
const site = process.argv.find(arg => arg.startsWith('--url='))?.slice(6) || (serve ? 'http://127.0.0.1:4180' : 'http://127.0.0.1:4173');
const server = serve ? spawn(process.execPath, ['node_modules/vite/bin/vite.js', 'preview', '--host', '127.0.0.1', '--port', '4180', '--strictPort'], { stdio: 'ignore' }) : null;
const report = { started: new Date().toISOString(), site, checks: [], violations: [], errors: [], screenshots: [] };
const check = (name, passed) => { report.checks.push({ name, passed: !!passed }); if (!passed) console.error('FAIL', name); };
let browser;
const routes = [ ['/', 'home'], ['/exhibitions', 'exhibitions'], ['/exhibitions/please-hold', 'please-hold'], ['/exhibitions/borrowed-weather', 'weather'], ['/artists', 'artists'], ['/artworks', 'artworks'], ['/about', 'about'], ['/visit', 'visit'], ['/wrong-number', 'not-found'], ['/exhibitions/unknown', 'unknown-exhibition'] ];
try {
 if (serve) { for (let i=0;i<50;i++) { try { if ((await fetch(site)).ok) break; } catch {} await new Promise(resolve => setTimeout(resolve, 100)); } }
 browser = await chromium.launch({ headless: true });
 const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
 page.on('pageerror', error => report.errors.push(error.message));
 const axe = await readFile(require.resolve('axe-core/axe.min.js'), 'utf8');
 for (const motion of ['no-preference', 'reduce']) {
  await page.emulateMedia({ reducedMotion: motion });
  for (const width of [320,375,768,1024,1440]) {
   await page.setViewportSize({ width, height: width < 640 ? 900 : 1000 });
   for (const [path, name] of routes) {
    const label = `${path} ${width} ${motion}`;
    const response = await page.goto(site + path);
    await page.locator('h1').waitFor();
    check(`${label}: direct navigation / SPA fallback`, response.ok());
    check(`${label}: one main and h1`, await page.locator('main').count() === 1 && await page.locator('h1').count() === 1);
    check(`${label}: page title`, (await page.title()).includes('OTHER SPACE'));
    check(`${label}: no horizontal overflow`, await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth + 1));
    const outside = await page.locator('.other-space').evaluate(root => [...root.querySelectorAll('h1,h2,h3,p,a,button,input')].filter(el => {
      if (el.closest('[hidden]') || el.classList.contains('r-skip') || el.classList.contains('r-sr-only')) return false;
      const box = el.getBoundingClientRect(); return box.width > 0 && (box.left < -1 || box.right > innerWidth + 1);
    }).map(el => `${el.tagName}: ${el.textContent?.slice(0,40)}`));
    check(`${label}: readable content within viewport ${outside}`, outside.length === 0);
    check(`${label}: motion preference`, await page.getByRole('checkbox', { name: 'Still mode' }).isChecked() === (motion === 'reduce'));
    await page.evaluate(() => Promise.all([...document.images].map(img => { img.loading = 'eager'; return img.decode().catch(() => {}); })));
    check(`${label}: all images decoded`, await page.evaluate(() => [...document.images].every(img => img.naturalWidth > 0)));
    if ([375,1440].includes(width)) {
      await page.addScriptTag({ content: axe });
      const result = await page.evaluate(() => window.axe.run(document, { runOnly: { type: 'tag', values: ['wcag2a','wcag2aa','wcag21a','wcag21aa','best-practice'] } }));
      report.violations.push(...result.violations.map(v => ({ path, width, motion, id: v.id, nodes: v.nodes.map(n => n.target) })));
      check(`${label}: axe WCAG A/AA + best practice`, result.violations.length === 0);
      if (motion === 'no-preference') {
        const file = `${name}-${width===375?'mobile':'desktop'}.png`;
        await page.screenshot({ path: fileURLToPath(new URL(file, output)), fullPage: true, animations: 'disabled' }); report.screenshots.push(file);
      }
    }
   }
  }
 }
 await page.emulateMedia({ reducedMotion: 'no-preference' });
 await page.setViewportSize({ width:1440, height:1000 });
 await page.goto(site); await page.locator('h1').waitFor();
 await page.keyboard.press('Tab'); check('Initial keyboard order starts with skip link', await page.getByRole('link', {name:'Skip to content'}).evaluate(el => el === document.activeElement));
 await page.keyboard.press('Enter'); check('Skip link focuses main', await page.getByRole('main').evaluate(el => el === document.activeElement));
 await page.getByRole('checkbox', {name:'Still mode'}).check();
 await page.getByRole('link',{name:'The work', exact:true}).click(); await page.locator('.programme-intro').waitFor();
 check('Client navigation focuses main', await page.getByRole('main').evaluate(el=>el===document.activeElement));
 check('Still persists on client navigation', await page.getByRole('checkbox',{name:'Still mode'}).isChecked());
 await page.getByRole('link',{name:'Borrow a piece of sky ↗'}).scrollIntoViewIfNeeded(); await page.waitForTimeout(100);
 const previousScroll = await page.evaluate(()=>scrollY);
 await page.getByRole('link',{name:'Borrow a piece of sky ↗'}).click(); await page.locator('.detail-weather').waitFor();
 check('Client navigation resets scroll', await page.evaluate(()=>scrollY) === 0);
 await page.goBack(); await page.locator('.programme-intro').waitFor();
 check('Back restores route and scroll', Math.abs((await page.evaluate(()=>scrollY))-previousScroll)<3);
 await page.goForward(); await page.locator('.detail-weather').waitFor();
 check('Forward restores route', new URL(page.url()).pathname === '/exhibitions/borrowed-weather');
 await page.reload(); await page.locator('.detail-weather').waitFor(); check('Deep refresh retains exhibition', (await page.title()).includes('Borrowed Weather'));
 await page.goto(site+'/artists#june-vale'); await page.locator('#june-vale').waitFor();
 check('Direct hash navigation reaches artist', Math.abs((await page.locator('#june-vale').boundingBox()).y)<30);
 await page.goto(site+'/artworks#weather'); await page.locator('.weather-stage').waitFor();
 check('Direct hash navigation reaches weather', Math.abs((await page.locator('#weather').boundingBox()).y)<3);
 const wind=page.getByRole('slider',{name:'Wind direction'});
 const release=page.getByRole('button',{name:'Let it go'});
 await release.focus(); await page.keyboard.press('Enter'); await wind.focus(); await page.keyboard.press('End');
 check('Keyboard releases cloud and sends east wind', await wind.inputValue()==='100' && await page.getByRole('button',{name:'Bring it back'}).isVisible());
 await page.keyboard.press('Home'); check('Keyboard sends west wind', await wind.inputValue()==='-100');
 await page.keyboard.press('ArrowRight'); check('Keyboard steps wind', await wind.inputValue()==='-95');
 await page.getByRole('checkbox',{name:'Still mode'}).check();
 check('Still disables cloud transition',await page.locator('.weather-cloud').evaluate(el=>getComputedStyle(el).transitionDuration==='0s'));
 await page.getByRole('button',{name:'Bring it back'}).click(); check('Return resets wind',await wind.inputValue()==='0');
 for (const width of [320,375,768,1024,1440]) {
  await page.setViewportSize({width,height:1000});
  for(const reduced of [false,true]) {
   await page.getByRole('checkbox',{name:'Still mode'}).setChecked(reduced);
   await page.getByRole('button',{name:'Let it go'}).click();
   for(const value of ['-100','100']) {
    await wind.fill(value); if(!reduced)await page.waitForTimeout(1800);
    check(`${width} still=${reduced} wind=${value}: cloud stays inside canvas`,await page.locator('.weather-cloud').evaluate(el=>{const a=el.getBoundingClientRect(),b=el.parentElement.getBoundingClientRect();return a.left>=b.left&&a.right<=b.right&&a.top>=b.top&&a.bottom<=b.bottom;}));
   }
   await page.getByRole('button',{name:'Bring it back'}).click();
  }
 }
 await page.setViewportSize({width:375,height:900});
 await page.getByRole('button',{name:'Answer the unexpected'}).click();
 for(const [reply,title] of [['I got lost','Good. Stay lost.'],['Just looking','Looking is enough.'],['Surprise me','A message for you.']]) {
  await page.getByRole('button',{name:reply}).click(); check(`Gallery telephone: ${reply}`,await page.getByRole('heading',{name:title,exact:true}).isVisible());
 }
 await page.getByRole('button',{name:'Surprise me'}).focus();await page.keyboard.press('Escape');
 check('Gallery telephone Escape returns focus', await page.getByRole('button',{name:'Answer the unexpected'}).evaluate(el=>el===document.activeElement));
 await page.emulateMedia({reducedMotion:'reduce'});
 await page.waitForFunction(()=>document.querySelector('.motion-control input').disabled);
 await page.getByRole('button',{name:'Let it go'}).click(); check('Live reduced motion removes cloud movement',await page.locator('.weather-cloud').evaluate(el=>getComputedStyle(el).transitionDuration==='0s'));
 await page.getByRole('link',{name:'About',exact:true}).click();await page.locator('.about-page').waitFor();check('System reduced motion survives navigation',await page.getByRole('checkbox',{name:'Still mode'}).isDisabled());
 const touchContext=await browser.newContext({viewport:{width:375,height:900},hasTouch:true,isMobile:true,deviceScaleFactor:2});
 const touch=await touchContext.newPage(); await touch.goto(site+'/artworks');await touch.getByRole('button',{name:'Let it go'}).tap();
 check('Touch releases cloud',await touch.getByRole('button',{name:'Bring it back'}).isVisible());
 const touchWind=touch.getByRole('slider',{name:'Wind direction'});await touchWind.tap({position:{x:(await touchWind.boundingBox()).width*.85,y:20}});check('Touch changes wind',Number(await touchWind.inputValue())>0);
 await touch.getByRole('button',{name:'Bring it back'}).tap();check('Touch returns cloud to calm',await touchWind.inputValue()==='0');await touchContext.close();
 const links=new Set();for(const [path] of routes){await page.goto(site+path);await page.locator('h1').waitFor();for(const link of await page.locator('a[href]').evaluateAll(els=>els.map(el=>el.getAttribute('href'))))if(link.startsWith('/'))links.add(link);}
 for(const link of links){await page.goto(site+link);await page.locator('h1').waitFor();check(`Internal link resolves ${link}`,!((await page.locator('h1').innerText()).includes('Wrong')));}
 await page.route('**/weather-*.jpg',route=>route.abort());await page.route('**/cloud-800*.png',route=>route.abort());await page.goto(site+'/exhibitions/borrowed-weather');await page.getByRole('button',{name:'Let it go'}).click();check('Missing artwork still exposes written choices',await page.locator('.weather-status').innerText()==='The cloud is free. The bowl is still empty. That is enough.');
 const baseline=JSON.parse(await readFile(new URL('../docs/stage-3/evidence/baseline.json',import.meta.url),'utf8'));
 const changed=[];for(const [path,hash]of Object.entries(baseline.sha256)){
  // Local logs are ignored artifacts, not part of preserved source/artwork.
  if(path.endsWith('.log')){(report.excludedLocalDiagnostics??=[]).push(path);continue;}
  const actual=createHash('sha256').update(await readFile(new URL('../'+path,import.meta.url))).digest('hex');if(actual!==hash)changed.push(path);}
 report.changedBaselineFiles=changed;
 check('All seven explorations preserved byte for byte',!changed.some(path=>path.startsWith('explorations/')));
 check('Shared components, examples and original App unchanged',!changed.some(path=>/^(src\/(components|examples)\/|src\/App\.)/.test(path)));
 check('Original telephone artwork and all response logic unchanged',!changed.some(path=>/src\/website\/(assets\/telephone-|telephone\/conversation)/.test(path)));
 check('No browser runtime errors',report.errors.length===0);
} catch(error) {report.failure=error.stack;console.error(error);process.exitCode=1;}
finally {
 report.finished=new Date().toISOString();report.passed=report.checks.filter(check=>check.passed).length;report.failed=report.checks.filter(check=>!check.passed).length;
 await writeFile(new URL('browser-verification.json',output),JSON.stringify(report,null,2)+'\n');
 console.log(`${report.passed} passed / ${report.failed} failed; ${report.violations.length} axe violations.`);
 if(report.failed)process.exitCode=1;await browser?.close();server?.kill('SIGTERM');
}
