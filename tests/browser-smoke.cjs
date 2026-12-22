// Optional development check: install Playwright separately and serve /docs.
const {chromium}=require("playwright"),assert=require("node:assert/strict");
const path=require("node:path");
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_EXECUTABLE||undefined,headless:true,args:["--disable-gpu","--disable-software-rasterizer","--no-zygote"]});
 const base=process.env.DEMO_URL||"http://127.0.0.1:8000/docs/";
 let n=0;const pass=(name,value)=>{assert.ok(value,name);n++;console.log("PASS",name)};
 for(const width of [1440,768,390,320]){
  const page=await browser.newPage({viewport:{width,height:900}});
  const errors=[];page.on("pageerror",e=>errors.push(e.message));
  for(const name of ["index","careers","pathways","resources","family","profile"]){
   await page.goto(base+name+".html");
   pass(width+" "+name+" no overflow",await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
   pass(width+" "+name+" unique heading and active nav",(await page.locator("h1:visible").count())===1&&(await page.locator("nav a[aria-current=page]").count())===1);
   if(process.env.SCREENSHOT_DIR && [1440,390].includes(width)) await page.screenshot({path:path.join(process.env.SCREENSHOT_DIR,"blanca-v06-"+width+"-"+name+".png"),fullPage:true});
  }
  await page.goto(base+"index.html");
  await page.locator(".career-map").getByRole("link",{name:"Community health worker"}).click();
  pass(width+" home route link",page.url().endsWith("pathways.html#community"));
  await page.goto(base+"profile.html");
  await page.selectOption("#stage","11");await page.getByRole("button",{name:"Continue"}).click();
  pass(width+" step 2",await page.locator("#profile-step2").isVisible());
  await page.getByRole("button",{name:"Back"}).click();pass(width+" back retains stage",await page.locator("#stage").inputValue()==="11");
  await page.getByRole("button",{name:"Continue"}).click();await page.getByLabel("Listening and supporting mental wellness").check();
  await page.getByRole("button",{name:"Show my next step"}).click();
  pass(width+" recommendation",await page.locator("#suggestion").innerText().then(x=>x.includes("mental health counseling")));
  await page.getByRole("link",{name:"View mental health pathway"}).click();
  pass(width+" pathway navigates",page.url().endsWith("pathways.html#mental"));
  await page.locator("#mental button").click();
  await page.locator(".navigation").getByRole("link",{name:"Careers",exact:true}).click();
  await page.getByLabel("What training would I need?").check();await page.getByRole("button",{name:"Save question"}).click();
  await page.getByRole("link",{name:"View my saved selections"}).click();
  pass(width+" saved question",await page.locator("#saved-question").innerText()==="What training would I need?");
  pass(width+" saved career",await page.locator("#saved-careers").innerText().then(x=>x.includes("Mental Health Counselor")));
  await page.reload();pass(width+" persisted selections",await page.locator("#saved-question").innerText()==="What training would I need?"&&await page.locator("#stage").inputValue()==="11");
  await page.getByRole("button",{name:"Remove question"}).click();pass(width+" remove question",await page.locator("#saved-question").innerText()==="No question saved yet.");
  await page.getByRole("button",{name:"Remove Mental Health Counselor"}).click();pass(width+" remove career",await page.locator("#saved-careers").innerText()==="No careers saved yet.");
  await page.locator(".navigation").getByRole("link",{name:"Family",exact:true}).click();await page.locator("summary").click();await page.getByRole("button",{name:"Español"}).click();
  pass(width+" Spanish preserves open details",await page.locator("html").getAttribute("lang")==="es"&&await page.locator("details[open]").count()===1);
  pass(width+" Spanish no overflow",await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
  await page.reload();pass(width+" persisted language",await page.locator("html").getAttribute("lang")==="es");
  await page.getByRole("button",{name:"Borrar datos de la demostración"}).click();pass(width+" reset",await page.evaluate(()=>localStorage.getItem("healthcare-career-readiness:v1")===null)&&await page.locator("html").getAttribute("lang")==="en");
  pass(width+" no browser errors",errors.length===0);await page.close();
 }
 const page=await browser.newPage();
 for(const [old,target] of [["student","index.html"],["careers","careers.html"],["family","family.html"],["saved","profile.html#saved"]]){
  await page.goto(base+"#/"+old);await page.waitForURL(u=>u.href.endsWith(target));pass("legacy "+old,page.url().endsWith(target));
 }
 await page.goto(base+"index.html");await page.keyboard.press("Tab");await page.keyboard.press("Enter");
 pass("keyboard skip",await page.evaluate(()=>document.activeElement.id==="main"));
 await page.close();
 const noJS=await browser.newPage({javaScriptEnabled:false,viewport:{width:320,height:650}});
 await noJS.goto(base+"index.html");await noJS.getByRole("link",{name:"Browse careers on my own"}).click();
 pass("HTML without JS",await noJS.locator("h1").innerText()==="Compare careers"&&await noJS.locator("article").count()===2);
 await browser.close();console.log(n+" browser checks passed");
})().catch(err=>{console.error(err);process.exit(1)});
