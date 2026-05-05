# AGENTS.md

## Cursor Cloud specific instructions

This is a static frontend-only web app (HTML/CSS/JS) with zero dependencies — no `package.json`, no build step, no test framework, no backend.

### Running the app

Serve the repository root with any static file server:

```bash
python3 -m http.server 8080
```

Then open `http://localhost:8080/` in a browser. The app loads `index.html` directly.

### Key notes

- **No package manager or build system** — there is nothing to install.
- **No automated tests** — validation is manual (open the app, add/check/delete tasks, switch themes).
- **No linter configured** — the project does not include ESLint or any other linter.
- **Data persistence** — uses browser `localStorage`; no database or API.
- **CDN assets** — Google Fonts and Font Awesome are loaded from external CDNs. The app still functions without network access but loses icons and custom fonts.
- **Themes** — three themes (standard/dark, light, darker) selectable via circles at the top-right of the page.
