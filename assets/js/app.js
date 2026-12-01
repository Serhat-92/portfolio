/* =========================================================
   APP — visual mode, terminal mode, command palette, reader
   ========================================================= */
(() => {
  "use strict";
  const S = window.SITE;
  const I18N = window.I18N || { lang: "en", t: (x) => x, apply() {}, set() {} };
  const t = I18N.t, tr = I18N.t;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = matchMedia("(pointer: fine)").matches;
  const isMac = /Mac|iPhone|iPad/.test(navigator.platform);
  const store = {
    get(k) { try { return localStorage.getItem(k); } catch { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch { /* ignore */ } },
  };

  const ICON = {
    tool: '<svg class="ico" viewBox="0 0 24 24"><path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18v3h3l6.3-6.3a4 4 0 0 0 5.4-5.4l-2.5 2.5-2.4-.6-.6-2.4 2.5-2.5Z"/></svg>',
    disclosure: '<svg class="ico" viewBox="0 0 24 24"><path d="M12 2 4 6v6c0 5 3.4 8.6 8 10 4.6-1.4 8-5 8-10V6l-8-4Z"/><path d="M12 8v4M12 16h.01"/></svg>',
    writeup: '<svg class="ico" viewBox="0 0 24 24"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V3H6.5A2.5 2.5 0 0 0 4 5.5v14Z"/><path d="M6.5 17A2.5 2.5 0 0 0 4 19.5 2.5 2.5 0 0 0 6.5 22H20v-5"/></svg>',
    arrow: '<svg class="ico" viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
    ext: '<svg class="ico" viewBox="0 0 24 24"><path d="M15 3h6v6M10 14 21 3M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/></svg>',
    copy: '<svg class="ico" viewBox="0 0 24 24"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>',
    hash: '<svg class="ico" viewBox="0 0 24 24"><path d="M4 9h16M4 15h16M10 3 8 21M16 3l-2 18"/></svg>',
    key: '<svg class="ico" viewBox="0 0 24 24"><circle cx="7.5" cy="15.5" r="5.5"/><path d="m21 2-9.6 9.6M15.5 7.5l3 3L22 7l-3-3"/></svg>',
    down: '<svg class="ico" viewBox="0 0 24 24"><path d="M12 3v12"/><path d="m7 10 5 5 5-5"/><path d="M5 21h14"/></svg>',
    term: '<svg class="ico" viewBox="0 0 24 24"><path d="m4 17 6-6-6-6"/><path d="M12 19h8"/></svg>',
    eye: '<svg class="ico" viewBox="0 0 24 24"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/></svg>',
    sound: '<svg class="ico" viewBox="0 0 24 24"><path d="M11 5 6 9H2v6h4l5 4V5Z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/></svg>',
    mail: '<svg class="ico" viewBox="0 0 24 24"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/></svg>',
    thm: '<svg class="ico" viewBox="0 0 24 24"><path d="M12 2a7 7 0 0 0-7 7c0 2.4 1.2 4.5 3 5.7V18h8v-3.3c1.8-1.2 3-3.3 3-5.7a7 7 0 0 0-7-7Z"/><path d="M9 22h6"/></svg>',
    htb: '<svg class="ico" viewBox="0 0 24 24"><path d="m12 2 9 5v10l-9 5-9-5V7l9-5Z"/><path d="m12 22V12M21 7l-9 5-9-5"/></svg>',
    gh: '<svg class="ico" viewBox="0 0 24 24"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.9a3.4 3.4 0 0 0-.9-2.6c3.1-.4 6.4-1.5 6.4-7A5.4 5.4 0 0 0 20 4.8 5 5 0 0 0 19.9 1S18.7.7 16 2.5a13.4 13.4 0 0 0-7 0C6.3.7 5.1 1 5.1 1A5 5 0 0 0 5 4.8a5.4 5.4 0 0 0-1.5 3.7c0 5.4 3.3 6.6 6.4 7a3.4 3.4 0 0 0-.9 2.6V22"/></svg>',
  };

  /* ---------------- Toast & clipboard ---------------- */
  const toastEl = $("#toast");
  let toastT;
  function toast(msg, isError = false) {
    toastEl.textContent = msg;
    toastEl.classList.toggle("is-error", isError);
    toastEl.classList.add("is-show");
    clearTimeout(toastT);
    toastT = setTimeout(() => toastEl.classList.remove("is-show"), 2600);
  }
  async function copy(text) {
    try { await navigator.clipboard.writeText(text); return true; }
    catch {
      const ta = Object.assign(document.createElement("textarea"), { value: text });
      ta.style.cssText = "position:fixed;opacity:0";
      document.body.appendChild(ta); ta.select();
      let ok = false; try { ok = document.execCommand("copy"); } catch { /* noop */ }
      ta.remove(); return ok;
    }
  }
  const copyPGP = async () => {
    if (!S.pgp) return toast(t("No PGP key published yet — email me instead"), true);
    toast((await copy(S.pgp.key)) ? t("PGP public key copied to clipboard") : t("Copy failed — select the key manually"), false);
  };
  const downloadCV = () => { const a = Object.assign(document.createElement("a"), { href: S.cv, download: "Yusuf-Serhat-Tumturk-CV.pdf" }); document.body.appendChild(a); a.click(); a.remove(); toast(t("Downloading CV…")); };

  /* ---------------- Render content ---------------- */
  function statCard({ icon, brand, live, liveId, big, bigId, label, rows, progress, progressLabel, extra = "", url, user }, d) {
    return `
      <article class="card stat reveal" style="--d:${d}s">
        <div class="stat__top"><span class="stat__brand">${icon} ${brand}</span><span class="stat__live"${liveId ? ` id="${liveId}"` : ""}>${live}</span></div>
        <div class="stat__big"${bigId ? ` id="${bigId}"` : ""}>${esc(big)}</div>
        <div class="stat__label">${esc(label)}</div>
        <dl class="stat__rows">${rows.map(([k, v, id]) => `<div><dt>${esc(k)}</dt><dd${id ? ` id="${id}"` : ""}>${esc(v)}</dd></div>`).join("")}</dl>
        ${progress != null ? `<div class="stat__bar"><i data-w="${progress}"></i></div><div class="stat__label">${esc(progressLabel || "")}</div>` : ""}
        ${extra}
        <a class="stat__link" href="${esc(url)}" target="_blank" rel="noopener">${user ? "@" + esc(user) : t("view profile")} ${ICON.ext}</a>
      </article>`;
  }
  function renderStats() {
    const { tryhackme: th, hackthebox: h, github: g } = S.stats;
    $("#statsGrid").innerHTML =
      statCard({ icon: ICON.thm, brand: "TryHackMe", live: t("DEC 2026"), big: th.big, label: th.bigLabel, rows: th.rows, url: th.url, user: th.user }, 0) +
      statCard({ icon: ICON.htb, brand: "Hack The Box", live: t("DEC 2026"), big: h.big, label: h.bigLabel, rows: h.rows, progress: h.progress, progressLabel: h.progressLabel, url: h.url, user: h.user }, .1) +
      statCard({ icon: ICON.gh, brand: "GitHub", live: t("CACHED"), liveId: "ghLive", big: String(g.repos || "—"), bigId: "ghRepos", label: t("public repositories"),
        rows: [[t("followers"), String(g.followers || "—"), "ghFollowers"], [t("focus"), t("Purple-team labs")]],
        extra: `<ul class="repo-list" id="ghRecent"></ul>`, url: g.url, user: S.githubUser }, .2);

    const cc = $("#certCount"); if (cc) cc.textContent = String(S.certs.length).padStart(2, "0");
    $("#certsGrid").innerHTML = S.certs.map((c, i) => `
      <article class="card cert reveal" style="--d:${(i % 4) * .08}s">
        <div class="cert__badge"><span>${esc(c.code)}</span></div>
        <h4>${esc(c.name)}</h4>
        ${c.sub ? `<div class="cert__en">${esc(c.sub)}</div>` : ""}
        <div class="cert__meta">${esc(c.issuer)}<br>${esc(c.date)} · ${esc(c.id)}</div>
        <a class="stat__link" href="${esc(c.verify)}" target="_blank" rel="noopener">${t("verify credential")} ${ICON.ext}</a>
      </article>`).join("");
  }

  async function fetchGitHub() {
    try {
      const u = encodeURIComponent(S.githubUser);
      const [ur, rr] = await Promise.all([
        fetch(`https://api.github.com/users/${u}`),
        fetch(`https://api.github.com/users/${u}/repos?sort=pushed&per_page=6`),
      ]);
      if (ur.ok) {
        const d = await ur.json();
        S.stats.github.repos = d.public_repos; S.stats.github.followers = d.followers;
        $("#ghRepos").textContent = d.public_repos; $("#ghFollowers").textContent = d.followers;
        const live = $("#ghLive"); live.textContent = t("LIVE"); live.classList.add("is-live");
      }
      if (rr.ok) {
        const repos = (await rr.json()).filter((r) => !r.fork).slice(0, 3);
        $("#ghRecent").innerHTML = repos.map((r) => `<li><a href="${esc(r.html_url)}" target="_blank" rel="noopener">${esc(r.name)}</a><span>${esc(r.language || "")}</span></li>`).join("");
      }
    } catch { /* offline / rate-limited: keep cached values */ }
  }

  const typeLabel = { lab: "Purple Team Lab", tool: "Security Tool", disclosure: "Disclosure", writeup: "CTF Write-Up" };
  const typePlural = { lab: "Purple Team Labs", tool: "Tools", disclosure: "Disclosures", writeup: "CTF Write-Ups" };
  function renderProjects() {
    const types = [...new Set([...S.projects.map((p) => p.type), ...(S.ctf ? ["writeup"] : [])])];
    $("#filters").innerHTML = `<button class="filter is-active" data-filter="all" role="tab" aria-selected="true">${t("All")}</button>` +
      (types.length > 1 ? types.map((t) => `<button class="filter" data-filter="${t}" role="tab" aria-selected="false">${tr(typePlural[t] || t)}</button>`).join("") : "");
    $("#filters").hidden = types.length < 2;
    $("#projectsGrid").innerHTML = S.projects.map((p, i) => {
      const read = p.body ? `<button class="project__open" data-read="${esc(p.id)}">${p.type === "writeup" ? t("read write-up") : t("case study")} ${ICON.arrow}</button>` : "";
      const src = p.url && p.url !== "#" ? `<a class="project__open" href="${esc(p.url)}" target="_blank" rel="noopener">${t("source")} ${ICON.ext}</a>` : "";
      const left = p.severity ? `<span class="sev sev--${p.severity}">${p.severity.toUpperCase()}</span>` : `<span>${esc(p.meta || "")}</span>`;
      return `
      <article class="card project reveal" data-type="${p.type}" style="--d:${(i % 3) * .08}s">
        <span class="project__type">${ICON[p.type] || ICON.tool} ${t(typeLabel[p.type] || p.type)}</span>
        <h3>${esc(p.title)}</h3>
        <p>${esc(p.summary)}</p>
        <ul class="tags">${p.tags.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>
        <div class="project__foot">${left}<span class="project__actions">${read}${src}</span></div>
      </article>`;
    }).join("");
  }

  function renderContact() {
    if (S.pgp) $("#pgpFp").textContent = S.pgp.fingerprint;
    else {
      $$("[data-action='copy-pgp']").forEach((b) => (b.hidden = true));
      $("#pgpFp").parentElement.hidden = true;
      $(".contact__lede").textContent = t("Open to collaboration, internships and security research conversations — reach out directly.");
    }
    const m = $("#mailLink"); m.textContent = S.email; m.href = `mailto:${S.email}`;
    $("#socials").innerHTML = S.socials.map((s) => `<a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.label)} ↗</a>`).join("");
    $("#year").textContent = new Date().getFullYear();
    $$(".mod-key").forEach((k) => (k.textContent = isMac ? "⌘" : "Ctrl"));
  }

  /* ---------------- Filters ---------------- */
  function initFilters() {
    $("#filters").addEventListener("click", (e) => {
      const b = e.target.closest(".filter"); if (!b) return;
      $$(".filter").forEach((f) => { const on = f === b; f.classList.toggle("is-active", on); f.setAttribute("aria-selected", on); });
      const f = b.dataset.filter;
      $$(".project").forEach((p) => {
        const show = f === "all" || p.dataset.type === f;
        p.classList.toggle("is-hidden", !show);
        if (show) { p.classList.remove("is-in"); requestAnimationFrame(() => requestAnimationFrame(() => p.classList.add("is-in"))); }
      });
    });
  }

  /* ---------------- Reveal, counters, split ---------------- */
  function splitName() {
    $$("[data-split]").forEach((h, k) => {
      h.innerHTML = [...h.textContent].map((c, i) => `<span class="ch" style="transition-delay:${0.2 + k * 0.25 + i * 0.05}s">${esc(c)}</span>`).join("");
    });
    $$("[data-words]").forEach(splitWords);
  }
  function countUp(el) {
    const end = +el.dataset.count; const dur = 1600; const t0 = performance.now();
    const step = (t) => { const p = clamp((t - t0) / dur, 0, 1); el.textContent = Math.round(end * (1 - Math.pow(1 - p, 3))).toLocaleString("en-US"); if (p < 1) requestAnimationFrame(step); };
    reduceMotion ? (el.textContent = end.toLocaleString("en-US")) : requestAnimationFrame(step);
  }
  let io;
  const observeReveal = (el) => { if (io) io.observe(el); else el.classList.add("is-in"); };
  function showEl(el) {
    if (el.classList.contains("is-in")) return;
    el.classList.add("is-in");
    $$("[data-count]", el).forEach(countUp);
    $$("[data-w]", el).forEach((b) => (b.style.width = b.dataset.w + "%"));
    if (io) io.unobserve(el);
  }
  function initReveal() {
    if (!("IntersectionObserver" in window)) { document.documentElement.classList.add("no-io"); io = null; return; }
    io = new IntersectionObserver((entries) => entries.forEach((e) => { if (e.isIntersecting) showEl(e.target); }),
      { threshold: 0, rootMargin: "0px 0px -6% 0px" });
    $$(".reveal, [data-words]").forEach((el) => io.observe(el));
    // safety net: anything above the fold or already scrolled past is shown, whatever the observer does
    const sweep = () => $$(".reveal:not(.is-in), [data-words]:not(.is-in)").forEach((el) => { if (el.getBoundingClientRect().top < innerHeight * 0.96) showEl(el); });
    let pending = false;
    addEventListener("scroll", () => { if (!pending) { pending = true; setTimeout(() => { pending = false; sweep(); }, 250); } }, { passive: true });
    setTimeout(sweep, 1200);
  }

  /* ---------------- Scrollytelling depth ---------------- */
  const scenes = $$(".scene");
  const parallax = $$("[data-speed]");
  const nav = $("#nav");
  const navLinks = $$(".nav__links a");
  let ticking = false;
  function onScroll() {
    if (ticking) return; ticking = true;
    requestAnimationFrame(() => {
      ticking = false;
      if (document.body.classList.contains("mode-terminal")) return;
      const vh = innerHeight, y = scrollY;
      nav.classList.toggle("is-scrolled", y > 20);
      let current = "";
      scenes.forEach((sc) => {
        const r = sc.getBoundingClientRect();
        if (r.top < vh * 0.45 && r.bottom > vh * 0.45) current = sc.id;
      });
      navLinks.forEach((a) => a.classList.toggle("is-current", a.getAttribute("href") === "#" + current));
      if (!reduceMotion) parallax.forEach((el) => (el.style.transform = `translate3d(0,${(y * +el.dataset.speed).toFixed(1)}px,0)`));
    });
  }

  /* ---------------- Weighted smooth scroll (Lenis) ---------------- */
  const scroller = (() => {
    let lenis = null, raf = null;
    const usable = () => window.Lenis && !reduceMotion && finePointer && store.get("perf") !== "lite";
    function tick(t) { lenis.raf(t); raf = requestAnimationFrame(tick); }
    function enable() {
      if (lenis || !usable()) return;
      lenis = new Lenis({ lerp: 0.075, wheelMultiplier: 0.95, smoothWheel: true });
      raf = requestAnimationFrame(tick);
    }
    function disable() { if (!lenis) return; cancelAnimationFrame(raf); lenis.destroy(); lenis = null; }
    return {
      enable, disable,
      start() { lenis?.start(); }, stop() { lenis?.stop(); },
      to(target, opts = {}) {
        if (lenis) lenis.scrollTo(target, { duration: 1.6, easing: (x) => 1 - Math.pow(1 - x, 4), ...opts });
        else (typeof target === "number" ? scrollTo({ top: target, behavior: opts.immediate || reduceMotion ? "auto" : "smooth" }) : target.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" }));
      },
    };
  })();

  /* ---------------- Word splitting for mask reveals ---------------- */
  const splitOriginals = new Map();
  function splitWords(root) {
    if (!splitOriginals.has(root)) splitOriginals.set(root, root.innerHTML);
    let i = 0;
    const walk = (node) => {
      [...node.childNodes].forEach((n) => {
        if (n.nodeType === 3) {
          const frag = document.createDocumentFragment();
          n.textContent.split(/(\s+)/).forEach((part) => {
            if (!part) return;
            if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(" ")); return; }
            const w = document.createElement("span"); w.className = "w";
            const wi = document.createElement("span"); wi.className = "wi"; wi.style.setProperty("--i", i++); wi.textContent = part;
            w.appendChild(wi); frag.appendChild(w);
          });
          n.replaceWith(frag);
        } else if (n.nodeType === 1 && !n.classList.contains("w")) walk(n);
      });
    };
    walk(root);
  }

  /* ---------------- Ambient layer + weighted scroll ----------------
     A single fixed radial glow eases toward the cursor (transform only, so it is
     composited — no repaint). The loop sleeps as soon as the glow settles.
     Lenis gives the page an inertia-based wheel scroll. Both turn off in lite mode,
     with reduced motion, in terminal mode, and while an overlay is open. */
  const fog = (() => {
    const glow = $(".glow");
    let tx = innerWidth * 0.65, ty = innerHeight * 0.3, gx = tx, gy = ty, running = false, paused = 0, lite = false;
    function loop() {
      gx += (tx - gx) * 0.06; gy += (ty - gy) * 0.06;
      glow.style.transform = `translate3d(${gx.toFixed(1)}px,${gy.toFixed(1)}px,0)`;
      if (!lite && !paused && Math.abs(tx - gx) + Math.abs(ty - gy) > 0.5) requestAnimationFrame(loop); else running = false;
    }
    const wake = () => { if (!running && !lite && !paused && !reduceMotion) { running = true; requestAnimationFrame(loop); } };
    if (finePointer) addEventListener("pointermove", (e) => { tx = e.clientX; ty = e.clientY; wake(); }, { passive: true });
    glow.style.transform = `translate3d(${gx}px,${gy}px,0)`;
    const weak = (navigator.hardwareConcurrency || 8) <= 2 || (navigator.deviceMemory || 8) <= 2 || navigator.connection?.saveData;
    if (store.get("perf") === "lite" || weak) { lite = true; document.body.classList.add("perf-lite"); }
    function enableLite(auto) { lite = true; document.body.classList.add("perf-lite"); scroller.disable(); if (!auto) store.set("perf", "lite"); }
    function disableLite() { lite = false; store.set("perf", ""); document.body.classList.remove("perf-lite"); scroller.enable(); }
    return {
      start() { scroller.start(); }, stop() { scroller.stop(); },
      pause() { paused++; scroller.stop(); }, resume() { paused = Math.max(0, paused - 1); if (!paused) scroller.start(); },
      get lite() { return lite; }, enableLite, disableLite,
    };
  })();

  /* ---------------- Cursor + card spotlight ---------------- */
  function initCursor() {
    if (!finePointer) return;
    const ring = $(".cursor-ring"), dot = $(".cursor-dot");
    let x = innerWidth / 2, y = innerHeight / 2, rx = x, ry = y, active = false;
    addEventListener("pointermove", (e) => {
      if (e.pointerType !== "mouse") return;
      x = e.clientX; y = e.clientY;
      if (!active) { active = true; document.body.classList.add("has-cursor"); }
      wake();
      dot.style.transform = `translate3d(${x}px,${y}px,0)`;
    }, { passive: true });
    document.addEventListener("mouseleave", () => document.body.classList.remove("has-cursor"));
    document.addEventListener("mouseenter", () => active && document.body.classList.add("has-cursor"));
    let looping = false;
    function loop() {
      rx += (x - rx) * 0.18; ry += (y - ry) * 0.18;
      ring.style.transform = `translate3d(${rx}px,${ry}px,0)`;
      if (Math.abs(x - rx) + Math.abs(y - ry) > 0.3) requestAnimationFrame(loop); else looping = false;
    }
    const wake = () => { if (!looping) { looping = true; requestAnimationFrame(loop); } };
    document.addEventListener("pointerover", (e) => ring.classList.toggle("is-hover", !!e.target.closest("a, button, .card, input, textarea, [role=option]")));
  }
  let spotPending = null;
  document.addEventListener("pointermove", (e) => {
    if (spotPending) { spotPending = e; return; }
    spotPending = e;
    requestAnimationFrame(() => {
      const ev = spotPending; spotPending = null;
      const c = ev.target.closest?.(".card"); if (!c) return;
      const r = c.getBoundingClientRect();
      c.style.setProperty("--mx", `${ev.clientX - r.left}px`); c.style.setProperty("--my", `${ev.clientY - r.top}px`);
    });
  }, { passive: true });

  /* ---------------- Ambient sound (generated, no file) ---------------- */
  const sound = (() => {
    let ctx, master, on = false;
    function build() {
      ctx = new (window.AudioContext || window.webkitAudioContext)();
      master = ctx.createGain(); master.gain.value = 0; master.connect(ctx.destination);
      const lp = ctx.createBiquadFilter(); lp.type = "lowpass"; lp.frequency.value = 420; lp.connect(master);
      [55, 55.6, 82.4, 110.3].forEach((f, i) => {
        const o = ctx.createOscillator(); o.type = i < 2 ? "sawtooth" : "sine"; o.frequency.value = f;
        const g = ctx.createGain(); g.gain.value = i < 2 ? 0.05 : 0.03; o.connect(g).connect(lp); o.start();
      });
      // wind: filtered noise with slow LFO
      const buf = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate); const d = buf.getChannelData(0);
      for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
      const n = ctx.createBufferSource(); n.buffer = buf; n.loop = true;
      const bp = ctx.createBiquadFilter(); bp.type = "bandpass"; bp.frequency.value = 600; bp.Q.value = 0.7;
      const ng = ctx.createGain(); ng.gain.value = 0.05;
      const lfo = ctx.createOscillator(); lfo.frequency.value = 0.07; const lg = ctx.createGain(); lg.gain.value = 350;
      lfo.connect(lg).connect(bp.frequency); lfo.start();
      n.connect(bp).connect(ng).connect(master); n.start();
    }
    function toggle() {
      if (!ctx) build();
      on = !on;
      if (on) ctx.resume();
      master.gain.cancelScheduledValues(ctx.currentTime);
      master.gain.linearRampToValueAtTime(on ? 0.5 : 0, ctx.currentTime + 1.2);
      $("#soundBtn").setAttribute("aria-pressed", on);
      toast(on ? t("Ambient sound on") : t("Ambient sound muted"));
    }
    return { toggle };
  })();
  $("#soundBtn").addEventListener("click", sound.toggle);

  /* ---------------- Mode switch ---------------- */
  let mode = "visual";
  function setMode(m, { silent = false } = {}) {
    mode = m;
    const term = m === "terminal";
    document.body.classList.toggle("mode-terminal", term);
    document.body.classList.toggle("mode-visual", !term);
    $("#visual").hidden = term;
    $("#terminal").hidden = !term;
    $$(".mode-switch__btn").forEach((b) => { const on = b.dataset.mode === m; b.classList.toggle("is-active", on); b.setAttribute("aria-pressed", on); });
    store.set("mode", m);
    if (term) { fog.stop(); terminal.boot(); scrollTo(0, 0); if (finePointer) $("#termIn").focus(); }
    else { fog.start(); onScroll(); if (!silent) scroller.to(0, { immediate: true }); }
  }
  document.addEventListener("click", (e) => { const b = e.target.closest("[data-mode]"); if (b) setMode(b.dataset.mode); });

  /* ---------------- Terminal ---------------- */
  const terminal = (() => {
    const out = $("#termOut"), inp = $("#termIn");
    const hist = []; let hi = 0, booted = false;
    const writeups = S.projects.filter((p) => p.type === "writeup");
    const L = (html = "") => { const p = document.createElement("p"); p.className = "t-line"; p.innerHTML = html; out.appendChild(p); };
    const cmdBtn = (c, label = c) => `<button class="t-link" data-cmd="${esc(c)}" translate="no">${esc(label)}</button>`;
    const strip = (s) => s.replace(/<[^>]+>/g, "").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&");
    const pad = (s, n) => String(s).padEnd(n, " ");

    const cmds = {
      help() {
        L(`<span class="t-h">${t("AVAILABLE COMMANDS")}</span>`);
        [["whoami", "who I am, in one screen"], ["ls projects", "list labs & projects"], ["ls writeups", "list CTF write-ups (live from GitHub)"], ["cat <id>", "read a project case study"], ["cat certs.log", "certifications"],
          ["stats", "TryHackMe · HTB · GitHub"], ["skills", "tooling & languages"], ["contact", "how to reach me"], ...(S.pgp ? [["pgp", "print & copy PGP public key"]] : []), ["cv", "download PDF CV"],
          ["visual", "return to visual mode"], ["clear", "clear the screen"]]
          .forEach(([c, d]) => L(`  ${cmdBtn(c.replace(" <id>", ""), pad(c, 16))}<span class="t-m">${esc(t(d))}</span>`));
        L(`<span class="t-m">  ${t("tip: Tab autocompletes, ↑/↓ browse history.")}</span>`);
      },
      whoami() {
        L(`<span class="t-h">${esc(S.fullName.toUpperCase())}</span> <span class="t-m">— ${esc(S.role)}</span>`);
        L(`<span class="t-m">${t("location:")}</span> ${esc(S.location)}`);
        if (S.education) L(`<span class="t-m">${t("education:")}</span> ${esc(S.education.degree)} — <span translate="no">${esc(S.education.school)}</span> (${esc(S.education.status)})`);
        L(`<span class="t-m">${t("focus:")}</span>    ${S.domains.map(esc).join(" · ")}`);
        L(""); S.bio.forEach((b) => L(esc(b)));
        L(""); L(`${t("next →")} ${cmdBtn("ls projects")}  ${cmdBtn("cat certs.log")}  ${cmdBtn("contact")}`);
      },
      ls(args) {
        const target = (args[0] || "").replace(/\/$/, "");
        if (target && !["projects", "writeups"].includes(target)) return L(`<span class="t-c">ls: cannot access '${esc(args[0])}': No such file or directory</span>`);
        const ctf = window.CTF ? window.CTF.list() : [];
        if (target !== "writeups") {
          L(`<span class="t-m"># projects — total ${S.projects.length}</span>`);
          S.projects.forEach((p) => L(`<span class="t-m">${pad(p.type, 11)}</span> ${cmdBtn("cat " + p.id, pad(p.id, 22))} ${esc(p.title)}`));
        }
        if (target !== "projects") {
          if (!ctf.length) return L(`<span class="t-m"># writeups — ${t("still loading from GitHub, try again in a second")}</span>`);
          L(`<span class="t-m"># writeups — total ${ctf.length} · source: github.com/${esc(S.ctf.repo)}</span>`);
          ctf.forEach((w) => L(`<span class="t-m">${pad(w.os, 11)}</span> ${cmdBtn("cat " + w.slug, pad(w.slug, 22))} ${esc(w.room)} <span class="t-m">· ${esc(w.platform)} · ${esc(w.difficulty)} · ${w.vectors.map(esc).join(", ")}</span>`));
        }
      },
      cat(args) {
        const a = (args[0] || "").replace(/^projects\//, "");
        if (!a) return L('<span class="t-c">cat: missing operand</span> — try ' + cmdBtn("cat certs.log"));
        if (a === "certs.log") {
          L('<span class="t-m"># certs.log — verified credentials</span>');
          S.certs.forEach((c) => L(`<span class="t-ok">[ OK ]</span> <span class="t-m">${pad(c.date, 9)}</span> ${esc(c.name)} <span class="t-m">— ${esc(c.issuer)}</span> <a href="${esc(c.verify)}" target="_blank" rel="noopener">verify</a>`));
          return;
        }
        const p = S.projects.find((x) => x.id === a);
        if (!p && window.CTF?.get(a)) return window.CTF.termCat(a, L, out);
        if (!p) return L(`<span class="t-c">cat: ${esc(a)}: No such file</span> — run ${cmdBtn("ls projects")}`);
        L(`<span class="t-h">${esc(p.title)}</span>  <span class="t-m">[${p.type}] ${esc(p.meta || "")}</span>`);
        L(esc(p.summary)); L(`<span class="t-m">tags:</span> ${p.tags.map(esc).join(", ")}`);
        if (p.body) {
          L(""); p.body.forEach((b) => {
            if (b.t === "h2") L(`<span class="t-c">## ${esc(b.v)}</span>`);
            else if (b.t === "code") L(`<span class="t-m">${esc(b.v)}</span>`);
            else if (b.t === "ul") b.v.forEach((i) => L(" • " + esc(i)));
            else L(esc(strip(b.v)));
          });
          L(""); L(`<button class="t-link" data-read="${esc(p.id)}">${t("open in reader mode ↗")}</button>`);
        } else if (p.url && p.url !== "#") L(`<a href="${esc(p.url)}" target="_blank" rel="noopener">${esc(p.url)}</a>`);
      },
      stats() {
        const { tryhackme: t, hackthebox: h, github: g } = S.stats;
        const bar = (v) => "█".repeat(Math.round(v / 5)).padEnd(20, "░");
        const rows = (r) => r.map(([k, v]) => `${esc(k)}: ${esc(v)}`).join(" · ");
        L(`<span class="t-h">TryHackMe</span>   @${esc(t.user)} · ${esc(t.big)} · ${rows(t.rows)}`);
        L(`<span class="t-h">HackTheBox</span>  @${esc(h.user)} · ${esc(h.big)} · ${rows(h.rows)}`);
        L(`<span class="t-c">${bar(h.progress)}</span> <span class="t-m">${esc(h.progressLabel)}</span>`);
        L(`<span class="t-h">GitHub</span>      @${esc(S.githubUser)} · ${g.repos || "?"} public repos · ${g.followers || "?"} followers`);
      },
      skills() { Object.entries(S.skills).forEach(([k, v]) => L(`<span class="t-m">${pad(k, 11)}</span> ${v.map(esc).join(", ")}`)); },
      contact() {
        L(`<span class="t-m">email:</span> <a href="mailto:${esc(S.email)}">${esc(S.email)}</a>`);
        S.socials.forEach((s) => L(`<span class="t-m">${pad(s.label.toLowerCase() + ":", 11)}</span><a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.url)}</a>`));
        if (S.pgp) L(`<span class="t-m">pgp:</span>   ${esc(S.pgp.fingerprint)}  ${cmdBtn("pgp", "[copy key]")}`);
      },
      pgp() { if (!S.pgp) return L('<span class="t-m">no PGP key published yet — use</span> ' + cmdBtn("contact")); L(`<span class="t-m">${esc(S.pgp.key)}</span>`); copyPGP(); L('<span class="t-ok">✓ copied to clipboard</span>'); },
      cv() { downloadCV(); L('<span class="t-ok">✓ downloading Yusuf-Serhat-Tumturk-CV.pdf</span>'); },
      clear() { out.innerHTML = ""; },
      visual() { setMode("visual"); },
      exit() { setMode("visual"); },
      history() { hist.forEach((h, i) => L(`<span class="t-m">${String(i + 1).padStart(4)}</span>  ${esc(h)}`)); },
      sudo() { L('<span class="t-c">guest is not in the sudoers file. This incident will be reported.</span> 😉'); },
      date() { L(esc(new Date().toString())); },
      lang(args) { const l = (args[0] || "").toLowerCase(); if (l === "en" || l === "tr") I18N.set(l); else L(`<span class="t-m">usage: lang en | lang tr</span>`); },
      echo(args) { L(esc(args.join(" "))); },
      banner,
    };
    const aliases = { about: "whoami", projects: "ls", certs: "cat certs.log", "?": "help", resume: "cv", email: "contact", read: "cat", open: "cat" };

    function banner() {
      L(`<span class="t-c">  ____  _____ ____  _   _    _  _____</span>
<span class="t-c"> / ___|| ____|  _ \\| | | |  / \\|_   _|</span>
<span class="t-c"> \\___ \\|  _| | |_) | |_| | / _ \\ | |</span>
<span class="t-c">  ___) | |___|  _ <|  _  |/ ___ \\| |</span>
<span class="t-c"> |____/|_____|_| \\_\\_| |_/_/   \\_\\_|</span>`);
      L(`<span class="t-m">${esc(S.role)} — ${t("fast terminal / CV mode")}</span>`);
      L(`${t("Type")} ${cmdBtn("help")} ${t("or click a command below.")} ${cmdBtn("visual", t("[back to visual]"))}`);
      L("");
    }

    function run(raw, echo = true) {
      const line = raw.trim();
      if (echo) L(`<span translate="no"><span class="t-user">guest@serhat</span>:<span class="t-path">~</span>$ <span class="t-cmd">${esc(line)}</span></span>`);
      if (!line) return;
      hist.push(line); hi = hist.length;
      let expanded = line;
      const first = line.split(/\s+/)[0].toLowerCase();
      if (aliases[line.toLowerCase()]) expanded = aliases[line.toLowerCase()];
      else if (aliases[first]) expanded = aliases[first] + line.slice(first.length);
      const [c, ...args] = expanded.split(/\s+/);
      const fn = cmds[c.toLowerCase()];
      if (fn) fn(args); else L(`<span class="t-c">${t("command not found:")} ${esc(c)}</span> — ${t("type")} ${cmdBtn("help")}`);
      out.scrollTop = out.scrollHeight;
    }

    const completions = () => [...Object.keys(cmds), "ls projects", "ls writeups", "cat certs.log", ...S.projects.map((p) => "cat " + p.id), ...(window.CTF ? window.CTF.list().map((w) => "cat " + w.slug) : [])];
    inp.addEventListener("keydown", (e) => {
      if (e.key === "ArrowUp") { e.preventDefault(); if (hi > 0) inp.value = hist[--hi]; }
      else if (e.key === "ArrowDown") { e.preventDefault(); hi = Math.min(hist.length, hi + 1); inp.value = hist[hi] || ""; }
      else if (e.key === "Tab") {
        e.preventDefault(); const v = inp.value; if (!v) return;
        const m = completions().filter((c) => c.startsWith(v));
        if (m.length === 1) inp.value = m[0] + " ";
        else if (m.length > 1) { L(`<span class="t-m">${m.map(esc).join("   ")}</span>`); out.scrollTop = out.scrollHeight; }
      } else if (e.key === "l" && e.ctrlKey) { e.preventDefault(); cmds.clear(); }
    });
    $("#termForm").addEventListener("submit", (e) => { e.preventDefault(); run(inp.value); inp.value = ""; });
    out.addEventListener("click", (e) => { const b = e.target.closest("[data-cmd]"); if (b) { run(b.dataset.cmd); if (finePointer) inp.focus(); } });
    $("#termChips").innerHTML = ["whoami", "ls projects", "ls writeups", "cat certs.log", "stats", "skills", "contact", "cv", "clear"].map((c) => `<button data-cmd="${c}">${c}</button>`).join("");
    $("#termChips").addEventListener("click", (e) => { const b = e.target.closest("[data-cmd]"); if (b) run(b.dataset.cmd); });
    $("#terminal").addEventListener("click", (e) => { if (finePointer && !e.target.closest("a, button, input") && !getSelection().toString()) inp.focus(); });

    return {
      boot() { if (booted) return; booted = true; banner(); run("whoami"); },
      run,
    };
  })();

  /* ---------------- Reader mode ---------------- */
  const reader = (() => {
    const el = $("#reader"), content = $("#readerContent"), bar = $("#readerBar");
    let lastFocus;
    function open(id) {
      const p = S.projects.find((x) => x.id === id && x.body); if (!p) return;
      show({
        crumb: `~/${p.type === "writeup" ? "writeups" : "labs"}/${p.id}.md`,
        html: `
        <h1 id="readerTitle">${esc(p.title)}</h1>
        <div class="reader__meta"><span>${esc(p.date || "")}</span><span>${esc(p.difficulty || "")}</span><span>${esc(p.meta)}</span>${p.tags.map((t) => `<span>${esc(t)}</span>`).join("")}</div>
        ${p.body.map((b) => {
          if (b.t === "h2") return `<h2>${esc(b.v)}</h2>`;
          if (b.t === "p") return `<p>${b.v}</p>`; // trusted inline HTML from data.js
          if (b.t === "callout") return `<div class="callout">${esc(b.v)}</div>`;
          if (b.t === "ul") return `<ul>${b.v.map((i) => `<li>${esc(i)}</li>`).join("")}</ul>`;
          if (b.t === "code") return `<div class="codeblock"><div class="codeblock__bar"><span>${esc(b.lang)}</span><button class="copy-btn">${ICON.copy}<span>${t("copy")}</span></button></div><pre class="language-${esc(b.lang)}"><code class="language-${esc(b.lang)}">${esc(b.v)}</code></pre></div>`;
          return "";
        }).join("")}`,
      });
    }
    function show({ crumb, html, onReady }) {
      lastFocus = document.activeElement;
      $("#readerCrumb").textContent = crumb;
      content.innerHTML = html;
      if (el.hidden) fog.pause();
      el.hidden = false; el.scrollTop = 0; bar.style.width = "0";
      document.body.style.overflow = "hidden";
      if (window.Prism) Prism.highlightAllUnder(content);
      onReady?.(content, el);
      $("#readerClose").focus({ preventScroll: true });
    }
    function close() { if (el.hidden) return; el.hidden = true; fog.resume(); document.body.style.overflow = ""; el.dispatchEvent(new Event("reader:close")); lastFocus?.focus?.(); }
    el.addEventListener("scroll", () => { const m = el.scrollHeight - el.clientHeight; bar.style.width = (m > 0 ? (el.scrollTop / m) * 100 : 100) + "%"; });
    el.addEventListener("click", async (e) => {
      if (e.target === el) return close();
      const b = e.target.closest(".copy-btn"); if (!b) return;
      const code = b.closest(".codeblock").querySelector("code").textContent;
      if (await copy(code)) { b.classList.add("is-done"); b.lastChild.textContent = t("copied"); setTimeout(() => { b.classList.remove("is-done"); b.lastChild.textContent = t("copy"); }, 1600); }
    });
    $("#readerClose").addEventListener("click", close);
    return { open, show, close, get isOpen() { return !el.hidden; } };
  })();
  document.addEventListener("click", (e) => { const b = e.target.closest("[data-read]"); if (b) reader.open(b.dataset.read); });

  /* ---------------- Command palette ---------------- */
  const palette = (() => {
    const el = $("#palette"), inp = $("#paletteIn"), list = $("#paletteList");
    let items = [], filtered = [], idx = 0, lastFocus;
    const go = (id) => () => { if (mode !== "visual") setMode("visual", { silent: true }); requestAnimationFrame(() => scroller.to(document.getElementById(id))); };
    function build() {
      items = [
        { g: t("Navigate"), label: t("Home"), icon: ICON.hash, run: go("hero"), hint: "#hero" },
        { g: t("Navigate"), label: t("I — Doctrine"), icon: ICON.hash, run: go("about"), hint: "#about" },
        { g: t("Navigate"), label: t("II — Credentials"), icon: ICON.hash, run: go("stats"), hint: "#stats" },
        { g: t("Navigate"), label: t("III — Field Logs"), icon: ICON.hash, run: go("projects"), hint: "#projects" },
        { g: t("Navigate"), label: t("IV — Secure Channel"), icon: ICON.hash, run: go("contact"), hint: "#contact" },
        ...S.projects.filter((p) => p.body).map((p) => ({ g: t("Case studies"), label: p.title, icon: ICON.writeup, run: () => reader.open(p.id), hint: p.meta })),
        ...(window.CTF ? window.CTF.list().map((w) => ({ g: t("CTF write-ups"), label: `${w.room} — ${w.platform}`, icon: ICON.writeup, run: () => window.CTF.open(w.slug), hint: w.difficulty })) : []),
        ...(S.pgp ? [{ g: t("Actions"), label: t("Copy PGP public key"), icon: ICON.key, run: copyPGP }] : []),
        { g: t("Actions"), label: t("Download PDF CV"), icon: ICON.down, run: downloadCV },
        { g: t("Actions"), label: t("Copy email address"), icon: ICON.mail, run: async () => toast((await copy(S.email)) ? t("Email copied") : t("Copy failed"), false) },
        { g: t("Actions"), label: mode === "visual" ? t("Switch to Terminal mode") : t("Switch to Visual mode"), icon: mode === "visual" ? ICON.term : ICON.eye, run: () => setMode(mode === "visual" ? "terminal" : "visual") },
        { g: t("Actions"), label: I18N.lang === "tr" ? "Switch to English" : "Türkçe'ye geç", icon: ICON.eye, run: () => I18N.set(I18N.lang === "tr" ? "en" : "tr"), hint: "EN / TR" },
        { g: t("Actions"), label: t("Toggle ambient sound"), icon: ICON.sound, run: sound.toggle },
        { g: t("Actions"), label: fog.lite ? t("Turn background effects on") : t("Turn background effects off (lite mode)"), icon: ICON.eye, run: () => { fog.lite ? fog.disableLite() : fog.enableLite(); toast(fog.lite ? t("Lite mode on — background effects off") : t("Background effects on")); } },
      ];
    }
    function render() {
      const q = inp.value.trim().toLowerCase();
      filtered = items.filter((i) => (i.label + " " + i.g).toLowerCase().includes(q));
      idx = clamp(idx, 0, Math.max(0, filtered.length - 1));
      if (!filtered.length) { list.innerHTML = `<li class="palette__empty">${t("no results for")} “${esc(q)}”</li>`; return; }
      let g = "", html = "";
      filtered.forEach((it, i) => {
        if (it.g !== g) { g = it.g; html += `<li class="palette__group" role="presentation">${esc(g)}</li>`; }
        html += `<li class="palette__item${i === idx ? " is-active" : ""}" role="option" aria-selected="${i === idx}" data-i="${i}">${it.icon}<span>${esc(it.label)}</span>${it.hint ? `<small>${esc(it.hint)}</small>` : ""}</li>`;
      });
      list.innerHTML = html;
      list.querySelector(".is-active")?.scrollIntoView({ block: "nearest" });
    }
    function open() { lastFocus = document.activeElement; build(); inp.value = ""; idx = 0; render(); if (el.hidden) fog.pause(); el.hidden = false; inp.focus(); }
    function close(restore = true) { if (el.hidden) return; el.hidden = true; fog.resume(); if (restore) lastFocus?.focus?.(); }
    function exec(i) { const it = filtered[i]; if (!it) return; close(false); it.run(); }
    inp.addEventListener("input", () => { idx = 0; render(); });
    inp.addEventListener("keydown", (e) => {
      if (e.key === "ArrowDown") { e.preventDefault(); idx = (idx + 1) % filtered.length; render(); }
      else if (e.key === "ArrowUp") { e.preventDefault(); idx = (idx - 1 + filtered.length) % filtered.length; render(); }
      else if (e.key === "Enter") { e.preventDefault(); exec(idx); }
    });
    list.addEventListener("click", (e) => { const li = e.target.closest("[data-i]"); if (li) exec(+li.dataset.i); });
    list.addEventListener("mousemove", (e) => { const li = e.target.closest("[data-i]"); if (li && +li.dataset.i !== idx) { idx = +li.dataset.i; $$(".palette__item", list).forEach((n) => n.classList.toggle("is-active", +n.dataset.i === idx)); } });
    el.addEventListener("click", (e) => { if (e.target === el) close(); });
    return { open, close, get isOpen() { return !el.hidden; } };
  })();
  $("#paletteBtn").addEventListener("click", palette.open);
  document.addEventListener("click", (e) => { const b = e.target.closest("[data-lang]"); if (b) I18N.set(b.dataset.lang); });

  document.addEventListener("keydown", (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") { e.preventDefault(); palette.isOpen ? palette.close() : palette.open(); }
    else if (e.key === "Escape") { if (palette.isOpen) palette.close(); else if (reader.isOpen) reader.close(); }
  });

  /* ---------------- Smooth anchor nav ---------------- */
  document.addEventListener("click", (e) => {
    const a = e.target.closest("a[data-nav]"); if (!a) return;
    const t = document.querySelector(a.getAttribute("href")); if (!t) return;
    e.preventDefault(); scroller.to(t);
    history.replaceState(null, "", a.getAttribute("href"));
  });

  /* ---------------- Contact form (no backend: opens mail client) ---------------- */
  $("#contactForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const f = e.currentTarget; let ok = true;
    $$(".field", f).forEach((fd) => { const i = fd.querySelector("input, textarea"); const bad = !i.checkValidity() || !i.value.trim(); fd.classList.toggle("has-error", bad); if (bad) ok = false; });
    if (!ok) return toast(t("Please fill in every field with a valid email"), true);
    const d = Object.fromEntries(new FormData(f));
    const body = `${d.message}\n\n— ${d.name} <${d.email}>`;
    location.href = `mailto:${S.email}?subject=${encodeURIComponent("Portfolio contact — " + d.name)}&body=${encodeURIComponent(body)}`;
    toast(t("Opening your mail client…")); f.reset();
  });
  $$("[data-action='copy-pgp']").forEach((b) => b.addEventListener("click", copyPGP));

  /* ---------------- Machine-translation safety ----------------
     Browser translators (Chrome/Google, Edge, Firefox, Safari) translate each text
     node on its own. Word-split headings would be translated word by word and lose
     their meaning, so as soon as a translation is detected the headings are put back
     together as whole sentences. Technical tokens (commands, box names, tool names,
     IDs, official certificate titles, code) are marked translate="no". */
  const NO_TRANSLATE = [
    "code", "pre", "kbd", ".codeblock", ".tags", ".ctf__title", ".wr-head h1", ".project h3", ".cert h4", ".cert__badge", ".cert__meta",
    ".stat__big", ".stat__rows dd", ".stat__link", ".repo-list", ".apath", ".ctf__os span", ".ctf__platform", ".diff", ".wr-flag",
    ".t-cmd", ".t-link", ".t-user", ".t-path", "[data-cmd]", ".reader__meta", ".wr-src a", ".contact__meta dd", ".socials", ".brand",
  ].join(",");
  function protect(rootEl) {
    if (rootEl.nodeType !== 1) return;
    if (rootEl.matches(NO_TRANSLATE)) rootEl.setAttribute("translate", "no");
    rootEl.querySelectorAll(NO_TRANSLATE).forEach((el) => el.setAttribute("translate", "no"));
  }
  protect(document.body);
  new MutationObserver((muts) => muts.forEach((m) => m.addedNodes.forEach(protect))).observe(document.body, { childList: true, subtree: true });

  let translated = false;
  function unsplitForTranslation() {
    if (translated) return;
    translated = true;
    document.documentElement.classList.add("is-translated");
    splitOriginals.forEach((html, el) => { el.innerHTML = html; el.classList.add("is-in"); });
  }
  const looksTranslated = () => {
    const h = document.documentElement;
    return /translated-(ltr|rtl)/.test(h.className) || (h.lang && h.lang !== I18N.lang) || !!document.querySelector("font[style*='vertical-align'], [_msttexthash]");
  };
  new MutationObserver(() => { if (looksTranslated()) unsplitForTranslation(); })
    .observe(document.documentElement, { attributes: true, attributeFilter: ["class", "lang"] });
  new MutationObserver((muts, obs) => {
    if (muts.some((m) => [...m.addedNodes].some((n) => n.nodeName === "FONT")) || document.querySelector("[_msttexthash]")) { unsplitForTranslation(); obs.disconnect(); }
  }).observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ["_msttexthash"] });

  /* ---------------- Public API for add-on modules (ctf.js) ---------------- */
  window.APP = { S, $, $$, esc, ICON, copy, toast, observeReveal, reader, reduceMotion, finePointer, get mode() { return mode; }, setMode };

  /* ---------------- Boot ---------------- */
  I18N.apply();
  renderStats(); renderProjects(); renderContact();
  splitName(); if (looksTranslated()) unsplitForTranslation(); initFilters(); initReveal(); initCursor();
  addEventListener("scroll", onScroll, { passive: true });
  addEventListener("resize", onScroll);
  const qMode = new URLSearchParams(location.search).get("mode");
  const startMode = qMode === "terminal" || qMode === "visual" ? qMode : store.get("mode") === "terminal" ? "terminal" : "visual";
  scroller.enable();
  setMode(startMode, { silent: true });
  requestAnimationFrame(() => setTimeout(() => $$("#hero .reveal, #hero [data-split], #hero [data-words]").forEach((el) => el.classList.add("is-in")), 120));
  fetchGitHub();
})();
