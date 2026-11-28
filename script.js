// Interactividade do portfólio: menu móvel, idioma PT/EN, ano automático e formulário de contacto.
const menuToggle = document.getElementById("menuToggle");
const navigation = document.getElementById("navigation");
const languageToggle = document.getElementById("languageToggle");

const EMAIL = "estevaomalung3@gmail.com";
const WHATSAPP = "258879799381";

menuToggle.addEventListener("click", () => {
  const isOpen = navigation.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Fechar menu" : "Abrir menu");
});

document.querySelectorAll(".nav-link").forEach(link => {
  link.addEventListener("click", () => {
    navigation.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

document.getElementById("year").textContent = new Date().getFullYear();

/* ---------- Tradução PT / EN ---------- */
const translations = {
  en: {
    navHome:"Home", navAbout:"About Me", navSkills:"Skills", navProjects:"Projects", navCV:"Resume", navContact:"Contact",
    brandSub:"Personal Portfolio",
    eyebrow:"TECHNOLOGY • CREATIVITY • SOLUTIONS", hello:"Hello, I am",
    role:"IT Support Technician | Web Developer",
    intro:"I am passionate about technology, programming and innovation. I build digital solutions and aim to turn ideas into useful, simple experiences.",
    seeProjects:"View projects", contactMe:"Get in touch", available:"Open to learning and collaboration",
    aboutLabel:"GET TO KNOW ME", aboutTitle:"About <span class='gradient-text'>Me</span>",
    aboutText:"I am a student and developing professional in Information Technology. I am interested in IT support, web development, networks and systems. I value continuous learning, creativity and problem-solving.",
    value1:"Continuous learning", value2:"Teamwork", value3:"Responsibility and innovation",
    skillsLabel:"WHAT I CAN DO", skillsTitle:"My <span class='gradient-text'>Skills</span>",
    skillStructure:"Web structure", skillStyle:"Style and layout", skillInteraction:"Interactivity",
    skillNetworks:"Networking", skillNetworkDesc:"Local networks", skillSupport:"IT Support", skillSupportDesc:"Technical assistance",
    skillDatabases:"Databases", skillDataDesc:"Basic knowledge",
    workLabel:"SELECTED WORK", projectsTitle:"Featured <span class='gradient-text'>Projects</span>",
    projectsSub:"Ideas turned into digital solutions.", projectTypeWeb:"WEB DEVELOPMENT",
    projectTypeBrand:"DIGITAL SOLUTIONS", projectTypeTech:"TECHNOLOGY",
    project1Desc:"Digital menu concept for restaurants, with food presentation and simple navigation. Planned to include a QR Code and an order cart.",
    project2Desc:"Brand concept for website creation, software systems and IT support services.",
    project3Desc:"Digital presence concept for electronic security, networking and technology services.",
    imageNote:"Note: project previews are illustrative. Replace them with screenshots of the final working systems when available.",
    cvLabel:"RESUME", cvTitle:"My <span class='gradient-text'>CV</span>",
    cvText:"Download my resume as a PDF or view it online to learn about my education and experience.",
    cvDownload:"Download CV", cvView:"View online",
    contactLabel:"LET'S TALK", contactTitle:"Get in <span class='gradient-text'>Touch</span>",
    contactText:"Have an idea or opportunity? I am available to discuss technology and projects.",
    phone:"Phone", sendMessage:"Send a message", email:"E-mail",
    formTitle:"Send me a message", formName:"Name", formEmail:"Your e-mail", formSubject:"Subject", formMessage:"Message",
    formNamePh:"Your name", formEmailPh:"example@email.com", formSubjectPh:"E.g.: Project proposal", formMessagePh:"Write your message here...",
    sendEmail:"Send by e-mail", sendWhatsapp:"Send by WhatsApp",
    formHint:"Your message opens in your e-mail or WhatsApp, already filled in and ready to send.",
    footerText:"IT Support Technician and Web Developer. Let's turn ideas into digital solutions.",
    footerLinks:"Links", footerContact:"Contact", rights:"All rights reserved."
  }
};

const messages = {
  pt: {
    required:"Por favor, preencha o nome, um e-mail válido e a mensagem.",
    greeting:"Olá, Estêvão!", from:"De", mail:"E-mail", defaultSubject:"Contacto através do portfólio"
  },
  en: {
    required:"Please fill in your name, a valid e-mail and your message.",
    greeting:"Hello, Estêvão!", from:"From", mail:"E-mail", defaultSubject:"Contact from your portfolio"
  }
};

// Guarda o texto original em português para poder alternar sem recarregar a página.
const translatable = document.querySelectorAll("[data-i18n]");
const placeholders = document.querySelectorAll("[data-i18n-placeholder]");
const original = new Map();
translatable.forEach(el => original.set(el, el.innerHTML));
placeholders.forEach(el => original.set(el, el.getAttribute("placeholder")));

let currentLanguage = "pt";

function applyLanguage(lang) {
  currentLanguage = lang;
  document.documentElement.lang = lang;
  languageToggle.textContent = lang === "pt" ? "EN" : "PT";
  translatable.forEach(el => {
    const text = lang === "en" ? translations.en[el.dataset.i18n] : undefined;
    el.innerHTML = text !== undefined ? text : original.get(el);
  });
  placeholders.forEach(el => {
    const text = lang === "en" ? translations.en[el.dataset.i18nPlaceholder] : undefined;
    el.setAttribute("placeholder", text !== undefined ? text : original.get(el));
  });
  hideError();
}

languageToggle.addEventListener("click", () => applyLanguage(currentLanguage === "pt" ? "en" : "pt"));

/* ---------- Formulário de contacto ---------- */
const form = document.getElementById("contactForm");
const errorBox = document.getElementById("formError");
let channel = "email";

function hideError() { errorBox.hidden = true; errorBox.textContent = ""; }

form.querySelectorAll("button[data-channel]").forEach(btn => {
  btn.addEventListener("click", () => { channel = btn.dataset.channel; });
});

form.addEventListener("submit", event => {
  event.preventDefault();
  const name = form.nome.value.trim();
  const email = form.email.value.trim();
  const subject = form.assunto.value.trim();
  const message = form.mensagem.value.trim();
  const t = messages[currentLanguage];

  const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  form.nome.classList.toggle("invalid", !name);
  form.email.classList.toggle("invalid", !emailOk);
  form.mensagem.classList.toggle("invalid", !message);

  if (!name || !emailOk || !message) {
    errorBox.textContent = t.required;
    errorBox.hidden = false;
    return;
  }
  hideError();

  const finalSubject = subject || t.defaultSubject;
  const body = `${t.greeting}\n\n${message}\n\n— ${name}\n${t.mail}: ${email}`;

  if (channel === "whatsapp") {
    const text = `${t.greeting}\n*${finalSubject}*\n\n${message}\n\n— ${name} (${email})`;
    window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
  } else {
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(finalSubject)}&body=${encodeURIComponent(body)}`;
  }
});
