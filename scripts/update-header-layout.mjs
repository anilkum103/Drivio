import {chromium} from 'playwright';
import {readFile,writeFile} from 'node:fs/promises';
const browser=await chromium.launch({channel:'chrome'});const page=await browser.newPage();await page.route('**/*',r=>r.abort());await page.setContent(await readFile('app/content/homepage.html','utf8'),{waitUntil:'domcontentloaded'});
await page.evaluate(reference=>{
 const source=new DOMParser().parseFromString(reference,'text/html');
 const original=[...source.querySelectorAll('.cV3TuW_headerButtons a')].find(a=>a.textContent.trim()==='Learn');
 if(!original)throw new Error('Original button not found');
 const button=original.cloneNode(true);button.href='/contact-us';button.removeAttribute('target');button.removeAttribute('data-zone');button.textContent='Contact us';button.classList.add('site-contact-button');
 const nav=document.querySelector('.cV3TuW_nav');const links=nav.querySelector('.cV3TuW_links');const logo=links.firstElementChild;logo.classList.add('site-header-logo');nav.insertBefore(logo,links);links.querySelector('a[href="/contact-us"]')?.remove();links.classList.add('site-header-menu');links.setAttribute('aria-label','Main navigation');const right=nav.querySelector('.cV3TuW_headerButtons');right.replaceChildren(button);nav.classList.add('site-header-layout');
 const mobile=nav.querySelector('.cV3TuW_mobileTopRight');mobile.querySelectorAll('.cV3TuW_search').forEach(e=>e.remove());mobile.insertBefore(button.cloneNode(true),mobile.firstChild);
},await readFile('reference/rendered.html','utf8'));
await writeFile('app/content/homepage.html',await page.locator('body').innerHTML());await browser.close();
