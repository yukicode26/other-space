import { chromium } from 'playwright';
import { createServer } from 'node:http';
import { readFile,writeFile } from 'node:fs/promises';
import { resolve,extname,sep } from 'node:path';
import { gzipSync } from 'node:zlib';
import { fileURLToPath } from 'node:url';
const dist=resolve(fileURLToPath(new URL('../dist/',import.meta.url)));
const output = new URL(process.argv.find(arg => arg.startsWith('--output='))?.slice(9) || 'docs/stage-3/evidence/', new URL('../', import.meta.url));
const types={'.html':'text/html','.js':'text/javascript','.css':'text/css','.jpg':'image/jpeg','.png':'image/png','.svg':'image/svg+xml'};
const server=createServer(async(req,res)=>{
 try {
  const pathname=decodeURIComponent(new URL(req.url,'http://localhost').pathname);let path=resolve(dist,pathname==='/'?'index.html':'.'+pathname);
  if(!path.startsWith(dist+sep)){res.writeHead(403);res.end();return;}
  let bytes;try{bytes=await readFile(path);}catch{if(extname(path))throw Error('Missing asset');path=resolve(dist,'index.html');bytes=await readFile(path);}
  const headers={'Content-Type':types[extname(path)]||'application/octet-stream','Cache-Control':'no-store'};
  if(/\.(html|css|js|svg)$/.test(path)&&req.headers['accept-encoding']?.includes('gzip')){bytes=gzipSync(bytes);headers['Content-Encoding']='gzip';}
  headers['Content-Length']=bytes.length;res.writeHead(200,headers);res.end(bytes);
 }catch{res.writeHead(404);res.end();}
});
await new Promise((resolve,reject)=>{server.once('error',reject);server.listen(4174,'127.0.0.1',resolve);});
const report={started:new Date().toISOString(),method:'Actual dist build, local static server with gzip text assets and SPA fallback. Three cold Chromium loads each for home, Borrowed Weather and both-artwork gallery. 375x900, DPR1, CPU4x, 1.6Mbps down / 750Kbps up / 150ms RTT. Images below fold decode only when visited. Not field INP, physical device or Lighthouse score.',runs:[],summaries:[]};
const browser=await chromium.launch();
try{
 for(const path of ['/','/exhibitions/borrowed-weather','/artworks']){
  for(let run=1;run<=3;run++){
   const context=await browser.newContext({viewport:{width:375,height:900},deviceScaleFactor:1});const page=await context.newPage();const client=await context.newCDPSession(page);
   await client.send('Network.enable');await client.send('Network.setCacheDisabled',{cacheDisabled:true});await client.send('Network.emulateNetworkConditions',{offline:false,latency:150,downloadThroughput:200000,uploadThroughput:93750,connectionType:'cellular4g'});await client.send('Emulation.setCPUThrottlingRate',{rate:4});
   await page.addInitScript(()=>{window.__measure={lcp:0,cls:0,events:[]};new PerformanceObserver(list=>{for(const e of list.getEntries())window.__measure.lcp=e.startTime;}).observe({type:'largest-contentful-paint',buffered:true});new PerformanceObserver(list=>{for(const e of list.getEntries())if(!e.hadRecentInput)window.__measure.cls+=e.value;}).observe({type:'layout-shift',buffered:true});new PerformanceObserver(list=>{for(const e of list.getEntries())window.__measure.events.push(e.duration);}).observe({type:'event',buffered:true,durationThreshold:16});});
   await page.goto('http://127.0.0.1:4174'+path,{waitUntil:'networkidle'});await page.waitForTimeout(1000);
   const load=await page.evaluate(()=>({...window.__measure,transferBytes:performance.getEntriesByType('navigation')[0].transferSize+performance.getEntriesByType('resource').reduce((n,r)=>n+r.transferSize,0),resources:performance.getEntriesByType('resource').map(e=>({path:new URL(e.name).pathname,transferBytes:e.transferSize}))}));
   const button=page.getByRole('button',{name:path==='/'?'Answer the unexpected':'Let it go'});await button.scrollIntoViewIfNeeded();await page.evaluate(()=>Promise.all([...document.images].filter(img=>img.getBoundingClientRect().top<innerHeight).map(img=>img.decode().catch(()=>{}))));
   await client.send('Tracing.start',{categories:'devtools.timeline,toplevel,blink.user_timing',transferMode:'ReturnAsStream'});await button.click();await page.waitForTimeout(1900);
   const completed=new Promise(resolve=>client.once('Tracing.tracingComplete',resolve));await client.send('Tracing.end');const trace=await completed;let data='';while(true){const part=await client.send('IO.read',{handle:trace.stream});data+=part.data;if(part.eof)break;}await client.send('IO.close',{handle:trace.stream});
   const parsed=JSON.parse(data).traceEvents;const threads=new Set(parsed.filter(e=>e.name==='thread_name'&&e.args?.name==='CrRendererMain').map(e=>`${e.pid}:${e.tid}`));const tasks=parsed.filter(e=>['RunTask','ThreadControllerImpl::RunTask'].includes(e.name)&&e.ph==='X'&&threads.has(`${e.pid}:${e.tid}`));
   const result={path,run,lcpMs:load.lcp,cls:load.cls,initialTransferBytes:load.transferBytes,resources:load.resources,interactionDurationsMs:await page.evaluate(()=>window.__measure.events),animationTrace:{sampledRendererTasks:tasks.length,longTasksOver50ms:tasks.filter(e=>e.dur>50000).length,maxRendererTaskMs:Math.max(0,...tasks.map(e=>e.dur/1000))}};
   if(run===1)await writeFile(new URL(`trace-${path==='/'?'home':path==='/artworks'?'gallery':'weather'}.json`,output),data);
   report.runs.push(result);console.log(path,run,JSON.stringify({lcpMs:result.lcpMs,cls:result.cls,bytes:result.initialTransferBytes,trace:result.animationTrace}));await context.close();
  }
  const runs=report.runs.filter(run=>run.path===path);const median=values=>values.sort((a,b)=>a-b)[1];report.summaries.push({path,medianLcpMs:median(runs.map(r=>r.lcpMs)),maxCLS:Math.max(...runs.map(r=>r.cls)),medianInitialTransferBytes:median(runs.map(r=>r.initialTransferBytes)),maxAnimationTaskMs:Math.max(...runs.map(r=>r.animationTrace.maxRendererTaskMs)),animationLongTasks:runs.reduce((n,r)=>n+r.animationTrace.longTasksOver50ms,0)});
 }
}finally{report.finished=new Date().toISOString();await writeFile(new URL('performance.json',output),JSON.stringify(report,null,2)+'\n');await browser.close();await new Promise(resolve=>server.close(resolve));}
