import { chromium } from 'playwright';
import assert from 'node:assert/strict';
import { readFile, writeFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
const require = createRequire(import.meta.url);
const origin = 'http://127.0.0.1:5175';
const report = { started: new Date().toISOString(), checks: [], violations: [], runtimeErrors: [] };
const check = (name, value) => { report.checks.push({ name, passed: !!value }); if (!value) console.error('FAIL:', name); };
const browser = await chromium.launch({ headless: true });
try {
 const page = await browser.newPage({ viewport: { width:1440, height:1000 } });
 page.on('pageerror', error => report.runtimeErrors.push(error.message));
 for (const motion of ['no-preference','reduce']) {
  await page.emulateMedia({reducedMotion:motion});
  for (const id of ['index','a','b','c','d','e','f','g']) {
   for (const width of [320,375,768,1024,1440]) {
    await page.setViewportSize({width,height:900});
    await page.goto(`${origin}/${id}.html`);
    await page.locator('h1').waitFor();
    const geometry = await page.evaluate(() => ({
     overflow: document.documentElement.scrollWidth > document.documentElement.clientWidth + 1,
     outside: [...document.querySelectorAll('h1,h2,nav,button,input,a')].filter(el => {
      if (el.classList.contains('r-skip') || el.classList.contains('skip-link')) return false;
      const r=el.getBoundingClientRect();
      return r.width > 0 && (r.left < -1 || r.right > document.documentElement.clientWidth + 1);
     }).map(el => `${el.tagName}.${el.className}: ${el.textContent?.slice(0,45)}`),
     broken: [...document.images].filter(img => img.complete && img.naturalWidth === 0).map(img => img.src),
    }));
    check(`${id} ${width} ${motion}: no overflow`, !geometry.overflow);
    check(`${id} ${width} ${motion}: text and controls in viewport ${geometry.outside.join('; ')}`, geometry.outside.length===0);
    check(`${id} ${width} ${motion}: images loaded`, geometry.broken.length===0);
    if (id!=='index') {
     const still=page.getByRole('checkbox',{name:/Still mode/});
     check(`${id} ${width} ${motion}: system motion setting`, await still.isChecked()===(motion==='reduce'));
     if(motion==='reduce') check(`${id} ${width}: no running animation`, await page.evaluate(()=>document.getAnimations().filter(a=>a.playState==='running').length===0));
    }
    if (['index','d','e','f','g'].includes(id) && [375,1440].includes(width)) {
     await page.addScriptTag({path:require.resolve('axe-core')});
     const audit=await page.evaluate(async()=>window.axe.run(document,{runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21aa','wcag22aa']}}));
     report.violations.push(...audit.violations.map(v=>({id,width,motion,rule:v.id,impact:v.impact,nodes:v.nodes.map(n=>({target:n.target,summary:n.failureSummary}))})));
     check(`${id} ${width} ${motion}: axe`,audit.violations.length===0);
    }
   }
  }
 }
 await page.emulateMedia({reducedMotion:'no-preference'});
 await page.setViewportSize({width:1440,height:1000});
 for(const id of ['d','e','f','g']) {
  await page.goto(`${origin}/${id}.html`);
  await page.keyboard.press('Tab');
  check(`${id}: skip link first`,await page.evaluate(()=>document.activeElement?.textContent==='Skip to content'));
  await page.keyboard.press('Enter');
  check(`${id}: skip link targets main`,new URL(page.url()).hash==='#main');
  const still=page.getByRole('checkbox',{name:/Still mode/});
  await still.focus();await page.keyboard.press('Space');
  check(`${id}: manual still keyboard control`,await still.isChecked());
  check(`${id}: still mode stops motion`,await page.evaluate(()=>document.getAnimations().filter(a=>a.playState==='running').length===0));
  const slider=page.getByRole('slider').first();
  if(await slider.count()) {
   const value=Number(await slider.inputValue());await slider.focus();await page.keyboard.press('ArrowRight');
   check(`${id}: keyboard range input`,Number(await slider.inputValue())===value+1);
  }
  await still.uncheck();
  await page.emulateMedia({reducedMotion:'reduce'});
  await page.waitForFunction(()=>document.querySelector('.r-review input')?.checked);
  check(`${id}: live OS setting`,await still.isChecked() && await still.isDisabled());
  await page.emulateMedia({reducedMotion:'no-preference'});
  await page.waitForFunction(()=>!document.querySelector('.r-review input')?.checked);
  check(`${id}: OS setting restore`,!(await still.isChecked()));
 }
 for(const width of [375,1440]) {
  await page.setViewportSize({width,height:1000});
  await page.goto(`${origin}/d.html`);
  const answer=page.getByRole('button',{name:/Answer the unexpected/});
  await answer.focus();await page.keyboard.press('Enter');
  check(`D ${width}: opens conversation`,await page.locator('#phone-conversation').isVisible());
  const c=await page.locator('#phone-conversation').boundingBox();
  const b=await page.getByRole('button',{name:'Hang up'}).boundingBox();
  if(width===375) check('D mobile: conversation immediately follows answer', c.y-(b.y+b.height)<100);
  await page.getByRole('button',{name:'I got lost'}).click();
  check(`D ${width}: reply changes story`,(await page.locator('.d-call-text').textContent()).includes('Good. Stay lost.'));
  await page.getByRole('button',{name:'Surprise me'}).click();
  check(`D ${width}: alternate story`,(await page.locator('.d-call-text').textContent()).includes('ordinary called'));
  await page.getByRole('button',{name:'Hang up'}).click();
  check(`D ${width}: closes conversation`,await page.locator('#phone-conversation').count()===0);
  await page.getByRole('slider').fill('90');
  check(`D ${width}: scale changes artwork`,(await page.locator('.d-photo').getAttribute('style')).includes('1.27'));
  await page.goto(`${origin}/e.html`);
  const eye=page.getByRole('button',{name:'Select The eye',exact:true});
  const before=await eye.getAttribute('style');
  await eye.focus();await page.keyboard.press('ArrowRight');
  check(`E ${width}: arrow moves photographic cutout`,await eye.getAttribute('style')!==before);
  await page.getByRole('button',{name:'Turn the piece'}).click();
  check(`E ${width}: rotation changes`,(await eye.getAttribute('style')).includes('21deg'));
  for(let i=0;i<40;i++) await eye.press('ArrowRight');
  for(let i=0;i<40;i++) await eye.press('ArrowUp');
  const edge=await eye.boundingBox();const boardBox=await page.getByTestId('collage-board').boundingBox();
  check(`E ${width}: cutout stays within board at extremes`,edge.x>=boardBox.x && edge.x+edge.width<=boardBox.x+boardBox.width && edge.y>=boardBox.y && edge.y+edge.height<=boardBox.y+boardBox.height);
  for(let angle=0;angle<24;angle++) {
   await page.getByRole('button',{name:'Turn the piece'}).click();
   const r=await eye.boundingBox();
   check(`E ${width}: rotated cutout stays within board ${angle}`,r.x>=boardBox.x && r.x+r.width<=boardBox.x+boardBox.width && r.y>=boardBox.y && r.y+r.height<=boardBox.y+boardBox.height);
  }
  await page.getByRole('button',{name:'Start another story'}).click();
  check(`E ${width}: new composition`,(await page.locator('.e-live').textContent()).includes('Composition 2'));
  await page.getByRole('button',{name:'Reset composition'}).click();
  check(`E ${width}: reset restores composition`,(await eye.getAttribute('style')).includes('left: 64%'));
  if(width===1440) {
   const box=await eye.boundingBox();await eye.scrollIntoViewIfNeeded();const fresh=await eye.boundingBox();
   await page.mouse.move(fresh.x+fresh.width/2,fresh.y+fresh.height/2);await page.mouse.down();await page.mouse.move(fresh.x+fresh.width/2+35,fresh.y+fresh.height/2+20,{steps:5});await page.mouse.up();
   check('E: pointer drag changes position',await eye.getAttribute('style')!==before && !!box);
   await page.locator('#collage-table').evaluate(el=>window.scrollTo(0,el.getBoundingClientRect().top+window.scrollY));
   await page.screenshot({path:fileURLToPath(new URL('evidence/e-table-viewport.png',import.meta.url)),animations:'disabled'});
   check('E: unfocused skip link remains outside viewport',await page.locator('.r-skip').evaluate(el=>el.getBoundingClientRect().bottom<0));
  }
  await page.goto(`${origin}/f.html`);
  const current=await page.locator('.f-image').evaluate(el=>getComputedStyle(el).transform);
  await page.getByRole('button',{name:/Go a little further/}).click();
  check(`F ${width}: moves to reflection`,await page.locator('.view-reflection').count()===1);
  check(`F ${width}: scene caption changes`,(await page.locator('.f-room-status').textContent()).includes('The reflection'));
  await page.getByRole('button',{name:/The impossible stair/}).click();
  check(`F ${width}: direct scene selection`,await page.locator('.view-stair').count()===1);
  await page.getByRole('checkbox',{name:/Still mode/}).check();
  await page.getByRole('button',{name:/Return to the threshold/}).click();
  check(`F ${width}: still-mode navigation`,await page.locator('.view-threshold').count()===1);
  check(`F ${width}: transition disabled`,await page.locator('.f-image').evaluate(el=>getComputedStyle(el).transitionDuration)==='0s');
  await page.getByRole('slider').fill('80');
  check(`F ${width}: viewpoint changes geometry`,await page.locator('.f-image').evaluate(el=>getComputedStyle(el).transform)!==current);
  await page.goto(`${origin}/g.html`);
  await page.getByRole('link',{name:/MAKE.*MESS/}).click();
  check(`G ${width}: artwork invites composition`,new URL(page.url()).hash==='#compose');
  await page.getByRole('button',{name:/Add your mark/}).focus();await page.keyboard.press('Enter');
  check(`G ${width}: keyboard stamp`,await page.locator('.g-mark').count()===1);
  await page.getByRole('button',{name:'Undo mark'}).click();
  check(`G ${width}: undo stamp`,await page.locator('.g-mark').count()===0 && await page.getByRole('button',{name:'Undo mark'}).isDisabled());
  for(let i=0;i<14;i++) await page.getByRole('button',{name:/Add your mark/}).click();
  check(`G ${width}: bounded stamp count`,await page.locator('.g-mark').count()===12);
  await page.getByRole('button',{name:/Remix the world/}).click();
  check(`G ${width}: remix changes world`,(await page.locator('.g-art').getAttribute('class')).includes('remix-2'));
  check(`G ${width}: remix starts fresh`,await page.locator('.g-mark').count()===0);
  await page.getByRole('slider').fill('100');
  check(`G ${width}: intensity changes composition`,(await page.locator('.g-poster').getAttribute('style')).includes('--chaos: 1'));
  await page.getByRole('button',{name:'Reset poster'}).click();
  check(`G ${width}: reset all controls`,await page.getByRole('slider').inputValue()==='35' && (await page.locator('.g-compose-bottom p').textContent()).includes('Edition 1'));
 }
 await page.setViewportSize({width:1440,height:1000});
 await page.goto(`${origin}/index.html`);
 for(const id of ['a','b','c','d','e','f','g']) {
  const mobileUrl=await page.locator(`#concept-${id} .atlas-mobile`).getAttribute('href');
  const mobileResponse=await page.request.get(new URL(mobileUrl,origin).href);
  check(`Atlas mobile capture ${id} is available`,mobileResponse.ok() && mobileResponse.headers()['content-type']?.startsWith('image/'));
  await page.locator(`#concept-${id} .atlas-open`).click();
  check(`Atlas links to ${id}`,new URL(page.url()).pathname===`/${id}.html`);
  await page.goto(`${origin}/index.html`);
 }
 await page.evaluate(async()=>{await Promise.all([...document.images].map(img=>{img.loading='eager';return img.decode().catch(()=>{});}));});
 await page.screenshot({path:fileURLToPath(new URL('evidence/atlas-desktop.png',import.meta.url)),fullPage:true,animations:'disabled'});
 await page.setViewportSize({width:375,height:900});
 await page.screenshot({path:fileURLToPath(new URL('evidence/atlas-mobile.png',import.meta.url)),fullPage:true,animations:'disabled'});
 const baseline=JSON.parse(await readFile(new URL('evidence/round-one-baseline.json',import.meta.url),'utf8'));
 const allowed=['index.html','vite.config.ts','README.md','PROGRESS.md'];
 for(const [path,hash] of Object.entries(baseline.sha256)) {
  if(allowed.includes(path)) continue;
  const bytes=await readFile(new URL(`../${path}`,import.meta.url));
  assert.equal(createHash('sha256').update(bytes).digest('hex'),hash,`Preserved file changed: ${path}`);
 }
 check('A–C source, assets, captures, entry points and interaction code preserved',true);
 const original=JSON.parse(await readFile(new URL('../evidence/original-files.json',import.meta.url),'utf8'));
 for(const [path,hash] of Object.entries(original.sha256)) {
  const bytes=await readFile(new URL(path,new URL('../../../',import.meta.url)));
  assert.equal(createHash('sha256').update(bytes).digest('hex'),hash,`Original changed: ${path}`);
 }
 check('All 83 original project files unchanged',true);
 check('No browser runtime errors',report.runtimeErrors.length===0);
} catch(error) { report.failure=error.stack;console.error(error);process.exitCode=1; }
finally {
 report.finished=new Date().toISOString();
 report.passed=report.checks.filter(c=>c.passed).length;
 report.failed=report.checks.filter(c=>!c.passed).length;
 await writeFile(new URL('evidence/verification.json',import.meta.url),JSON.stringify(report,null,2)+'\n');
 console.log(`${report.passed} passed; ${report.failed} failed; ${report.violations.length} axe violations.`);
 if(report.failed) process.exitCode=1;
 await browser.close();
}
