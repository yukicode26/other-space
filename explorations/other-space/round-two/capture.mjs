import { chromium } from 'playwright';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
const browser = await chromium.launch({ headless: true });
try {
 const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
 page.on('pageerror', error => console.error(error.message));
 for (const id of ['d','e','f','g']) {
  await page.goto(`http://127.0.0.1:5175/${id}.html`);
  await page.locator('h1').waitFor();
  await page.evaluate(() => Promise.all([...document.images].map(img => img.decode().catch(() => {}))));
  await page.screenshot({path: fileURLToPath(new URL(`evidence/${id}-desktop.png`,import.meta.url)), animations:'disabled'});
  await page.screenshot({path: fileURLToPath(new URL(`evidence/${id}-desktop-full.png`,import.meta.url)), fullPage:true, animations:'disabled'});
  await page.setViewportSize({width:375,height:900});
  await page.screenshot({path: fileURLToPath(new URL(`evidence/${id}-mobile.png`,import.meta.url)), fullPage:true, animations:'disabled'});
  await page.screenshot({path: fileURLToPath(new URL(`evidence/${id}-mobile-viewport.png`,import.meta.url)), animations:'disabled'});
  await page.setViewportSize({width:1440,height:1000});
 }

 for (const width of [375,1440]) {
  await page.setViewportSize({width,height:1000});
  await page.goto('http://127.0.0.1:5175/d.html');
  await page.getByRole('button',{name:/Answer the unexpected/}).click();
  await page.getByRole('button',{name:'Surprise me'}).click();
  await page.screenshot({path:fileURLToPath(new URL(`evidence/d-conversation-${width}.png`,import.meta.url)),fullPage:width===375,animations:'disabled'});
  await page.goto('http://127.0.0.1:5175/e.html');
  await page.getByRole('button',{name:'Start another story'}).click();
  await page.locator('#collage-table').screenshot({path:fileURLToPath(new URL(`evidence/e-composition-${width}.png`,import.meta.url)),animations:'disabled'});
  await page.goto('http://127.0.0.1:5175/f.html');
  await page.getByRole('button',{name:/The impossible stair/}).click();
  await page.getByRole('checkbox',{name:/Still mode/}).check();
  await page.screenshot({path:fileURLToPath(new URL(`evidence/f-stair-still-${width}.png`,import.meta.url)),animations:'disabled'});
  await page.goto('http://127.0.0.1:5175/g.html');
  for(let i=0;i<3;i++) await page.getByRole('button',{name:/Add your mark/}).click();
  await page.locator('.g-poster').screenshot({path:fileURLToPath(new URL(`evidence/g-marked-${width}.png`,import.meta.url)),animations:'disabled'});
 }
 for(const id of ['a','b','c','d','e','f','g']) {
  const source=fileURLToPath(new URL(`${['a','b','c'].includes(id)?'../':''}evidence/${id}-desktop.png`,import.meta.url));
  execFileSync('sips',['-s','format','jpeg','-s','formatOptions','82','-Z','960',source,'--out',fileURLToPath(new URL(`evidence/${id}-desktop-thumb.jpg`,import.meta.url))],{stdio:'pipe'});
 }
 console.log('Four concepts and interactive states captured at desktop and mobile sizes.');

} finally { await browser.close(); }
