// Run with: node tests/demo-smoke.cjs
// Simulates the DOM boundary and storage; does not test browser layout or accessibility.
const fs = require("node:fs");
const path = require("node:path");
const assert = require("node:assert/strict");
const vm = require("node:vm");
const source = ["content.js", "app.js"].map(file =>
  fs.readFileSync(path.join(__dirname, "../docs", file), "utf8")).join("\n");
let passed = 0;
function check(name, value) { assert.ok(value, name); passed++; console.log("PASS", name); }
function boot(hash = "#/student", stored = null, blocked = false) {
  const listeners = {}, nodes = new Map(), storage = new Map(stored === null ? [] : [["healthcare-career-readiness:v1", stored]]);
  function node(key) {
    if (!nodes.has(key)) nodes.set(key, {
      innerHTML: "", textContent: "", hidden: false, open: false, dataset: {},
      setAttribute() {}, addEventListener(type, fn) { listeners[key + ":" + type] = fn; },
      querySelector(sel) { return node(key + " " + sel); }, focus() {}, append() {}
    });
    return nodes.get(key);
  }
  const document = { documentElement: {}, title: "", querySelector: node, createElement: () => ({}) };
  const localStorage = {
    getItem(k) { if (blocked) throw Error("blocked"); return storage.get(k) ?? null; },
    setItem(k, v) { if (blocked) throw Error("blocked"); storage.set(k, v); },
    removeItem(k) { if (blocked) throw Error("blocked"); storage.delete(k); }
  };
  const location = { hash };
  const history = { replaceState(_, __, v) { location.hash = v; } };
  const window = { scrollTo() {}, addEventListener(type, fn) { listeners["window:" + type] = fn; } };
  const FormData = class { constructor(target) { this.target = target; } get() { return this.target.selected; } };
  const ctx = vm.createContext({document, localStorage, location, history, window, FormData});
  const api = vm.runInContext(source + "\n({get state(){return {...data}},get route(){return currentRoute},get storageAvailable(){return storageAvailable}})", ctx);
  return {
    api, node, storage, document,
    go(route) { location.hash = route; listeners["window:hashchange"](); },
    submit(id) { listeners["#main:submit"]({target:{id:"question-form",selected:id},preventDefault(){}}); },
    remove() { listeners["#main:click"]({target:{id:"remove",closest(){return null;}}}); },
    lang(lang) { listeners["#main:click"]({target:{id:"",closest(){return {dataset:{language:lang}};}}}); },
    clear() { listeners["#clear:click"](); }
  };
}
const x = boot();
check("home renders career introduction", x.node("#main").innerHTML.includes("Your future in healthcare") && x.node("#main").innerHTML.includes("Compare two behavioral health careers"));
for (const route of ["careers", "family", "saved", "student"]) {
  x.go("#/" + route);
  check("route " + route, x.api.route === route && x.node("#nav").innerHTML.includes('href="#/' + route + '" aria-current="page"'));
}
x.go("#/careers");
for (const id of ["training", "typicalDay", "firstStep"]) {
  x.submit(id);
  check("save " + id, x.api.state.question === id && JSON.parse(x.storage.get("healthcare-career-readiness:v1")).question === id);
}
x.go("#/student");
check("one saved question on home", (x.node("#main").innerHTML.match(/What can I do in high school to explore this role\?/g) || []).length === 1);
x.remove(); check("remove from home", x.api.state.question === null);
x.go("#/careers"); x.submit("training"); x.go("#/saved");
check("saved route displays value", x.node("#main").innerHTML.includes("What training would I need?"));
x.remove(); check("remove from saved", x.node("#main").innerHTML.includes("No question saved yet"));
x.go("#/family"); x.node("#main details").open = true; x.lang("es");
check("Spanish family and details retained", x.document.documentElement.lang === "es" && x.node("#main").innerHTML.includes("Preguntas y respuestas") && x.node("#main").innerHTML.includes("<details open>"));
x.go("#/student"); check("student stays English", x.document.documentElement.lang === "en");
x.go("#/family"); check("family preference retained", x.document.documentElement.lang === "es");
x.clear(); check("reset clears preference and storage", x.api.state.language === "en" && !x.storage.has("healthcare-career-readiness:v1"));
x.go("#/bogus"); check("unknown route falls back", x.api.route === "student");
const y = boot("#/saved", JSON.stringify({question:"training",language:"es"}));
check("restores saved question on reload", y.api.state.question === "training");
const z = boot("#/family", "broken"); check("corrupt JSON falls back", z.api.state.question === null && z.api.state.language === "en");
const w = boot("#/careers", null, true); w.submit("training");
check("storage denied still allows session save", w.api.state.question === "training" && !w.api.storageAvailable);
w.clear(); check("storage denied reset clears session", w.api.state.question === null);
console.log(passed + " simulated checks passed.");

