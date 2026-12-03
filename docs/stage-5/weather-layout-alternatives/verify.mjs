import{chromium}from'playwright';
import{readFile,writeFile}from'node:fs/promises';
import{createHash}from'node:crypto';
import{createRequire}from'node:module';
import{fileURLToPath}from'node:url';
const require=createRequire(import.meta.url),output=fileURLToPath(new URL('./evidence/',import.meta.url));
const report={started:new Date().toISOString(),checks:[],metrics:[],errors:[],violations:[],mobile:[]};
const check=(name,passed)=>{report.checks.push({name,passed:!!passed});if(!passed)console.log('FAIL',name);};
const browser=await chromium.launch();
let mobile375Style;
const mobileSnapshot = page => page.locator('.weather-artwork').evaluate(root => { const origin=root.getBoundingClientRect(); return ['.weather-heading','.weather-heading h2','.weather-stage','.weather-cloud','.weather-note','.weather-controls','.weather-release','.weather-status','.wind-control','.wind-control input','.weather-instructions'].map(selector=>{ const el=root.querySelector(selector),r=el.getBoundingClientRect(),s=getComputedStyle(el); return {selector,x:r.x-origin.x,y:r.y-origin.y,width:r.width,height:r.height,font:s.font,color:s.color,background:s.backgroundColor,padding:s.padding,border:s.border,margin:s.margin,boxSizing:s.boxSizing}; }); });
const overlaps=(a,b)=>a.left<b.right&&a.right>b.left&&a.top<b.bottom&&a.bottom>b.top;
try{
 const page=await browser.newPage();page.on('pageerror',e=>report.errors.push(e.message));
 const axe=await readFile(require.resolve('axe-core/axe.min.js'),'utf8');
 for(const[width,height]of[[1280,600],[1280,800],[1440,768],[1440,900],[1920,600],[1920,1080],[1024,768],[768,600],[641,600]])for(const variant of['b','c']){
  await page.setViewportSize({width,height});await page.emulateMedia({reducedMotion:'no-preference'});await page.goto(`http://127.0.0.1:5176/?variant=${variant}`);await page.getByRole('button',{name:'Let it go'}).waitFor();await page.getByRole('checkbox',{name:'Still mode'}).check();await page.evaluate(()=>Promise.all([...document.images].map(i=>i.decode().catch(()=>{}))));
  const region=page.locator('.weather-interaction');await region.evaluate(el=>scrollTo(0,scrollY+el.getBoundingClientRect().top));
  const getBounds=()=>page.evaluate(()=>{
   const rect=el=>{const r=el.getBoundingClientRect();return{left:r.left,right:r.right,top:r.top,bottom:r.bottom,width:r.width,height:r.height};};const stage=document.querySelector('.weather-stage'),img=stage.querySelector('img'),s=rect(stage),scale=Math.max(s.width/1536,s.height/1024),ox=(s.width-1536*scale)/2,oy=s.height-1024*scale;
   const landmark=(x1,y1,x2,y2)=>({left:s.left+ox+x1*scale,right:s.left+ox+x2*scale,top:s.top+oy+y1*scale,bottom:s.top+oy+y2*scale});
   return{stage:s,controls:rect(document.querySelector('.weather-controls')),cloud:rect(document.querySelector('.weather-cloud')),note:rect(document.querySelector('.weather-note')),can:landmark(20,320,925,913),bowl:landmark(1075,850,1205,940),imageScale:scale,viewport:{width:innerWidth,height:innerHeight},overflow:document.documentElement.scrollWidth>innerWidth+1};
  });
  const assess=async state=>{
   const m=await getBounds();report.metrics.push({variant,width,height,state,...m});const within=a=>a.left>=-1&&a.top>=-1&&a.right<=width+1&&a.bottom<=height+1;
   check(`${variant} ${width}x${height} ${state}: full art frame and controls visible`,within(m.stage)&&within(m.controls));
   check(`${variant} ${width}x${height} ${state}: can, bowl, cloud, note visible`,[m.can,m.bowl,m.cloud,m.note].every(within));
   check(`${variant} ${width}x${height} ${state}: controls clear important elements`,[m.can,m.bowl,m.cloud,m.note].every(a=>!overlaps(m.controls,a)));
   check(`${variant} ${width}x${height} ${state}: cloud clears can, bowl and note`,[m.can,m.bowl,m.note].every(a=>!overlaps(m.cloud,a)));
   check(`${variant} ${width}x${height} ${state}: no horizontal overflow`,!m.overflow);
  };
  await assess('waiting');
  const release=page.getByRole('button',{name:'Let it go'});await release.focus();await page.keyboard.press('Space');await page.keyboard.press('Tab');check(`${variant} ${width}: Tab reaches wind`,await page.getByRole('slider',{name:'Wind direction'}).evaluate(el=>el===document.activeElement));
  for(const[key,value]of[['Home','-100'],['End','100']]){await page.keyboard.press(key);check(`${variant} ${width}: ${key}`,await page.getByRole('slider',{name:'Wind direction'}).inputValue()===value);await assess(key);}
  await page.getByRole('button',{name:'Bring it back'}).click();check(`${variant} ${width}: reset wind`,await page.getByRole('slider',{name:'Wind direction'}).inputValue()==='0');
  const scrollBefore=await page.evaluate(()=>scrollY);await page.evaluate(()=>scrollBy(0,80));check(`${variant} ${width}: normal page scrolling`,(await page.evaluate(()=>scrollY))-scrollBefore>=79);
  if([1280,1440,1920].includes(width)&&[600,900,1080].includes(height)){
   await region.evaluate(el=>scrollTo(0,scrollY+el.getBoundingClientRect().top));
   await page.screenshot({path:`${output}/${variant}-${width}x${height}-waiting.png`,animations:'disabled'});
   await page.getByRole('button',{name:'Let it go'}).click();await page.getByRole('slider',{name:'Wind direction'}).focus();await page.keyboard.press('End');
   await page.screenshot({path:`${output}/${variant}-${width}x${height}-released.png`,animations:'disabled'});
   await page.addScriptTag({content:axe});const result=await page.evaluate(()=>window.axe.run(document,{runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21aa','wcag22aa','best-practice']}}));report.violations.push(...result.violations.map(v=>({variant,width,height,id:v.id,nodes:v.nodes.map(n=>n.target)})));check(`${variant} ${width}x${height}: axe`,result.violations.length===0);
  }
 }
 // Mobile crops compare the actual artwork component, excluding the review shell.
 for(const width of[375,640]){
  let original;
  for(const variant of['original','a','b','c']){
   const page=await browser.newPage({viewport:{width,height:900}});
   await page.goto(`http://127.0.0.1:5176/?variant=${variant}`);await page.getByRole('button',{name:'Let it go'}).waitFor();await page.getByRole('checkbox',{name:'Still mode'}).check();await page.evaluate(()=>Promise.all([...document.images].map(i=>i.decode().catch(()=>{}))));
   const bytes=await page.locator('.weather-artwork').screenshot({path:`${output}/mobile-${width}-${variant}.png`,animations:'disabled'});const hash=createHash('sha256').update(bytes).digest('hex');if(variant==='original'){ original=hash; if(width===375) mobile375Style=await mobileSnapshot(page); }report.mobile.push({variant,width,hash,matchesOriginal:hash===original});check(`${variant} ${width}: mobile byte-identical to original`,hash===original); await page.close();
  }
 }
 // Compare original preview mobile with the real production component.
 await page.setViewportSize({width:375,height:900});await page.goto('http://127.0.0.1:4173/exhibitions/borrowed-weather');await page.getByRole('button',{name:'Let it go'}).waitFor();await page.getByRole('checkbox',{name:'Still mode'}).check();await page.evaluate(()=>Promise.all([...document.images].map(i=>{i.loading='eager';return i.decode().catch(()=>{});})));const production=await page.locator('.weather-artwork').screenshot({animations:'disabled'});report.crossPageMobilePixelHashMatch=createHash('sha256').update(production).digest('hex')===report.mobile.find(m=>m.variant==='original'&&m.width===375).hash; report.crossPagePixelNote='Different review/production shells can place the component on a different fractional raster origin. Compare relative geometry/computed styles separately; do not claim cross-page byte identity.'; report.productionMobileStyles=await mobileSnapshot(page); report.previewMobileStyles=mobile375Style; check('375 mobile geometry and styles match actual production', report.productionMobileStyles.every((actual,index)=>Object.entries(actual).every(([key,value])=> typeof value==='number' ? Math.abs(value-mobile375Style[index][key])<.05 : value===mobile375Style[index][key])));
 for(const variant of['b','c']){
  await page.setViewportSize({width:1280,height:600});await page.goto(`http://127.0.0.1:5176/?variant=${variant}`);await page.getByRole('button',{name:'Let it go'}).waitFor();await page.locator('.weather-interaction').evaluate(el=>scrollTo(0,scrollY+el.getBoundingClientRect().top));await page.getByRole('button',{name:'Let it go'}).click();
  check(`${variant}: meaningful animation retained`,await page.locator('.weather-cloud').evaluate(el=>getComputedStyle(el).transitionDuration==='1.7s'));
  await page.waitForTimeout(1800);await page.emulateMedia({reducedMotion:'reduce'});await page.waitForFunction(()=>document.querySelector('.motion-control input').disabled);check(`${variant}: live reduced motion`,await page.locator('.weather-cloud').evaluate(el=>getComputedStyle(el).transitionDuration==='0s'));await page.emulateMedia({reducedMotion:'no-preference'});
 }
 const baseline=JSON.parse(await readFile(output+'/baseline.json','utf8'));const changed=[];for(const[path,hash]of Object.entries(baseline.sha256)){const actual=createHash('sha256').update(await readFile(path)).digest('hex');if(actual!==hash)changed.push(path);}report.changedProtectedFiles=changed;check('Production and all seven original explorations unchanged',changed.length===0);check('No runtime errors',report.errors.length===0);
}catch(error){report.failure=error.stack;process.exitCode=1;console.error(error);}finally{report.finished=new Date().toISOString();report.passed=report.checks.filter(c=>c.passed).length;report.failed=report.checks.filter(c=>!c.passed).length;await writeFile(output+'/verification.json',JSON.stringify(report,null,2)+'\n');console.log(report.passed,'passed;',report.failed,'failed;',report.violations.length,'axe violations.');if(report.failed)process.exitCode=1;await browser.close();}
