"use strict";

const content = {
  title: "Healthcare Career Readiness",
  student: {
    title: "Student Home",
    greeting: "Hi, Jordan",
    profile: "Grade 11 · Behavioral & Mental Health",
    fictional: "Jordan is a fictional student.",
    lead: "Compare two behavioral health careers",
    summary: "See what each role does, how people train for it, and one step you can take now.",
    explore: "Explore careers",
    saved: "My saved question",
    remove: "Remove question",
    removed: "Saved question removed."
  },
  careers: {
    title: "Compare Careers",
    intro: "Read about both roles, then choose a question to bring to the sample event.",
    headings: ["What they do", "Education and training", "What you can do now"],
    source: "Source",
    roles: [
      {
        name: "Community Health Worker",
        text: [
          "Help people find health and social services, share health information, and advocate for community needs.",
          "A high school diploma or equivalent and on-the-job training are typical. Some employers seek further education, and some states require certification.",
          "Find a health resource in your community and practice explaining how someone could use it."
        ],
        url: "https://www.bls.gov/ooh/community-and-social-service/community-health-workers.htm"
      },
      {
        name: "Mental Health Counselor",
        text: [
          "Work with people on mental health concerns, help them set treatment goals, and teach coping skills.",
          "A master’s degree and an internship are typical. Mental health counselors need a state license. Check your state’s specific requirements.",
          "Ask a school counselor which classes could help you explore psychology and practice listening skills."
        ],
        url: "https://www.bls.gov/ooh/community-and-social-service/substance-abuse-behavioral-disorder-and-mental-health-counselors.htm"
      }
    ],
    questionTitle: "Save a question for the sample event",
    instructions: "Choose one. Saving replaces your previous question.",
    legend: "Which question would you like to bring?",
    questions: {
      training: "What training would I need?",
      typicalDay: "What does a typical day look like?",
      firstStep: "What can I do in high school to explore this role?"
    },
    save: "Save question",
    saved: "Saved question"
  },
  en: {
    sample: "Concept draft — sample content",
    skip: "Skip to main content",
    navigation: "Main navigation",
    nav: ["Student Home", "Compare Careers", "Caregiver View"],
    language: "Caregiver view language",
    languages: "Student Home and Compare Careers are in English.",
    event: "Healthcare Career Q&A",
    sampleEvent: "Sample event",
    eventIntro: "A sample conversation for students and caregivers about two behavioral health roles.",
    details: "View event details",
    when: "Example time",
    time: "Weekday evening, 6:00–6:30 p.m.",
    where: "Example location",
    location: "Community center meeting room",
    expect: "What to expect",
    agenda: "A short introduction to both roles, followed by time for student questions.",
    help: "How you can help",
    prompt: "Ask Jordan which role they’d like to learn more about.",
    storage: "Saved selections stay in this browser. They aren’t secure or shared across devices.",
    temporary: "Browser storage is unavailable. Changes last only until you reload or close this page.",
    clear: "Clear demo data",
    cleared: "Demo data cleared.",
    clearFailed: "Selections reset for this page. Browser storage could not be cleared."
  },
  es: {
    sample: "Borrador de concepto — contenido de ejemplo",
    skip: "Saltar al contenido principal",
    navigation: "Navegación principal",
    nav: ["Inicio del estudiante", "Comparar profesiones", "Vista para cuidadores"],
    language: "Idioma de la vista para cuidadores",
    languages: "El inicio del estudiante y la comparación de profesiones están en inglés.",
    event: "Preguntas y respuestas sobre profesiones de la salud",
    sampleEvent: "Evento de ejemplo",
    eventIntro: "Una conversación de ejemplo para estudiantes y cuidadores sobre dos profesiones de la salud conductual.",
    details: "Ver detalles del evento",
    when: "Horario de ejemplo",
    time: "Un día entre semana, de 6:00 a 6:30 p. m.",
    where: "Lugar de ejemplo",
    location: "Sala de reuniones de un centro comunitario",
    expect: "Qué esperar",
    agenda: "Una breve presentación de ambas profesiones, seguida de un espacio para preguntas de estudiantes.",
    help: "Cómo puedes ayudar",
    prompt: "Pregúntale a Jordan sobre cuál de las dos profesiones le gustaría aprender más.",
    storage: "Las selecciones guardadas se quedan en este navegador. No son seguras ni se comparten entre dispositivos.",
    temporary: "El almacenamiento del navegador no está disponible. Los cambios se conservan hasta que recargues o cierres esta página.",
    clear: "Borrar datos de la demostración",
    cleared: "Se borraron los datos de la demostración.",
    clearFailed: "Se restablecieron las selecciones de esta página. No se pudo borrar el almacenamiento del navegador."
  }
};
