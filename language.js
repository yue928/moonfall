// 1. All text for the whole site. Keys are shared; each page only uses
//    the keys it needs. (For a large site, split these into per-page
//    JSON files and fetch() the one you need instead.)
const translations = {
  "en-GB": {
    // Info.html — values
    name: "Arana",
    location1: "Nanchang",
    location2: "Coventry",
    title: "Student",
    school: "University of Warwick",
    majorEEE: "Electrical and Electronic Engineering",
    skillCircuitDesign: "Circuit Design",
    skillProgramming: "Programming",
    studiedOptics: "Optics",
    studiedNetworks: "Networks",
    hobbySkiing: "Skiing",
    hobbyTravelling: "Travelling",
    hobbyPiano: "Piano",
    hobbyGuitar: "Guitar",
    hobbyPhotography: "Photography",
    hobbyMixology: "Mixology",

    // Info.html — struct/class field labels
    labelBirth: "birth",
    labelBasedIn: "based_in",
    labelTitle: "title",
    labelSchool: "school",
    labelMajor: "major",
    labelYear: "year",
    labelEmail: "email",
    labelCore: "core",
    labelStudied: "studied",
    labelCreative: "creative",
    labelOffline: "offline",
    labelRole: "role",
    labelEducation: "education",
    labelHobbies: "hobbies",

    // HomePage.html
    back:"← Back",
    info:"Info",
    journey:"Journey",
    thinking:"Thinking",
    she:"She",
    contact:"Contact",
    comingSoon:"More coming soon.",
  },



  "fr-FR": {
    // Info.html — values
    name: "Arana",
    location1: "Nanchang",
    location2: "Coventry",
    title: "Étudiant",
    school: "Université de Warwick",
    majorEEE: "Génie électrique et électronique",
    skillCircuitDesign: "Conception de circuits",
    skillProgramming: "Programmation",
    studiedOptics: "Optique",
    studiedNetworks: "Réseaux",
    hobbySkiing: "Ski",
    hobbyTravelling: "Voyages",
    hobbyPiano: "Piano",
    hobbyGuitar: "Guitare",
    hobbyPhotography: "Photographie",
    hobbyMixology: "Mixologie",

    // Info.html — struct/class field labels
    labelBirth: "naissance",
    labelBasedIn: "basé_à",
    labelTitle: "titre",
    labelSchool: "école",
    labelMajor: "filière",
    labelYear: "année",
    labelEmail: "courriel",
    labelCore: "essentiel",
    labelStudied: "étudié",
    labelCreative: "créatif",
    labelOffline: "loisirs",
    labelRole: "rôle",
    labelEducation: "formation",
    labelHobbies: "loisirs",

    // HomePage.html
    back:"← Retour",
    info:"Infos",
    journey:"Voyage",
    thinking:"Réflexions",
    she:"Elle",
    contact:"Contact",
    comingSoon:"Plus à venir.",
  },



  "zh-Hans": {
    // Info.html — values
    name: "月亮",
    location1: "南昌",
    location2: "考文垂",
    title: "学生",
    school: "华威大学",
    majorEEE: "电子电气工程",
    skillCircuitDesign: "电路设计",
    skillProgramming: "编程",
    studiedOptics: "光学",
    studiedNetworks: "网络",
    hobbySkiing: "滑雪",
    hobbyTravelling: "旅行",
    hobbyPiano: "钢琴",
    hobbyGuitar: "吉他",
    hobbyPhotography: "摄影",
    hobbyMixology: "调酒",

    // Info.html — struct/class field labels
    labelBirth: "出生",
    labelBasedIn: "所在地",
    labelTitle: "角色",
    labelSchool: "学校",
    labelMajor: "专业",
    labelYear: "年份",
    labelEmail: "邮箱",
    labelCore: "核心",
    labelStudied: "修读",
    labelCreative: "创意",
    labelOffline: "业余",
    labelRole: "角色",
    labelEducation: "教育",
    labelHobbies: "爱好",

    // HomePage.html
    back:"← 返回",
    info:"关于",
    journey:"旅程",
    thinking:"思考",
    she:"她",
    contact:"联系",
    comingSoon:"更多内容即将上线。",
  },



  "zh-Hant": {
    // Info.html — values
    name: "月亮",
    location1: "南昌",
    location2: "考文垂",
    title: "學生",
    school: "華威大學",
    majorEEE: "電子電氣工程",
    skillCircuitDesign: "電路設計",
    skillProgramming: "程式設計",
    studiedOptics: "光學",
    studiedNetworks: "網路",
    hobbySkiing: "滑雪",
    hobbyTravelling: "旅行",
    hobbyPiano: "鋼琴",
    hobbyGuitar: "吉他",
    hobbyPhotography: "攝影",
    hobbyMixology: "調酒",

    // Info.html — struct/class field labels
    labelBirth: "出生",
    labelBasedIn: "所在地",
    labelTitle: "角色",
    labelSchool: "學校",
    labelMajor: "專業",
    labelYear: "年份",
    labelEmail: "郵箱",
    labelCore: "核心",
    labelStudied: "修讀",
    labelCreative: "創意",
    labelOffline: "業餘",
    labelRole: "角色",
    labelEducation: "教育",
    labelHobbies: "愛好",

    // HomePage.html
    back:"← 返回",
    info:"關於",
    journey:"旅程",
    thinking:"思考",
    she:"她",
    contact:"聯絡",
    comingSoon:"更多內容即將上線。",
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