import { chromium } from 'playwright';
import { fileURLToPath } from 'node:url';
const output = new URL('../docs/stage-1/evidence/', import.meta.url);
const browser = await chromium.launch({headless:true});
try {
 const page=await browser.newPage({viewport:{width:1440,height:1000}});
 page.on('pageerror',error=>console.error(error.message));
 for(const width of [1440,375]) {
  await page.setViewportSize({width,height:width===1440?1000:900});
  await page.goto('http://127.0.0.1:5173/');
  await page.locator('h1').waitFor();
  await page.evaluate(()=>Promise.all([...document.images].map(img=>img.decode().catch(()=>{}))));
  await page.screenshot({path:fileURLToPath(new URL(`production-${width}.png`,output)),animations:'disabled'});
  await page.screenshot({path:fileURLToPath(new URL(`production-${width}-full.png`,output)),fullPage:true,animations:'disabled'});
  await page.getByRole('button',{name:'Answer the unexpected'}).click();
  await page.screenshot({path:fileURLToPath(new URL(`production-${width}-open.png`,output)),animations:'disabled'});
 }
 console.log('Production desktop/mobile default, full and open states captured.');
} finally {await browser.close();}
