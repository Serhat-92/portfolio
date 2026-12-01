/* =========================================================
   SITE CONTENT — edit this file to personalise the portfolio.
   Everything (visual mode, terminal mode, command palette)
   reads from this single object.

   Bilingual fields are written as { en: "...", tr: "..." }.
   i18n.js resolves them to the visitor's language before the
   page renders, so plain strings work too (same in both languages).
   ========================================================= */
window.SITE = {
  name: "Serhat",
  fullName: "Yusuf Serhat Tümtürk",
  role: { en: "Cybersecurity Specialist & Security Researcher", tr: "Siber Güvenlik Uzmanı & Güvenlik Araştırmacısı" },
  location: { en: "Ankara, TR", tr: "Ankara, Türkiye" },
  education: {
    degree: { en: "Information Systems and Technologies", tr: "Bilişim Sistemleri ve Teknolojileri" },
    school: { en: "Sivas Cumhuriyet University", tr: "Sivas Cumhuriyet Üniversitesi" },
    status: { en: "Student", tr: "Öğrenci" },
  },
  email: "2025481015@cumhuriyet.edu.tr",
  cv: "assets/cv.pdf",
  githubUser: "Serhat-92",                // used for live GitHub stats

  bio: {
    en: [
      "Cybersecurity practitioner focused on purple teaming: I reproduce real attack techniques in isolated labs, then build the detections that catch them.",
      "Every lab is mapped to MITRE ATT&CK and measured — attack → detect → measure → harden.",
    ],
    tr: [
      "Purple teaming odaklı bir siber güvenlik meraklısıyım: gerçek saldırı tekniklerini izole lablarda yeniden üretiyor, ardından onları yakalayan tespitleri kuruyorum.",
      "Her lab MITRE ATT&CK'e eşlenir ve ölçülür — saldırı → tespit → ölçüm → sertleştirme.",
    ],
  },

  domains: { en: ["Purple Teaming", "Offensive Security", "Detection Engineering"], tr: ["Purple Teaming", "Ofansif Güvenlik", "Tespit Mühendisliği"] },

  skills: {
    frameworks: ["MITRE ATT&CK", "Sigma", "GTFOBins"],
    offensive: ["Kali Linux", "Nmap", "Privilege Escalation", "Web App Security"],
    defensive: ["auditd", "Log Analysis", "Honeypots", "Detection Rules"],
    languages: ["Python", "Go", "Bash"],
  },

  socials: [
    { label: "GitHub", url: "https://github.com/Serhat-92" },
    { label: "LinkedIn", url: "https://www.linkedin.com/in/yusuf-serhat-t%C3%BCmt%C3%BCrk-74a562378" },
    { label: "TryHackMe", url: "https://tryhackme.com/p/SERHAT" },
    { label: "HackTheBox", url: "https://profile.hackthebox.com/profile/019f398f-1caf-7190-b494-401e87dd1dde" },
  ],

  /* Platform stats — snapshot taken 1 Dec 2026. Update by hand.
     GitHub numbers and recent repos are fetched live from the public API. */
  stats: {
    tryhackme: {
      user: "SERHAT", big: "Bronze",
      bigLabel: { en: "highest league · Top 80%", tr: "en yüksek lig · ilk %80" },
      rows: {
        en: [["ranking", "Top 80%"], ["activity", "37 events / yr"], ["best streak", "1 day"], ["joined", "Nov 2026"]],
        tr: [["sıralama", "İlk %80"], ["aktivite", "Yılda 37 etkinlik"], ["en uzun seri", "1 gün"], ["katılım", "Kasım 2026"]],
      },
      url: "https://tryhackme.com/p/SERHAT",
    },
    hackthebox: {
      user: "Rufu92", big: "Lvl 8",
      bigLabel: { en: "Beginner · 1,800 XP", tr: "Beginner · 1.800 XP" },
      rows: {
        en: [["rank", "Beginner"], ["total XP", "1,800"], ["grade", "2 / 3"], ["badge", "Unwavering User"]],
        tr: [["rütbe", "Beginner"], ["toplam XP", "1.800"], ["derece", "2 / 3"], ["rozet", "Unwavering User"]],
      },
      progress: 58,
      progressLabel: { en: "175 / 302 XP to Lvl 9", tr: "Lvl 9 için 175 / 302 XP" },
      url: "https://profile.hackthebox.com/profile/019f398f-1caf-7190-b494-401e87dd1dde",
    },
    github: { repos: 0, followers: 0, url: "https://github.com/Serhat-92" },
  },

  /* Certificates — newest first. `code` is the short badge label.
     `name` is the official title (never translated); `sub` is a short explanation. */
  certs: [
    { code: "SKP", name: "Kariyer Buluşmaları Katılım Belgesi", sub: { en: "Career Meetings — participation", tr: "Katılım belgesi" }, issuer: "Sektör Kampüste · T.C. Sanayi ve Teknoloji Bakanlığı & YÖK", date: { en: "Dec 2026", tr: "Ara 2026" }, id: "42739039299199", verify: "https://drdogrulama.sanayi.gov.tr/en/verify/42739039299199/" },
    { code: "CISCO", name: "Introduction to Cybersecurity", sub: { en: "", tr: "Siber güvenliğe giriş rozeti" }, issuer: "Cisco Networking Academy · Credly", date: { en: "Nov 2026", tr: "Kas 2026" }, id: "Credly badge", verify: "https://www.credly.com/badges/62e97368-53b7-47b1-b2a3-6041052382bb" },
    { code: "SKB", name: "Web Uygulama Güvenliği", sub: { en: "Web Application Security", tr: "Eğitim sertifikası" }, issuer: "Siber Kulüpler Birliği", date: { en: "Aug 2026", tr: "Ağu 2026" }, id: "SKB-2026-7BYCJ", verify: "https://siberkulupler.com/cert/SKB-2026-7BYCJ" },
    { code: "SCÜ", name: "Siber Güvenlik ve Dijital Farkındalık Eğitimi", sub: { en: "Cybersecurity & Digital Awareness", tr: "Eğitim sertifikası" }, issuer: "SCÜ Şarkışla Bilim, Sanat ve Kültür Kulübü", date: { en: "Apr 2026", tr: "Nis 2026" }, id: "SA-2026-05-11117", verify: "https://sertifikapp.com/certificate/SA-2026-05-11117" },
    { code: "GY", name: "Siber Güvenliğe Giriş", sub: { en: "Introduction to Cybersecurity (exam)", tr: "Sınav sertifikası" }, issuer: "Turkcell Geleceği Yazanlar", date: { en: "Apr 2026", tr: "Nis 2026" }, id: "2586d730…5088", verify: "https://gelecegiyazanlar.turkcell.com.tr/sertifika/2586d730f3a94c42b37998c2dd8d5088" },
    { code: "SKB", name: "Offensive Security Haftası Sınavı", sub: { en: "Offensive Security Week — exam", tr: "Sınav sertifikası" }, issuer: "Siber Kulüpler Birliği", date: { en: "Mar 2026", tr: "Mar 2026" }, id: "SKB-2026-IXG0A", verify: "https://siberkulupler.com/cert/SKB-2026-IXG0A" },
    { code: "UDMY", name: "Etik Hacker Olma Kursu", sub: { en: "Ethical Hacking course · 30.5 h", tr: "30,5 saatlik kurs" }, issuer: "Udemy · Atıl Samancıoğlu, Academy Club", date: { en: "Mar 2026", tr: "Mar 2026" }, id: "UC-5b7eea42…1c71", verify: "https://www.udemy.com/certificate/UC-5b7eea42-a445-4c8b-a2e8-a66e2f1c1c71/" },
    { code: "SKB", name: "Offensive Security Haftası", sub: { en: "Offensive Security Week", tr: "Eğitim haftası" }, issuer: "Siber Kulüpler Birliği", date: { en: "Mar 2026", tr: "Mar 2026" }, id: "SKB-2026-DWTDK", verify: "https://siberkulupler.com/cert/SKB-2026-DWTDK" },
  ],

  /* CTF write-ups — loaded LIVE from GitHub (raw README table + markdown files).
     Add a row to the repo README's "Writeups" table and the site picks it up.
     `remediation` is used when a write-up has no "## Remediation" section of its own.
     `vectors` optionally overrides the attack-vector tags parsed from the README category.
     The write-up text itself comes from the repo as written (English). */
  ctf: {
    repo: "Serhat-92/ctf-writeups",
    branch: "main",
    remediation: {
      meow: {
        en: ["Disable Telnet entirely; use SSH with key-based authentication.", "Never allow root logins with a blank or default password.", "Restrict management ports to an admin network or VPN."],
        tr: ["Telnet'i tamamen kapatın; anahtar tabanlı kimlik doğrulamalı SSH kullanın.", "Root hesabına boş ya da varsayılan parolayla girişe asla izin vermeyin.", "Yönetim portlarını yalnızca yönetim ağı veya VPN üzerinden erişilebilir yapın."],
      },
      fawn: {
        en: ["Disable anonymous FTP login.", "Replace plain FTP with SFTP/FTPS so credentials and files are encrypted.", "Keep sensitive files out of any publicly reachable file share."],
        tr: ["Anonim FTP girişini kapatın.", "Kimlik bilgileri ve dosyalar şifrelensin diye düz FTP yerine SFTP/FTPS kullanın.", "Hassas dosyaları dışarıdan erişilebilen paylaşımlarda tutmayın."],
      },
      dancing: {
        en: ["Disable guest / anonymous access to SMB shares.", "Apply least-privilege ACLs to every share and disable SMBv1.", "Block TCP 445 at the network perimeter."],
        tr: ["SMB paylaşımlarına misafir/anonim erişimi kapatın.", "Her paylaşıma en az yetki ilkesine göre ACL uygulayın ve SMBv1'i devre dışı bırakın.", "TCP 445'i ağ sınırında engelleyin."],
      },
      appointment: {
        en: ["Use parameterised queries / prepared statements for every database call.", "Validate input server-side and return generic login errors.", "Run the application with a least-privilege database account."],
        tr: ["Tüm veritabanı sorgularında parametreli sorgu (prepared statement) kullanın.", "Girdiyi sunucu tarafında doğrulayın ve giriş hatalarında genel mesajlar döndürün.", "Uygulamayı en az yetkili bir veritabanı hesabıyla çalıştırın."],
      },
      sequel: {
        en: ["Require a strong password for the database root account.", "Bind MySQL/MariaDB to localhost or firewall TCP 3306.", "Create per-application accounts with only the privileges they need."],
        tr: ["Veritabanı root hesabı için güçlü bir parola zorunlu kılın.", "MySQL/MariaDB'yi yalnızca localhost'a bağlayın ya da TCP 3306'yı güvenlik duvarıyla kapatın.", "Her uygulama için yalnızca gereken yetkilere sahip ayrı hesaplar oluşturun."],
      },
      redeemer: {
        en: ["Enable authentication (requirepass or Redis 6+ ACLs).", "Bind Redis to localhost and keep protected-mode on.", "Firewall TCP 6379 so it is never internet-facing."],
        tr: ["Kimlik doğrulamayı açın (requirepass ya da Redis 6+ ACL'leri).", "Redis'i localhost'a bağlayın ve protected-mode'u açık tutun.", "TCP 6379'u güvenlik duvarıyla kapatın; asla internete açık olmasın."],
      },
      crocodile: {
        en: ["Disable anonymous FTP and never store credential lists on file shares.", "Rotate every credential that was exposed.", "Protect admin panels with strong auth (MFA) and IP restrictions."],
        tr: ["Anonim FTP'yi kapatın; kimlik bilgisi listelerini asla dosya paylaşımlarında tutmayın.", "Açığa çıkan tüm kimlik bilgilerini değiştirin.", "Yönetim panellerini güçlü kimlik doğrulama (MFA) ve IP kısıtlamasıyla koruyun."],
      },
      responder: {
        en: ["Whitelist the values the page parameter may include; never pass user input to include().", "Set allow_url_include=Off and block outbound SMB (TCP 445) egress.", "Enforce strong Administrator passwords, enable SMB signing and restrict WinRM to admin hosts."],
        tr: ["page parametresinin alabileceği değerleri beyaz listeyle sınırlayın; kullanıcı girdisini asla include()'a vermeyin.", "allow_url_include=Off yapın ve dışarı giden SMB (TCP 445) trafiğini engelleyin.", "Administrator için güçlü parola zorunlu kılın, SMB imzalamayı açın ve WinRM'i yönetim makineleriyle sınırlayın."],
      },
      three: {
        en: ["Block public / unauthenticated write access on storage buckets.", "Never use a writable bucket as the web root; separate uploads from served code.", "Disable script execution in upload locations and require auth on the S3 endpoint."],
        tr: ["Depolama bucket'larında herkese açık/kimliksiz yazma erişimini engelleyin.", "Yazılabilir bir bucket'ı asla web kökü olarak kullanmayın; yüklemeleri sunulan koddan ayırın.", "Yükleme dizinlerinde betik çalıştırmayı kapatın ve S3 uç noktasında kimlik doğrulama isteyin."],
      },
    },
    vectors: {
      meow: ["Telnet", "Default Creds"],
      fawn: ["FTP", "Anonymous Login"],
      dancing: ["SMB", "Anonymous Share"],
      redeemer: ["Redis", "No Auth"],
      crocodile: ["FTP", "Credential Leak", "Web Login"],
      responder: ["RFI", "NTLM Capture", "Hash Cracking", "WinRM"],
      three: ["Vhost Enum", "AWS S3", "File Upload", "RCE"],
      appointment: ["Web", "SQL Injection", "Auth Bypass"],
      sequel: ["MySQL", "No Auth"],
    },
  },

  /* PGP — set to { fingerprint: "...", key: `-----BEGIN PGP...` } to enable
     the "Copy PGP Public Key" button. null hides it everywhere. */
  pgp: null,

  /* Projects. type: lab | tool | writeup (filters are built from the types present).
     Projects with a `body` open in Reader Mode. */
  projects: [
    {
      id: "t1548-purple-lab",
      type: "lab",
      title: "T1548.001 Purple Lab — Setuid/Setgid Abuse",
      summary: {
        en: "End-to-end purple team lab for setuid/setgid privilege escalation: Bash exploit, auditd + Sigma detection, a Go scanner that ranks risky binaries, and Python precision/recall measurement.",
        tr: "Setuid/setgid ile yetki yükseltme için uçtan uca purple team labı: Bash ile saldırı, auditd + Sigma ile tespit, riskli binary'leri sıralayan bir Go tarayıcı ve Python ile precision/recall ölçümü.",
      },
      tags: ["MITRE T1548.001", "Bash", "Go", "Python", "auditd", "Sigma"],
      meta: { en: "Linux PrivEsc", tr: "Linux yetki yükseltme" },
      date: { en: "Aug 2026", tr: "Ağu 2026" },
      url: "https://github.com/Serhat-92/T1548.001-purple-lab",
      body: {
        en: [
          { t: "p", v: "It started with one question: <em>how does a user gain root privileges without being root — and how would I notice as a defender?</em> Instead of memorising the answer, I built it end to end: prepare a vulnerable binary, become root with it, then catch the same attack in the logs and automatically find risky files on the system." },
          { t: "callout", v: "One technique, four stages: attack → detect → measure → harden. Built and tested on an isolated Kali Linux VM." },
          { t: "h2", v: "Why this technique?" },
          { t: "p", v: "Editing <code>/etc/sudoers</code> requires root, but setting the setuid bit on <em>your own</em> file does not. That makes it a cheap but effective path for an attacker — a detail from the ATT&CK page worth digging into." },
          { t: "h2", v: "What's in the repo" },
          { t: "ul", v: ["lab/ (Bash) — builds a vulnerable setuid binary and exploits it the GTFOBins way", "detection/ (auditd + Sigma) — rules for setting setuid via chmod and for EUID≠UID execution", "detection/test/ (Python) — measures rule accuracy against labelled events (precision/recall/F1)", "scanner/ (Go) — finds every setuid/setgid binary, matches against GTFOBins and assigns a risk score", "reporting/ (Python) — turns the scan output into a readable HTML report"] },
          { t: "h2", v: "1. Attack — user to root" },
          { t: "p", v: "A setuid <code>find</code> opens a root shell with the classic GTFOBins trick. Note that <code>uid</code> stays 1000 while <code>euid</code> becomes 0." },
          { t: "code", lang: "bash", v: "$ ./lab/scenario_gtfobins.sh\nuid=1000(kali) gid=1000(kali) euid=0(root) ...\n[+] EUID=0 — exploit SUCCESSFUL" },
          { t: "h2", v: "2. Scan — find the risky binaries" },
          { t: "code", lang: "bash", v: "$ sudo ./bin/setuid-scan --root / --format table\nRISK  GTFO  MODE        PATH\n90    YES   -rwsr-xr-x  /opt/setuid-lab/find\n30    -     -rwsr-xr-x  /usr/bin/sudo\n30    -     -rwsr-xr-x  /usr/bin/passwd" },
          { t: "h2", v: "3. Detect — auditd catches it" },
          { t: "p", v: "The user setting setuid on their own file, and the privileged execution where <code>uid</code> and <code>euid</code> don't match:" },
          { t: "code", lang: "bash", v: "syscall=fchmodat ... a2=suid,0755 ... auid=kali uid=kali comm=chmod key=t1548_001_chmod\nsyscall=execve  ... auid=kali uid=kali euid=root comm=find exe=/opt/setuid-lab/find" },
          { t: "h2", v: "4. Measure — how accurate is the rule?" },
          { t: "code", lang: "bash", v: "$ python3 detection/test/evaluate.py\nprecision=1.0  recall=1.0  f1=1.0" },
          { t: "h2", v: "Lessons learned" },
          { t: "ul", v: ["Modern chmod uses the fchmodat syscall — my first auditd rule looked for the mode in the wrong argument and missed the attack.", "Go's FileMode.String() shows setuid as a 'u' prefix, so I wrote my own ls -l style symbolic output.", "auditd can't correlate EUID≠UID inside a single rule, so capture lives in the rule and interpretation in analysis (Sigma / ausearch)."] },
        ],
        tr: [
          { t: "p", v: "Aslında tek bir soruyla başladı: <em>Bir kullanıcı root olmadan nasıl root yetkisi kazanabiliyor, ve bunu bir savunmacı olarak nasıl fark ederim?</em> Cevabı ezberlemek yerine baştan sona kendim kurmak istedim — savunmasız bir binary hazırla, onunla root ol, sonra aynı saldırıyı loglarda yakala ve sistemdeki riskli dosyaları otomatik bul." },
          { t: "callout", v: "Tek teknik, dört aşama: saldırı → tespit → ölçme → sertleştirme. İzole bir Kali Linux sanal makinesinde geliştirildi ve test edildi." },
          { t: "h2", v: "Neden bu teknik?" },
          { t: "p", v: "<code>/etc/sudoers</code> dosyasına bir satır eklemek için root olman gerekir, ama <em>kendi dosyana</em> setuid bayrağını root olmadan da koyabilirsin. Yani saldırganın eline geçen ucuz ama etkili bir yol. ATT&CK sayfasını okurken bu detay dikkatimi çekti, üzerine gitmeye değer buldum." },
          { t: "h2", v: "Depoda ne var?" },
          { t: "ul", v: ["lab/ (Bash) — savunmasız bir setuid binary kurar ve GTFOBins yöntemiyle istismar eder", "detection/ (auditd + Sigma) — chmod ile setuid basmayı ve EUID≠UID çalıştırmayı yakalayan kurallar", "detection/test/ (Python) — kuralın doğruluğunu etiketli olaylarla ölçer (precision/recall/F1)", "scanner/ (Go) — tüm setuid/setgid binary'leri tarar, GTFOBins'le eşleştirip risk puanı verir", "reporting/ (Python) — tarama çıktısını okunur bir HTML rapora çevirir"] },
          { t: "h2", v: "1. Saldırı — normal kullanıcıdan root'a" },
          { t: "p", v: "Setuid'li <code>find</code>, GTFOBins'in klasik numarasıyla bir root kabuğu açıyor. Dikkat: <code>uid</code> 1000 olarak kalırken <code>euid</code> 0 oluyor — kullanıcı değişmiyor ama efektif yetki root'a çıkıyor." },
          { t: "code", lang: "bash", v: "$ ./lab/scenario_gtfobins.sh\nuid=1000(kali) gid=1000(kali) euid=0(root) ...\n[+] EUID=0 — istismar BAŞARILI" },
          { t: "h2", v: "2. Tarama — riskli binary'leri bulmak" },
          { t: "code", lang: "bash", v: "$ sudo ./bin/setuid-scan --root / --format table\nRISK  GTFO  MODE        PATH\n90    YES   -rwsr-xr-x  /opt/setuid-lab/find\n30    -     -rwsr-xr-x  /usr/bin/sudo\n30    -     -rwsr-xr-x  /usr/bin/passwd" },
          { t: "h2", v: "3. Tespit — auditd saldırıyı yakalıyor" },
          { t: "p", v: "Kullanıcının kendi dosyasına setuid basması ve asıl önemlisi, <code>uid</code> ile <code>euid</code>'nin tutmadığı ayrıcalıklı çalıştırma anı:" },
          { t: "code", lang: "bash", v: "syscall=fchmodat ... a2=suid,0755 ... auid=kali uid=kali comm=chmod key=t1548_001_chmod\nsyscall=execve  ... auid=kali uid=kali euid=root comm=find exe=/opt/setuid-lab/find" },
          { t: "h2", v: "4. Ölçme — kural ne kadar isabetli?" },
          { t: "code", lang: "bash", v: "$ python3 detection/test/evaluate.py\nprecision=1.0  recall=1.0  f1=1.0" },
          { t: "h2", v: "Bu süreçte öğrendiklerim" },
          { t: "ul", v: ["Modern chmod aslında fchmodat syscall'ını kullanıyor; ilk auditd kuralım mod bitini yanlış argümanda aradığı için saldırıyı kaçırıyordu.", "Go'nun FileMode.String() çıktısı setuid'i 's' yerine 'u' önekiyle gösteriyor; ls -l'ye benzesin diye sembolik gösterimi kendim yazdım.", "EUID ≠ UID korelasyonunu tek bir auditd kuralında yapamıyorsun; bu yüzden yakalamayı kurala, yorumlamayı analiz tarafına (Sigma/ausearch) bıraktım."] },
        ],
      },
    },
    {
      id: "t1595-purple-lab",
      type: "lab",
      title: "T1595 Purple Lab — Active Scanning",
      summary: {
        en: "Red-team scanners paired with a detection engine, each mapped to an ATT&CK sub-technique: port/banner scanning, banner→CVE vulnerability scanning and wordlist brute-force — all caught via flow logs.",
        tr: "Her biri bir ATT&CK alt tekniğine eşlenmiş red team tarayıcıları ve onları yakalayan tespit motoru: port/banner tarama, banner→CVE zafiyet tarama ve wordlist brute-force — hepsi flow loglarından tespit ediliyor.",
      },
      tags: ["MITRE T1595", "Python", "Detection", "Honeypot", "17 tests"],
      meta: { en: "Reconnaissance", tr: "Keşif" },
      date: { en: "Aug 2026", tr: "Ağu 2026" },
      url: "https://github.com/Serhat-92/t1595-purple-lab",
      body: {
        en: [
          { t: "p", v: "A purple team lab that implements <strong>MITRE ATT&CK T1595 (Active Scanning)</strong> end to end: tools that <em>generate</em> the attack on one side (red) and an engine that <em>detects</em> it on the other (blue). Every module maps one-to-one to an ATT&CK sub-technique." },
          { t: "callout", v: "Runs only on 127.0.0.1 — target, scanners and detector are all on the same machine, under your control. Built for learning and improving defensive capability." },
          { t: "h2", v: "The purple loop" },
          { t: "p", v: "The attacker scans → the honeypot target writes every connection to a flow log → the detector analyses the log and raises an ATT&CK-tagged alert." },
          { t: "ul", v: ["T1595.001 Scanning IP Blocks — ip_scanner.py ↔ detect_port_scan", "T1595.002 Vulnerability Scanning — vuln_scanner.py (banner→CVE + active probe) ↔ detect_vuln_scan", "T1595.003 Wordlist Scanning — wordlist_scanner.py ↔ detect_wordlist_scan"] },
          { t: "h2", v: "Run the full demo" },
          { t: "code", lang: "bash", v: "python -m venv .venv && source .venv/bin/activate\npip install -r requirements-dev.txt\n\n# start target, scan, detect, shut down — one screen\npython orchestrator.py" },
          { t: "h2", v: "Or component by component" },
          { t: "code", lang: "bash", v: "python lab/target_server.py                                   # honeypot target\npython attacker/ip_scanner.py --host 127.0.0.1 --ports 2120-2170\npython -m attacker.vuln_scanner --host 127.0.0.1 --ports 2121,2222,8080,8081\npython -m attacker.wordlist_scanner --host 127.0.0.1 --port 8080\npython -m detector.run --log logs/flow.jsonl                  # detects all three" },
          { t: "h2", v: "How detection works" },
          { t: "p", v: "<strong>Port scan — sliding window.</strong> Each source IP is tracked separately; events older than <code>window_seconds</code> drop off. If the number of <em>distinct</em> ports in the window crosses the threshold, a single T1595.001 alert fires (no alert storms)." },
          { t: "p", v: "<strong>Vulnerability scan — signatures.</strong> Instead of counting doors, the detector inspects payloads for known attack signatures: <code>${jndi:</code> (Log4Shell), <code>../</code> (path traversal), <code>' OR '1'='1</code> (SQLi), <code>() {</code> (Shellshock) — a small model of how real WAF/IDS engines work." },
          { t: "p", v: "<strong>Wordlist scan — 404 burst.</strong> Same sliding-window logic, but counting distinct <em>paths</em> that mostly return 404." },
          { t: "h2", v: "Design decision: why a honeypot target?" },
          { t: "p", v: "Application logs only see connections to open ports; probes to closed ports are rejected by the OS and stay invisible. In the real world firewall logs, PCAP or honeypots catch scans — so the target listens on a wide port range and records every touch, no admin rights or Npcap required." },
          { t: "h2", v: "Tests" },
          { t: "code", lang: "bash", v: "python -m pytest -v\n# 17 unit tests for detector/rules.py\n#  6 × detect_port_scan · 6 × detect_vuln_scan · 5 × detect_wordlist_scan" },
          { t: "h2", v: "Roadmap" },
          { t: "ul", v: ["PCAP adapter for the detector (scapy) — the rules engine is input-agnostic", "Web dashboard for alert visualisation", "Demo recording"] },
        ],
        tr: [
          { t: "p", v: "<strong>MITRE ATT&CK T1595 (Active Scanning)</strong> tekniğini uçtan uca hayata geçiren bir purple team laboratuvarı: bir tarafta saldırıyı <em>üreten</em> araçlar (red), diğer tarafta aynı saldırıyı <em>tespit eden</em> motor (blue). Her modül ilgili ATT&CK alt tekniğine birebir eşlenmiştir." },
          { t: "callout", v: "Yalnızca 127.0.0.1 üzerinde çalışır — hedef, tarayıcılar ve tespit motoru aynı makinede, senin kontrolünde. Amaç öğrenmek ve savunma yeteneği geliştirmek." },
          { t: "h2", v: "Purple döngü" },
          { t: "p", v: "Saldırgan tarama yapar → honeypot hedef her bağlantıyı bir flow-log'a yazar → detector log'u analiz edip ATT&CK ID'li bir alarm üretir." },
          { t: "ul", v: ["T1595.001 Scanning IP Blocks — ip_scanner.py ↔ detect_port_scan", "T1595.002 Vulnerability Scanning — vuln_scanner.py (banner→CVE + aktif probe) ↔ detect_vuln_scan", "T1595.003 Wordlist Scanning — wordlist_scanner.py ↔ detect_wordlist_scan"] },
          { t: "h2", v: "Tek komutla tam demo" },
          { t: "code", lang: "bash", v: "python -m venv .venv && source .venv/bin/activate\npip install -r requirements-dev.txt\n\n# hedefi başlat, tara, tespit et, kapat — hepsi tek ekranda\npython orchestrator.py" },
          { t: "h2", v: "Ya da bileşenleri tek tek" },
          { t: "code", lang: "bash", v: "python lab/target_server.py                                   # honeypot hedef\npython attacker/ip_scanner.py --host 127.0.0.1 --ports 2120-2170\npython -m attacker.vuln_scanner --host 127.0.0.1 --ports 2121,2222,8080,8081\npython -m attacker.wordlist_scanner --host 127.0.0.1 --port 8080\npython -m detector.run --log logs/flow.jsonl                  # üçünü de tespit eder" },
          { t: "h2", v: "Tespit nasıl çalışıyor?" },
          { t: "p", v: "<strong>Port tarama — kayan pencere.</strong> Her kaynak IP ayrı takip edilir; <code>window_seconds</code>'tan eski olaylar düşürülür. Pencere içindeki <em>farklı</em> port sayısı eşiği aşarsa tek bir T1595.001 alarmı üretilir (alarm yağmuru olmaz)." },
          { t: "p", v: "<strong>Zafiyet tarama — imza tabanlı.</strong> Detector kaç kapı denendiğine değil, gönderilen verinin içeriğine bakar ve bilinen saldırı imzalarını arar: <code>${jndi:</code> (Log4Shell), <code>../</code> (path traversal), <code>' OR '1'='1</code> (SQLi), <code>() {</code> (Shellshock) — gerçek WAF/IDS'lerin çalışma biçiminin küçük bir örneği." },
          { t: "p", v: "<strong>Wordlist tarama — 404 patlaması.</strong> Aynı kayan pencere mantığı, ama bu kez port yerine çoğu 404 dönen farklı <em>yollar</em> sayılıyor." },
          { t: "h2", v: "Tasarım kararı: neden honeypot hedef?" },
          { t: "p", v: "Uygulama logları yalnızca açık portlara gelen bağlantıları görebilir; kapalı portlara giden denemeler işletim sistemi tarafından reddedildiği için görünmez. Gerçek dünyada taramayı firewall logları, PCAP ya da honeypot yakalar — bu yüzden hedef geniş bir port aralığını dinleyip her dokunuşu kaydediyor; admin yetkisi ya da Npcap gerekmiyor." },
          { t: "h2", v: "Testler" },
          { t: "code", lang: "bash", v: "python -m pytest -v\n# detector/rules.py için 17 unit test\n#  6 × detect_port_scan · 6 × detect_vuln_scan · 5 × detect_wordlist_scan" },
          { t: "h2", v: "Yol haritası" },
          { t: "ul", v: ["Detector için PCAP adaptörü (scapy) — kural motoru girdiden bağımsız", "Alarmları görselleştiren web paneli", "Demo kaydı"] },
        ],
      },
    },
  ],
};
