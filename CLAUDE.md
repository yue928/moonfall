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

- `Info.html` is a standalone bio/CV page (not part of the shared translation dictionary's `aboutHeading`/`aboutBody` keys — those are unused). It renders a fake "IDE panel" with hardcoded personal data as a C++ struct / Python class, toggled client-side by the inline script at the bottom (`show('cpp' | 'py')`); this content is not translated by `language.js` at all.

- `language.html` is a self-contained prototype: it duplicates the translations dictionary and language-switching logic inline (its own `translations`, `detectLanguage()`, `setLanguage()`, and `data-language` attributes) rather than including `language.js`, and is not linked to from any nav. Treat it as a design reference/mockup, not a live page in the site's navigation — changes to the shared system in `language.js` do not propagate here automatically.
