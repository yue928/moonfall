// 1. All text for the whole site. Keys are shared; each page only uses
//    the keys it needs. (For a large site, split these into per-page
//    JSON files and fetch() the one you need instead.)
const translations = {
  "en-GB": {
    brand: "My Site", navHome: "Home", navAbout: "About",
    homeHeading: "Welcome to my site",
    homeIntro: "This page opened in your device's language automatically.",
    cta: "Get started",
    aboutHeading: "About us",
    aboutBody: "Notice the language you picked is still here on this page.",
    label: "English (UK)"
  },
  "fr-FR": {
    brand: "Mon site", navHome: "Accueil", navAbout: "À propos",
    homeHeading: "Bienvenue sur mon site",
    homeIntro: "Cette page s'est ouverte automatiquement dans la langue de votre appareil.",
    cta: "Commencer",
    aboutHeading: "À propos de nous",
    aboutBody: "Remarquez que la langue choisie est conservée sur cette page.",
    label: "Français (FR)"
  },
  "zh-Hans": {
    brand: "我的网站", navHome: "首页", navAbout: "关于",
    homeHeading: "欢迎来到我的网站",
    homeIntro: "本页面已自动以您设备的语言显示。",
    cta: "开始使用",
    aboutHeading: "关于我们",
    aboutBody: "请注意，您所选择的语言在此页面上仍然保留。",
    label: "简体中文"
  },
  "zh-Hant": {
    brand: "我的網站", navHome: "首頁", navAbout: "關於",
    homeHeading: "歡迎來到我的網站",
    homeIntro: "本頁面已自動以您裝置的語言顯示。",
    cta: "開始使用",
    aboutHeading: "關於我們",
    aboutBody: "請注意，您所選擇的語言在此頁面上仍然保留。",
    label: "繁體中文"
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