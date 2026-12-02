import { chromium } from 'playwright';
import assert from 'node:assert/strict';
const browser = await chromium.launch({channel:'chrome',headless:true});
const page = await browser.newPage({viewport:{width:1763,height:1000}});
const errors=[];
page.on('pageerror',e=>errors.push(e.message));
await page.goto('http://localhost:3000',{waitUntil:'networkidle'});
const section=page.locator('.tc-review-layout');
await section.scrollIntoViewIfNeeded();
await section.locator('img').evaluateAll(imgs=>Promise.all(imgs.map(i=>i.decode())));
await section.hover();
await page.screenshot({path:'reference/testimonials-desktop.png'});
for(let i=0;i<5;i++){
  await page.locator('#review-tab-'+i).click();
  await page.waitForTimeout(350);
  assert.equal(await page.locator('#review-panel-'+i).getAttribute('aria-hidden'),'false');
}
await page.keyboard.press('Home');
assert.equal(await page.locator('#review-tab-0').getAttribute('aria-selected'),'true');
await page.keyboard.press('ArrowDown');
assert.equal(await page.locator('#review-tab-1').getAttribute('aria-selected'),'true');
await page.locator('#review-tab-0').click();
await page.locator('#review-tab-0').evaluate(e=>e.blur());
await page.mouse.move(0,0);
await page.waitForTimeout(5300);
assert.equal(await page.locator('#review-tab-1').getAttribute('aria-selected'),'true');
for(const width of [768,390]){
 await page.setViewportSize({width,height:844});
 await section.scrollIntoViewIfNeeded();
 await page.locator('#review-tab-0').click();
 assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'overflow');
 await page.screenshot({path:'reference/testimonials-'+width+'.png'});
}
await page.emulateMedia({reducedMotion:'reduce'});
assert.equal(await page.locator('.tc-review-progress').evaluate(e=>getComputedStyle(e).animationName),'none');
assert.deepEqual(errors,[]);
console.log('Passed: all five tabs, keyboard navigation, five-second autoplay, responsive widths, reduced motion, no browser errors.');
await browser.close();
