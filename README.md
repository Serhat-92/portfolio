# Serhat — Cybersecurity Portfolio

Neo-Gothic / dark-luxury portfolio with a **Visual mode** (scrollytelling, fog particles) and a **Terminal mode** (fast CV).
Static HTML/CSS/JS — no build step, deploys directly on GitHub Pages.

## Personalise
All content lives in `assets/js/data.js` (name, email, stats, certs, projects, write-ups, PGP key).

- Portrait: put `assets/img/portrait.jpg` and replace the placeholder `<svg>` in `index.html`.
- CV: replace `assets/cv.pdf`.

## Run locally
```bash
python3 -m http.server 8000
```

## Shortcuts
`Ctrl/⌘ + K` command palette · `?mode=terminal` opens terminal mode directly.
