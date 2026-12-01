/* =========================================================
   CTF WRITE-UPS — live from GitHub
   Index: the "Writeups" table in the repo README.
   Content: each markdown file, fetched from raw.githubusercontent.com.
   ========================================================= */
(() => {
  "use strict";
  const A = window.APP, S = window.SITE;
  if (!A || !S || !S.ctf) return;
  const { $, $$, esc, ICON, copy, toast, observeReveal, reader, reduceMotion } = A;
  const t = window.I18N ? window.I18N.t : (x) => x;
  const I18N_LANG = window.I18N ? window.I18N.lang : "en";
  const C = S.ctf;
  const RAW = `https://raw.githubusercontent.com/${C.repo}/${C.branch}/`;
  const BLOB = `https://github.com/${C.repo}/blob/${C.branch}/`;
  const items = [];               // { slug, room, platform, category, difficulty, path, os, vectors, doc?, loading? }
  const bySlug = new Map();

  const OS_ICON = {
    Linux: '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.5c-2.2 0-3.6 1.9-3.6 4.4 0 1.4.4 2.3.1 3.4-.4 1.5-2.6 3.6-2.9 6.4-.2 1.6.6 2.4 1.4 2.8M12 2.5c2.2 0 3.6 1.9 3.6 4.4 0 1.4-.4 2.3-.1 3.4.4 1.5 2.6 3.6 2.9 6.4.2 1.6-.6 2.4-1.4 2.8"/><path d="M7 19.5c1.2.3 2.6 1.6 3.4 2h3.2c.8-.4 2.2-1.7 3.4-2M10.3 7.2h.01M13.7 7.2h.01M10.5 9.5c.8.6 2.2.6 3 0"/></svg>',
    Windows: '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 5.5 10.5 4.4v7H3zM13 4l8-1.2v8.6h-8zM3 12.6h7.5v7L3 18.5zM13 12.6h8v8.6L13 20z"/></svg>',
  };
  const PHASES = ["Enumeration", "Initial Foothold", "Lateral Movement", "Privilege Escalation", "Remediation"].map((p) => t(p));

  /* ---------------- helpers ---------------- */
  const slugOf = (path) => path.split("/").pop().replace(/\.md$/i, "").toLowerCase();
  const diffClass = (d) => "diff--" + String(d).toLowerCase().replace(/\s+/g, "-");
  const inferOS = (txt) => (/windows/i.test(txt) ? "Windows" : "Linux");
  function vectorsFrom(category) {
    return String(category).split(/[\/+(),]/).map((x) => x.trim()).filter((x) => x && !/^(linux|windows)$/i.test(x));
  }
  const codeBlock = (lang, code) => {
    const l = lang || (/^(https?:|\{|\[)/.test(code.trim()) ? "none" : "bash");
    return `<div class="codeblock"><div class="codeblock__bar"><span>${esc(l === "none" ? "text" : l)}</span><button class="copy-btn">${ICON.copy}<span>${t("copy")}</span></button></div><pre class="language-${esc(l)}"><code class="language-${esc(l)}">${esc(code)}</code></pre></div>`;
  };
  function inline(t) {
    return esc(t)
      .replace(/`([^`]+)`/g, "<code>$1</code>")
      .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
      .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, txt, url) => {
        const href = /^https?:\/\//.test(url) ? url : BLOB + url.replace(/^\.?\//, "");
        return `<a href="${href}" target="_blank" rel="noopener">${txt}</a>`;
      });
  }
  /* Small, safe markdown renderer (headings, paragraphs, lists, fenced code, inline code/bold/links). */
  function md(src) {
    const lines = String(src || "").replace(/\r/g, "").split("\n");
    let html = "", para = [], list = [];
    const flushP = () => { if (para.length) { html += `<p>${inline(para.join(" "))}</p>`; para = []; } };
    const flushL = () => { if (list.length) { html += `<ul>${list.map((li) => `<li>${inline(li)}</li>`).join("")}</ul>`; list = []; } };
    for (let i = 0; i < lines.length; i++) {
      const line = lines[i];
      const fence = line.match(/^```\s*([\w-]*)/);
      if (fence) {
        flushP(); flushL();
        const buf = []; i++;
        while (i < lines.length && !/^```/.test(lines[i])) buf.push(lines[i++]);
        html += codeBlock(fence[1].toLowerCase(), buf.join("\n"));
        continue;
      }
      const h = line.match(/^#{3,6}\s+(.*)/);
      if (h) { flushP(); flushL(); html += `<h3>${inline(h[1])}</h3>`; continue; }
      const li = line.match(/^\s*[-*]\s+(.*)/);
      if (li) { flushP(); list.push(li[1]); continue; }
      if (!line.trim()) { flushP(); flushL(); continue; }
      flushL(); para.push(line.trim());
    }
    flushP(); flushL();
    return html;
  }
  const plain = (src) => String(src || "").replace(/```[\w-]*\n?/g, "").replace(/`/g, "").replace(/\*\*/g, "").trim();

  function parseDoc(text) {
    const title = (text.match(/^#\s+(.+)$/m) || [])[1] || "";
    const sections = {};
    text.split(/^##\s+/m).slice(1).forEach((part) => {
      const nl = part.indexOf("\n");
      const head = (nl < 0 ? part : part.slice(0, nl)).trim().toLowerCase();
      sections[head] = nl < 0 ? "" : part.slice(nl + 1).trim();
    });
    const info = {};
    (sections["room info"] || "").split("\n").forEach((l) => {
      const m = l.match(/^\s*([A-Za-z ]+):\s*(.+?)\.?\s*$/);
      if (m) info[m[1].trim().toLowerCase()] = m[2].trim();
    });
    const find = (...keys) => { const k = Object.keys(sections).find((s) => keys.some((x) => s.startsWith(x))); return k ? sections[k] : ""; };
    return {
      title, info,
      summary: find("summary"),
      recon: find("recon"),
      enumeration: find("enumeration"),
      exploit: find("exploit", "initial", "foothold"),
      lateral: find("lateral"),
      privesc: find("privilege"),
      problems: find("problem", "troubleshoot"),
      remediation: find("remediation", "mitigation"),
      learned: find("what i learned", "lessons", "takeaway"),
      flag: find("flag"),
    };
  }
  const notNeeded = (txt) => !txt || /^not (needed|required)/i.test(txt.trim());

  async function loadDoc(w) {
    if (w.doc) return w.doc;
    if (!w.loading) {
      w.loading = fetch(RAW + w.path).then((r) => { if (!r.ok) throw new Error(r.status); return r.text(); }).then((t) => {
        w.doc = parseDoc(t);
        if (w.doc.info.os) w.os = inferOS(w.doc.info.os);
        if (w.doc.info.tier) w.tier = w.doc.info.tier;
        return w.doc;
      });
    }
    return w.loading;
  }

  /* ---------------- index (README table) ---------------- */
  async function loadIndex() {
    const r = await fetch(RAW + "README.md");
    if (!r.ok) throw new Error(r.status);
    const text = await r.text();
    const sec = text.split(/^##\s+/m).find((p) => /^writeups/i.test(p)) || text;
    sec.split("\n").filter((l) => /^\s*\|/.test(l)).forEach((l) => {
      const cells = l.split("|").slice(1, -1).map((c) => c.trim());
      if (cells.length < 5 || /^-+$/.test(cells[0].replace(/[:\s]/g, "")) || /^platform$/i.test(cells[0])) return;
      const [platform, room, category, difficulty, link] = cells;
      const path = (link.match(/\(([^)]+)\)/) || [])[1];
      if (!path) return;
      const slug = slugOf(path);
      if (bySlug.has(slug)) return;
      const w = { slug, room, platform, category, difficulty, path: path.replace(/^\.?\//, ""), os: inferOS(category), vectors: (C.vectors && C.vectors[slug]) || vectorsFrom(category) };
      items.push(w); bySlug.set(slug, w);
    });
  }

  /* ---------------- cards ---------------- */
  function cardHTML(w, i) {
    return `
      <article class="card project ctf reveal" data-type="writeup" data-slug="${esc(w.slug)}" style="--d:${(i % 3) * .08}s">
        <span class="ctf__scan" aria-hidden="true"></span>
        <div class="ctf__top">
          <span class="ctf__os" title="${esc(w.os)}" data-os>${OS_ICON[w.os]}<span>${esc(w.os)}</span></span>
          <span class="ctf__platform">${esc(w.platform)}</span>
          <span class="diff ${diffClass(w.difficulty)}">${esc(w.difficulty)}</span>
        </div>
        <h3 class="ctf__title" data-scramble translate="no">${esc(w.room)}</h3>
        <p class="ctf__sum" data-sum>${esc(w.category)}</p>
        <ul class="tags ctf__tags">${w.vectors.map((v) => `<li data-scramble>${esc(v)}</li>`).join("")}</ul>
        <ol class="apath" data-apath aria-label="Attack path">
          <li><i></i><span>Recon</span></li><li><i></i><span>User</span></li><li><i></i><span>Root</span></li>
        </ol>
        <div class="project__foot">
          <span data-tier>${esc(w.platform.replace("Hack The Box", "HTB"))}</span>
          <span class="project__actions">
            <button class="project__open" data-ctf="${esc(w.slug)}">${t("read write-up")} ${ICON.arrow}</button>
            <a class="project__open" href="${BLOB + esc(w.path)}" target="_blank" rel="noopener" aria-label="View ${esc(w.room)} on GitHub">md ${ICON.ext}</a>
          </span>
        </div>
      </article>`;
  }
  function hydrateCard(w) {
    const card = $(`.ctf[data-slug="${CSS.escape(w.slug)}"]`); if (!card || !w.doc) return;
    const d = w.doc;
    if (d.summary) $("[data-sum]", card).textContent = plain(d.summary).split(/(?<=\.)\s/)[0];
    $("[data-os]", card).innerHTML = `${OS_ICON[w.os]}<span>${esc(w.os)}</span>`;
    $("[data-os]", card).title = w.os;
    if (w.tier) $("[data-tier]", card).textContent = `HTB · Tier ${w.tier}`;
    const rooted = /found|submitted|captured|rooted/i.test(d.flag) || !!d.flag;
    const steps = $$("[data-apath] li", card);
    steps[0].classList.add("is-done");
    if (d.exploit) steps[1].classList.add("is-done");
    if (rooted) steps[2].classList.add("is-done");
    if (notNeeded(d.privesc)) { steps[2].title = t("Root/admin reached directly — no privilege escalation needed"); steps[2].classList.add("is-direct"); }
  }
  function applyActiveFilter() {
    const f = $("#filters .filter.is-active")?.dataset.filter || "all";
    $$(".ctf").forEach((c) => c.classList.toggle("is-hidden", !(f === "all" || f === "writeup")));
  }
  function renderCards() {
    const grid = $("#projectsGrid");
    grid.insertAdjacentHTML("beforeend", items.map(cardHTML).join("") + `
      <a class="card project ctf ctf--more reveal" data-type="writeup" href="https://github.com/${esc(C.repo)}" target="_blank" rel="noopener">
        <span class="ctf__scan" aria-hidden="true"></span>
        <span class="project__type">${ICON.writeup} ${t("Archive")}</span>
        <h3>${t("All write-ups on GitHub")}</h3>
        <p>${items.length} ${t("write-ups · flags and passwords redacted · only retired / training content.")}</p>
        <span class="project__open">github.com/${esc(C.repo)} ${ICON.ext}</span>
      </a>`);
    $$(".ctf.reveal", grid).forEach(observeReveal);
    applyActiveFilter();
  }
  function renderError() {
    $("#projectsGrid").insertAdjacentHTML("beforeend", `
      <a class="card project ctf ctf--more is-in" data-type="writeup" href="https://github.com/${esc(C.repo)}" target="_blank" rel="noopener">
        <span class="project__type">${ICON.writeup} ${t("CTF Write-Ups")}</span>
        <h3>${t("Couldn't reach GitHub right now")}</h3>
        <p>${t("The write-ups load live from the repository. Read them directly on GitHub.")}</p>
        <span class="project__open">github.com/${esc(C.repo)} ${ICON.ext}</span>
      </a>`);
    applyActiveFilter();
  }

  /* text-decryption scramble */
  const GLYPHS = "!<>-_\\/[]{}=+*^?#01ABCDEF$%&";
  function scramble(el) {
    if (el._scr || reduceMotion) return;
    const orig = el.dataset.orig || (el.dataset.orig = el.textContent);
    let f = 0; const total = 16; el._scr = true;
    const tick = () => {
      const p = f / total;
      el.textContent = [...orig].map((ch, i) => (ch === " " || i / orig.length < p ? ch : GLYPHS[(Math.random() * GLYPHS.length) | 0])).join("");
      if (f++ < total) setTimeout(tick, 28); else { el.textContent = orig; el._scr = false; }
    };
    tick();
  }
  document.addEventListener("mouseover", (e) => {
    const card = e.target.closest?.(".ctf[data-slug]");
    if (!card || card.contains(e.relatedTarget)) return;
    $$("[data-scramble]", card).forEach(scramble);
  });

  /* ---------------- unlock animation ---------------- */
  function unlock() {
    if (reduceMotion) return Promise.resolve();
    const el = document.createElement("div");
    el.className = "unlock"; el.setAttribute("aria-hidden", "true");
    el.innerHTML = `<div class="unlock__frame"><span class="unlock__line"></span><p><b>[ ACCESS GRANTED</b> <em>//</em> <span>ROOTED ]</span></p><span class="unlock__line"></span></div>`;
    document.body.appendChild(el);
    return new Promise((res) => setTimeout(() => { el.classList.add("is-out"); res(); setTimeout(() => el.remove(), 260); }, 400));
  }

  /* ---------------- reader ---------------- */
  function phaseHTML(n, name, body, na) {
    return `<section class="phase${na ? " is-na" : ""}" id="ph-${n}" data-ph="${n}">
      <h2><span>${String(n).padStart(2, "0")}.</span> ${name}</h2>${body}</section>`;
  }
  function buildReader(w) {
    const d = w.doc;
    const rem = d.remediation ? md(d.remediation) : (C.remediation && C.remediation[w.slug] ? `<ol class="rem">${C.remediation[w.slug].map((r) => `<li>${esc(r)}</li>`).join("")}</ol>` : `<p>${t("No remediation notes yet.")}</p>`);
    const directRoot = notNeeded(d.privesc);
    const na = [false, !d.exploit, !d.lateral, directRoot, false];
    const phases = [
      md(d.recon) + (d.enumeration ? `<h3>${t("Service enumeration")}</h3>${md(d.enumeration)}` : ""),
      (md(d.exploit) || "<p>—</p>") + (d.problems ? `<div class="trouble"><h3>${t("Troubleshooting")}</h3>${md(d.problems)}</div>` : ""),
      d.lateral ? md(d.lateral) : `<p class="na-note">${t("Not required — the foothold landed directly on the target account.")}</p>`,
      directRoot ? `<p class="na-note">${I18N_LANG === "en" ? esc(plain(d.privesc) || "Not needed.") : t("Not needed.")} ${t("The foothold already had root / administrator rights.")}</p>` : md(d.privesc),
      `<h3>${t("Recommended fixes")}</h3>${rem}` + (d.learned ? `<h3>${t("Lessons learned")}</h3>${md(d.learned)}` : ""),
    ];
    const rooted = !!d.flag;
    const steps = PHASES.map((p, i) => `<button class="kc${na[i] ? " is-na" : ""}" data-jump="${i + 1}" aria-label="Jump to ${p}"><b>${String(i + 1).padStart(2, "0")}</b><span>${p}</span></button>`).join("");
    return `
      <header class="wr-head">
        <div class="wr-badges">
          <span class="ctf__os">${OS_ICON[w.os]}<span>${esc(w.os)}</span></span>
          <span class="ctf__platform">${esc(w.platform)}</span>
          <span class="diff ${diffClass(w.difficulty)}">${esc(w.difficulty)}</span>
          ${w.tier ? `<span class="ctf__platform">Tier ${esc(w.tier)}</span>` : ""}
          ${rooted ? `<span class="wr-flag">${t("⚑ FLAG SUBMITTED")}</span>` : ""}
        </div>
        <h1 id="readerTitle" translate="no">${esc(d.title || w.room)}</h1>
        <ul class="tags">${w.vectors.map((v) => `<li>${esc(v)}</li>`).join("")}</ul>
        ${t("Write-up note") ? `<p class="wr-note">${t("Write-up note")}</p>` : ""}
        <div class="wr-tabs" role="tablist" aria-label="Write-up view">
          <button role="tab" aria-selected="true" data-tab="walk">${t("Full Technical Walkthrough")}</button>
          <button role="tab" aria-selected="false" data-tab="exec">${t("Executive Summary &amp; Remediation")}</button>
        </div>
      </header>
      <nav class="killchain" aria-label="Kill chain">${steps}<i class="killchain__bar"><b></b></i></nav>
      <div class="wr-pane" data-pane="walk" role="tabpanel">
        ${phases.map((h, i) => phaseHTML(i + 1, PHASES[i], h, na[i])).join("")}
      </div>
      <div class="wr-pane" data-pane="exec" role="tabpanel" hidden>
        <section class="exec">
          <h2>${t("Executive Summary")}</h2>
          ${md(d.summary) || `<p>${esc(w.category)}</p>`}
          <dl class="exec__grid">
            <div><dt>${t("Target")}</dt><dd>${esc(w.os)} · ${esc(w.platform)}</dd></div>
            <div><dt>${t("Difficulty")}</dt><dd>${esc(w.difficulty)}</dd></div>
            <div><dt>${t("Entry vector")}</dt><dd>${esc(w.vectors.slice(0, 2).join(" + "))}</dd></div>
            <div><dt>${t("Path to root")}</dt><dd>${directRoot ? t("Direct — no privesc") : t("Privilege escalation")}</dd></div>
          </dl>
          <h2>${t("Remediation")}</h2>
          ${rem}
          ${d.learned ? `<h2>${t("Lessons Learned")}</h2>${md(d.learned)}` : ""}
        </section>
      </div>
      <p class="wr-src mono">source · <a href="${BLOB + esc(w.path)}" target="_blank" rel="noopener">${esc(C.repo)}/${esc(w.path)}</a></p>`;
  }

  function wireReader(content, scroller) {
    const kc = $(".killchain", content), bar = $(".killchain__bar b", content);
    const phases = $$(".phase", content), steps = $$(".kc", content);
    const setActive = (n) => {
      steps.forEach((s, i) => { s.classList.toggle("is-active", i + 1 === n); s.classList.toggle("is-past", i + 1 < n); s.setAttribute("aria-current", i + 1 === n ? "step" : "false"); });
      bar.style.width = ((n - 1) / (steps.length - 1)) * 100 + "%";
    };
    const spy = () => {
      if ($('[data-pane="walk"]', content).hidden) return;
      const line = kc.getBoundingClientRect().bottom + 40;
      let n = 1;
      phases.forEach((p) => { if (p.getBoundingClientRect().top <= line) n = +p.dataset.ph; });
      if (scroller.scrollTop + scroller.clientHeight >= scroller.scrollHeight - 4) n = phases.length;
      setActive(n);
    };
    setActive(1);
    scroller.addEventListener("scroll", spy, { passive: true });
    scroller.addEventListener("reader:close", () => scroller.removeEventListener("scroll", spy), { once: true });
    kc.addEventListener("click", (e) => {
      const b = e.target.closest("[data-jump]"); if (!b) return;
      const p = $(`#ph-${b.dataset.jump}`, content);
      // use the stuck position of the stepper (it may not be stuck yet when clicked)
      const stuckBottom = scroller.getBoundingClientRect().top + parseFloat(getComputedStyle(kc).top) + kc.offsetHeight;
      const top = scroller.scrollTop + p.getBoundingClientRect().top - stuckBottom - 16;
      scroller.scrollTo({ top, behavior: reduceMotion ? "auto" : "smooth" });
    });
    $(".wr-tabs", content).addEventListener("click", (e) => {
      const t = e.target.closest("[data-tab]"); if (!t) return;
      $$(".wr-tabs [data-tab]", content).forEach((b) => b.setAttribute("aria-selected", b === t));
      $$(".wr-pane", content).forEach((p) => (p.hidden = p.dataset.pane !== t.dataset.tab));
      kc.hidden = t.dataset.tab !== "walk";
      const head = $(".wr-head", content);
      if (scroller.scrollTop > head.offsetTop + head.offsetHeight) scroller.scrollTo({ top: head.offsetTop + head.offsetHeight - 120 });
      spy();
    });
  }

  async function open(slug) {
    const w = bySlug.get(slug); if (!w) return;
    try {
      await Promise.all([loadDoc(w), unlock()]);
    } catch {
      toast(t("Couldn't load the write-up from GitHub"), true);
      return window.open(BLOB + w.path, "_blank", "noopener");
    }
    hydrateCard(w);
    reader.show({ crumb: `~/writeups/${w.path}`, html: buildReader(w), onReady: wireReader });
  }
  document.addEventListener("click", (e) => { const b = e.target.closest("[data-ctf]"); if (b) open(b.dataset.ctf); });

  /* ---------------- terminal integration ---------------- */
  async function termCat(slug, L, out) {
    const w = bySlug.get(slug);
    L(`<span class="t-m">fetching ${esc(C.repo)}/${esc(w.path)} …</span>`);
    try { await loadDoc(w); } catch { return L(`<span class="t-c">cat: network error — open ${`<a href="${BLOB + esc(w.path)}" target="_blank" rel="noopener">on GitHub</a>`}</span>`); }
    const d = w.doc, line = (h, b) => { if (!b) return; L(`<span class="t-c">## ${esc(h)}</span>`); L(esc(plain(b))); };
    L(`<span class="t-h">${esc(d.title || w.room)}</span>  <span class="t-m">[${esc(w.platform)} · ${esc(w.os)} · ${esc(w.difficulty)}]</span>`);
    L(`<span class="t-m">vectors:</span> ${w.vectors.map(esc).join(", ")}`);
    line("Summary", d.summary); line("01 Enumeration", [d.recon, d.enumeration].filter(Boolean).join("\n"));
    line("02 Initial Foothold", d.exploit); line("04 Privilege Escalation", d.privesc);
    L(`<span class="t-c">## 05 Remediation</span>`);
    (C.remediation?.[w.slug] || []).forEach((r) => L(" • " + esc(r)));
    L(""); L(`<button class="t-link" data-ctf="${esc(w.slug)}">${t("open in reader mode ↗")}</button>`);
    out.scrollTop = out.scrollHeight;
  }

  window.CTF = { list: () => items.slice(), get: (s) => bySlug.get(s), open, termCat };

  /* ---------------- boot ---------------- */
  loadIndex()
    .then(() => {
      renderCards();
      items.forEach((w) => loadDoc(w).then(() => hydrateCard(w)).catch(() => {}));
    })
    .catch(renderError);
})();
