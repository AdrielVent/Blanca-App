"use strict";

// Static pages remain usable without JavaScript. Only fictional selections are stored.
const key = "healthcare-career-readiness:v1";
const questions = content.careers.questions;
const careerNames = {community:"Community Health Worker", mental:"Mental Health Counselor"};
const stages = ["9","10","11","12","college"];
const interests = ["community","mental","unsure"];
const defaults = () => ({question:null,language:"en",stage:null,interest:null,careers:[]});
function normalize(value) {
  const d=defaults();
  if (!value || typeof value !== "object") return d;
  if (typeof value.question==="string" && Object.hasOwn(questions,value.question)) d.question=value.question;
  if (value.language==="es") d.language="es";
  if (stages.includes(value.stage) && interests.includes(value.interest)) {
    d.stage=value.stage; d.interest=value.interest;
  }
  if (Array.isArray(value.careers)) d.careers=[...new Set(value.careers.filter(x=>Object.hasOwn(careerNames,x)))];
  return d;
}
function recommendation(stage,interest) {
  const next=stage==="college" ? "Discuss degree prerequisites and experiential learning with your advisor." :
    stage==="12" ? "Ask an advisor about applications, financial aid and program requirements." :
    "Ask a school counselor about relevant classes and career exploration opportunities.";
  if (interest==="community") return {text:"Explore community health work. "+next,href:"./pathways.html#community",label:"View community health pathway"};
  if (interest==="mental") return {text:"Explore mental health counseling. "+next,href:"./pathways.html#mental",label:"View mental health pathway"};
  return {text:"Compare the two careers before deciding. "+next,href:"./careers.html",label:"Compare careers"};
}
const stageLabel = x => x==="college" ? "First-year college" : "Grade "+x;
const $ = id => document.getElementById(id);
let data=defaults(),available=true;
let raw=null;
try { raw=localStorage.getItem(key); } catch { available=false; }
try { data=normalize(JSON.parse(raw)); } catch { data=defaults(); }
function save(clear=false) {
  try {
    if (clear) localStorage.removeItem(key); else localStorage.setItem(key,JSON.stringify(data));
    available=true;
  } catch { available=false; }
}
const page=document.body.dataset.page;
const legacy={"#/student":"./index.html","#/careers":"./careers.html","#/family":"./family.html","#/saved":"./profile.html#saved"};
if (page==="index.html" && Object.hasOwn(legacy,location.hash)) {
  if (location.hash==="#/student") history.replaceState(null,"","./index.html");
  else location.replace(legacy[location.hash]);
}
function note(message, target="status") {
  if ($(target)) $(target).textContent=message+(available ? "" : (data.language==="es" && page==="family.html" ? " El almacenamiento no está disponible." : " Browser storage unavailable; changes may not survive navigation."));
}
function updateButtons() {
  for(const button of document.querySelectorAll(".save-career")) {
    const chosen=data.careers.includes(button.dataset.career);
    button.hidden=false;
    button.textContent=chosen ? "Remove from my plan" : (page==="pathways.html" ? "Save this pathway" : "Save this career");
    button.setAttribute("aria-pressed",String(chosen));
  }
}
function profileStep(step) {
  if (!$("profile-form")) return;
  $("profile-step1").hidden=step!==1;
  $("profile-step2").hidden=step!==2;
  $("profile-next").hidden=step!==1;
  $("profile-back").hidden=step!==2;
  $("profile-submit").hidden=step!==2;
  document.querySelectorAll('input[name="interest"]').forEach(x=>x.required=step===2);
}
$("profile-next")?.addEventListener("click",()=>{
  if (!$("stage").reportValidity()) return;
  profileStep(2);document.querySelector('input[name="interest"]').focus();
});
$("profile-back")?.addEventListener("click",()=>{profileStep(1);$("stage").focus();});
function refresh() {
  if ($("home-plan")) {
    $("home-plan").textContent=data.stage ? stageLabel(data.stage)+" · "+(data.interest==="unsure"?"Still exploring":careerNames[data.interest]) : "Start a fictional student profile to see suggested next steps.";
    $("home-plan-link").textContent=data.stage?"View my plan":"Set up my plan";
  }
  if ($("profile-form")) {
    $("profile-form").hidden=false;
    $("stage").value=data.stage||"";
    document.querySelectorAll('input[name="interest"]').forEach(x=>x.checked=x.value===data.interest);
    $("recommendation").hidden=!data.stage;
    if(data.stage) {
      const r=recommendation(data.stage,data.interest);
      $("suggestion").textContent=r.text; $("suggestion-link").href=r.href; $("suggestion-link").textContent=r.label;
    }
  }
  if ($("question-form")) {
    $("question-form").hidden=false;
    document.querySelectorAll('input[name="question"]').forEach(x=>x.checked=x.value===data.question);
  }
  if ($("saved-question")) {
    $("saved-question").textContent=data.question?questions[data.question]:"No question saved yet.";
    $("remove-question").hidden=!data.question;
  }
  if ($("saved-careers")) {
    $("saved-careers").replaceChildren();
    if (!data.careers.length) {
      const li=document.createElement("li");li.textContent="No careers saved yet.";$("saved-careers").append(li);
    }
    for (const id of data.careers) {
      const li=document.createElement("li"),a=document.createElement("a"),b=document.createElement("button");
      a.href="./pathways.html#"+id;a.textContent=careerNames[id];
      b.type="button";b.className="link-button";b.textContent="Remove";b.setAttribute("aria-label","Remove "+careerNames[id]);
      b.addEventListener("click",()=>{data.careers=data.careers.filter(x=>x!==id);save();refresh();note("Career removed.");$("saved").querySelector("a").focus();});
      li.append(a,document.createTextNode(" "),b);$("saved-careers").append(li);
    }
  }
  updateButtons();
  if (page==="family.html") translate();
}
function translate() {
  const lang=data.language,copy=content[lang];
  const extras=lang==="es"?{familyTitle:"Para familias y cuidadores",pathwaysLink:"Explorar rutas (en inglés)",languages:"Esta página está disponible en inglés y español. Las otras páginas están en inglés.",prototype:"Prototipo conceptual · Contenido de ejemplo",privacy:"Demostración ficticia. Las selecciones se quedan en este navegador; no hay cuentas ni expedientes estudiantiles.",clear:"Borrar datos de la demostración"}:{familyTitle:"For families and caregivers",pathwaysLink:"Explore pathways (English)",languages:"This family page is available in English and Spanish. Other pages are in English.",prototype:"Concept prototype · Sample content",privacy:"This is a fictional demonstration. Selections stay in this browser; no accounts or student records.",clear:"Clear demo data"};
  document.documentElement.lang=lang;
  document.title=extras.familyTitle+" | Healthcare Career Readiness";
  document.querySelectorAll("[data-copy]").forEach(el=>{el.textContent=extras[el.dataset.copy]||copy[el.dataset.copy];});
  $("prototype").textContent=extras.prototype;$("privacy-note").textContent=extras.privacy;$("clear").textContent=extras.clear;
  document.querySelector(".skip").textContent=copy.skip;
  document.querySelector(".brand").lang="en";
  const labels=lang==="es"?["Inicio","Profesiones","Rutas","Recursos","Familia","Mi plan"]:["Home","Careers","Pathways","Resources","Family","My plan"];
  document.querySelector(".navigation").setAttribute("aria-label",copy.navigation);
  document.querySelectorAll(".navigation a").forEach((a,i)=>a.textContent=labels[i]);
  $("language-controls").hidden=false;
  $("language-controls").setAttribute("aria-label",copy.language);
  document.querySelectorAll("[data-language]").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.language===lang)));
}
$("profile-form")?.addEventListener("submit",e=>{
  e.preventDefault();const f=new FormData(e.target),stage=f.get("stage"),interest=f.get("interest");
  if(!stages.includes(stage)||!interests.includes(interest))return;
  data.stage=stage;data.interest=interest;save();refresh();profileStep(1);note("Demo plan updated.","plan-feedback");
});
$("question-form")?.addEventListener("submit",e=>{
  e.preventDefault();const q=new FormData(e.target).get("question");
  if(!Object.hasOwn(questions,q))return;
  data.question=q;save();refresh();note("Saved: "+questions[q],"question-feedback");
});
document.querySelectorAll(".save-career").forEach(b=>b.addEventListener("click",()=>{
  const id=b.dataset.career;
  if(!Object.hasOwn(careerNames,id))return;
  const remove=data.careers.includes(id);
  data.careers=remove?data.careers.filter(x=>x!==id):[...data.careers,id];
  save();updateButtons();note(remove?"Career removed.":"Career saved to My plan.");
}));
document.querySelectorAll("[data-language]").forEach(b=>b.addEventListener("click",()=>{
  data.language=b.dataset.language==="es"?"es":"en";save();refresh();note(data.language==="es"?"Idioma actualizado.":"Language updated.");
}));
$("remove-question")?.addEventListener("click",()=>{data.question=null;save();refresh();note("Question removed.");$("saved").querySelector("a").focus();});
$("clear").hidden=false;
$("clear").addEventListener("click",()=>{ data=defaults();save(true);refresh();profileStep(1);note(available?"Demo data cleared.":"Demo selections reset."); });
refresh();

profileStep(1);
