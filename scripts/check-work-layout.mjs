import { chromium } from 'playwright';
const browser = await chromium.launch({channel:'chrome',headless:true});
const page = await browser.newPage();
const errors=[]; page.on('pageerror', e=>errors.push(e.message));
for (const width of [1716,768,390]) {
 await page.setViewportSize({width,height:1000});
 await page.goto('http://localhost:3000/work');
 await page.locator('.work-featured').scrollIntoViewIfNeeded();
 await page.waitForTimeout(1200);
 await page.locator('.work-featured').screenshot({path:`reference/work-client-layout-${width}.png`});
 console.log(JSON.stringify({width,overflow:await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth)}));
}
for (let i=0;i<4;i++) {await page.locator(`#featured-tab-${i}`).click(); console.log(await page.locator('.work-featured-copy h2').innerText());}
await page.locator('#featured-tab-3').press('Home');
console.log('keyboard selected',await page.locator('#featured-tab-0').getAttribute('aria-selected'),'errors',errors);
await browser.close();
