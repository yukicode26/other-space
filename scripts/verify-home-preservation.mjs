import { chromium } from 'playwright';
import { readFile, writeFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';
const require=createRequire(import.meta.url);
const site=process.argv.find(arg=>arg.startsWith('--url='))?.slice(6)||'http://127.0.0.1:5173';
const prototype='http://127.0.0.1:5175/d.html';
const output = new URL(process.argv.find(arg => arg.startsWith('--output='))?.slice(9) || 'docs/stage-3/evidence/home-regression/', new URL('../', import.meta.url));
const report={started:new Date().toISOString(),site,prototype,checks:[],violations:[],errors:[],comparisons:[]};
const check=(name,passed)=>{report.checks.push({name,passed:!!passed});if(!passed)console.error('FAIL',name);};
const overlaps=(a,b)=>a.x<b.x+b.width&&a.x+a.width>b.x&&a.y<b.y+b.height&&a.y+a.height>b.y;
const browser=await chromium.launch({headless:true});
try {
 const page=await browser.newPage({viewport:{width:1440,height:1000}});
 page.on('pageerror',error=>report.errors.push(error.message));
 for(const motion of ['no-preference','reduce']) {
  await page.emulateMedia({reducedMotion:motion});
  for(const width of [320,375,640,641,768,1024,1440]) {
   await page.setViewportSize({width,height:1000});
   await page.goto(site);
   await page.locator('h1').waitFor();
   const still=page.getByRole('checkbox',{name:'Still mode'});
   check(`${width} ${motion}: motion preference`,await still.isChecked()===(motion==='reduce'));
   const overflow=await page.evaluate(()=>document.documentElement.scrollWidth>document.documentElement.clientWidth+1);
   check(`${width} ${motion}: no horizontal overflow`,!overflow);
   const checkBoxes=async(state)=>{
    const outside=await page.locator('.other-space').evaluate(root=>[...root.querySelectorAll('h1,h2,a,button,input')].filter(el=>{
     if(el.closest('[hidden]')||el.classList.contains('r-skip'))return false;
     const r=el.getBoundingClientRect();return r.width>0&&(r.left< -1||r.right>document.documentElement.clientWidth+1);
    }).map(el=>`${el.tagName} ${el.textContent?.slice(0,35)}`));
    check(`${width} ${motion} ${state}: text/controls within viewport ${outside.join(', ')}`,outside.length===0);
   };
   await checkBoxes('closed');
   for(const value of ['0','100']) {
    await page.getByRole('slider').fill(value);
    await page.getByRole('button',{name:'Answer the unexpected'}).click();
    for(const [reply,title] of [['I got lost','Good. Stay lost.'],['Just looking','Looking is enough.'],['Surprise me','A message for you.']]) {
     await page.getByRole('button',{name:reply}).click();
     check(`${width} ${motion} ${value}: ${reply}`,await page.getByRole('heading',{name:title}).isVisible());
     await checkBoxes(`${reply} scale ${value}`);
    }
    const panel=await page.locator('.d-conversation').boundingBox();
    for(const selector of ['.d-title-block h1','.d-title-block > p','.d-answer','.d-scene-bottom']) {
     const box=await page.locator(selector).boundingBox();
     check(`${width} ${motion} ${value}: panel clears ${selector}`,!overlaps(panel,box));
    }
    await page.getByRole('button',{name:'Hang up'}).click();
   }
   if([375,1440].includes(width)) {
    await page.addScriptTag({path:require.resolve('axe-core')});
    for(const state of ['closed','open']) {
     if(state==='open')await page.getByRole('button',{name:'Answer the unexpected'}).click();
     const audit=await page.evaluate(async()=>window.axe.run(document,{runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21aa','wcag22aa','best-practice']}}));
     report.violations.push(...audit.violations.map(v=>({width,motion,state,id:v.id,nodes:v.nodes.map(n=>({target:n.target,summary:n.failureSummary}))})));
     check(`${width} ${motion} ${state}: axe`,audit.violations.length===0);
    }
   }
  }
 }
 await page.emulateMedia({reducedMotion:'no-preference'});
 for(const width of [375,768,1440]) {
  await page.setViewportSize({width,height:1000});await page.goto(site);await page.locator('h1').waitFor();
  await page.keyboard.press('Tab');
  check(`${width}: skip link first`,await page.locator('.r-skip').evaluate(el=>el===document.activeElement));
  await page.keyboard.press('Enter');
  check(`${width}: skip targets main`,await page.locator('main').evaluate(el=>el===document.activeElement));
  const trigger=page.getByRole('button',{name:'Answer the unexpected'});
  await trigger.focus();await page.keyboard.press('Enter');await page.keyboard.press('Tab');
  check(`${width}: reply follows trigger`,await page.getByRole('button',{name:'I got lost'}).evaluate(el=>el===document.activeElement));
  check(`${width}: focused panel fully readable`,await page.locator('.d-conversation').evaluate(el=>getComputedStyle(el).opacity)==='1');
  await page.keyboard.press('Escape');
  check(`${width}: Escape closes and restores focus`,await trigger.getAttribute('aria-expanded')==='false'&&await trigger.evaluate(el=>el===document.activeElement));
  await page.getByRole('slider').focus();await page.keyboard.press('End');
  check(`${width}: range End`,await page.getByRole('slider').inputValue()==='100');
  await page.keyboard.press('Home');
  check(`${width}: range Home`,await page.getByRole('slider').inputValue()==='0');
  await page.keyboard.press('ArrowRight');check(`${width}: range arrow`,await page.getByRole('slider').inputValue()==='1');
  await page.getByRole('button',{name:'Answer the unexpected'}).click();
  for(const time of [100,350,700,1500]) {
   await page.evaluate(time=>document.querySelectorAll('.d-photo,.d-conversation').forEach(el=>el.getAnimations().forEach(a=>{a.pause();a.currentTime=time;})),time);
   const panel=await page.locator('.d-conversation').boundingBox();
   const answer=await page.getByRole('button',{name:'Hang up'}).boundingBox();
   check(`${width}: animation ${time}ms clears trigger`,!overlaps(panel,answer));
   if(time===350)await page.screenshot({path:fileURLToPath(new URL(`motion-${width}-350ms.png`,output))});
  }
  const still=page.getByRole('checkbox',{name:'Still mode'});
  await still.check();
  check(`${width}: manual still cancels all owned animation`,await page.locator('.other-space').evaluate(el=>el.getAnimations({subtree:true}).filter(a=>a.playState==='running'||a.playState==='paused').length===0));
  await still.uncheck();await page.emulateMedia({reducedMotion:'reduce'});
  await page.waitForFunction(()=>document.querySelector('.motion-control input').checked);
  check(`${width}: live system reduced motion`,await still.isDisabled()&&await still.isChecked());
  await page.emulateMedia({reducedMotion:'no-preference'});
  await page.waitForFunction(()=>!document.querySelector('.motion-control input').checked);
  check(`${width}: live preference restored`,await still.isEnabled());
  await page.getByRole('button',{name:'Hang up'}).click();
  for(let i=0;i<4;i++){await page.getByRole('button',{name:'Answer the unexpected'}).click();await page.getByRole('button',{name:'Hang up'}).click();}
  await page.getByRole('button',{name:'Answer the unexpected'}).click();
  check(`${width}: rapid reopen stays at greeting`,await page.getByRole('heading',{name:'Hello, stranger.'}).isVisible());
 }
 const touchContext=await browser.newContext({viewport:{width:375,height:900},deviceScaleFactor:2,hasTouch:true,isMobile:true});
 const touch=await touchContext.newPage();await touch.goto(site);
 await touch.getByRole('button',{name:'Answer the unexpected'}).tap();await touch.getByRole('button',{name:'Surprise me'}).tap();
 check('Touch emulation: answer and reply',await touch.getByRole('heading',{name:'A message for you.'}).isVisible());
 await touch.getByRole('button',{name:'Hang up'}).tap();
 const range=touch.getByRole('slider');await range.tap({position:{x:(await range.boundingBox()).width*.85,y:16}});
 check('Touch emulation: scale input',Number(await range.inputValue())>0);
 await touch.getByRole('checkbox',{name:'Still mode'}).tap();check('Touch emulation: Still mode',await touch.getByRole('checkbox',{name:'Still mode'}).isChecked());
 await touchContext.close();
 for(const width of [375,1440]) {
  const height=width===375?900:1000;
  await page.setViewportSize({width,height});
  const pair={width,height,reference:null,production:null,geometry:[]};
  for(const [label,url] of [['reference',prototype],['production',site]]) {
   await page.goto(url);await page.locator('h1').waitFor();
   await page.evaluate(()=>Promise.all([...document.images].map(img=>img.decode().catch(()=>{}))));
   pair[label]=await page.evaluate(()=>{
    const selectors=['.r-nav','.d-scene','.d-title-block h1','.d-photo-wrap','.d-answer','.d-sticker','.d-scene-bottom','.d-story','.d-lemon'];
    return Object.fromEntries(selectors.map(selector=>{const el=document.querySelector(selector);const r=el.getBoundingClientRect();const s=getComputedStyle(el);return [selector,{x:r.x,y:r.y,width:r.width,height:r.height,font:s.fontFamily,size:s.fontSize,tracking:s.letterSpacing,lineHeight:s.lineHeight,display:s.display}];}));
   });
   const snapshot=await page.screenshot({path:fileURLToPath(new URL(`${label}-${width}.png`,output)),animations:'disabled'});
   pair[`${label}Image`]=snapshot.toString('base64');
   await page.screenshot({path:fileURLToPath(new URL(`${label}-${width}-full.png`,output)),fullPage:true,animations:'disabled'});
   await page.getByRole('button',{name:'Answer the unexpected'}).click();
   await page.screenshot({path:fileURLToPath(new URL(`${label}-${width}-open.png`,output)),animations:'disabled'});
  }
  for(const [selector,a] of Object.entries(pair.reference)) {
   const b=pair.production[selector];
   const delta=Math.max(...['x','y','width','height'].map(key=>Math.abs(a[key]-b[key])));
   pair.geometry.push({selector,maxDifferencePx:delta});
   check(`${width}: approved geometry ${selector} (difference ${delta.toFixed(2)}px)`,delta<.6);
   check(`${width}: approved typography ${selector}`,['font','size','tracking','lineHeight'].every(key=>a[key]===b[key]));
  }
  pair.heroMeanPixelDifference=await page.evaluate(async({a,b,startY})=>{
   const load=source=>new Promise(resolve=>{const img=new Image();img.onload=()=>resolve(img);img.src='data:image/png;base64,'+source;});
   const images=await Promise.all([load(a),load(b)]);const canvas=document.createElement('canvas');canvas.width=images[0].width;canvas.height=images[0].height;
   const ctx=canvas.getContext('2d');const data=images.map(img=>{ctx.clearRect(0,0,canvas.width,canvas.height);ctx.drawImage(img,0,0);return ctx.getImageData(0,startY,canvas.width,canvas.height-startY).data;});
   let sum=0;for(let i=0;i<data[0].length;i+=4)for(let c=0;c<3;c++)sum+=Math.abs(data[0][i+c]-data[1][i+c]);return sum/(data[0].length/4*3);
  },{a:pair.referenceImage,b:pair.productionImage,startY:width===375?130:145});
  delete pair.referenceImage;delete pair.productionImage;
  report.comparisons.push(pair);
 }
 const zoomContext=await browser.newContext({viewport:{width:720,height:500},deviceScaleFactor:2});
 const zoomPage=await zoomContext.newPage();await zoomPage.goto(site);
 check('200% zoom reflow proxy: 720 CSS px at DPR 2, no horizontal overflow',await zoomPage.evaluate(()=>document.documentElement.scrollWidth<=document.documentElement.clientWidth+1));
 await zoomPage.screenshot({path:fileURLToPath(new URL('zoom-reflow-proxy.png',output)),animations:'disabled'});
 await zoomContext.close();
 await page.setViewportSize({width:1440,height:1000});await page.goto(site);
 await page.route('**/telephone-*.jpg',route=>route.abort());await page.reload();
 check('Image failure: title and telephone interaction remain available',await page.getByRole('heading',{name:/A little/}).isVisible());
 await page.getByRole('button',{name:'Answer the unexpected'}).click();check('Image failure: written artwork works',await page.getByRole('heading',{name:'Hello, stranger.'}).isVisible());
 const baseline=JSON.parse(await readFile(new URL('../docs/stage-1/evidence/baseline.json',import.meta.url),'utf8'));
 const changed=[];
 for(const [path,hash] of Object.entries(baseline.sha256)) {
  // Local logs are ignored artifacts, not part of preserved source/artwork.
  if(path.endsWith('.log')){(report.excludedLocalDiagnostics??=[]).push(path);continue;}
  const actual=createHash('sha256').update(await readFile(new URL(`../${path}`,import.meta.url))).digest('hex');
  if(actual!==hash)changed.push(path);
 }
 const expected=['src/main.tsx','index.html','docs/ROADMAP.md','docs/PROGRESS.md','.storybook/manifest-imports.ts','package.json','package-lock.json','.github/workflows/ci.yml','.gitignore'];
 check('Original tracked changes are within approved Stage 3 scope',changed.every(path=>expected.includes(path)));
 check('All seven explorations preserved byte-for-byte',!changed.some(path=>path.startsWith('explorations/')));
 check('Shared components and original showcase preserved; router and browser CI changes allowed',!changed.some(path=>!expected.includes(path)));
 const review=await browser.newPage();
 const response=await review.goto('http://127.0.0.1:5173/docs/stage-1/comparison.html');
 check('Stage 2 comparison URL responds',response.ok());
 await review.evaluate(async()=>{await Promise.all([...document.images].map(img=>{img.loading='eager';return img.decode();}));});
 check('Comparison screenshots all load',await review.evaluate(()=>[...document.images].every(img=>img.naturalWidth>0)));
 check('Comparison identifies the pending human review',await review.getByText('Stage 2 human visual and interaction review pending',{exact:true}).isVisible());
 await review.close();
 check('No browser runtime errors',report.errors.length===0);
} catch(error){report.failure=error.stack;console.error(error);process.exitCode=1;}
finally {
 report.finished=new Date().toISOString();report.passed=report.checks.filter(c=>c.passed).length;report.failed=report.checks.filter(c=>!c.passed).length;
 await writeFile(new URL('browser-verification.json',output),JSON.stringify(report,null,2)+'\n');
 console.log(`${report.passed} checks passed; ${report.failed} failed; ${report.violations.length} accessibility violations.`);
 if(report.failed)process.exitCode=1;
 await browser.close();
}
