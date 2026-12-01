/* =========================================================
   SITE CONTENT — edit this file to personalise the portfolio.
   Everything (visual mode, terminal mode, command palette)
   reads from this single object.
   ========================================================= */
window.SITE = {
  name: "Serhat",
  fullName: "Yusuf Serhat Tümtürk",
  role: "Cybersecurity Specialist & Security Researcher",
  location: "Ankara, TR",
  education: { degree: "Information Systems and Technologies", school: "Sivas Cumhuriyet University", status: "Student" },
  email: "2025481015@cumhuriyet.edu.tr",
  cv: "assets/cv.pdf",
  githubUser: "Serhat-92",                // used for live GitHub stats

  bio: [
    "Cybersecurity practitioner focused on purple teaming: I reproduce real attack techniques in isolated labs, then build the detections that catch them.",
    "Every lab is mapped to MITRE ATT&CK and measured — attack → detect → measure → harden.",
  ],

  domains: ["Purple Teaming", "Offensive Security", "Detection Engineering"],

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
      user: "SERHAT", big: "Bronze", bigLabel: "highest league · Top 80%",
      rows: [["ranking", "Top 80%"], ["activity", "37 events / yr"], ["best streak", "1 day"], ["joined", "Nov 2026"]],
      url: "https://tryhackme.com/p/SERHAT",
    },
    hackthebox: {
      user: "Rufu92", big: "Lvl 8", bigLabel: "Beginner · 1,800 XP",
      rows: [["rank", "Beginner"], ["total XP", "1,800"], ["grade", "2 / 3"], ["badge", "Unwavering User"]],
      progress: 58, progressLabel: "175 / 302 XP to Lvl 9",
      url: "https://profile.hackthebox.com/profile/019f398f-1caf-7190-b494-401e87dd1dde",
    },
    github: { repos: 0, followers: 0, url: "https://github.com/Serhat-92" },
  },

  /* Certificates — newest first. `code` is the short badge label. */
  certs: [
    { code: "SKP", name: "Kariyer Buluşmaları Katılım Belgesi", en: "Career Meetings — participation", issuer: "Sektör Kampüste · T.C. Sanayi ve Teknoloji Bakanlığı & YÖK", date: "Dec 2026", id: "42739039299199", verify: "https://drdogrulama.sanayi.gov.tr/en/verify/42739039299199/" },
    { code: "CISCO", name: "Introduction to Cybersecurity", en: "", issuer: "Cisco Networking Academy · Credly", date: "Nov 2026", id: "Credly badge", verify: "https://www.credly.com/badges/62e97368-53b7-47b1-b2a3-6041052382bb" },
    { code: "SKB", name: "Web Uygulama Güvenliği", en: "Web Application Security", issuer: "Siber Kulüpler Birliği", date: "Aug 2026", id: "SKB-2026-7BYCJ", verify: "https://siberkulupler.com/cert/SKB-2026-7BYCJ" },
    { code: "SCÜ", name: "Siber Güvenlik ve Dijital Farkındalık Eğitimi", en: "Cybersecurity & Digital Awareness", issuer: "SCÜ Şarkışla Bilim, Sanat ve Kültür Kulübü", date: "Apr 2026", id: "SA-2026-05-11117", verify: "https://sertifikapp.com/certificate/SA-2026-05-11117" },
    { code: "GY", name: "Siber Güvenliğe Giriş", en: "Introduction to Cybersecurity (exam)", issuer: "Turkcell Geleceği Yazanlar", date: "Apr 2026", id: "2586d730…5088", verify: "https://gelecegiyazanlar.turkcell.com.tr/sertifika/2586d730f3a94c42b37998c2dd8d5088" },
    { code: "SKB", name: "Offensive Security Haftası Sınavı", en: "Offensive Security Week — exam", issuer: "Siber Kulüpler Birliği", date: "Mar 2026", id: "SKB-2026-IXG0A", verify: "https://siberkulupler.com/cert/SKB-2026-IXG0A" },
    { code: "UDMY", name: "Etik Hacker Olma Kursu", en: "Ethical Hacking course · 30.5 h", issuer: "Udemy · Atıl Samancıoğlu, Academy Club", date: "Mar 2026", id: "UC-5b7eea42…1c71", verify: "https://www.udemy.com/certificate/UC-5b7eea42-a445-4c8b-a2e8-a66e2f1c1c71/" },
    { code: "SKB", name: "Offensive Security Haftası", en: "Offensive Security Week", issuer: "Siber Kulüpler Birliği", date: "Mar 2026", id: "SKB-2026-DWTDK", verify: "https://siberkulupler.com/cert/SKB-2026-DWTDK" },
  ],

  /* CTF write-ups — loaded LIVE from GitHub (raw README table + markdown files).
     Add a row to the repo README's "Writeups" table and the site picks it up.
     `remediation` is used when a write-up has no "## Remediation" section of its own.
     `vectors` optionally overrides the attack-vector tags parsed from the README category. */
  ctf: {
    repo: "Serhat-92/ctf-writeups",
    branch: "main",
    remediation: {
      meow: ["Disable Telnet entirely; use SSH with key-based authentication.", "Never allow root logins with a blank or default password.", "Restrict management ports to an admin network or VPN."],
      fawn: ["Disable anonymous FTP login.", "Replace plain FTP with SFTP/FTPS so credentials and files are encrypted.", "Keep sensitive files out of any publicly reachable file share."],
      dancing: ["Disable guest / anonymous access to SMB shares.", "Apply least-privilege ACLs to every share and disable SMBv1.", "Block TCP 445 at the network perimeter."],
      appointment: ["Use parameterised queries / prepared statements for every database call.", "Validate input server-side and return generic login errors.", "Run the application with a least-privilege database account."],
      sequel: ["Require a strong password for the database root account.", "Bind MySQL/MariaDB to localhost or firewall TCP 3306.", "Create per-application accounts with only the privileges they need."],
      redeemer: ["Enable authentication (requirepass or Redis 6+ ACLs).", "Bind Redis to localhost and keep protected-mode on.", "Firewall TCP 6379 so it is never internet-facing."],
      crocodile: ["Disable anonymous FTP and never store credential lists on file shares.", "Rotate every credential that was exposed.", "Protect admin panels with strong auth (MFA) and IP restrictions."],
      responder: ["Whitelist the values the page parameter may include; never pass user input to include().", "Set allow_url_include=Off and block outbound SMB (TCP 445) egress.", "Enforce strong Administrator passwords, enable SMB signing and restrict WinRM to admin hosts."],
      three: ["Block public / unauthenticated write access on storage buckets.", "Never use a writable bucket as the web root; separate uploads from served code.", "Disable script execution in upload locations and require auth on the S3 endpoint."],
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
      summary: "End-to-end purple team lab for setuid/setgid privilege escalation: Bash exploit, auditd + Sigma detection, a Go scanner that ranks risky binaries, and Python precision/recall measurement.",
      tags: ["MITRE T1548.001", "Bash", "Go", "Python", "auditd", "Sigma"],
      meta: "Linux PrivEsc",
      date: "Aug 2026",
      url: "https://github.com/Serhat-92/T1548.001-purple-lab",
      body: [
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
    },
    {
      id: "t1595-purple-lab",
      type: "lab",
      title: "T1595 Purple Lab — Active Scanning",
      summary: "Red-team scanners paired with a detection engine, each mapped to an ATT&CK sub-technique: port/banner scanning, banner→CVE vulnerability scanning and wordlist brute-force — all caught via flow logs.",
      tags: ["MITRE T1595", "Python", "Detection", "Honeypot", "17 tests"],
      meta: "Reconnaissance",
      date: "Aug 2026",
      url: "https://github.com/Serhat-92/t1595-purple-lab",
      body: [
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
    },
  ],
};
