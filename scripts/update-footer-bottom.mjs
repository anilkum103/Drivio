import {chromium} from 'playwright';
import {readFile,writeFile} from 'node:fs/promises';
const browser=await chromium.launch({channel:'chrome'});
const page=await browser.newPage();
await page.route('**/*',r=>r.abort());
await page.setContent(await readFile('app/content/homepage.html','utf8'),{waitUntil:'domcontentloaded'});
await page.evaluate(()=>{
 const bottom=document.querySelector('.rV1DKq_copyright');
 if(!bottom)throw new Error('Footer bottom row missing');
 const right=bottom.querySelector(':scope > .flex.items-center.gap-2');
 right?.remove();
 bottom.classList.add('site-footer-bottom');
});
await writeFile('app/content/homepage.html',await page.locator('body').innerHTML());
await browser.close();
