import { chromium } from 'playwright';
import { createServer } from 'node:http';
import { readFile, writeFile } from 'node:fs/promises';
import { resolve, extname, sep } from 'node:path';
import { gzipSync } from 'node:zlib';
import { fileURLToPath } from 'node:url';
const dist=resolve(fileURLToPath(new URL('../dist/',import.meta.url)));
const output=new URL('../docs/stage-1/evidence/performance.json',import.meta.url);
const types={'.html':'text/html','.js':'text/javascript','.css':'text/css','.jpg':'image/jpeg','.svg':'image/svg+xml'};
const server=createServer(async(req,res)=>{
 try {
  const pathname=decodeURIComponent(new URL(req.url,'http://localhost').pathname);
  const path=resolve(dist,pathname==='/'?'index.html':'.'+pathname);
  if(!path.startsWith(dist+sep)&&path!==resolve(dist,'index.html')){res.writeHead(403);res.end();return;}
  let bytes=await readFile(path);const headers={'Content-Type':types[extname(path)]||'application/octet-stream','Cache-Control':'no-store'};
  if(/\.(html|css|js|svg)$/.test(path)&&req.headers['accept-encoding']?.includes('gzip')) {bytes=gzipSync(bytes);headers['Content-Encoding']='gzip';}
  headers['Content-Length']=bytes.length;res.writeHead(200,headers);res.end(bytes);
 }catch{res.writeHead(404);res.end();}
});
await new Promise((resolve,reject)=>{server.once('error',reject);server.listen(4174,'127.0.0.1',resolve);});
const report={started:new Date().toISOString(),method:'Three cold Chromium loads of the actual dist build on a loopback static server with gzip for text assets. 375x900 CSS pixels, DPR 1, CPU 4x slowdown, network 1.6 Mbps download / 750 Kbps upload / 150ms latency. Mac host, emulated conditions; not a physical-device or field INP measurement.',runs:[]};
const browser=await chromium.launch({headless:true});
try {
 for(let run=0;run<3;run++) {
  const context=await browser.newContext({viewport:{width:375,height:900},deviceScaleFactor:1});
  const page=await context.newPage();const client=await context.newCDPSession(page);
  await client.send('Network.enable');await client.send('Network.setCacheDisabled',{cacheDisabled:true});
  await client.send('Network.emulateNetworkConditions',{offline:false,latency:150,downloadThroughput:200000,uploadThroughput:93750,connectionType:'cellular4g'});
  await client.send('Emulation.setCPUThrottlingRate',{rate:4});
  await page.addInitScript(()=>{
   window.__stage1={lcp:0,cls:0,events:[]};
   new PerformanceObserver(list=>{for(const entry of list.getEntries())window.__stage1.lcp=entry.startTime;}).observe({type:'largest-contentful-paint',buffered:true});
   new PerformanceObserver(list=>{for(const entry of list.getEntries())if(!entry.hadRecentInput)window.__stage1.cls+=entry.value;}).observe({type:'layout-shift',buffered:true});
   new PerformanceObserver(list=>{for(const entry of list.getEntries())window.__stage1.events.push({name:entry.name,duration:entry.duration});}).observe({type:'event',buffered:true,durationThreshold:16});
  });
  await page.goto('http://127.0.0.1:4174/',{waitUntil:'networkidle'});
  await page.waitForTimeout(1000);
  const load=await page.evaluate(()=>({...window.__stage1,navigationBytes:performance.getEntriesByType('navigation')[0]?.transferSize||0,resources:performance.getEntriesByType('resource').map(e=>({url:new URL(e.name).pathname,transfer:e.transferSize,encoded:e.encodedBodySize,type:e.initiatorType})),image:document.querySelector('.d-photo').currentSrc}));
  await page.getByRole('button',{name:'Answer the unexpected'}).click();
  await page.getByRole('button',{name:'Surprise me'}).click();
  await page.getByRole('button',{name:'Hang up'}).click();
  await page.waitForTimeout(200);
  const events=await page.evaluate(()=>window.__stage1.events);
  await client.send('Tracing.start',{categories:'devtools.timeline,toplevel,blink.user_timing',transferMode:'ReturnAsStream'});
  await page.getByRole('button',{name:'Answer the unexpected'}).click();
  await page.waitForTimeout(1700);
  const completed=new Promise(resolve=>client.once('Tracing.tracingComplete',resolve));await client.send('Tracing.end');
  const trace=await completed;let data='';
  while(true){const chunk=await client.send('IO.read',{handle:trace.stream});data+=chunk.data;if(chunk.eof)break;}
  await client.send('IO.close',{handle:trace.stream});
  const parsed=JSON.parse(data).traceEvents;
  const rendererThreads=new Set(parsed.filter(e=>e.name==='thread_name'&&e.args?.name==='CrRendererMain').map(e=>`${e.pid}:${e.tid}`));
  const allTasks=parsed.filter(e=>['RunTask','ThreadControllerImpl::RunTask'].includes(e.name)&&e.ph==='X'&&rendererThreads.has(`${e.pid}:${e.tid}`));
  const tasks=allTasks.filter(e=>e.dur>50000);
  const item={run:run+1,lcpMs:load.lcp,cls:load.cls,navigationTransferBytes:load.navigationBytes,totalResourceTransferBytes:load.navigationBytes+load.resources.reduce((n,r)=>n+r.transfer,0),resources:load.resources,selectedImage:load.image,observedInteractionDurationsMs:events.map(e=>e.duration),animationTrace:{events:parsed.length,sampledRendererTasks:allTasks.length,rendererThreads:rendererThreads.size,longTasks:tasks.length}};
  report.runs.push(item);
  if(run===0)await writeFile(new URL('../docs/stage-1/evidence/animation-trace.json',import.meta.url),data);
  await context.close();
 }
 const sorted=report.runs.map(r=>r.lcpMs).sort((a,b)=>a-b);
 report.medianLcpMs=sorted[1];report.maximumCls=Math.max(...report.runs.map(r=>r.cls));
 report.targets={lcpAtMost2500ms:report.medianLcpMs<=2500,clsAtMostPoint1:report.maximumCls<=.1,initialResourcesAtMost1MiB:report.runs.every(r=>r.totalResourceTransferBytes<=1048576)};
 report.finished=new Date().toISOString();
 console.log(JSON.stringify({medianLcpMs:report.medianLcpMs,maximumCls:report.maximumCls,transfers:report.runs.map(r=>r.totalResourceTransferBytes),targets:report.targets}));
}catch(error){report.failure=error.stack;console.error(error);process.exitCode=1;}
finally {await writeFile(output,JSON.stringify(report,null,2)+'\n');await browser.close();await new Promise(resolve=>server.close(resolve));}
