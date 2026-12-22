const PORTFOLIO_DATA = {
  brandTitle: 'vineet shinde',
  role: 'Cybersecurity & AI/ML',
  headline: 'Security auditing, threat detection, and full-stack tooling.',
  location: 'Gandhinagar, Gujarat, India',
  email: 'silentshark12@gmail.com',
  githubUrl: 'https://github.com/SilentS13',
  linkedinUrl: 'https://www.linkedin.com/in/vineets13/',
  aboutParagraphs: [
    'B.Tech CSE (Cybersecurity) student at Unitedworld Institute of Technology, Karnavati University (Aug 2024 – May 2028), focusing on offensive/defensive security, forensics, and applied NLP.',
    '2nd Place at Hack The Box CTF (Aug 2026) and author of SmishSentinel, an explainable RoBERTa-based smishing detection framework submitted to GIET 2027.',
    'Certifications & labs: Cisco Ethical Hacker, SWAYAM/NPTEL Indian Constitutional & Administrative Law, OverTheWire Bandit (0–18), HTB Academy, TryHackMe, DVWA, and OWASP Juice Shop.'
  ],
  stats: [
    { value: '2nd', label: 'Hack The Box CTF' },
    { value: 'GIET 27', label: 'Research Paper' }
  ],
  projects: [
    {
      id: 'autopsy-ad1',
      title: 'Autopsy-AD1-Universal-Suite',
      subtitle: 'Python • Digital Forensics • Autopsy Plugin',
      kicker: '11 ★ • FORENSICS PLUGIN',
      summary: 'Autopsy plugin adding universal support for FTK .ad1 logical forensic images inside The Sleuth Kit / Autopsy workflows.',
      highlights: [
        'Enables direct ingestion and inspection of AD1 forensic image containers in Autopsy.',
        'Open-source forensic utility with 11 GitHub stars on SilentS13/Autopsy-AD1-Universal-Suite.'
      ],
      tags: ['Python', 'Autopsy', 'AD1', 'Digital Forensics'],
      links: [
        { label: 'GitHub Repo', url: 'https://github.com/SilentS13/Autopsy-AD1-Universal-Suite', primary: true }
      ]
    },
    {
      id: 'windiffuse-linux',
      title: 'windiffuse-linux',
      subtitle: 'QML • Quickshell • Linux Wayland',
      kicker: '1 ★ • LIVE WALLPAPER',
      summary: 'Diffuse live wallpaper for Linux — a Quickshell/QML port of Diffuse for Windows bringing procedural audio/visual wallpapers to Linux desktops.',
      highlights: [
        'Ported Diffuse’s reactive live wallpaper experience to Linux using QML and Quickshell.',
        'Built for smooth desktop compositing on modern Wayland/Arch-based setups.'
      ],
      tags: ['QML', 'Quickshell', 'Linux', 'Shaders'],
      links: [
        { label: 'GitHub Repo', url: 'https://github.com/SilentS13/windiffuse-linux', primary: true }
      ]
    },
    {
      id: 'complianceiq',
      title: 'ComplianceIQ AI',
      subtitle: 'React • Flask • SQLite • Gemini API',
      kicker: 'APR 2026 • HACKATHON',
      summary: 'Automated ISO 27001:2022 and DPDP Act 2023 compliance gap-assessment and policy-drafting web platform built during a 36-hour hackathon.',
      highlights: [
        'Paired a React/Tailwind CSS interface with a Flask/SQLite REST API for real-time gap scoring.',
        'Integrated Gemini API to draft audit-ready remediation policies mapped to ISO 27001 & DPDP clauses.'
      ],
      tags: ['React', 'Tailwind CSS', 'Flask', 'SQLite', 'Gemini API', 'ISO 27001', 'DPDP Act'],
      links: [
        { label: 'GitHub Repo', url: 'https://github.com/SilentS13/ComplianceIQ_Hackathon', primary: true }
      ]
    },
    {
      id: 'shieldscan',
      title: 'ShieldScan',
      subtitle: 'JavaScript • Chrome API • FastAPI • Python',
      kicker: 'SEP – NOV 2026 • EXTENSION',
      summary: 'Local-first hybrid browser security extension combining client-side URL/DOM heuristics with an on-demand FastAPI deep-inspection backend.',
      highlights: [
        'Filtered benign browsing locally in JavaScript to minimize external API calls and latency.',
        'Routed suspicious payloads to a Python/FastAPI service for deeper threat analysis.'
      ],
      tags: ['JavaScript', 'Chrome Extension API', 'FastAPI', 'Python'],
      links: [
        { label: 'GitHub Repo', url: 'https://github.com/SilentS13/ShieldScan-Test', primary: true }
      ]
    },
    {
      id: 'security-medic',
      title: 'The Security Medic',
      subtitle: 'Ducky Script • Kali NetHunter • PowerShell • Bash',
      kicker: 'JAN – MAR 2026 • HID',
      summary: 'Cross-platform BadUSB/HID automated security auditing suite executing enumeration and posture-check payloads across Windows, Linux, and macOS.',
      highlights: [
        'Executed cross-OS HID payloads directly from a rooted Android device running Kali NetHunter.',
        'Authored a 20+ page technical report analyzing HID injection attack vectors and endpoint hardening.'
      ],
      tags: ['Ducky Script', 'Kali NetHunter', 'PowerShell', 'Bash', 'BadUSB'],
      links: [
        { label: 'GitHub', url: 'https://github.com/SilentS13', primary: true }
      ]
    },
    {
      id: 'smishsentinel',
      title: 'SmishSentinel',
      subtitle: 'Python • PyTorch • RoBERTa • NLP',
      kicker: '2026 • RESEARCH',
      summary: 'Explainable multi-layer AI framework using fine-tuned RoBERTa embeddings for contextual SMS phishing (smishing) detection.',
      highlights: [
        'Integrated token-level explainability layers to reduce false positives on legitimate transactional alerts.',
        'Submitted as a formal research paper to GIET 2027.'
      ],
      tags: ['Python', 'PyTorch', 'RoBERTa', 'Transformers', 'NLP'],
      links: [
        { label: 'GitHub', url: 'https://github.com/SilentS13', primary: true }
      ]
    },
    {
      id: 'beginner-ctf',
      title: '6-Level Beginner CTF',
      subtitle: 'HTML • CTF • CI/CD',
      kicker: 'SECURITY • CTF',
      summary: 'A 6-level beginner Capture The Flag challenge suite structured with automated CI/CD workflows.',
      highlights: [
        'Designed progressive introductory security challenges across 6 levels.',
        'Automated validation and deployment via CI/CD.'
      ],
      tags: ['CTF', 'Security', 'CI/CD', 'HTML'],
      links: [
        { label: 'GitHub Repo', url: 'https://github.com/SilentS13/6-level-beginner-CTF-with-CI-CD', primary: true }
      ]
    },
    {
      id: 'news-summarizer',
      title: 'Personalized News Summarizer',
      subtitle: 'HTML • NLP • Web',
      kicker: 'WEB • AI',
      summary: 'Personalized news aggregation and summarization web application.',
      highlights: [
        'Curates and summarizes news feeds tailored to user interests.'
      ],
      tags: ['HTML', 'JavaScript', 'Summarization'],
      links: [
        { label: 'GitHub Repo', url: 'https://github.com/SilentS13/personalized-news-summarizer', primary: true }
      ]
    }
  ],
  skills: [
    {
      group: 'Security & Forensics',
      items: ['Nmap', 'Burp Suite', 'Wireshark', 'Metasploit', 'Autopsy', 'Kali NetHunter', 'OWASP Top 10', 'ISO 27001:2022', 'DPDP Act 2023']
    },
    {
      group: 'Languages',
      items: ['Python', 'C', 'C++', 'Java', 'SQL (MySQL, PL/SQL)', 'JavaScript', 'Bash', 'Ducky Script']
    },
    {
      group: 'Frameworks & AI/ML',
      items: ['FastAPI', 'Flask', 'React', 'Tailwind CSS', 'PyTorch', 'TensorFlow', 'Keras', 'Hugging Face Transformers']
    },
    {
      group: 'Platforms & Tools',
      items: ['Linux (Kali, CachyOS)', 'Windows', 'Git', 'GitHub', 'Jupyter Notebook', 'FFmpeg']
    }
  ],
  contacts: [
    { label: 'GitHub', meta: 'github.com/SilentS13', url: 'https://github.com/SilentS13', icon: 'code' },
    { label: 'LinkedIn', meta: 'linkedin.com/in/vineets13', url: 'https://www.linkedin.com/in/vineets13/', icon: 'code' },
    { label: 'Email', meta: 'silentshark12@gmail.com', url: 'mailto:silentshark12@gmail.com', icon: 'mail' },
    { label: 'Phone', meta: '+91 94235 38880', url: 'tel:+919423538880', icon: 'mail' }
  ]
};

(function initMetroPortfolio() {
  const $ = (s) => document.querySelector(s);
  const viewport = $('#viewport');
  const panoTitle = $('#pano-title');
  const backdrop = $('#backdrop');
  const pivotStrip = $('#pivot-strip');
  const panes = [...document.querySelectorAll('.pane')];
  const detailOverlay = $('#detail-overlay');

  document.title = `${PORTFOLIO_DATA.brandTitle} — portfolio`;
  panoTitle.textContent = PORTFOLIO_DATA.brandTitle;

  // Build Pivot Tabs
  panes.forEach((pane, idx) => {
    const btn = document.createElement('button');
    btn.className = 'pivot-tab' + (idx === 0 ? ' active' : '');
    btn.textContent = pane.dataset.key;
    btn.addEventListener('click', () => scrollToPane(idx));
    pivotStrip.appendChild(btn);
  });

  // Render Live Tiles
  const tilesGrid = $('#tiles-grid');
  const featured = PORTFOLIO_DATA.projects[0];
  const tiles = [
    {
      cls: 'tile wide accent',
      kicker: PORTFOLIO_DATA.role,
      main: PORTFOLIO_DATA.headline,
      sub: `${PORTFOLIO_DATA.projects.length} projects • tap to explore`,
      action: () => scrollToPane(1)
    },
    {
      cls: 'tile',
      kicker: featured.kicker,
      main: featured.title,
      sub: featured.subtitle,
      action: () => openProjectDetail(featured)
    },
    {
      cls: 'tile alt',
      kicker: 'SKILLS',
      main: `${PORTFOLIO_DATA.skills.reduce((a, g) => a + g.items.length, 0)} tools`,
      sub: 'Security, AI/ML, Systems',
      action: () => scrollToPane(2)
    },
    {
      cls: 'tile alt',
      kicker: 'EDUCATION & CTF',
      main: '2nd Place HTB',
      sub: 'UIT Karnavati • 2024–2028',
      action: () => scrollToPane(3)
    },
    {
      cls: 'tile accent',
      kicker: 'CONTACT',
      main: '@SilentS13',
      sub: PORTFOLIO_DATA.email,
      action: () => scrollToPane(4)
    }
  ];

  tiles.forEach((t) => {
    const el = document.createElement('button');
    el.className = t.cls;
    el.innerHTML = `
      <span class="tile-kicker">${escapeHtml(t.kicker)}</span>
      <div>
        <div class="tile-main">${escapeHtml(t.main)}</div>
        <div class="tile-sub">${escapeHtml(t.sub)}</div>
      </div>
    `;
    el.addEventListener('click', t.action);
    tilesGrid.appendChild(el);
  });

  // Subtle Live Tile pulse on the featured tile
  const liveTile = tilesGrid.children[0];
  if (liveTile && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    let toggle = false;
    setInterval(() => {
      toggle = !toggle;
      liveTile.classList.remove('tile-flip');
      void liveTile.offsetWidth;
      liveTile.classList.add('tile-flip');
      liveTile.querySelector('.tile-main').textContent = toggle
        ? `${featured.title}: ${featured.subtitle}`
        : PORTFOLIO_DATA.headline;
    }, 6500);
  }

  // Render Projects List
  const projectsList = $('#projects-list');
  PORTFOLIO_DATA.projects.forEach((proj) => {
    const row = document.createElement('button');
    row.className = 'metro-row';
    row.innerHTML = `
      <span class="ring-icon" aria-hidden="true">
        <svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="44"/><path d="M35 28L72 50L35 72Z" class="fill"/></svg>
      </span>
      <div>
        <div class="row-title">${escapeHtml(proj.title)}</div>
        <div class="row-meta">${escapeHtml(proj.subtitle)}</div>
      </div>
    `;
    row.addEventListener('click', () => openProjectDetail(proj));
    projectsList.appendChild(row);
  });

  // Render Case Studies (In-Detailed Info Tab)
  const caseStudiesList = $('#case-studies-list');
  PORTFOLIO_DATA.projects.forEach((proj) => {
    const card = document.createElement('article');
    card.className = 'case-card';
    card.id = `case-${proj.id}`;
    const bullets = (proj.highlights || []).map((h) => `<li>${escapeHtml(h)}</li>`).join('');
    const tags = proj.tags.map((t) => `<span class="skill-chip">${escapeHtml(t)}</span>`).join('');
    const links = proj.links.map((l) => `
      <a class="metro-link ${l.primary ? '' : 'secondary'}" href="${escapeHtml(l.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(l.label)}</a>
    `).join('');
    card.innerHTML = `
      <div class="case-kicker">${escapeHtml(proj.kicker)}</div>
      <h3 class="case-title">${escapeHtml(proj.title)}</h3>
      <p class="case-summary">${escapeHtml(proj.summary)}</p>
      ${bullets ? `<ul class="case-bullets">${bullets}</ul>` : ''}
      <div class="case-tags">${tags}</div>
      <div class="case-actions">${links}</div>
    `;
    caseStudiesList.appendChild(card);
  });

  // Render Skills
  const skillsGroups = $('#skills-groups');
  PORTFOLIO_DATA.skills.forEach((group) => {
    const wrap = document.createElement('div');
    wrap.className = 'skill-group';
    wrap.innerHTML = `
      <h3>${escapeHtml(group.group)}</h3>
      <div class="skill-items">${group.items.map((item) => `<span class="skill-chip">${escapeHtml(item)}</span>`).join('')}</div>
    `;
    skillsGroups.appendChild(wrap);
  });

  // Render About
  const aboutBody = $('#about-body');
  aboutBody.innerHTML =
    PORTFOLIO_DATA.aboutParagraphs.map((p) => `<p>${escapeHtml(p)}</p>`).join('') +
    `<div class="about-stat">${PORTFOLIO_DATA.stats.map((s) => `
      <div class="stat-box">
        <div class="stat-num">${escapeHtml(s.value)}</div>
        <div class="stat-label">${escapeHtml(s.label)}</div>
      </div>
    `).join('')}</div>`;

  // Render Contact
  const contactList = $('#contact-list');
  PORTFOLIO_DATA.contacts.forEach((c) => {
    const a = document.createElement('a');
    a.className = 'metro-row';
    a.href = c.url;
    if (c.url.startsWith('http')) {
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
    }
    a.style.textDecoration = 'none';
    const glyph = c.icon === 'mail'
      ? '<path d="M22 33H78V67H22ZM24 35L50 53L76 35"/>'
      : '<path d="M38 32L20 50L38 68M62 32L80 50L62 68M54 28L46 72"/>';
    a.innerHTML = `
      <span class="ring-icon" aria-hidden="true">
        <svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="44"/>${glyph}</svg>
      </span>
      <div>
        <div class="row-title">${escapeHtml(c.label)}</div>
        <div class="row-meta">${escapeHtml(c.meta)}</div>
      </div>
    `;
    contactList.appendChild(a);
  });

  // AppBar navigation
  document.querySelectorAll('.appbar-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = panes.findIndex((p) => p.dataset.key === btn.dataset.nav);
      if (idx >= 0) scrollToPane(idx);
    });
  });

  // Panorama Parallax & Active Tab Sync
  const pivotTabs = [...document.querySelectorAll('.pivot-tab')];
  const pivotLeftPad = () => parseFloat(getComputedStyle(pivotStrip).paddingLeft) || 24;

  function updateParallax() {
    const maxScroll = Math.max(1, viewport.scrollWidth - viewport.clientWidth);
    const ratio = viewport.scrollLeft / maxScroll;
    panoTitle.style.transform = `translateX(${-ratio * 160}px)`;
    backdrop.style.transform = `translateX(${-ratio * 90}px)`;

    // Interpolate upper Pivot strip scroll smoothly with horizontal swipe
    const pad = pivotLeftPad();
    let lowerIdx = 0;
    for (let i = 0; i < panes.length - 1; i++) {
      if (viewport.scrollLeft >= panes[i].offsetLeft) lowerIdx = i;
    }
    const upperIdx = Math.min(panes.length - 1, lowerIdx + 1);
    const span = Math.max(1, panes[upperIdx].offsetLeft - panes[lowerIdx].offsetLeft);
    const frac = Math.min(1, Math.max(0, (viewport.scrollLeft - panes[lowerIdx].offsetLeft) / span));
    const tabFrom = (pivotTabs[lowerIdx]?.offsetLeft || pad) - pad;
    const tabTo = (pivotTabs[upperIdx]?.offsetLeft || pad) - pad;
    pivotStrip.scrollLeft = tabFrom + (tabTo - tabFrom) * frac;

    let activeIdx = 0;
    let bestDist = Infinity;
    panes.forEach((pane, idx) => {
      const dist = Math.abs(pane.offsetLeft - viewport.scrollLeft);
      if (dist < bestDist) {
        bestDist = dist;
        activeIdx = idx;
      }
    });

    pivotTabs.forEach((tab, idx) => {
      tab.classList.toggle('active', idx === activeIdx);
    });
    const activeKey = panes[activeIdx]?.dataset.key;
    document.querySelectorAll('.appbar-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.nav === activeKey);
    });
  }

  viewport.addEventListener('scroll', () => requestAnimationFrame(updateParallax), { passive: true });
  window.addEventListener('resize', updateParallax);
  updateParallax();

  function scrollToPane(idx, pushHash = true) {
    const target = panes[idx];
    if (!target) return;
    viewport.scrollTo({ left: target.offsetLeft, behavior: 'smooth' });
    if (pushHash) {
      const slug = target.dataset.key.replace(/\s+/g, '-');
      if (location.hash !== `#${slug}`) {
        history.pushState({ pane: slug }, '', `#${slug}`);
      }
    }
  }

  function jumpToCaseStudy(projId) {
    const caseIdx = panes.findIndex((p) => p.dataset.key === 'case studies');
    if (caseIdx < 0) return;
    closeProjectDetail(false);
    scrollToPane(caseIdx, true);
    const card = document.getElementById(`case-${projId}`);
    if (card) {
      setTimeout(() => card.scrollIntoView({ behavior: 'smooth', block: 'start' }), 220);
    }
  }

  // Detail Blade with Metro Back Animation & History Support
  function openProjectDetail(proj, pushHash = true) {
    detailOverlay.classList.remove('closing');
    $('#detail-kicker').textContent = proj.kicker || 'PROJECT';
    $('#detail-title').textContent = proj.title;
    $('#detail-summary').textContent = proj.summary;
    $('#detail-tags').innerHTML = proj.tags.map((t) => `<span class="skill-chip">${escapeHtml(t)}</span>`).join('');
    $('#detail-links').innerHTML =
      `<button type="button" class="metro-link" id="detail-case-btn">Read Case Study</button>` +
      proj.links.map((l) => `
        <a class="metro-link secondary" href="${escapeHtml(l.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(l.label)}</a>
      `).join('');
    $('#detail-case-btn').addEventListener('click', () => jumpToCaseStudy(proj.id));
    detailOverlay.classList.remove('hidden');
    if (pushHash && location.hash !== `#project/${proj.id}`) {
      history.pushState({ projectId: proj.id }, '', `#project/${proj.id}`);
    }
  }

  function closeProjectDetail(updateHistory = true) {
    if (detailOverlay.classList.contains('hidden') || detailOverlay.classList.contains('closing')) {
      return;
    }
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const finishClose = () => {
      detailOverlay.classList.remove('closing');
      detailOverlay.classList.add('hidden');
    };
    if (reduced) {
      finishClose();
    } else {
      detailOverlay.classList.add('closing');
      detailOverlay.addEventListener('animationend', finishClose, { once: true });
    }
    if (updateHistory && location.hash.startsWith('#project/')) {
      history.back();
    }
  }

  function applyHashRoute(hash) {
    const clean = (hash || '').replace(/^#/, '');
    if (!clean) {
      closeProjectDetail(false);
      scrollToPane(0, false);
      return;
    }
    if (clean.startsWith('project/')) {
      const id = clean.slice('project/'.length);
      const proj = PORTFOLIO_DATA.projects.find((p) => p.id === id);
      if (proj) openProjectDetail(proj, false);
      return;
    }
    closeProjectDetail(false);
    const idx = panes.findIndex((p) => p.dataset.key.replace(/\s+/g, '-') === clean);
    if (idx >= 0) scrollToPane(idx, false);
  }

  $('#detail-back').addEventListener('click', () => closeProjectDetail(true));
  detailOverlay.addEventListener('click', (e) => {
    if (e.target === detailOverlay) closeProjectDetail(true);
  });
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeProjectDetail(true);
  });
  window.addEventListener('popstate', () => applyHashRoute(location.hash));
  if (location.hash) applyHashRoute(location.hash);

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }
})();
