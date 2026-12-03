import{chromium}from'playwright';
import{fileURLToPath}from'node:url';
const output=fileURLToPath(new URL('./evidence/',import.meta.url));
const browser=await chromium.launch();try{const page=await browser.newPage();page.on('pageerror',e=>console.log('ERROR',e.message));for(const[width,height]of[[1280,600],[1440,900],[1920,1080]])for(const variant of['original','a','b','c']){
 await page.setViewportSize({width,height});await page.goto(`http://127.0.0.1:5176/?variant=${variant}`);await page.getByRole('button',{name:'Let it go'}).waitFor();await page.getByRole('checkbox',{name:'Still mode'}).check();await page.evaluate(()=>Promise.all([...document.images].map(i=>i.decode().catch(()=>{}))));
 await page.locator(['b','c'].includes(variant)?'.weather-interaction':'.weather-stage').evaluate(el=>scrollTo(0,scrollY+el.getBoundingClientRect().top));
 await page.screenshot({path:`${output}/${variant}-${width}x${height}-waiting.png`,animations:'disabled'});
 await page.getByRole('button',{name:'Let it go'}).focus();await page.keyboard.press('Enter');await page.getByRole('slider',{name:'Wind direction'}).focus();await page.keyboard.press('End');
 // Keep the viewing position on the artwork for direct visual comparison.
 await page.locator(['b','c'].includes(variant)?'.weather-interaction':'.weather-stage').evaluate(el=>scrollTo(0,scrollY+el.getBoundingClientRect().top));await page.screenshot({path:`${output}/${variant}-${width}x${height}-released.png`,animations:'disabled'});
 if(['original','a'].includes(variant)) await page.locator('.weather-controls').evaluate(el=>scrollTo(0,scrollY+el.getBoundingClientRect().bottom-innerHeight+16));
 await page.screenshot({path:`${output}/${variant}-${width}x${height}-operating.png`,animations:'disabled'});
 console.log(variant,width,height,await page.locator('.weather-stage').boundingBox());
 }}finally{await browser.close();}
