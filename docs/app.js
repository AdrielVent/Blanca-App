"use strict";

const routes = ["student", "careers", "family", "saved"];
const navigationLabels = {
  en: ["Home", "Careers", "Family", "Saved"],
  es: ["Inicio", "Profesiones", "Familia", "Guardado"]
};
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
    <header class="page-heading home-heading">
      <h1 tabindex="-1">${copy.greeting}</h1>
      <p class="profile">${copy.profile}</p>
      <p class="muted small">${copy.fictional}</p>
    </header>
    <div class="home-layout">
      <section class="pathways" aria-labelledby="guide-title">
        <h2 id="guide-title">${copy.lead}</h2>
        <p>${copy.summary}</p>
        <dl class="role-index">
          ${content.careers.roles.map(role => `
            <dt>${role.name}</dt>
            <dd>${role.text[0]}</dd>`).join("")}
        </dl>
        <a class="primary" href="#/careers">${copy.explore}</a>
      </section>
      <aside class="home-aside" aria-label="Event and saved question">
        <section aria-labelledby="event-title">
          <h2 id="event-title">${event.event}</h2>
          <p class="sample">${event.sampleEvent}</p>
          <p>${event.eventIntro}</p>
          <a class="text-action" href="#/family">View family and event details</a>
        </section>
        <section aria-labelledby="saved-title">
          <h2 id="saved-title">${copy.saved}</h2>
          <p>${data.question ? questions[data.question] : "No question saved yet."}</p>
          <div class="inline-actions">
            <a class="text-action" href="#/saved">Open saved question</a>
            ${data.question ? `<button class="quiet-button" id="remove" type="button">${copy.remove}</button>` : ""}
          </div>
        </section>
      </aside>
    </div>`;
}

function savedView() {
  const copy = content.student;
  return `<header class="page-heading"><h1 tabindex="-1">${copy.saved}</h1><p>Your question for the sample career event.</p></header>
    <section class="reading-column" aria-label="Saved question">
      <p class="saved-question">${data.question ? questions[data.question] : "No question saved yet. Explore both careers and choose one to bring to the event."}</p>
      <div class="inline-actions">
        <a class="primary" href="#/careers">${data.question ? "Change question" : copy.explore}</a>
        ${data.question ? `<button class="quiet-button" id="remove" type="button">${copy.remove}</button>` : ""}
      </div>
      <p><a class="text-action" href="#/family">View sample event</a></p>
    </section>`;
}

function careersView() {
  const copy = content.careers;
  return `
    <header class="page-heading">
      <h1 tabindex="-1">${copy.title}</h1>
      <p>${copy.intro}</p>
    </header>
    <div class="career-comparison">
      ${copy.roles.map(role => `
        <article class="career">
          <h2>${role.name}</h2>
          ${copy.headings.map((heading, index) => `<h3>${heading}</h3><p>${role.text[index]}</p>`).join("")}
          <p class="source"><a href="${role.url}" aria-label="Read the BLS career profile for ${role.name}">Read the BLS career profile</a></p>
        </article>`).join("")}
    </div>
    <section class="question-panel reading-column" aria-labelledby="question-title">
      <h2 id="question-title">${copy.questionTitle}</h2>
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
      <a id="saved-link" class="text-action" href="#/saved" ${data.question ? "" : "hidden"}>Open saved question</a>
    </section>`;
}

function familyView(copy, language) {
  return `
    <header class="page-heading family-heading">
      <div>
        <h1 tabindex="-1">${copy.nav[2]}</h1>
        <p class="muted small">${copy.languages}</p>
      </div>
      <div class="language" role="group" aria-label="${copy.language}">
        <button class="language-button" type="button" data-language="en" lang="en" aria-pressed="${language === "en"}">English</button>
        <span aria-hidden="true">/</span>
        <button class="language-button" type="button" data-language="es" lang="es" aria-pressed="${language === "es"}">Español</button>
      </div>
    </header>
    <div class="family-layout">
      <section class="event" aria-labelledby="family-event-title">
        <p class="sample">${copy.sampleEvent}</p>
        <h2 id="family-event-title">${copy.event}</h2>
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
      <aside class="family-aside" aria-labelledby="family-help-title">
        <h2 id="family-help-title">${copy.help}</h2>
        <p>${copy.prompt}</p>
      </aside>
    </div>`;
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
  nav.hidden = false;
  nav.innerHTML = routes.map((route, index) =>
    `<a href="#/${route}" ${route === currentRoute ? 'aria-current="page"' : ""}>${navigationLabels[language][index]}</a>`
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

