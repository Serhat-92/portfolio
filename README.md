# Yusuf Serhat Tümtürk — Cybersecurity Portfolio

Neo-Gothic / dark-luxury portfolio with a **Visual mode** (scrollytelling, fog particles) and a **Terminal mode** (fast CV).
Static HTML/CSS/JS — no build step, deploys directly on GitHub Pages.

## Personalise
All content lives in `assets/js/data.js` (name, email, stats, certs, projects, write-ups, PGP key).

- CTF write-ups load live from the `Serhat-92/ctf-writeups` README table — add a row there and it appears on the site. Optional `## Remediation` / `## Lateral Movement` sections are picked up automatically.
- Portrait: put `assets/img/portrait.jpg` and replace the placeholder `<svg>` in `index.html`.
- CV: edit `assets/cv-source.html`, then regenerate `assets/cv.pdf` (e.g. `google-chrome --headless --print-to-pdf=assets/cv.pdf assets/cv-source.html`).

## Run locally
```bash
python3 -m http.server 8000
```

## Shortcuts
`Ctrl/⌘ + K` command palette · `?mode=terminal` opens terminal mode directly.
