import { chromium } from 'playwright';
import { readFile,writeFile } from 'node:fs/promises';
const browser=await chromium.launch({channel:'chrome'});
const page=await browser.newPage();
await page.route('**/*',r=>r.abort());
await page.setContent(await readFile('app/content/homepage.html','utf8'),{waitUntil:'domcontentloaded'});
await page.evaluate(()=>{
 const links='<a href="/">Home</a><a href="/about-us">About us</a><details class="site-solutions"><summary>Solutions</summary><div class="site-submenu"><a href="/solutions/social-media">Social media</a><a href="/solutions/development">Development</a></div></details><a href="/careers">Careers</a><a href="/contact-us">Contact us</a>';
 const legacy=document.querySelector('.cV3TuW_links');if(legacy){const logo=legacy.firstElementChild.outerHTML;legacy.innerHTML=logo+links;}
 document.querySelectorAll('.cV3TuW_headerButtons > a').forEach(e=>e.remove());
 const primary=document.querySelector('nav[aria-label="Primary navigation"]');if(primary){primary.innerHTML=links;primary.className='site-primary-menu';}
 const footer=document.querySelector('.rV1DKq_grid');if(footer){[...footer.children].filter(e=>e.querySelector('h4')&&!e.classList.contains('rV1DKq_newsletter')).forEach(e=>e.remove());const menus=document.createElement('div');menus.className='site-footer-menu';menus.innerHTML='<h4>Explore</h4><a href="/">Home</a><a href="/about-us">About us</a><a href="/careers">Careers</a><a href="/contact-us">Contact us</a>';footer.insertBefore(menus,footer.querySelector('.rV1DKq_newsletter'));const solutions=document.createElement('div');solutions.innerHTML='<h4>Solutions</h4><a href="/solutions/social-media">Social media</a><a href="/solutions/development">Development</a>';footer.insertBefore(solutions,footer.querySelector('.rV1DKq_newsletter'));footer.classList.add('site-footer-grid');}
 const alternate=document.querySelector('footer.bg-background-200 .grid');if(alternate){const sections=[...alternate.children].filter(e=>e.tagName==='SECTION');sections.slice(0,4).forEach((e,i)=>{if(i===0)e.innerHTML='<h4>Explore</h4><nav class="site-footer-alternate">'+links+'</nav>';else e.remove();});}
});
await writeFile('app/content/homepage.html',await page.locator('body').innerHTML());
await browser.close();
