function getLang(){
  const params = new URLSearchParams(window.location.search);
  const raw = (params.get("lang") || "fr").toLowerCase();
  return raw.startsWith("en") ? "en" : "fr";
}

function setLangUI(lang){
  document.body.classList.remove("lang-fr","lang-en");
  document.body.classList.add(lang === "en" ? "lang-en" : "lang-fr");
  document.documentElement.lang = lang === "en" ? "en" : "fr";

  // Update placeholders for inputs/textarea.
  document.querySelectorAll("[data-placeholder-fr][data-placeholder-en]").forEach(el=>{
    el.placeholder = (lang === "en") ? el.getAttribute("data-placeholder-en") : el.getAttribute("data-placeholder-fr");
  });

  // Preserve language in internal navigation.
  document.querySelectorAll("a[data-basehref]").forEach(a=>{
    const base = a.getAttribute("data-basehref");
    if(!base) return;
    const hashIndex = base.indexOf("#");
    if(hashIndex >= 0){
      const path = base.slice(0, hashIndex);
      const hash = base.slice(hashIndex);
      a.href = path + "?lang=" + lang + hash;
    }else{
      a.href = base + "?lang=" + lang;
    }
    const cur = a.getAttribute("data-current");
    if(cur){
      if(cur === lang){
        a.setAttribute("aria-current", "page");
      }else{
        a.removeAttribute("aria-current");
      }
    }
  });
}

function initMailtoForm(){
  const form = document.getElementById("contact-form");
  if(!form) return;

  form.addEventListener("submit", (e)=>{
    e.preventDefault();
    const to = form.getAttribute("data-email") || "allanimaahdi@gmail.com";
    const name = (form.elements["name"] || {}).value || "";
    const email = (form.elements["email"] || {}).value || "";
    const message = (form.elements["message"] || {}).value || "";
    const subject = encodeURIComponent("Strasbourgdigital - Demande de contact");
    const body = encodeURIComponent(
      `Nom: ${name}\nEmail: ${email}\n\nMessage:\n${message}\n`
    );
    window.location.href = `mailto:${to}?subject=${subject}&body=${body}`;
  });
}

window.addEventListener("DOMContentLoaded", ()=>{
  const lang = getLang();
  setLangUI(lang);
  initMailtoForm();
});

