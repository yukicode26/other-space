import { chromium } from 'playwright';
import assert from 'node:assert/strict';
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
const require = createRequire(import.meta.url);
const origin = process.env.PREVIEW_URL || 'http://127.0.0.1:5175';
const output = new URL('./evidence/', import.meta.url);
await mkdir(output, { recursive: true });
const results = { started: new Date().toISOString(), origin, checks: [], violations: [], errors: [] };
const check = (name, value) => { assert.ok(value, name); results.checks.push(name); };
const browser = await chromium.launch({ headless: true });
try {
  const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
  page.on('pageerror', error => results.errors.push(error.message));
  for (const concept of ['a', 'b', 'c']) {
    await page.goto(`${origin}/${concept}.html`);
    await page.locator('h1').waitFor();
    await page.screenshot({ path: fileURLToPath(new URL(`${concept}-desktop.png`, output)), animations: 'disabled' });
    await page.screenshot({ path: fileURLToPath(new URL(`${concept}-desktop-full.png`, output)), fullPage: true, animations: 'disabled' });
    await page.setViewportSize({ width: 375, height: 900 });
    await page.screenshot({ path: fileURLToPath(new URL(`${concept}-mobile.png`, output)), fullPage: true, animations: 'disabled' });
    await page.screenshot({ path: fileURLToPath(new URL(`${concept}-mobile-viewport.png`, output)), animations: 'disabled' });
    await page.setViewportSize({ width: 1440, height: 1000 });
  }
  for (const motion of ['no-preference', 'reduce']) {
    await page.emulateMedia({ reducedMotion: motion });
    for (const concept of ['index', 'a', 'b', 'c']) {
      for (const width of [320, 375, 768, 1024, 1440]) {
        await page.setViewportSize({ width, height: 900 });
        await page.goto(`${origin}/${concept}.html`);
        await page.locator('h1').waitFor();
        await page.evaluate(() => document.fonts.ready);
        const geometry = await page.evaluate(() => {
          const width = document.documentElement.clientWidth;
          const outside = [...document.querySelectorAll('h1,h2,nav,a,button,input,.art-heading,.b-work-heading,.c-work-heading')].filter(el => {
            if (el.classList.contains('skip-link')) return false;
            const r = el.getBoundingClientRect();
            return r.width > 0 && (r.left < -1 || r.right > width + 1);
          }).map(el => `${el.tagName}: ${el.textContent?.slice(0, 50)}`);
          return { overflow: document.documentElement.scrollWidth > width + 1, outside };
        });
        check(`${concept} ${width}px ${motion}: no horizontal overflow`, !geometry.overflow);
        check(`${concept} ${width}px ${motion}: text and controls inside viewport (${geometry.outside.join(', ')})`, geometry.outside.length === 0);
        if (concept !== 'index') {
          const still = page.getByRole('checkbox', { name: /Still mode/ });
          check(`${concept} ${width}px ${motion}: still-mode preference`, await still.isChecked() === (motion === 'reduce'));
          if (motion === 'reduce') {
            check(`${concept} ${width}px: no running animation`, await page.evaluate(() => document.getAnimations().filter(a => a.playState === 'running').length === 0));
          }
        }
        if ([375, 1440].includes(width)) {
          await page.addScriptTag({ path: require.resolve('axe-core') });
          const audit = await page.evaluate(async () => window.axe.run(document, { runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa'] } }));
          results.violations.push(...audit.violations.map(v => ({ concept, width, motion, id: v.id, impact: v.impact, nodes: v.nodes.map(n => ({ target: n.target, summary: n.failureSummary })) })));
          check(`${concept} ${width}px ${motion}: axe WCAG A/AA`, audit.violations.length === 0);
        }
      }
    }
  }
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.setViewportSize({ width: 1440, height: 1000 });
  for (const concept of ['a', 'b', 'c']) {
    await page.goto(`${origin}/${concept}.html`);
    await page.keyboard.press('Tab');
    check(`${concept}: skip link first`, await page.evaluate(() => document.activeElement?.textContent === 'Skip to content'));
    await page.keyboard.press('Enter');
    check(`${concept}: skip link reaches main`, new URL(page.url()).hash === '#main');
    const still = page.getByRole('checkbox', { name: /Still mode/ });
    await still.focus();
    await page.keyboard.press('Space');
    check(`${concept}: still mode keyboard control`, await still.isChecked());
    check(`${concept}: manual still mode stops animations`, await page.evaluate(() => document.getAnimations().filter(a => a.playState === 'running').length === 0));
    const slider = page.getByRole('slider').first();
    const before = await slider.inputValue();
    await slider.focus();
    await page.keyboard.press('ArrowRight');
    check(`${concept}: artwork keyboard slider changes`, Number(await slider.inputValue()) === Number(before) + 1);
    const artwork = page.getByTestId('artwork');
    await artwork.scrollIntoViewIfNeeded();
    await page.screenshot({ path: fileURLToPath(new URL(`${concept}-artwork-still.png`, output)), animations: 'disabled' });
    await still.uncheck();
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.waitForFunction(() => document.querySelector('.motion-control input')?.checked);
    check(`${concept}: live system preference update`, await still.isChecked());
    await page.emulateMedia({ reducedMotion: 'no-preference' });
    await page.waitForFunction(() => !document.querySelector('.motion-control input')?.checked);
    check(`${concept}: live system preference restore`, !(await still.isChecked()));
  }
  await page.goto(`${origin}/a.html`);
  const distance = page.getByRole('slider');
  await distance.fill('80');
  check('A: contour geometry changes', (await page.getByTestId('artwork').locator('g').first().getAttribute('transform')).includes('-104'));
  await page.getByRole('button', { name: 'Reset distance' }).click();
  check('A: distance resets', await distance.inputValue() === '42');
  const titleBefore = await page.locator('.a-title > span').first().evaluate(el => getComputedStyle(el).transform);
  await page.evaluate(() => scrollTo(0, 450));
  await page.waitForTimeout(100);
  check('A: scroll opens title in Chromium', await page.locator('.a-title > span').first().evaluate(el => getComputedStyle(el).transform) !== titleBefore);
  await page.goto(`${origin}/b.html`);
  const yellow = page.getByRole('button', { name: /Yellow/ });
  await yellow.focus(); await page.keyboard.press('Space');
  check('B: ink toggle keyboard state', await yellow.getAttribute('aria-pressed') === 'false');
  check('B: ink toggle changes artwork', await page.getByTestId('artwork').locator('.ink-0').getAttribute('opacity') === '0');
  await page.getByRole('button', { name: /Pull a print/ }).click();
  check('B: pulling a print changes edition', (await page.locator('.edition-status').textContent()).includes('02'));
  await page.getByRole('button', { name: 'Reset print' }).click();
  check('B: reset restores all plates', await yellow.getAttribute('aria-pressed') === 'true');
  check('B: reset restores edition', (await page.locator('.edition-status').textContent()).includes('01'));
  await page.goto(`${origin}/c.html`);
  await page.getByRole('button', { name: 'Blue hour' }).click();
  check('C: scene selection changes artwork', (await page.getByTestId('artwork').getAttribute('class')).includes('scene-1'));
  const light = page.getByTestId('artwork');
  await light.scrollIntoViewIfNeeded();
  const box = await light.boundingBox();
  await page.mouse.move(box.x + box.width * .8, box.y + box.height * .5);
  check('C: pointer changes light source', await light.evaluate(el => el.style.getPropertyValue('--pointer-x')) !== '0px');
  await page.getByRole('checkbox', { name: /Still mode/ }).check();
  await page.mouse.move(box.x + box.width * .2, box.y + box.height * .5);
  check('C: still mode prevents pointer response', await light.evaluate(el => getComputedStyle(el).getPropertyValue('--pointer-x').trim()) === '0px');
  await page.getByRole('button', { name: 'Reset light' }).click();
  check('C: reset restores position', await page.getByRole('slider').inputValue() === '50');
  check('C: reset restores scene', await page.getByRole('button', { name: 'Afterglow' }).getAttribute('aria-pressed') === 'true');
  await page.goto(`${origin}/index.html`);
  for (const concept of ['a', 'b', 'c']) {
    const link = page.locator(`.concept-links a[href='./${concept}.html']`);
    await link.click();
    check(`Comparison links to full ${concept}`, new URL(page.url()).pathname === `/${concept}.html`);
    await page.getByRole('link', { name: '← Compare concepts' }).click();
  }
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.screenshot({ path: fileURLToPath(new URL('comparison-desktop.png', output)), fullPage: true, animations: 'disabled' });
  await page.setViewportSize({ width: 375, height: 900 });
  await page.screenshot({ path: fileURLToPath(new URL('comparison-mobile.png', output)), fullPage: true, animations: 'disabled' });
  check('No browser runtime errors', results.errors.length === 0);
  const snapshot = JSON.parse(await readFile(new URL('original-files.json', output), 'utf8'));
  for (const [path, hash] of Object.entries(snapshot.sha256)) {
    const bytes = await readFile(new URL(path, new URL('../../', import.meta.url)));
    assert.equal(createHash('sha256').update(bytes).digest('hex'), hash, `Original changed: ${path}`);
  }
  results.checks.push(`All ${Object.keys(snapshot.sha256).length} original tracked files unchanged`);
  results.finished = new Date().toISOString();
  console.log(`${results.checks.length} checks passed; ${results.violations.length} accessibility violations.`);
} catch (error) {
  results.failure = error.stack;
  console.error(error);
  process.exitCode = 1;
} finally {
  await writeFile(new URL('verification.json', output), JSON.stringify(results, null, 2) + '\n');
  await browser.close();
}
