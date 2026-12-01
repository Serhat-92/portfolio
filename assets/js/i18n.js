/* =========================================================
   I18N — hand-written English / Turkish.
   - The page language is chosen by: ?lang= in the URL, then the
     visitor's saved choice, then the browser language (tr → Turkish).
   - Static text: elements with data-i18n="key" get STATIC[lang][key].
     English lives in index.html itself, so only other languages are listed.
   - Data: any { en, tr } object inside window.SITE is resolved to one value.
   - UI strings in JS: I18N.t("English text") returns the translation.
   ========================================================= */
(() => {
  "use strict";
  const SUPPORTED = ["en", "tr"];
  const lang = SUPPORTED.includes(window.__LANG) ? window.__LANG : "en";

  /* ---------- static page text (index.html, data-i18n keys) ---------- */
  const STATIC = {
    tr: {
      "nav.about": '<i translate="no">I</i>İlkeler',
      "nav.stats": '<i translate="no">II</i>Belgeler',
      "nav.projects": '<i translate="no">III</i>Saha Notları',
      "nav.contact": '<i translate="no">IV</i>Kanal',
      "mode.visual": "Görsel",
      "mode.terminal": "Terminal",
      "hero.dossier": '<span translate="no">N° 001</span> — Dosya',
      "hero.status": '<i class="pulse"></i>Fırsatlara açık',
      "hero.role": "Siber Güvenlik Uzmanı &amp; <em>Güvenlik Araştırmacısı</em>",
      "hero.lede": "Sistemleri kontrollü ortamda kırıyorum ki kontrolsüz ortamda kırılmasınlar — gerçek ATT&amp;CK tekniklerini yeniden üretip onları yakalayan tespitleri kuruyorum.",
      "hero.cta1": "Saha notlarına gir",
      "hero.cta2": "CV'yi indir",
      "hero.fig": "Şek. 01 — Portre · Ankara",
      "idx.about": '<i translate="no">I</i> İlkeler',
      "idx.stats": '<i translate="no">II</i> Belgeler',
      "idx.projects": '<i translate="no">III</i> Saha Notları',
      "idx.contact": '<i translate="no">IV</i> Güvenli Kanal',
      "idx.scroll": "Kaydır <i></i>",
      "about.num": '<span translate="no">I //</span> İlkeler',
      "about.h2": "Laboratuvarda kır, <em>loglarda</em> yakala.",
      "about.quote": "“Bir kullanıcı root olmadan nasıl root yetkisi kazanabiliyor, ve bunu bir savunmacı olarak nasıl <em>fark ederim</em>?”",
      "about.cite": "— İlk purple team labımın arkasındaki soru",
      "about.p1": "Ben <span translate=\"no\">Yusuf Serhat Tümtürk</span>; Sivas Cumhuriyet Üniversitesi'nde Bilişim Sistemleri ve Teknolojileri öğrencisiyim ve Ankara'da yaşıyorum. İnşa ederek öğreniyorum: bir MITRE ATT&amp;CK tekniği seçiyor, izole bir labda baştan sona yeniden üretiyor, ardından onu yakalayan tespiti yazıp ne kadar iyi çalıştığını ölçüyorum.",
      "about.p2": "Saldırı → tespit → ölçüm → sertleştirme. Lablarımda Bash, Go ve Python'u; savunma tarafında auditd ve Sigma'yı birlikte kullanıyorum. Her lab kendi yazısı, testleri ve çıkardığım derslerle birlikte geliyor. Yalnızca yetkili lablarda ve eğitim platformlarında çalışıyorum.",
      "about.f1t": "Eğitim",
      "about.f1d": "Bilişim Sistemleri ve Teknolojileri — <span translate=\"no\">Sivas Cumhuriyet Üniversitesi</span>",
      "about.f2t": "Konum",
      "about.f2d": "Ankara, Türkiye",
      "about.f3t": "Odak",
      "about.f3d": "Purple teaming · Tespit mühendisliği",
      "dom1.h": "Ofansif <em>Güvenlik</em>",
      "dom1.p": "Keşif, aktif tarama ve Linux'ta yetki yükseltme — Kali Linux üzerinde izole lablarda yeniden üretildi. Web uygulama güvenliğinin temelleri.",
      "dom2.h": "Tespit <em>Mühendisliği</em>",
      "dom2.p": "Saldırıları alarma dönüştürmek: auditd kuralları, Sigma imzaları, kayan pencere ve imza tabanlı dedektörler — precision/recall ile ölçülür.",
      "dom3.h": "Purple <em>Teaming</em>",
      "dom3.p": "Her lab bir red team aracını bir blue team dedektörüyle eşleştirir ve her modülü bir MITRE ATT&amp;CK tekniğine ya da alt tekniğine bağlar.",
      "stats.num": '<span translate="no">II //</span> Belgeler',
      "stats.h2": "Emeğin <em>kanıtı</em>, doğrulanmış.",
      "stats.sub": "Doğrulanmış sertifikalar",
      "proj.num": '<span translate="no">III //</span> Saha Notları',
      "proj.h2": "Lablar, write-up'lar ve <em>saha notları</em>.",
      "contact.num": '<span translate="no">IV //</span> Güvenli Kanal',
      "contact.h2": "<em>Güvenli bir kanal</em> aç.",
      "form.name": "01 — Ad Soyad",
      "form.email": "02 — E-posta",
      "form.msg": "03 — Mesaj",
      "form.send": "Mesajı gönder",
      "contact.lede": "Hassas konular için şifreli e-postayı tercih edin. PGP anahtarım bir tık uzağınızda.",
      "contact.cv": "PDF CV'yi indir",
      "contact.pgp": "PGP açık anahtarını kopyala",
      "contact.fp": "Parmak izi",
      "contact.email": "E-posta",
      "contact.else": "Diğer",
      "footer.left": "© <span id=\"year\"></span> — Tüm sistemler normal",
      "footer.right": "Gezinmek için <kbd><span class=\"mod-key\">Ctrl</span>K</kbd> · <button class=\"link-btn\" data-mode=\"terminal\">Terminale gir</button>",
      "palette.nav": "<kbd>↑</kbd><kbd>↓</kbd> gezin",
      "palette.sel": "<kbd>↵</kbd> seç",
    },
  };
  const PLACEHOLDERS = {
    tr: {
      "form.name": "Adınız Soyadınız",
      "form.email": "ornek@sirket.com",
      "form.msg": "Kapsam, zaman çizelgesi ya da sadece bir merhaba…",
      "palette": "Bir bölüme git, bir write-up aç, bir eylem çalıştır…",
    },
  };
  const META = {
    tr: {
      title: "Yusuf Serhat Tümtürk — Siber Güvenlik Uzmanı",
      description: "Yusuf Serhat Tümtürk — Siber Güvenlik Uzmanı ve Güvenlik Araştırmacısı. MITRE ATT&CK'e eşlenmiş purple team labları: ofansif güvenlik ve tespit mühendisliği.",
    },
  };

  /* ---------- UI strings used from JavaScript (key = English text) ---------- */
  const UI = {
    tr: {
      // stats & certs
      "view profile": "profili gör", "public repositories": "herkese açık repo", "followers": "takipçi", "focus": "odak",
      "Purple-team labs": "Purple team labları", "verify credential": "sertifikayı doğrula", "DEC 2026": "ARA 2026",
      "CACHED": "ÖNBELLEK", "LIVE": "CANLI",
      // projects
      "Purple Team Lab": "Purple Team Labı", "Security Tool": "Güvenlik Aracı", "Disclosure": "Zafiyet Bildirimi", "CTF Write-Up": "CTF Write-Up",
      "Purple Team Labs": "Purple Team Labları", "Tools": "Araçlar", "Disclosures": "Bildirimler", "CTF Write-Ups": "CTF Write-Up'ları",
      "All": "Tümü", "read write-up": "write-up'ı oku", "case study": "vaka çalışması", "source": "kaynak",
      // contact & toasts
      "Open to collaboration, internships and security research conversations — reach out directly.": "İş birliğine, staj fırsatlarına ve güvenlik araştırması sohbetlerine açığım — doğrudan yazabilirsiniz.",
      "No PGP key published yet — email me instead": "Henüz yayınlanmış bir PGP anahtarı yok — lütfen e-posta gönderin",
      "PGP public key copied to clipboard": "PGP açık anahtarı panoya kopyalandı",
      "Copy failed — select the key manually": "Kopyalanamadı — anahtarı elle seçin",
      "Downloading CV…": "CV indiriliyor…", "Ambient sound on": "Ortam sesi açık", "Ambient sound muted": "Ortam sesi kapalı",
      "Email copied": "E-posta kopyalandı", "Copy failed": "Kopyalanamadı",
      "Lite mode on — background effects off": "Hafif mod açık — arka plan efektleri kapalı", "Background effects on": "Arka plan efektleri açık",
      "Please fill in every field with a valid email": "Lütfen tüm alanları geçerli bir e-postayla doldurun",
      "Opening your mail client…": "E-posta uygulamanız açılıyor…",
      "copy": "kopyala", "copied": "kopyalandı",
      // palette
      "Navigate": "Gezin", "Home": "Ana sayfa", "I — Doctrine": "I — İlkeler", "II — Credentials": "II — Belgeler",
      "III — Field Logs": "III — Saha Notları", "IV — Secure Channel": "IV — Güvenli Kanal", "Case studies": "Vaka çalışmaları",
      "CTF write-ups": "CTF write-up'ları", "Actions": "Eylemler", "Copy PGP public key": "PGP açık anahtarını kopyala",
      "Download PDF CV": "PDF CV'yi indir", "Copy email address": "E-posta adresini kopyala",
      "Switch to Terminal mode": "Terminal moduna geç", "Switch to Visual mode": "Görsel moda geç",
      "Toggle ambient sound": "Ortam sesini aç/kapat", "Turn background effects on": "Arka plan efektlerini aç",
      "Turn background effects off (lite mode)": "Arka plan efektlerini kapat (hafif mod)", "no results for": "sonuç bulunamadı:",
      // terminal
      "AVAILABLE COMMANDS": "KULLANILABİLİR KOMUTLAR", "who I am, in one screen": "tek ekranda ben kimim",
      "list labs & projects": "lab ve projeleri listele", "list CTF write-ups (live from GitHub)": "CTF write-up'larını listele (GitHub'dan canlı)",
      "read a project case study": "bir projenin vaka çalışmasını oku", "certifications": "sertifikalar",
      "tooling & languages": "araçlar ve diller", "how to reach me": "bana nasıl ulaşılır",
      "print & copy PGP public key": "PGP açık anahtarını yazdır ve kopyala", "download PDF CV": "PDF CV'yi indir",
      "return to visual mode": "görsel moda dön", "clear the screen": "ekranı temizle",
      "tip: Tab autocompletes, ↑/↓ browse history.": "ipucu: Tab otomatik tamamlar, ↑/↓ geçmişte gezinir.",
      "location:": "konum:", "education:": "eğitim:", "focus:": "odak:", "next →": "sıradaki →",
      "fast terminal / CV mode": "hızlı terminal / CV modu", "Type": "Yazın:", "or click a command below.": "ya da aşağıdan bir komuta tıklayın.",
      "[back to visual]": "[görsel moda dön]", "open in reader mode ↗": "okuma modunda aç ↗",
      "still loading from GitHub, try again in a second": "GitHub'dan yükleniyor, birazdan tekrar deneyin",
      "command not found:": "komut bulunamadı:", "type": "yazın:",
      // ctf
      "Enumeration": "Keşif", "Initial Foothold": "İlk Erişim", "Lateral Movement": "Yanal Hareket",
      "Privilege Escalation": "Yetki Yükseltme", "Remediation": "Düzeltme Önerileri",
      "Archive": "Arşiv", "All write-ups on GitHub": "Tüm write-up'lar GitHub'da",
      "write-ups · flags and passwords redacted · only retired / training content.": "write-up · bayrak ve parolalar gizli · yalnızca emekliye ayrılmış / eğitim içerikleri.",
      "Couldn't reach GitHub right now": "Şu an GitHub'a ulaşılamıyor",
      "The write-ups load live from the repository. Read them directly on GitHub.": "Write-up'lar doğrudan depodan canlı yükleniyor. GitHub'da okuyabilirsiniz.",
      "Root/admin reached directly — no privilege escalation needed": "Root/yönetici yetkisine doğrudan ulaşıldı — yetki yükseltme gerekmedi",
      "No remediation notes yet.": "Henüz düzeltme notu yok.", "Service enumeration": "Servis keşfi",
      "Troubleshooting": "Karşılaştığım sorunlar",
      "Not required — the foothold landed directly on the target account.": "Gerekmedi — ilk erişim doğrudan hedef hesaba düştü.",
      "The foothold already had root / administrator rights.": "İlk erişim zaten root / yönetici yetkisine sahipti.",
      "Not needed.": "Gerekmedi.", "Recommended fixes": "Önerilen düzeltmeler", "Lessons learned": "Öğrendiklerim",
      "⚑ FLAG SUBMITTED": "⚑ BAYRAK TESLİM EDİLDİ", "Full Technical Walkthrough": "Teknik Çözüm Anlatımı",
      "Executive Summary &amp; Remediation": "Yönetici Özeti ve Düzeltmeler", "Executive Summary": "Yönetici Özeti",
      "Target": "Hedef", "Difficulty": "Zorluk", "Entry vector": "Giriş vektörü", "Path to root": "Root'a giden yol",
      "Direct — no privesc": "Doğrudan — yetki yükseltme yok", "Privilege escalation": "Yetki yükseltme",
      "Lessons Learned": "Öğrendiklerim", "Couldn't load the write-up from GitHub": "Write-up GitHub'dan yüklenemedi",
      "Write-up note": "Bu write-up GitHub'daki orijinal haliyle, İngilizce olarak gösteriliyor.",
    },
  };

  /* ---------- helpers ---------- */
  const t = (s) => (lang !== "en" && UI[lang] && UI[lang][s] != null ? UI[lang][s] : (s === "Write-up note" ? "" : s));
  const isLangObj = (v) => v && typeof v === "object" && !Array.isArray(v) && "en" in v && Object.keys(v).every((k) => SUPPORTED.includes(k));
  function resolve(node) {
    if (Array.isArray(node)) return node.map(resolve);
    if (isLangObj(node)) return resolve(node[lang] != null ? node[lang] : node.en);
    if (node && typeof node === "object") { for (const k of Object.keys(node)) node[k] = resolve(node[k]); return node; }
    return node;
  }
  function apply() {
    document.documentElement.lang = lang;
    if (lang !== "en") {
      const st = STATIC[lang] || {}, ph = PLACEHOLDERS[lang] || {}, meta = META[lang] || {};
      document.querySelectorAll("[data-i18n]").forEach((el) => { const v = st[el.dataset.i18n]; if (v != null) el.innerHTML = v; });
      document.querySelectorAll("[data-i18n-ph]").forEach((el) => { const v = ph[el.dataset.i18nPh]; if (v != null) el.placeholder = v; });
      if (meta.title) document.title = meta.title;
      if (meta.description) document.querySelector('meta[name="description"]')?.setAttribute("content", meta.description);
    }
    document.querySelectorAll("[data-lang]").forEach((b) => { const on = b.dataset.lang === lang; b.classList.toggle("is-active", on); b.setAttribute("aria-pressed", on); });
    document.documentElement.classList.remove("i18n-wait");
  }
  function set(next) {
    if (!SUPPORTED.includes(next) || next === lang) return;
    try { localStorage.setItem("lang", next); } catch { /* ignore */ }
    const u = new URL(location.href); u.searchParams.delete("lang"); u.hash = "";
    location.replace(u.toString());
  }

  if (window.SITE) resolve(window.SITE);
  window.I18N = { lang, t, apply, set, resolve };
})();
