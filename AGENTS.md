# AGENTS.md

## Cursor Cloud specific instructions

This is a **zero-dependency static web application** (HTML5, CSS3, vanilla JavaScript). There is no build step, no package manager, no backend, and no test framework.

### Running the app

Serve the project root over HTTP with any static file server:

```bash
python3 -m http.server 8080
```

Then open `http://localhost:8080` in a browser. The app uses `localStorage` for persistence, so all data lives in the browser.

### Linting / Testing

There are no automated tests or lint configurations in this repository. Manual browser testing is the only verification method. Key features to verify: adding tasks, completing tasks (checkmark button), deleting tasks (trash button), and switching themes (colored circles at the top).

### External CDN dependencies

Google Fonts and Font Awesome are loaded from CDNs. The app still functions without internet access but icons and custom fonts will not render.
