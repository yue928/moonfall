// 1. All text for the whole site. Keys are shared; each page only uses
//    the keys it needs. (For a large site, split these into per-page
//    JSON files and fetch() the one you need instead.)
const translations = {
  "en-GB": {
    brand: "My Site", navHome: "Home", navAbout: "Info",
    homeHeading: "Welcome to my site",
    homeIntro: "This page opened in your device's language automatically.",
    cta: "Get started",
    label: "English (UK)",
    // Info.html
    roleStudent: "Student",
    majorEEE: "Electrical and Electronic Engineering",
    skillCircuitDesign: "Circuit Design",
    skillProgramming: "Programming",
    studiedOptics: "Optics",
    studiedNetworks: "Networks",
    courseworkNote: "coursework",
    hobbySkiing: "Skiing",
    hobbyTravelling: "Travelling",
    hobbyPiano: "Piano",
    hobbyGuitar: "Guitar",
    hobbyPhotography: "Photography",
    hobbyMixology: "Mixology"
  },
  "fr-FR": {
    brand: "Mon site", navHome: "Accueil", navAbout: "Infos",
    homeHeading: "Bienvenue sur mon site",
    homeIntro: "Cette page s'est ouverte automatiquement dans la langue de votre appareil.",
    cta: "Commencer",
    label: "Français (FR)",
    // Info.html
    roleStudent: "Étudiant",
    majorEEE: "Génie électrique et électronique",
    skillCircuitDesign: "Conception de circuits",
    skillProgramming: "Programmation",
    studiedOptics: "Optique",
    studiedNetworks: "Réseaux",
    courseworkNote: "cours suivis",
    hobbySkiing: "Ski",
    hobbyTravelling: "Voyages",
    hobbyPiano: "Piano",
    hobbyGuitar: "Guitare",
    hobbyPhotography: "Photographie",
    hobbyMixology: "Mixologie"
  },
  "zh-Hans": {
    brand: "我的网站", navHome: "首页", navAbout: "简介",
    homeHeading: "欢迎来到我的网站",
    homeIntro: "本页面已自动以您设备的语言显示。",
    cta: "开始使用",
    label: "简体中文",
    // Info.html
    roleStudent: "学生",
    majorEEE: "电气与电子工程",
    skillCircuitDesign: "电路设计",
    skillProgramming: "编程",
    studiedOptics: "光学",
    studiedNetworks: "网络",
    courseworkNote: "选修课程",
    hobbySkiing: "滑雪",
    hobbyTravelling: "旅行",
    hobbyPiano: "钢琴",
    hobbyGuitar: "吉他",
    hobbyPhotography: "摄影",
    hobbyMixology: "调酒"
  },
  "zh-Hant": {
    brand: "我的網站", navHome: "首頁", navAbout: "簡介",
    homeHeading: "歡迎來到我的網站",
    homeIntro: "本頁面已自動以您裝置的語言顯示。",
    cta: "開始使用",
    label: "繁體中文",
    // Info.html
    roleStudent: "學生",
    majorEEE: "電機與電子工程",
    skillCircuitDesign: "電路設計",
    skillProgramming: "程式設計",
    studiedOptics: "光學",
    studiedNetworks: "網路",
    courseworkNote: "選修課程",
    hobbySkiing: "滑雪",
    hobbyTravelling: "旅行",
    hobbyPiano: "鋼琴",
    hobbyGuitar: "吉他",
    hobbyPhotography: "攝影",
    hobbyMixology: "調酒"
  }
};

const SUPPORTED = ["en-GB", "fr-FR", "zh-Hans", "zh-Hant"];

// 2. First-time visitors: choose from their device setting.
function detectLanguage() {
  const pref = navigator.language || "en-GB";
  if (SUPPORTED.includes(pref)) return pref;
  if (pref.startsWith("fr")) return "fr-FR";
  if (pref === "zh-TW" || pref === "zh-HK" || pref === "zh-Hant") return "zh-Hant";
  if (pref.startsWith("zh")) return "zh-Hans";
  return "en-GB";
}

// 3. The shared memory across pages: read + write the saved choice.
function getSavedLanguage() {
  try { return localStorage.getItem("lang"); } catch (e) { return null; }
}
function saveLanguage(lang) {
  try { localStorage.setItem("lang", lang); } catch (e) {}
}

// 4. Apply a language to whatever page we're currently on.
function setLanguage(lang) {
  const dict = translations[lang];
  if (!dict) return;

  document.documentElement.lang = lang;
  document.querySelectorAll("[data-language]").forEach(el => {
    const key = el.getAttribute("data-language");
    if (dict[key]) el.textContent = dict[key];
  });

  const label = document.getElementById("langBtnLabel");
  if (label) label.textContent = dict.label;
  document.querySelectorAll("#langMenu button").forEach(b => {
    b.setAttribute("aria-current", b.dataset.lang === lang ? "true" : "false");
  });

  saveLanguage(lang);   // <-- this is what carries the choice to the next page
}

// 5. Build the language button + menu, so every page just needs
//    <div id="lang-switcher"></div> in its header.
function buildSwitcher() {
  const mount = document.getElementById("lang-switcher");
  if (!mount) return;

  mount.className = "lang";
  mount.innerHTML = `
    <button class="lang-btn" id="langBtn" aria-haspopup="true" aria-expanded="false">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
        <circle cx="12" cy="12" r="9"/>
        <path d="M3 12h18M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18"/>
      </svg>
      <span id="langBtnLabel">English (UK)</span>
    </button>
    <div class="lang-menu" id="langMenu" role="menu">
      <button role="menuitem" data-lang="en-GB">English (UK)</button>
      <button role="menuitem" data-lang="fr-FR">Français (FR)</button>
      <button role="menuitem" data-lang="zh-Hans">简体中文</button>
      <button role="menuitem" data-lang="zh-Hant">繁體中文</button>
    </div>`;

  const btn = document.getElementById("langBtn");
  const menu = document.getElementById("langMenu");

  btn.addEventListener("click", e => {
    e.stopPropagation();
    const open = menu.classList.toggle("open");
    btn.setAttribute("aria-expanded", open ? "true" : "false");
  });
  menu.querySelectorAll("button").forEach(item => {
    item.addEventListener("click", () => {
      setLanguage(item.dataset.lang);
      menu.classList.remove("open");
      btn.setAttribute("aria-expanded", "false");
    });
  });
  document.addEventListener("click", () => {
    menu.classList.remove("open");
    btn.setAttribute("aria-expanded", "false");
  });
}

// 6. On every page load: build the switcher, then apply the language.
//    Saved choice wins; if there's none (first visit), use the device.
document.addEventListener("DOMContentLoaded", () => {
  buildSwitcher();
  setLanguage(getSavedLanguage() || detectLanguage());
});