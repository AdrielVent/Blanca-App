"use strict";

const routes = ["student", "careers", "family", "saved"];
const navigationLabels = {
  en: ["Home", "Careers", "Family", "Saved"],
  es: ["Inicio", "Profesiones", "Familia", "Guardado"]
};
const iconPaths = {
  student: '<path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z"/>',
  careers: '<circle cx="12" cy="12" r="9"/><path d="m16 8-2.5 5.5L8 16l2.5-5.5L16 8z"/>',
  family: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M22 21v-2a4 4 0 0 0-3-3.9"/><circle cx="9" cy="7" r="4"/><path d="M16 3.2a4 4 0 0 1 0 7.6"/>',
  saved: '<path d="M6 4h12a1 1 0 0 1 1 1v16l-7-4-7 4V5a1 1 0 0 1 1-1z"/>'
};
function icon(route) {
  return `<svg class="route-icon" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${iconPaths[route]}</svg>`;
}
function pageTitle(route, copy) {
  return route === "saved" ? content.student.saved : copy.nav[routes.indexOf(route)];
}
const storageKey = "healthcare-career-readiness:v1";
const questions = content.careers.questions;
const main = document.querySelector("#main");
const footer = document.querySelector("#footer");
const status = document.querySelector("#status");
const defaults = { question: null, language: "en" };
let data = { ...defaults };
let storageAvailable = true;
let currentRoute;
let eventOpen = false;

function knownQuestion(id) {
  return typeof id === "string" && Object.hasOwn(questions, id);
}

function loadData() {
  let raw;
  try {
    raw = localStorage.getItem(storageKey);
    // Check write access without changing the existing value or touching other keys.
    if (raw === null) {
      localStorage.setItem(storageKey, JSON.stringify(defaults));
      localStorage.removeItem(storageKey);
    } else {
      localStorage.setItem(storageKey, raw);
    }
  } catch {
    storageAvailable = false;
  }
  try {
    const saved = JSON.parse(raw);
    if (saved && typeof saved === "object") {
      data.question = knownQuestion(saved.question) ? saved.question : null;
      data.language = saved.language === "es" ? "es" : "en";
    }
  } catch {
    // Invalid JSON uses the default selections.
  }
}

function persist(clear = false) {
  try {
    if (clear) localStorage.removeItem(storageKey);
    else localStorage.setItem(storageKey, JSON.stringify(data));
    storageAvailable = true;
  } catch {
    storageAvailable = false;
  }
  return storageAvailable;
}

function viewLanguage() {
  return currentRoute === "family" ? data.language : "en";
}

function studentView() {
  const copy = content.student;
  const event = content.en;
  return `
    <div class="page-heading home-heading">
      <p class="eyebrow">Student field guide</p>
      <h1 tabindex="-1">${copy.greeting}</h1>
      <p class="profile">${copy.profile}</p>
      <p class="muted small">${copy.fictional}</p>
    </div>
    <section class="feature guide-feature" aria-labelledby="guide-title">
      <div>
        <p class="eyebrow">01 / Your next step</p>
        <h2 id="guide-title">${copy.lead}</h2>
        <p>${copy.summary}</p>
        <a class="primary" href="#/careers">${copy.explore}</a>
      </div>
      <ol class="guide-steps" aria-label="What you will do">
        <li>Compare the two roles.</li>
        <li>Read the education requirements.</li>
        <li>Choose a question for the sample event.</li>
      </ol>
    </section>
    <section class="guide-section" aria-labelledby="event-title">
      <p class="eyebrow">02 / Talk it through</p>
      <h2 id="event-title">${event.event}</h2>
      <p class="sample">${event.sampleEvent}</p>
      <p>${event.eventIntro}</p>
      <a class="text-action" href="#/family">View family and event details <span aria-hidden="true"> →</span></a>
    </section>
    <section class="guide-section" aria-labelledby="saved-title">
      <p class="eyebrow">03 / Keep for later</p>
      <h2 id="saved-title">${copy.saved}</h2>
      <p>${data.question ? questions[data.question] : "No question saved yet."}</p>
      <div class="inline-actions">
        <a class="text-action" href="#/saved">Open saved question <span aria-hidden="true"> →</span></a>
        ${data.question ? `<button class="secondary quiet-button" id="remove" type="button">${copy.remove}</button>` : ""}
      </div>
    </section>`;
}

function savedView() {
  const copy = content.student;
  return `<div class="page-heading"><h1 tabindex="-1">Saved</h1><p>Your question for the sample career event.</p></div>
    <section class="saved saved-library">
      <h2>${copy.saved}</h2>
      <p>${data.question ? questions[data.question] : "No question saved yet. Explore both careers and choose one to bring to the event."}</p>
      ${data.question ? `<button class="secondary" id="remove" type="button">${copy.remove}</button>` : ""}
      <a class="primary" href="#/careers">${data.question ? "Change question" : copy.explore}</a>
    </section>
    <a class="text-action" href="#/family">View sample event →</a>`;
}

function careersView() {
  const copy = content.careers;
  return `
    <div class="page-heading">
      <h1 tabindex="-1">${copy.title}</h1>
      <p>${copy.intro}</p>
    </div>
    <div class="career-grid">
      ${copy.roles.map(role => `
        <article class="card">
          <h2>${role.name}</h2>
          ${copy.headings.map((heading, index) => `<h3>${heading}</h3><p>${role.text[index]}</p>`).join("")}
          <a class="text-action" href="${role.url}" aria-label="${copy.source} for ${role.name}, U.S. Bureau of Labor Statistics">${copy.source}</a>
        </article>`).join("")}
    </div>
    <section class="feature question-panel">
      <h2>${copy.questionTitle}</h2>
      <p>${copy.instructions}</p>
      <form id="question-form">
        <fieldset>
          <legend>${copy.legend}</legend>
          ${Object.entries(questions).map(([id, label]) => `
            <label class="choice">
              <input type="radio" name="question" value="${id}" required ${data.question === id ? "checked" : ""}>
              <span>${label}</span>
            </label>`).join("")}
        </fieldset>
        <button class="primary" type="submit">${copy.save}</button>
      </form>
      <p id="saved-feedback" class="saved-feedback" ${data.question ? "" : "hidden"}>${data.question ? `${copy.saved}: ${questions[data.question]}` : ""}</p>
      <a id="saved-link" class="text-action" href="#/saved" ${data.question ? "" : "hidden"}>Open saved question →</a>
    </section>`;
}

function familyView(copy, language) {
  return `
    <div class="language" role="group" aria-label="${copy.language}">
      <button class="secondary" type="button" data-language="en" lang="en" aria-pressed="${language === "en"}">English</button>
      <span aria-hidden="true">/</span>
      <button class="secondary" type="button" data-language="es" lang="es" aria-pressed="${language === "es"}">Español</button>
    </div>
    <p class="muted language-note">${copy.languages}</p>
    <div class="page-heading">
      <h1 tabindex="-1">${copy.nav[2]}</h1>
    </div>
    <section class="feature">
      <p class="sample">${copy.sampleEvent}</p>
      <h2>${copy.event}</h2>
      <p>${copy.eventIntro}</p>
      <details ${eventOpen ? "open" : ""}>
        <summary class="event-disclosure">${copy.details}</summary>
        <dl>
          <dt>${copy.when}</dt><dd>${copy.time}</dd>
          <dt>${copy.where}</dt><dd>${copy.location}</dd>
        </dl>
        <h3>${copy.expect}</h3>
        <p>${copy.agenda}</p>
      </details>
    </section>
    <section class="event-row">
      <h2>${copy.help}</h2>
      <p>${copy.prompt}</p>
    </section>`;
}

function updateStorageNote() {
  const copy = content[viewLanguage()];
  document.querySelector("#storage-note").textContent = storageAvailable ? copy.storage : copy.temporary;
}

function render() {
  const language = viewLanguage();
  const copy = content[language];
  document.documentElement.lang = language;
  document.title = `${pageTitle(currentRoute, copy)} | ${content.title}`;
  document.querySelector("#skip").textContent = copy.skip;
  document.querySelector("#sample").textContent = copy.sample;
  const nav = document.querySelector("#nav");
  nav.setAttribute("aria-label", copy.navigation);
  nav.innerHTML = routes.map((route, index) =>
    `<a href="#/${route}" ${route === currentRoute ? 'aria-current="page"' : ""}>${icon(route)}<span>${navigationLabels[language][index]}</span></a>`
  ).join("");
  if (currentRoute === "student") main.innerHTML = studentView();
  if (currentRoute === "careers") main.innerHTML = careersView();
  if (currentRoute === "family") main.innerHTML = familyView(copy, language);
  if (currentRoute === "saved") main.innerHTML = savedView();
  document.querySelector("#clear").textContent = copy.clear;
  updateStorageNote();
  footer.hidden = false;
}

function navigate(moveFocus) {
  const requested = location.hash.slice(2);
  currentRoute = location.hash.startsWith("#/") && routes.includes(requested) ? requested : "student";
  if (location.hash !== `#/${currentRoute}`) history.replaceState(null, "", `#/${currentRoute}`);
  eventOpen = false;
  status.textContent = "";
  render();
  if (moveFocus) {
    main.querySelector("h1").focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }
}

document.querySelector("#skip").addEventListener("click", event => {
  event.preventDefault();
  main.focus();
});

main.addEventListener("submit", event => {
  if (event.target.id !== "question-form") return;
  event.preventDefault();
  const selected = new FormData(event.target).get("question");
  if (!knownQuestion(selected)) return;
  data.question = selected;
  persist();
  updateStorageNote();
  const message = `${content.careers.saved}: ${questions[selected]}`;
  const feedback = document.querySelector("#saved-feedback");
  feedback.textContent = message;
  feedback.hidden = false;
  document.querySelector("#saved-link").hidden = false;
  status.textContent = storageAvailable ? message : `${message}. ${content.en.temporary}`;
});

main.addEventListener("click", event => {
  if (event.target.id === "remove") {
    data.question = null;
    persist();
    render();
    main.querySelector("h1").focus();
    status.textContent = storageAvailable ? content.student.removed :
      `${content.student.removed} ${content.en.temporary}`;
  }

  const language = event.target.closest("[data-language]")?.dataset.language;
  if (currentRoute === "family" && (language === "en" || language === "es") && language !== data.language) {
    eventOpen = main.querySelector("details").open;
    data.language = language;
    persist();
    status.textContent = "";
    render();
    main.querySelector(`[data-language="${language}"]`).focus();
  }
});

document.querySelector("#clear").addEventListener("click", () => {
  const previousLanguage = viewLanguage();
  if (currentRoute === "family") eventOpen = main.querySelector("details").open;
  data = { ...defaults };
  const cleared = persist(true);
  render();
  const copy = content[viewLanguage()];
  status.textContent = cleared ? copy.cleared : copy.clearFailed;
  if (previousLanguage !== viewLanguage()) {
    const translation = document.createElement("span");
    translation.lang = previousLanguage;
    translation.textContent = " " + (cleared ? content[previousLanguage].cleared : content[previousLanguage].clearFailed);
    status.append(translation);
  }
});

loadData();
navigate(false);
window.addEventListener("hashchange", () => navigate(true));
