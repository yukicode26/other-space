import { chromium } from 'playwright';
import { spawn } from 'node:child_process';
import { readFile,writeFile,mkdir } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
const require=createRequire(import.meta.url);
const output=new URL('../docs/stage-5/floating-controls/evidence/',import.meta.url);
await mkdir(output,{recursive:true});
const serve=process.argv.includes('--serve'),review=process.argv.includes('--review');
const site=process.argv.find(a=>a.startsWith('--url='))?.slice(6)||(serve?'http://127.0.0.1:4181':'http://127.0.0.1:4173');
const server=serve?spawn(process.execPath,['node_modules/vite/bin/vite.js','preview','--host','127.0.0.1','--port','4181','--strictPort'],{stdio:'ignore'}):null;
const report={started:new Date().toISOString(),site,checks:[],metrics:[],motion:[],resize:[],mobile:[],errors:[],violations:[]};
const check=(name,passed)=>{report.checks.push({name,passed:!!passed});if(!passed)console.error('FAIL',name);};
const overlap=(a,b)=>a.left<b.right&&a.right>b.left&&a.top<b.bottom&&a.bottom>b.top;
let browser;
try{
 if(serve)for(let i=0;i<50;i++){try{if((await fetch(site)).ok)break;}catch{}await new Promise(r=>setTimeout(r,100));}
 browser=await chromium.launch();const page=await browser.newPage();page.on('pageerror',e=>report.errors.push(e.message));
 const axe=await readFile(require.resolve('axe-core/axe.min.js'),'utf8');
 const geometry=()=>page.evaluate(()=>{
  const box=el=>{const r=el.getBoundingClientRect();return{left:r.left,right:r.right,top:r.top,bottom:r.bottom,width:r.width,height:r.height};};
  const s=box(document.querySelector('.weather-stage')),scale=Math.max(s.width/1536,s.height/1024),ox=(s.width-1536*scale)/2,oy=s.height-1024*scale;
  const landmark=(x1,y1,x2,y2)=>({left:s.left+ox+x1*scale,right:s.left+ox+x2*scale,top:s.top+oy+y1*scale,bottom:s.top+oy+y2*scale});
  return{stage:s,controls:box(document.querySelector('.weather-controls')),cloud:box(document.querySelector('.weather-cloud')),note:box(document.querySelector('.weather-note')),can:landmark(20,320,925,913),bowl:landmark(1075,850,1205,940)};
 });
 for(const route of['/exhibitions/borrowed-weather','/artworks'])for(const[width,height]of[[1280,600],[1280,800],[1440,768],[1440,900],[1920,600],[1920,1080],[1024,768],[768,600],[641,600],[1099,600],[1100,600],[1101,600],[1100,768]]){
  await page.setViewportSize({width,height});await page.goto(site+route);await page.getByRole('button',{name:'Let it go'}).waitFor();await page.getByRole('checkbox',{name:'Still mode'}).check();await page.evaluate(()=>Promise.all([...document.images].map(i=>{i.loading='eager';return i.decode().catch(()=>{});})));await page.locator('.weather-interaction').evaluate(el=>scrollTo(0,scrollY+el.getBoundingClientRect().top));
  const label=`${route} ${width}x${height}`,file=route==='/artworks'?'gallery':'detail';
  if([1280,1440,1920].includes(width)&&[600,900,1080].includes(height))await page.screenshot({path:fileURLToPath(new URL(`production-${file}-${width}x${height}-waiting.png`,output)),animations:'disabled'});
  for(const released of[false,true]){
   if(released){await page.getByRole('button',{name:'Let it go'}).focus();await page.keyboard.press('Space');await page.keyboard.press('Tab');check(`${label}: keyboard release/Tab`,await page.getByRole('slider',{name:'Wind direction'}).evaluate(e=>e===document.activeElement));}
   let previous;
   for(let wind=-100;wind<=100;wind+=5){await page.getByRole('slider',{name:'Wind direction'}).fill(String(wind));const m=await geometry();const inside=a=>a.left>=-1&&a.right<=width+1&&a.top>=-1&&a.bottom<=height+1;const name=`${label} ${released?'free':'held'} wind ${wind}`;
    check(`${name}: artwork/control co-visibility`,inside(m.stage)&&inside(m.controls));
    check(`${name}: important elements visible`,[m.cloud,m.note,m.can,m.bowl].every(inside));
    check(`${name}: no unintended overlap`,[m.can,m.bowl,m.note].every(a=>!overlap(m.cloud,a))&&[m.can,m.bowl,m.note,m.cloud].every(a=>!overlap(m.controls,a)));
    const expected=m.stage.left+m.stage.width*(.68+(wind/100)*(released?.05:.01));check(`${name}: continuous responsive mapping`,Math.abs(m.cloud.left-expected)<.15&&(!previous||m.cloud.left>=previous));previous=m.cloud.left;
    if([-100,0,100].includes(wind))report.metrics.push({route,width,height,released,wind,...m});
   }
  }
  await page.getByRole('slider',{name:'Wind direction'}).press('Home');check(`${label}: Home west`,await page.getByRole('slider',{name:'Wind direction'}).inputValue()==='-100');await page.getByRole('slider',{name:'Wind direction'}).press('End');check(`${label}: End east`,await page.getByRole('slider',{name:'Wind direction'}).inputValue()==='100');
  if([1280,1440,1920].includes(width)&&[600,900,1080].includes(height)){
   await page.screenshot({path:fileURLToPath(new URL(`production-${file}-${width}x${height}-east.png`,output)),animations:'disabled'});await page.addScriptTag({content:axe});const result=await page.evaluate(()=>window.axe.run(document,{runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21aa','wcag22aa','best-practice']}}));report.violations.push(...result.violations.map(v=>({route,width,height,id:v.id,nodes:v.nodes.map(n=>n.target)})));check(`${label}: axe`,result.violations.length===0);
  }
  await page.getByRole('button',{name:'Bring it back'}).click();check(`${label}: return to calm`,await page.getByRole('slider',{name:'Wind direction'}).inputValue()==='0');const scroll=await page.evaluate(()=>scrollY);await page.evaluate(()=>scrollBy(0,80));check(`${label}: normal scrolling`,(await page.evaluate(()=>scrollY))-scroll>=79);
 }
 // Sample real CSS transition interpolation, including a reversal and return.
 await page.setViewportSize({width:1280,height:600});await page.goto(site+'/exhibitions/borrowed-weather');await page.getByRole('button',{name:'Let it go'}).waitFor();await page.locator('.weather-interaction').evaluate(el=>scrollTo(0,scrollY+el.getBoundingClientRect().top));
 for(const action of['release','west','east','return']){
  const before=(await geometry()).cloud;
  if(action==='release')await page.getByRole('button',{name:'Let it go'}).click();else if(action==='return')await page.getByRole('button',{name:'Bring it back'}).click();else await page.getByRole('slider',{name:'Wind direction'}).fill(action==='west'?'-100':'100');
  await page.waitForFunction(()=>document.querySelector('.weather-cloud').getAnimations().some(a=>a.transitionProperty==='transform'));
  const frames=[];for(const time of[0,25,50,100,200,350,700,1000,1400,1700]){await page.locator('.weather-cloud').evaluate((el,t)=>{for(const a of el.getAnimations()){a.pause();a.currentTime=t;}},time);const m=await geometry();frames.push({time,cloud:m.cloud});check(`Motion ${action} ${time}ms: no clipping/overlap`,m.cloud.left>=m.stage.left&&m.cloud.right<=m.stage.right&&m.cloud.top>=m.stage.top&&m.cloud.bottom<=m.stage.bottom&&[m.can,m.bowl,m.note,m.controls].every(a=>!overlap(m.cloud,a)));}
  check(`Motion ${action}: no initial position jump`,Math.abs(frames[0].cloud.left-before.left)<1&&Math.abs(frames[0].cloud.top-before.top)<1);check(`Motion ${action}: continuous interpolation`,frames.every((frame,i)=>!i||Math.abs(frame.cloud.left-frames[i-1].cloud.left)<=1280*.1));report.motion.push({action,frames});await page.locator('.weather-cloud').evaluate(el=>el.getAnimations().forEach(a=>a.finish()));
 }
 // A desktop/mobile reflow must not animate an obsolete offset through the new corridor.
 for(const wind of['-100','100'])for(const from of[640,641,1100,1101]){
  await page.setViewportSize({width:from,height:900});await page.goto(site+'/exhibitions/borrowed-weather');await page.getByRole('button',{name:'Let it go'}).click();await page.getByRole('slider',{name:'Wind direction'}).fill(wind);await page.waitForTimeout(1800);await page.setViewportSize({width:from===640?641:from===641?640:from===1100?1101:1100,height:900});await page.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));
  const state=await page.locator('.weather-cloud').evaluate(el=>{const a=el.getBoundingClientRect(),b=el.parentElement.getBoundingClientRect();return{left:a.left-b.left,right:a.right-b.left,top:a.top-b.top,bottom:a.bottom-b.top,width:b.width,height:b.height,running:el.getAnimations().filter(a=>a.playState==='running').length};});report.resize.push({from,wind,...state});check(`Resize ${from}, wind ${wind}: no stale motion/clipping`,state.left>=0&&state.right<=state.width&&state.top>=0&&state.bottom<=state.height&&state.running===0);
 }
 for(const width of[320,375,640])for(const route of['/exhibitions/borrowed-weather','/artworks']){
  const mobile=await browser.newPage({viewport:{width,height:900}});await mobile.goto(site+route);await mobile.getByRole('button',{name:'Let it go'}).waitFor();await mobile.getByRole('checkbox',{name:'Still mode'}).check();await mobile.evaluate(()=>Promise.all([...document.images].map(i=>{i.loading='eager';return i.decode().catch(()=>{});})));for(const state of['waiting','west','east']){
   if(state==='west'){await mobile.getByRole('button',{name:'Let it go'}).click();await mobile.getByRole('slider',{name:'Wind direction'}).fill('-100');}if(state==='east')await mobile.getByRole('slider',{name:'Wind direction'}).fill('100');const suffix=`${route==='/artworks'?'gallery':'detail'}-${width}-${state}.png`;const image=await mobile.locator('.weather-artwork').screenshot({path:fileURLToPath(new URL('after-'+suffix,output)),animations:'disabled'});if(review){const before=await readFile(new URL('before-'+suffix,output));const equal=createHash('sha256').update(image).digest('hex')===createHash('sha256').update(before).digest('hex');report.mobile.push({width,route,state,byteIdentical:equal});check(`Mobile ${suffix}: approved pixels preserved`,equal);}
  }await mobile.close();
 }
 await page.setViewportSize({width:1280,height:600});await page.goto(site+'/exhibitions/borrowed-weather');await page.getByRole('button',{name:'Let it go'}).waitFor();await page.getByRole('checkbox',{name:'Still mode'}).check();await page.getByRole('button',{name:'Let it go'}).click();check('Still remains instant',await page.locator('.weather-cloud').evaluate(e=>getComputedStyle(e).transitionDuration==='0s'));await page.getByRole('checkbox',{name:'Still mode'}).uncheck();await page.emulateMedia({reducedMotion:'reduce'});await page.waitForFunction(()=>document.querySelector('.motion-control input').disabled);check('Live system reduced motion remains instant',await page.locator('.weather-cloud').evaluate(e=>getComputedStyle(e).transitionDuration==='0s'));check('No runtime errors',report.errors.length===0);
}catch(error){report.failure=error.stack;console.error(error);process.exitCode=1;}finally{report.finished=new Date().toISOString();report.passed=report.checks.filter(c=>c.passed).length;report.failed=report.checks.filter(c=>!c.passed).length;await writeFile(new URL('floating-verification.json',output),JSON.stringify(report,null,2)+'\n');console.log(`${report.passed} passed / ${report.failed} failed; ${report.violations.length} axe violations.`);if(report.failed)process.exitCode=1;await browser?.close();server?.kill('SIGTERM');}
