// Optional browser QA: serve the repo, install Playwright separately, then run this file.
const { chromium } = require('playwright');
const assert = require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_EXECUTABLE || undefined,headless:true,args:['--disable-gpu','--disable-software-rasterizer','--no-zygote']});
 const base=process.env.DEMO_URL || 'http://127.0.0.1:8000/docs/';
 const errors=[];
 let checks=0;
 const pass=(name,value)=>{assert.ok(value,name);checks++;console.log('PASS',name)};
 for(const width of [1440,768,390,320]) {
  const page=await browser.newPage({viewport:{width,height:width>=768?1000:844}});
  page.on('pageerror', e=>errors.push(e.message));
  for (const route of ['student','careers','family','saved']) {
   await page.goto(base+'#/'+route);
   await page.waitForSelector('nav:not([hidden])');
   await page.waitForFunction(route=>location.hash==='#/'+route && document.querySelector('nav a[aria-current=page]').getAttribute('href')==='#/'+route,route);
   pass(width+' '+route+' no horizontal overflow', await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
   pass(width+' '+route+' single visible h1',await page.locator('h1:visible').count()===1);
   if(process.env.SCREENSHOT_DIR && [1440,390].includes(width)) await page.screenshot({path:require('node:path').join(process.env.SCREENSHOT_DIR, 'blanca-'+width+'-'+route+'.png'),fullPage:true});
  }
  await page.getByRole('link',{name:'Careers',exact:true}).click();
  await page.getByLabel('What training would I need?').check();
  await page.getByRole('button',{name:'Save question',exact:true}).click();
  await page.getByRole('link',{name:'Open saved question'}).click();
  pass(width+' saved question',await page.locator('.saved-question').innerText()==='What training would I need?');
  await page.reload();
  pass(width+' persisted question',await page.locator('.saved-question').innerText()==='What training would I need?');
  await page.getByRole('link',{name:'Home',exact:true}).click();
  pass(width+' saved question shown once on home', await page.getByText('What training would I need?',{exact:true}).count()===1);
  await page.getByRole('button',{name:'Remove question'}).click();
  pass(width+' remove',await page.getByText('No question saved yet.',{exact:true}).count()===1);
  await page.getByRole('link',{name:'Family',exact:true}).click();
  await page.locator('summary').click();
  await page.getByRole('button',{name:'Español'}).click();
  pass(width+' Spanish details preserved',await page.locator('details[open]').count()===1 && await page.locator('html').getAttribute('lang')==='es');
  pass(width+' Spanish no overflow',await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
  await page.reload();
  pass(width+' language persists',await page.locator('html').getAttribute('lang')==='es');
  await page.getByRole('button',{name:'Borrar datos de la demostración'}).click();
  pass(width+' reset',await page.locator('html').getAttribute('lang')==='en' && await page.evaluate(()=>!localStorage.getItem('healthcare-career-readiness:v1')));
  await page.getByRole('link',{name:'Home',exact:true}).click();
  await page.getByRole('link',{name:'Careers',exact:true}).click();
  await page.goBack();
  pass(width+' back navigation',await page.getByRole('heading',{name:'Your future in healthcare'}).count()===1);
  await page.goForward();
  pass(width+' forward navigation',await page.getByRole('heading',{name:'Compare Careers'}).count()===1);
  await page.close();
 }
 const short=await browser.newPage({viewport:{width:640,height:320}});
 await short.goto(base+'#/careers');
 await short.keyboard.press('Tab');
 await short.keyboard.press('Enter');
 pass('skip link focuses main',await short.evaluate(()=>document.activeElement.id==='main'));
 await short.close();
 const noJS=await browser.newPage({javaScriptEnabled:false,viewport:{width:320,height:650}});
 await noJS.goto(base);
 pass('no JS shows real HTML and two source links', await noJS.getByRole('heading',{name:'Your future in healthcare'}).count()===1 && await noJS.locator('main a').count()===2 && await noJS.locator('nav:visible').count()===0);
 pass('no browser exceptions',errors.length===0);
 console.log(checks+' browser checks passed');
 await browser.close();
})().catch(err=>{console.error(err);process.exit(1)});
