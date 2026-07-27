# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

A small static personal website: plain HTML/CSS/JS, no build tooling, no package manager, no test suite. Files are opened directly by a browser or served as static assets.

## Commands

There is no build/lint/test pipeline. To preview locally, serve the directory as static files, e.g.:

```
python3 -m http.server 8000
```

then open `http://localhost:8000/loading.html` (the actual entry point) or any page directly.

## Architecture

**Intended page flow:** `loading.html` → `HomePage.html` ⇄ `Info.html`, with `language.html` as a separate, unlinked prototype (see below).

- `loading.html` is the animated entry screen: a canvas-drawn "moon" that animates a filter/reveal sequence over `moon.jpg` (config in the `STAGES`/`CONFIG` block near the top of its inline script), then adds a leave-animation class to `<body>` and redirects via `window.Loader` / `runDemo()` to `GO_TO = "HomePage.html"`. The redirect string must match the real filename's case exactly — this site has previously broken on case-sensitive (Linux) hosting when the two drifted.

- **Shared translation system (`language.js`):** a single translations dictionary keyed by locale (`en-GB`, `fr-FR`, `zh-Hans`, `zh-Hant`), included via `<script src="language.js"></script>` on any page that wants it. On `DOMContentLoaded` it:
  1. builds the language button + dropdown menu into a `<div id="lang-switcher"></div>` mount point in the page header,
  2. resolves the active language as `localStorage["lang"]` (if previously set) else `navigator.language` (device locale) via `detectLanguage()`,
  3. applies translations to **every element carrying a `data-language="<key>"` attribute**, and persists the user's choice to `localStorage` so it carries across page loads.
  - The `data-language` attribute is the single convention used across `HomePage.html`, `Info.html`'s nav, and `language.js`'s selector — keep it consistent when adding new translatable elements (add the key to the `translations` object in `language.js` too).

- `HomePage.html` links its stylesheet as `style.css`, matching the actual file. `Info.html` and `loading.html` keep their CSS inline in a `<style>` block instead.

- `Info.html` is a bio/CV page rendering a fake "IDE panel" with personal data as a C++ struct / Python class, toggled client-side by the inline script at the bottom (`show('cpp' | 'py')`). Most string values in both code blocks are wrapped in `data-language` spans and translated (role, degree, skills, hobbies, the coursework comment); a few are deliberately left untranslated as proper nouns / known short forms (`Nanchang`, `Coventry`, `University of Warwick`, `ISTP`, `AIGC`, `Ps`, `Pr`, `Ai`), and the `.filename`/`.lang-badge` chrome (`arana.cpp`, `C++17`, etc.) is intentionally static. Struct/class field names (`title`, `major`, `core`, `offline`, …) are code identifiers, not translated content, and must stay in English to read as real code.
  - **Nesting rule for quoted string values:** put `data-language` on an *inner* span around just the word, keeping the surrounding quote marks as literal text in the outer `<span class="s">` — e.g. `<span class="s">"<span data-language="key">Word</span>"</span>`. `language.js` replaces the *entire* `textContent` of whatever element carries `data-language`, so putting the attribute directly on the quoted span (as opposed to nesting it) silently deletes the quote characters when the language changes. (This bit `major`'s field once — fixed by re-nesting.)

- `language.html` is a self-contained prototype: it duplicates the translations dictionary and language-switching logic inline (its own `translations`, `detectLanguage()`, `setLanguage()`, and `data-language` attributes) rather than including `language.js`, and is not linked to from any nav. Treat it as a design reference/mockup, not a live page in the site's navigation — changes to the shared system in `language.js` do not propagate here automatically.
