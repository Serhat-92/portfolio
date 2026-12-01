# Yusuf Serhat Tümtürk — Cybersecurity Portfolio

<p>
  <a href="https://serhat-92.github.io/portfolio/"><img alt="Live site" src="https://img.shields.io/badge/LIVE%20SITE-serhat--92.github.io%2Fportfolio-8B0000?style=for-the-badge&labelColor=08080A"></a>
  <a href="https://serhat-92.github.io/portfolio/?lang=tr"><img alt="Türkçe" src="https://img.shields.io/badge/T%C3%9CRK%C3%87E-TR-A1A1AA?style=for-the-badge&labelColor=08080A"></a>
  <a href="https://serhat-92.github.io/portfolio/?mode=terminal"><img alt="Terminal mode" src="https://img.shields.io/badge/TERMINAL-MODE-E4E4E7?style=for-the-badge&labelColor=08080A"></a>
</p>

**→ [serhat-92.github.io/portfolio](https://serhat-92.github.io/portfolio/)**

Neo-Gothic editorial portfolio (English / Türkçe) with a **Visual mode** and a fast **Terminal mode** (CV).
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
