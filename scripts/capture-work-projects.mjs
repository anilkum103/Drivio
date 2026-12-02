import { chromium } from 'playwright';
import { mkdir, writeFile } from 'node:fs/promises';
const sites = [ ['ggft','https://ggft.ae/'],['flexip2p','https://flexip2p.com/'],['hbarc','https://www.hbarc.com/'],['undergents','https://www.undergents.com/'],['roodwear','https://www.roodwear.com/'],['daniella','https://www.daniellashevel.com/'],['olamplace','https://olamplace.com/'],['ium-advisory','https://www.iumadvisory.com/'],['musubi-farms','https://musubifarms.com/'],['texol-energies','https://www.texolenergies.com/'],['frontier','https://www.frontierls.com/'],['ascend-steels','https://ascendsteels.com/'] ];
await mkdir('public/assets/work',{recursive:true});
const browser=await chromium.launch({channel:'chrome',headless:true});
const results=[];
async function capture([slug,url]) {
 const page=await browser.newPage({viewport:{width:1440,height:1000},deviceScaleFactor:1,ignoreHTTPSErrors:true});
 try {
  const response=await page.goto(url,{waitUntil:'domcontentloaded',timeout:35000});
  if (!response?.ok()) throw new Error(`HTTP ${response?.status()} ? preview not captured`);
  await page.waitForTimeout(6500);
  for(const label of ['Reject all','Decline all','Accept all cookies','Accept all','Got it','No, Thanks','Close dialog','Close']) { const button=page.getByRole('button',{name:label,exact:true}).first();if(await button.isVisible().catch(()=>false))await button.click({timeout:1000}).catch(()=>{}); }
  await page.evaluate(()=>scrollTo(0,250));await page.waitForTimeout(400);await page.evaluate(()=>scrollTo(0,0));await page.waitForTimeout(800);
  await page.locator('.klaviyo-close-form').first().click({timeout:1000}).catch(()=>{});
  const info=await page.evaluate(()=>({title:document.title,text:document.body.innerText.slice(0,4200),description:document.querySelector('meta[name="description"]')?.content,images:[...document.images].slice(0,12).map(i=>({src:i.currentSrc||i.src,alt:i.alt})),url:location.href}));
  await page.screenshot({path:`public/assets/work/${slug}.jpg`,type:'jpeg',quality:88});
  results.push({slug,status:response?.status(),...info}); console.log(slug,response?.status(),info.title);
 } catch(error) {results.push({slug,url,error:String(error)});console.log(slug,String(error).slice(0,180))}finally{await page.close();}
}
for(let i=0;i<sites.length;i+=3)await Promise.all(sites.slice(i,i+3).map(capture));
await writeFile('reference/work-project-sources.json',JSON.stringify(results,null,2));
await browser.close();
