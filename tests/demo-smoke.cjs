// Run with node tests/demo-smoke.cjs. Tests static markup and pure state rules.
const assert=require("node:assert/strict"),fs=require("node:fs"),path=require("node:path"),vm=require("node:vm");
const root=path.join(__dirname,"../docs");
const js=fs.readFileSync(path.join(root,"app.js"),"utf8");
const ctx=vm.createContext({});
const api=vm.runInContext(fs.readFileSync(path.join(root,"content.js"),"utf8")+"\n"+js.split("const $ =")[0]+"\n({normalize,recommendation})",ctx);
let n=0;function test(name,fn){fn();console.log("PASS",name);n++;}
const json=x=>JSON.parse(JSON.stringify(x));
test("empty state",()=>assert.deepEqual(json(api.normalize(null)),{question:null,language:"en",stage:null,interest:null,careers:[]}));
test("v0.4 migration",()=>assert.deepEqual(json(api.normalize({question:"training",language:"es"})),{question:"training",language:"es",stage:null,interest:null,careers:[]}));
test("discard unsupported data and deduplicate",()=>assert.deepEqual(json(api.normalize({name:"Private",stage:"bad",interest:"mental",careers:["community","community","bad"],question:"bad"})),{question:null,language:"en",stage:null,interest:null,careers:["community"]}));
for(const stage of ["9","10","11","12","college"])for(const interest of ["community","mental","unsure"])test(stage+" "+interest,()=>{assert.equal(api.normalize({stage,interest}).stage,stage);assert.ok(api.recommendation(stage,interest).text);assert.match(api.recommendation(stage,interest).href,/^\.\/(pathways|careers)\.html/);});
for(const f of ["index","careers","pathways","resources","family","profile"]){
  const html=fs.readFileSync(path.join(root,f+".html"),"utf8");
  test(f+" semantics",()=>{assert.equal((html.match(/<h1(?:\s|>)/g)||[]).length,1);assert.equal((html.match(/aria-current="page"/g)||[]).length,1);assert.match(html,/id="main"/);assert.match(html,/Concept prototype/);});
  test(f+" local links",()=>{for(const [,link] of html.matchAll(/href="\.\/([^"#?]+)(?:[#?][^"]*)?"/g))assert.ok(fs.existsSync(path.join(root,link)),link);});
}
console.log(n+" static and state checks passed");
