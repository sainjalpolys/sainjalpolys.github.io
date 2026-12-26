/* Sainjal OS — window manager, dock, spotlight and apps. Content lives in DATA below. */
(function () {
  'use strict';

  /* ================= Content ================= */

  var DATA = {
    name: 'Sainjal Poly',
    role: 'Solution Architect',
    tagline: 'I build the software that <em>moves the world’s cargo.</em>',
    location: 'Ernakulam, Kerala, India',
    email: 'sainjalpoly123@gmail.com',
    linkedin: 'https://www.linkedin.com/in/sainjal-poly/',
    github: 'https://github.com/sainjalpolys',
    resume: 'attachments/Sainjal_Poly_Resume.pdf',
    summary: 'Solution Architect with 8+ years building distributed, event-driven systems for global logistics, strong in data structures, algorithms and system design. I turn ambiguous requirements into clear designs — architecture, APIs, data models, integrations and infrastructure — defend trade-offs on performance, security, reliability and cost, and stay hands-on in Java and Spring Boot on GCP while leading the team.',
    focus: ['Backend Engineering', 'Distributed Systems', 'System Design', 'Microservices', 'Event-Driven', 'Cloud-Native'],
    stats: [['8+', 'years in enterprise backend'], ['2', 'platforms built end to end'], ['10+', 'frameworks developed'], ['15+', 'partner integrations']],
    voyage: [
      { when: '2014', title: 'Set sail', place: 'FISAT · M G University', text: 'B.Tech in Computer Science & Engineering, GPA 8.50/10. Best subjects: English and Math.' },
      { when: 'May 2017', title: 'First harbour · TCS', place: 'Software Intern · TCS, Kochi', text: 'Built a cross-browser Selenium tool that captures any element’s locators.' },
      { when: 'Jun 2018', title: 'Associate Software Engineer', place: 'Rappit · Remote', text: 'Java, Spring and my first enterprise logistics platform.' },
      { when: 'Jan 2020', title: 'Software Engineer', place: 'Rappit · Remote', text: 'Data structures, algorithms and the core framework every module runs on.' },
      { when: 'Jan 2022', title: 'Team Lead', place: 'Rappit · Remote', text: 'Leading the team that ships it — Core Java, delivery and code reviews.' },
      { when: 'Jan 2023', title: 'Technical Lead', place: 'Rappit · Remote', text: 'Owning platforms end to end: design, integrations, CI/CD and performance.' },
      { when: 'Jan 2024 — now', title: 'Associate Solution Architect', place: 'Rappit · Remote', text: 'Architecture, solution design and cloud-native platforms on Google Cloud.' }
    ],
    nextPort: 'Next port: GenAI & LLM apps — where agents and automation fit inside dependable enterprise systems.',
    projects: [
      {
        id: 'omega', name: 'OMEGA', sub: 'Enterprise Logistics & TMS Platform', status: 'ongoing', role: 'Solution Architect',
        where: 'Hoyer, Germany', stack: ['Java 25', 'Spring Boot 4', 'PostgreSQL', 'Elasticsearch', 'GCP'],
        blurb: 'A cloud-native platform for planning, pricing and tracking container movements — microservices, event-driven, built for scale.',
        flow: [['Web & partners', 'portals · REST APIs'], ['Edge', 'SAML2 SSO · JWT · RBAC'], ['Microservices', 'Cloud Run · Spring Boot'], ['Outbox', 'Pub/Sub async events'], ['Read / write', 'PostgreSQL · Elasticsearch']],
        points: [
          'Architected the shared platform framework of 8 reusable modules (security, persistence, search, streaming, caching, audit) used across OMEGA’s microservices.',
          'Designed event-driven integration with the Transactional Outbox pattern over GCP Pub/Sub, eliminating dual-write inconsistency and decoupling services.',
          'Built a CQRS-style read path on Elasticsearch (outbox-fed index sync, bulk indexing, aggregations) that keeps search traffic off the transactional database.',
          'Architected a fully dynamic RBAC and field-level authorization engine, configured at runtime and served from cache-aside key-value caches off the request path.',
          'Designing cost calculation and route optimisation for multi-leg container moves, modelling legs, modes and tariffs as a weighted graph.',
          'Engineered async and batch processing on Cloud Tasks and Cloud Scheduler with custom transaction managers for bulk uploads, jobs and data migration.',
          'Set the engineering bar: HLD / LLD design docs, architecture and code reviews, and GitHub Actions CI/CD across 5 environments with code-quality gates.'
        ]
      },
      {
        id: 'nils', name: 'NILS', sub: 'Newport Integrated Logistic System', status: 'done', role: 'Technical Lead',
        where: 'Newport, Netherlands', stack: ['Java', 'Hibernate', 'MSSQL', 'Apache Solr', 'Jenkins'],
        blurb: 'One system for procurement, sales, operations, finance and customer portals — from the first quote to the final invoice.',
        points: [
          'Owned the TMS end to end across 5 business domains (Procurement, Sales, Operations, Finance, Customer Portals) for global container movements.',
          'Designed the core framework: search and sort, attachments, caching, ACL, record locking, job engine, expiry processor and dashboards.',
          'Built the quotation and pricing engine for Procurement, Sales and Tender, plus route suggestions through Cofano.',
          'Integrated 5+ partner systems (Cofano, TAT/TPT, BCApp, DMS, INTTRA) and shipped the Bill of Lading and Customer portals.',
          'Scaled search horizontally with Solr sharding and Memcached caching; automated delivery with Jenkins CI/CD.'
        ]
      }
    ],
    skills: [
      { id: 'design', name: 'System Design', note: 'Leading designs since 2022', groups: [['', ['HLD', 'LLD', 'Scalability', 'High availability', 'Caching', 'Fault tolerance', 'Sharding', 'Async processing', 'API design']]] },
      { id: 'dist', name: 'Distributed Systems', note: 'Event-driven by default', groups: [['', ['Event-driven', 'Transactional outbox', 'Pub/Sub', 'CQRS', 'Saga', 'Eventual consistency', 'Concurrency', 'Microservices']]] },
      { id: 'dsa', name: 'Data Structures & Algorithms', note: 'Left brain at work', groups: [['', ['Time complexity', 'Space complexity', 'Big-O analysis', 'Hashing', 'Trees & graphs', 'BFS / DFS', 'Binary search', 'Heaps']]] },
      { id: 'soft', name: 'Software Design', note: 'Patterns that age well', groups: [['', ['OOP & SOLID', 'Design patterns', 'AOP', 'Domain-driven design']]] },
      { id: 'stack', name: 'Tech Stack', note: 'Daily since 2018', groups: [
        ['lang', ['Java 25', 'SQL']],
        ['backend', ['Spring Boot 4', 'Spring Security', 'Spring Data JPA', 'Hibernate', 'OpenFeign', 'REST', 'OpenAPI']],
        ['gcp', ['Cloud Run', 'Pub/Sub', 'Cloud Tasks', 'Cloud Scheduler', 'Secret Manager', 'KMS', 'Cloud Logging']],
        ['data', ['PostgreSQL', 'MSSQL', 'Elasticsearch', 'Apache Solr', 'Redis', 'Memcached']],
        ['infra', ['Docker', 'GitHub Actions', 'GitLab CI', 'Jenkins', 'Maven', 'Git']],
        ['security', ['RBAC', 'SAML2 SSO', 'JWT', 'KMS']]
      ] },
      { id: 'lead', name: 'Leadership', note: 'Design docs people read', groups: [['', ['Tech leadership', 'Design docs & RFCs', 'Code reviews', 'Mentoring', 'Ownership']]] },
      { id: 'next', name: 'AI & What’s Next', note: 'The next port', groups: [['', ['GenAI & LLMs', 'Python', 'OpenCV', 'Selenium', 'JavaScript']]] }
    ],
    principles: [
      ['Complexity should be managed, not passed to the user.', 'Simple outside, smart inside.'],
      ['Design for change.', 'Boundaries follow the business.'],
      ['Automate what repeats.', 'CI/CD on every change.'],
      ['Observe everything that matters.', 'Logs and metrics from day one.'],
      ['Scale without losing simplicity.', 'Async by default.'],
      ['Brain before bytes.', 'Think it through, then type.']
    ],
    modes: [['Truck', 'Pre- and on-carriage, door to door.'], ['Rail', 'Intermodal trains and wagons.'], ['Barge', 'Inland waterways, river and canal.'], ['Sea', 'Deep-sea vessels and feeders.'], ['Shunt', 'Yard moves on sidings and spurs.'], ['Depot', 'Empties, storage and repairs.'], ['Terminal', 'Gate, yard and gantry moves.'], ['Port', 'Quay cranes, berths and vessels.']],
    chain: ['Master data', 'Rates', 'Procurement', 'Quotation', 'Order', 'Planning', 'Fleet & execution', 'Invoicing'],
    versionLabels: { v1: 'The original — photo & Bootstrap', v2: 'Editorial — serif & circuits', v3: 'System — boot screen & HUD', v4: 'Cargo — 3D port & a game', v5: 'Desktop — the one you are in' }
  };

  /* ================= Helpers ================= */

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var root = document.documentElement;
  var mobileQuery = window.matchMedia('(max-width: 767px)');
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  function isMobile() { return mobileQuery.matches; }
  function store(kind) {
    return {
      get: function (k) { try { return window[kind].getItem(k); } catch (e) { return null; } },
      set: function (k, v) { try { window[kind].setItem(k, v); } catch (e) { /* storage blocked: fine */ } }
    };
  }
  var local = store('localStorage'), session = store('sessionStorage');
  function el(tag, cls, html) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (html != null) n.innerHTML = html;
    return n;
  }
  function chips(list, extra) { return '<ul class="chips' + (extra ? ' ' + extra : '') + '">' + list.map(function (c) { return '<li>' + c + '</li>'; }).join('') + '</ul>'; }
  function currentVersion() { var m = location.pathname.match(/\/(v\d+)\//); return m ? m[1] : ''; }
  function versions() {
    var list = window.PORTFOLIO_VERSIONS || ['v1', 'v2', 'v3', 'v4', 'v5'];
    var me = currentVersion() || (window.PORTFOLIO_DEFAULT === 'v5' ? 'v5' : '');
    return list.filter(function (v) { return v !== me && v !== 'v5'; });
  }

  var ICONS = {
    about: '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6"/>',
    experience: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 13h18"/>',
    projects: '<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
    skills: '<path d="M4 6h9M19 6h1M4 12h3M11 12h9M4 18h11M19 18h1"/><circle cx="16" cy="6" r="2"/><circle cx="9" cy="12" r="2"/><circle cx="17" cy="18" r="2"/>',
    terminal: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 9l3 3-3 3M12 15h5"/>',
    notes: '<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 8h6M9 12h6M9 16h4"/>',
    resume: '<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h6"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',
    browser: '<circle cx="12" cy="12" r="9"/><path d="M15.5 8.5l-2 5-5 2 2-5z"/>'
  };
  function icon(id) { return '<span class="app-icon ic-' + id + '"><svg viewBox="0 0 24 24" aria-hidden="true">' + ICONS[id] + '</svg></span>'; }

  /* ================= Apps ================= */

  var APPS = {
    about:      { title: 'About Me',         w: 640, h: 560, render: renderAbout },
    experience: { title: 'Experience',       w: 760, h: 520, render: renderExperience },
    projects:   { title: 'Projects',         w: 780, h: 580, render: renderProjects },
    skills:     { title: 'Skills',           w: 720, h: 500, render: renderSkills },
    terminal:   { title: 'Terminal',         w: 680, h: 430, render: renderTerminal },
    notes:      { title: 'Notes',            w: 760, h: 540, render: renderNotes },
    resume:     { title: 'Résumé.pdf',       w: 720, h: 680, render: renderResume },
    mail:       { title: 'New Message', label: 'Contact', w: 600, h: 500, render: renderMail },
    browser:    { title: 'Portfolio Versions', w: 980, h: 640, render: renderBrowser }
  };
  var DOCK = ['about', 'experience', 'projects', 'skills', 'notes', '|', 'terminal', 'browser', 'resume', 'mail'];
  var DESKTOP_ICONS = [['resume', 'Résumé.pdf'], ['projects', 'Projects'], ['terminal', 'Terminal'], ['browser', 'Other versions']];

  function renderAbout(body) {
    body.classList.add('pad');
    body.innerHTML =
      '<div class="about-head"><span class="avatar">SP</span><div><h2>' + DATA.name + '</h2>' +
      '<p>' + DATA.role + ' · 8+ yrs · Java · GCP</p><p>' + DATA.location + ' · <span data-kerala-time></span> local time</p></div></div>' +
      '<p class="tagline">' + DATA.tagline + '</p>' +
      '<p>' + DATA.summary + '</p>' +
      '<div class="stats">' + DATA.stats.map(function (s) { return '<div class="stat"><b>' + s[0] + '</b><span>' + s[1] + '</span></div>'; }).join('') + '</div>' +
      chips(DATA.focus, 'accent') +
      '<div class="row" style="margin-top:16px">' +
      '<button class="btn primary" data-open="resume">Open résumé</button>' +
      '<button class="btn" data-open="mail">Email me</button>' +
      '<a class="btn" href="' + DATA.linkedin + '" target="_blank" rel="noopener">LinkedIn</a>' +
      '<a class="btn" href="' + DATA.github + '" target="_blank" rel="noopener">GitHub</a></div>';
    tickKeralaTime();
  }

  function renderExperience(body) {
    var list = DATA.voyage;
    body.innerHTML = '<div class="split"><nav class="side" aria-label="Roles"><h3>The voyage</h3></nav><article class="main" aria-live="polite"></article></div>';
    var side = $('.side', body), main = $('.main', body);
    list.forEach(function (v, i) {
      var b = el('button', 'side-item', v.title + '<small>' + v.when + '</small>');
      b.addEventListener('click', function () { show(i); });
      side.appendChild(b);
    });
    function show(i) {
      var v = list[i];
      $$('.side-item', side).forEach(function (b, j) { b.setAttribute('aria-current', String(i === j)); });
      side.children[i + 1].scrollIntoView({ block: 'nearest', inline: 'nearest' });
      main.innerHTML = '<p class="voyage-when">' + v.when + '</p><h2 class="h">' + v.title + '</h2><p class="meta">' + v.place + '</p><p>' + v.text + '</p>' +
        (i === list.length - 1 ? '<p class="next-port">' + DATA.nextPort + '</p>' : '') +
        '<p class="meta" style="margin-top:22px">Role ' + (i + 1) + ' of ' + list.length + ' · Rappit since Jun 2018, building logistics platforms for clients in Germany and the Netherlands.</p>';
    }
    show(list.length - 1);
  }

  function renderProjects(body) {
    body.classList.add('pad');
    function grid() {
      body.innerHTML = '<p class="eyebrow">Selected work</p><h2 class="h">Two platforms that move the world’s boxes</h2><p class="meta">Open a folder to look under the hood.</p><div class="folder-grid"></div>';
      var g = $('.folder-grid', body);
      DATA.projects.forEach(function (p) {
        var b = el('button', 'folder', icon('projects') + '<span class="status ' + p.status + '">' + (p.status === 'ongoing' ? 'Ongoing' : 'Delivered') + '</span><b>' + p.name + '</b><span>' + p.sub + '</span><span>' + p.role + ' · ' + p.where + '</span>');
        b.addEventListener('click', function () { detail(p); });
        g.appendChild(b);
      });
    }
    function detail(p) {
      body.innerHTML = '<button class="btn back">‹ Projects</button>' +
        '<span class="status ' + p.status + '">' + (p.status === 'ongoing' ? 'Ongoing' : 'Delivered') + '</span>' +
        '<h2 class="h" style="margin-top:8px">' + p.name + ' — ' + p.sub + '</h2>' +
        '<p class="meta">' + p.role + ' · ' + p.where + '</p><p>' + p.blurb + '</p>' + chips(p.stack, 'accent') +
        (p.flow ? '<div class="flow">' + p.flow.map(function (f) { return '<div class="flow-step"><b>' + f[0] + '</b>' + f[1] + '</div>'; }).join('<span class="flow-arrow" aria-hidden="true">→</span>') + '</div><p class="flow-caption">Diagram before code.</p>' : '') +
        '<ul class="ticks">' + p.points.map(function (t) { return '<li>' + t + '</li>'; }).join('') + '</ul>';
      $('.back', body).addEventListener('click', grid);
      body.scrollTop = 0;
    }
    grid();
    body.openProject = function (id) { var p = DATA.projects.filter(function (x) { return x.id === id; })[0]; if (p) detail(p); };
  }

  function renderSkills(body) {
    body.innerHTML = '<div class="split"><nav class="side" aria-label="Skill areas"><h3>Toolbox</h3></nav><section class="main" aria-live="polite"></section></div>';
    var side = $('.side', body), main = $('.main', body);
    DATA.skills.forEach(function (s, i) {
      var b = el('button', 'side-item', s.name);
      b.addEventListener('click', function () { show(i); });
      side.appendChild(b);
    });
    function show(i) {
      var s = DATA.skills[i];
      $$('.side-item', side).forEach(function (b, j) { b.setAttribute('aria-current', String(i === j)); });
      main.innerHTML = '<p class="eyebrow">' + s.note + '</p><h2 class="h">' + s.name + '</h2>' +
        s.groups.map(function (g) { return '<div class="skill-group">' + (g[0] ? '<h4>' + g[0] + '</h4>' : '') + chips(g[1]) + '</div>'; }).join('');
    }
    show(0);
  }

  function renderNotes(body) {
    var notes = [
      { title: 'How I think', sub: 'Six cards I always play', html: function () {
        return '<ol>' + DATA.principles.map(function (p) { return '<li><b>' + p[0] + '</b><span>' + p[1] + '</span></li>'; }).join('') + '</ol>';
      } },
      { title: 'Left brain, right brain', sub: 'Exactly in the middle', html: function () {
        return '<p>I once took one of those personality tests that are supposed to tell you if you’re left-brained or right-brained. I’m exactly in the middle, which is apparently pretty rare. That probably explains why my two best subjects in school were English and Math — and why I chose a career that’s both highly creative and highly technical.</p>' +
          '<div class="modes"><div><b>∑ Math</b>Logic & algorithms · data structures · systems that add up</div><div><b>¶ English</b>Words & stories · design docs people read · systems that make sense</div></div>' +
          '<p class="meta">Just for fun, of course. My real favourite subject? Maths — then science.</p>';
      } },
      { title: 'The whole chain', sub: 'Not just ships', html: function () {
        return '<p>Across the platforms I’ve built, the software covers logistics end to end — from master data and rates to orders, fleet, execution and invoicing — for every mode that moves a container.</p>' +
          '<div class="modes">' + DATA.modes.map(function (m) { return '<div><b>' + m[0] + '</b>' + m[1] + '</div>'; }).join('') + '</div>' +
          '<p class="meta">From master data to invoice:</p>' + chips(DATA.chain.map(function (c, i) { return (i + 1) + ' · ' + c; }), 'accent');
      } },
      { title: 'Now', sub: 'What I’m up to', html: function () {
        return '<p>Solution Architect at Rappit, designing the cloud-native OMEGA logistics platform on Google Cloud — currently the cost calculation and route optimisation engine for multi-leg container moves.</p><p>On the side: exploring where GenAI and LLM agents fit inside dependable enterprise systems.</p>';
      } }
    ];
    body.innerHTML = '<div class="split"><nav class="side" aria-label="Notes"><h3>Notes</h3></nav><article class="main note" aria-live="polite"></article></div>';
    var side = $('.side', body), main = $('.main', body);
    notes.forEach(function (n, i) {
      var b = el('button', 'side-item', n.title + '<small>' + n.sub + '</small>');
      b.addEventListener('click', function () { show(i); });
      side.appendChild(b);
    });
    function show(i) {
      $$('.side-item', side).forEach(function (b, j) { b.setAttribute('aria-current', String(i === j)); });
      main.innerHTML = '<h2>' + notes[i].title + '</h2><p class="meta">' + notes[i].sub + '</p>' + notes[i].html();
    }
    show(0);
  }

  function renderResume(body) {
    body.innerHTML = '<div class="pdf-wrap"><div class="toolbar"><span class="file">Sainjal_Poly_Resume.pdf</span>' +
      '<a class="btn" href="' + DATA.resume + '" target="_blank" rel="noopener">Open</a>' +
      '<a class="btn primary" href="' + DATA.resume + '" download>Download</a></div>' +
      '<iframe title="Résumé (PDF)" src="' + DATA.resume + '#view=FitH" loading="lazy"></iframe>' +
      '<div class="pdf-fallback"><p>Solution Architect / Senior Distributed Systems Engineer — one page.</p>' +
      '<a class="btn primary" href="' + DATA.resume + '" target="_blank" rel="noopener">Open the résumé</a></div></div>';
  }

  function renderMail(body) {
    body.innerHTML = '<form class="mail">' +
      '<div class="mail-field"><label for="m-to">To:</label><input id="m-to" value="' + DATA.name + ' <' + DATA.email + '>" readonly></div>' +
      '<div class="mail-field"><label for="m-subj">Subject:</label><input id="m-subj" maxlength="150" placeholder="Got cargo? Let’s ship it." required></div>' +
      '<textarea id="m-body" aria-label="Message" maxlength="4000" placeholder="Have a system to design, scale or untangle? Tell me about it."></textarea>' +
      '<div class="mail-foot"><small>Opens in your own email app.</small>' +
      '<a class="btn" href="' + DATA.linkedin + '" target="_blank" rel="noopener">LinkedIn</a>' +
      '<button class="btn primary" type="submit">Send</button></div></form>';
    $('form', body).addEventListener('submit', function (e) {
      e.preventDefault();
      var subject = $('#m-subj', body).value.trim(), text = $('#m-body', body).value.trim();
      location.href = 'mailto:' + DATA.email + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(text);
    });
  }

  function renderBrowser(body) {
    body.innerHTML = '<div class="browser"><div class="toolbar"><div class="address">sainjalpolys.github.io</div>' +
      '<a class="btn" target="_blank" rel="noopener" href="/">Open in new tab</a></div><div class="bookmarks"></div><div class="start"></div></div>';
    var wrap = $('.browser', body), marks = $('.bookmarks', body), address = $('.address', body), newTab = $('.toolbar a', body);
    var list = versions();
    function go(v) {
      $$('button', marks).forEach(function (b) { b.setAttribute('aria-current', String(b.dataset.v === v)); });
      var old = $('.start, iframe', wrap); if (old) old.remove();
      if (!v) { wrap.appendChild(start()); address.textContent = 'sainjalpolys.github.io'; newTab.href = '/'; return; }
      var frame = el('iframe'); frame.title = 'Portfolio ' + v; frame.src = '/' + v + '/';
      wrap.appendChild(frame);
      address.textContent = 'sainjalpolys.github.io/' + v + '/'; newTab.href = '/' + v + '/';
    }
    function start() {
      var s = el('div', 'start', '<p class="eyebrow">Portfolio versions</p><h2 class="h">Every version of this portfolio, still afloat</h2><p class="meta">Pick one to open it here, or use the dropdown in the corner on any page.</p><div class="start-grid"></div>');
      list.forEach(function (v) {
        var t = el('button', 'tile', '<b>' + v + '</b><span>' + (DATA.versionLabels[v] || 'Another version') + '</span>');
        t.addEventListener('click', function () { go(v); });
        $('.start-grid', s).appendChild(t);
      });
      return s;
    }
    var home = el('button', '', 'Start'); home.dataset.v = ''; home.addEventListener('click', function () { go(''); }); marks.appendChild(home);
    list.forEach(function (v) { var b = el('button', '', v); b.dataset.v = v; b.addEventListener('click', function () { go(v); }); marks.appendChild(b); });
    $('.start', wrap).remove();
    go('');
  }

  /* ================= Terminal ================= */

  function renderTerminal(body, win) {
    body.classList.add('term');
    body.innerHTML = '<div class="term-out" role="log" aria-live="polite"></div>' +
      '<form class="term-line"><label class="prompt" for="term-in">sainjal@omega <b>~</b> %</label>' +
      '<input id="term-in" autocomplete="off" spellcheck="false" autocapitalize="off" aria-label="Terminal command"></form>';
    var out = $('.term-out', body), input = $('#term-in', body), history = [], hi = 0;

    function line(text, cls) { var d = el('div', cls); d.textContent = text; out.appendChild(d); return d; }
    function link(label, href) { var d = el('div'); var a = el('a'); a.textContent = label; a.href = href; if (/^https?:/.test(href)) { a.target = '_blank'; a.rel = 'noopener'; } d.appendChild(a); out.appendChild(d); }
    function lines(arr, cls) { arr.forEach(function (t) { line(t, cls); }); }

    var FILES = { 'about.txt': 'about', 'experience.log': 'experience', 'projects/': 'projects', 'skills.yml': 'skills', 'contact.vcf': 'contact', 'resume.pdf': 'resume' };
    var CMDS = {
      help: function () {
        lines(['Commands:',
          '  whoami          who is this',
          '  about           the short story',
          '  experience      the voyage so far',
          '  projects        selected work',
          '  skills          the toolbox, as a tree',
          '  contact         ways to reach me',
          '  resume          open the résumé',
          '  open <app>      open an app (' + Object.keys(APPS).join(', ') + ')',
          '  neofetch        system info, the fun way',
          '  ls, cat <file>  look around',
          '  theme [light|dark], date, echo, history, clear, exit']);
        line('Tip: Tab completes, ↑ ↓ walk through history.', 'dim');
      },
      whoami: function () { line(DATA.name + ' — ' + DATA.role, 'hl'); line('8+ yrs · Java · Spring Boot · GCP · ' + DATA.location); line('I build the software that moves the world’s cargo.', 'dim'); },
      about: function () { line(DATA.summary); },
      experience: function () { DATA.voyage.slice().reverse().forEach(function (v) { line(pad(v.when, 16) + v.title + '  ·  ' + v.place); }); line(DATA.nextPort, 'warn'); },
      projects: function () {
        DATA.projects.forEach(function (p) { line(p.name + ' — ' + p.sub, 'hl'); line('  ' + p.role + ' · ' + p.where + ' · ' + (p.status === 'ongoing' ? 'ongoing' : 'delivered')); line('  ' + p.stack.join(' · '), 'dim'); });
        line('Run `open projects` for the full story.', 'dim');
      },
      skills: function () {
        line('skills/');
        DATA.skills.forEach(function (s, i) {
          var last = i === DATA.skills.length - 1, flat = [];
          s.groups.forEach(function (g) { flat = flat.concat(g[1]); });
          line((last ? '└── ' : '├── ') + slug(s.name) + '/  ' + flat.slice(0, 6).join(', ') + (flat.length > 6 ? ', …' : ''));
        });
      },
      contact: function () { link('✉  ' + DATA.email, 'mailto:' + DATA.email); link('in ' + DATA.linkedin.replace('https://www.', ''), DATA.linkedin); link('gh ' + DATA.github.replace('https://', ''), DATA.github); },
      resume: function () { openApp('resume'); line('Opening Résumé.pdf…', 'ok'); },
      open: function (args) {
        var id = (args[0] || '').toLowerCase();
        if (APPS[id]) { openApp(id); line('Opening ' + APPS[id].title + '…', 'ok'); }
        else line('open: no such app: ' + (id || '(none)') + '. Try: ' + Object.keys(APPS).join(', '), 'err');
      },
      ls: function () { line(Object.keys(FILES).join('    ')); },
      cat: function (args) {
        var f = args[0];
        if (!f) return line('usage: cat <file>', 'err');
        if (f === 'resume.pdf') return line('cat: resume.pdf is a binary file. Try `resume` instead.', 'warn');
        if (FILES[f]) return CMDS[FILES[f]]([]);
        line('cat: ' + f + ': No such file', 'err');
      },
      neofetch: function () {
        var art = ['   ┌────────────────┐', '   │ ▓▓▓  ▓▓▓  ▓▓▓  │', '   │ ▓▓▓  ▓▓▓  ▓▓▓  │', '   │ SPLU  2018 ──▶ │', '   └──┬──────────┬──┘', '      ◯          ◯   '];
        var info = ['sainjal@omega', '─────────────', 'OS: Sainjal OS v5', 'Host: Rappit · Remote', 'Uptime: 8+ years', 'Shell: Java 25 / Spring Boot 4', 'Cloud: Google Cloud', 'Brain: 50% math · 50% english'];
        for (var i = 0; i < Math.max(art.length, info.length); i++) line(pad(art[i] || '', 26) + (info[i] || ''), i === 0 ? 'hl' : '');
      },
      date: function () { line(new Date().toString()); },
      echo: function (args) { line(args.join(' ')); },
      history: function () { history.forEach(function (h, i) { line(pad(String(i + 1), 4) + h); }); },
      clear: function () { out.innerHTML = ''; },
      theme: function (args) { setTheme(args[0] === 'light' || args[0] === 'dark' ? args[0] : null); line('Theme: ' + root.getAttribute('data-theme'), 'ok'); },
      sudo: function (args) {
        if (args.join(' ').toLowerCase() === 'hire sainjal') { line('[sudo] password for recruiter: ********', 'dim'); line('✓ Permission granted. Opening a message…', 'ok'); setTimeout(function () { openApp('mail'); }, 500); }
        else line('Nice try. This incident will be reported. 😄', 'warn');
      },
      exit: function () { closeWin(win); }
    };
    function pad(s, n) { while (s.length < n) s += ' '; return s; }
    function slug(s) { return s.toLowerCase().replace(/[’']/g, '').replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''); }

    function run(raw) {
      var cmd = raw.trim();
      line('sainjal@omega ~ % ' + raw, 'cmd');
      if (!cmd) return;
      history.push(cmd); hi = history.length;
      var parts = cmd.split(/\s+/), name = parts[0].toLowerCase();
      if (CMDS[name]) CMDS[name](parts.slice(1));
      else line('command not found: ' + parts[0] + ' — type `help`', 'err');
    }

    lines(['Last login: ' + new Date().toDateString() + ' on ttys001', 'Welcome to Sainjal OS. Type `help` to see what I can do, or try `sudo hire sainjal`.'], 'dim');
    line('');

    $('form', body).addEventListener('submit', function (e) { e.preventDefault(); run(input.value); input.value = ''; body.scrollTop = body.scrollHeight; });
    input.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowUp' && history.length) { e.preventDefault(); hi = Math.max(0, hi - 1); input.value = history[hi]; }
      else if (e.key === 'ArrowDown' && history.length) { e.preventDefault(); hi = Math.min(history.length, hi + 1); input.value = history[hi] || ''; }
      else if (e.key === 'Tab') {
        e.preventDefault();
        var parts = input.value.split(' '), word = parts[parts.length - 1].toLowerCase();
        var pool = parts.length === 1 ? Object.keys(CMDS) : parts[0] === 'open' ? Object.keys(APPS) : Object.keys(FILES);
        var hits = pool.filter(function (c) { return c.indexOf(word) === 0; });
        if (hits.length === 1) { parts[parts.length - 1] = hits[0]; input.value = parts.join(' ') + (parts.length === 1 ? ' ' : ''); }
        else if (hits.length > 1) { line('sainjal@omega ~ % ' + input.value, 'cmd'); line(hits.join('    '), 'dim'); body.scrollTop = body.scrollHeight; }
      }
    });
    body.addEventListener('click', function () { if (!String(window.getSelection())) input.focus(); });
    win.onFocus = function () { if (!isMobile()) input.focus(); };
  }

  /* ================= Window manager ================= */

  var wins = {}, z = 10, cascade = 0;
  var windowsEl, dockEl;

  function openApp(id, opts) {
    var app = APPS[id];
    if (!app) return null;
    var w = wins[id];
    if (w) { w.classList.remove('minimized'); focusWin(w); return w; }
    w = el('section', 'win');
    w.dataset.app = id;
    w.setAttribute('role', 'dialog');
    w.setAttribute('aria-label', app.title);
    w.innerHTML = '<header class="win-bar"><div class="lights">' +
      '<button class="light close" aria-label="Close ' + app.title + '">×</button>' +
      '<button class="light min" aria-label="Minimise ' + app.title + '">−</button>' +
      '<button class="light max" aria-label="Zoom ' + app.title + '">+</button></div>' +
      '<h2 class="win-title">' + app.title + '</h2><span></span></header><div class="win-body"></div>';
    place(w, app);
    windowsEl.appendChild(w);
    app.render($('.win-body', w), w);
    wins[id] = w;
    bindWin(w);
    focusWin(w);
    bounce(id);
    updateDock();
    if (opts && opts.project) $('.win-body', w).openProject(opts.project);
    return w;
  }

  function place(w, app) {
    var top = 30, bottom = 96, vw = window.innerWidth, vh = window.innerHeight;
    var width = Math.min(app.w, vw - 40), height = Math.min(app.h, vh - top - bottom - 16);
    var left = (vw - width) / 2 + (cascade - 2) * 28;
    var y = top + Math.max(12, (vh - top - bottom - height) / 2) + (cascade - 2) * 24;
    cascade = (cascade + 1) % 5;
    left = Math.max(10, Math.min(left, vw - width - 10));
    y = Math.max(top + 8, Math.min(y, vh - height - bottom));
    w.style.left = left + 'px'; w.style.top = y + 'px';
    w.style.width = width + 'px'; w.style.height = height + 'px';
  }

  function bindWin(w) {
    var bar = $('.win-bar', w);
    $('.light.close', w).addEventListener('click', function () { closeWin(w); });
    $('.light.min', w).addEventListener('click', function () { minimizeWin(w); });
    $('.light.max', w).addEventListener('click', function () { w.classList.toggle('maxed'); });
    bar.addEventListener('dblclick', function (e) { if (!e.target.closest('button')) w.classList.toggle('maxed'); });
    w.addEventListener('pointerdown', function () { focusWin(w); }, true);
    w.addEventListener('focusin', function () { if (!w.classList.contains('active')) focusWin(w); });

    bar.addEventListener('pointerdown', function (e) {
      if (e.button !== 0 || e.target.closest('button') || w.classList.contains('maxed') || isMobile()) return;
      var dx = e.clientX - w.offsetLeft, dy = e.clientY - w.offsetTop;
      bar.setPointerCapture(e.pointerId);
      function move(ev) {
        var x = Math.max(80 - w.offsetWidth, Math.min(ev.clientX - dx, window.innerWidth - 80));
        var y = Math.max(30, Math.min(ev.clientY - dy, window.innerHeight - 44));
        w.style.left = x + 'px'; w.style.top = y + 'px';
      }
      function up() { bar.removeEventListener('pointermove', move); bar.removeEventListener('pointerup', up); bar.removeEventListener('pointercancel', up); }
      bar.addEventListener('pointermove', move); bar.addEventListener('pointerup', up); bar.addEventListener('pointercancel', up);
    });
  }

  function focusWin(w) {
    if (!w) { $('#mb-app').textContent = 'Desktop'; return; }
    if (!w.classList.contains('active') || w.style.zIndex < z) w.style.zIndex = ++z;
    $$('.win.active').forEach(function (o) { if (o !== w) o.classList.remove('active'); });
    w.classList.add('active');
    $('#mb-app').textContent = APPS[w.dataset.app].title;
    if (w.onFocus) w.onFocus();
  }

  function topWindow() {
    var best = null;
    $$('.win:not(.minimized):not(.closing)').forEach(function (w) { if (!best || +w.style.zIndex > +best.style.zIndex) best = w; });
    return best;
  }

  function closeWin(w) {
    if (!w || w.classList.contains('closing')) return;
    delete wins[w.dataset.app];
    w.classList.add('closing');
    setTimeout(function () { w.remove(); }, reduceMotion.matches ? 0 : 140);
    updateDock();
    var next = topWindow(); next === w ? focusWin(null) : focusWin(next);
  }

  function minimizeWin(w) {
    w.classList.add('minimized'); w.classList.remove('active');
    focusWin(topWindow());
  }

  /* ================= Dock & desktop icons ================= */

  function buildDock() {
    DOCK.forEach(function (id) {
      if (id === '|') { dockEl.appendChild(el('span', 'dock-sep')); return; }
      var label = APPS[id].label || APPS[id].title;
      var b = el('button', 'dock-item', icon(id) + '<span class="dock-tip">' + label + '</span>');
      b.dataset.app = id;
      b.setAttribute('aria-label', label);
      b.addEventListener('click', function () { openApp(id); });
      dockEl.appendChild(b);
    });
    var items = $$('.dock-item', dockEl);
    dockEl.addEventListener('mousemove', function (e) {
      if (reduceMotion.matches) return;
      items.forEach(function (it) {
        var r = it.getBoundingClientRect(), d = Math.abs(e.clientX - (r.left + r.width / 2));
        it.style.setProperty('--s', (1 + 0.45 * Math.max(0, 1 - d / 130)).toFixed(3));
      });
    });
    dockEl.addEventListener('mouseleave', function () { items.forEach(function (it) { it.style.setProperty('--s', 1); }); });
  }

  function updateDock() { $$('.dock-item', dockEl).forEach(function (b) { b.classList.toggle('open', !!wins[b.dataset.app]); }); }
  function bounce(id) {
    var b = $('.dock-item[data-app="' + id + '"]', dockEl);
    if (!b || reduceMotion.matches) return;
    b.classList.remove('bounce'); void b.offsetWidth; b.classList.add('bounce');
  }

  function buildIcons() {
    var box = $('#icons'), shown = {};
    DESKTOP_ICONS.forEach(function (d) { shown[d[0]] = true; addIcon(d[0], d[1], ''); });
    Object.keys(APPS).forEach(function (id) { if (!shown[id]) addIcon(id, APPS[id].label || APPS[id].title, 'mobile-only'); });
    function addIcon(id, label, cls) {
      var b = el('button', 'dicon ' + cls, icon(id) + '<span>' + label + '</span>');
      b.addEventListener('click', function () { openApp(id); });
      box.appendChild(b);
    }
  }

  /* ================= Spotlight ================= */

  var spot, spotIn, spotList, spotItems = [], spotSel = 0;

  function spotlightEntries() {
    var list = Object.keys(APPS).map(function (id) { return { label: APPS[id].title, hint: 'App', icon: id, run: function () { openApp(id); } }; });
    DATA.projects.forEach(function (p) { list.push({ label: p.name + ' — ' + p.sub, hint: 'Project', icon: 'projects', run: function () { openApp('projects', { project: p.id }); } }); });
    list.push(
      { label: 'Download résumé', hint: 'PDF', glyph: '⤓', run: function () { var a = el('a'); a.href = DATA.resume; a.download = ''; a.click(); } },
      { label: 'Email ' + DATA.email, hint: 'Link', glyph: '✉', run: function () { location.href = 'mailto:' + DATA.email; } },
      { label: 'LinkedIn', hint: 'Link', glyph: 'in', run: function () { window.open(DATA.linkedin, '_blank', 'noopener'); } },
      { label: 'GitHub', hint: 'Link', glyph: 'gh', run: function () { window.open(DATA.github, '_blank', 'noopener'); } },
      { label: 'Toggle dark mode', hint: 'Action', glyph: '◐', run: function () { setTheme(); } },
      { label: 'Change wallpaper', hint: 'Action', glyph: '▧', run: nextWall },
      { label: 'Restart', hint: 'Action', glyph: '↻', run: restart }
    );
    versions().forEach(function (v) { list.push({ label: 'Portfolio ' + v + ' — ' + (DATA.versionLabels[v] || ''), hint: 'Version', glyph: v, run: function () { location.href = '/' + v + '/'; } }); });
    return list;
  }

  function openSpotlight() { spot.hidden = false; spotIn.value = ''; filterSpot(); spotIn.focus(); }
  function closeSpotlight() { spot.hidden = true; }
  function filterSpot() {
    var q = spotIn.value.trim().toLowerCase();
    spotItems = spotlightEntries().filter(function (e) { return !q || (e.label + ' ' + e.hint).toLowerCase().indexOf(q) !== -1; }).slice(0, 9);
    spotSel = 0;
    spotList.innerHTML = '';
    spotItems.forEach(function (e, i) {
      var li = el('li', '', (e.icon ? icon(e.icon) : '<span class="glyph">' + e.glyph + '</span>') + '<span></span><small>' + e.hint + '</small>');
      li.children[1].textContent = e.label;
      li.setAttribute('role', 'option');
      li.addEventListener('click', function () { runSpot(i); });
      li.addEventListener('mousemove', function () { selectSpot(i); });
      spotList.appendChild(li);
    });
    selectSpot(0);
  }
  function selectSpot(i) { spotSel = i; $$('li', spotList).forEach(function (li, j) { li.setAttribute('aria-selected', String(i === j)); if (i === j) li.scrollIntoView({ block: 'nearest' }); }); }
  function runSpot(i) { var e = spotItems[i]; closeSpotlight(); if (e) e.run(); }

  /* ================= System: theme, wallpaper, clock, menu, boot ================= */

  var WALLS = ['harbour', 'interchange', 'dusk'];
  function setTheme(t) {
    t = t || (root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark');
    root.setAttribute('data-theme', t); local.set('os-theme', t);
  }
  function nextWall() {
    var cur = WALLS.indexOf(root.getAttribute('data-wall')), next = WALLS[(cur + 1) % WALLS.length];
    root.setAttribute('data-wall', next); local.set('os-wall', next);
  }

  function tickClock() {
    var now = new Date();
    $('#mb-clock').textContent = now.toLocaleDateString(undefined, { weekday: 'short', day: 'numeric', month: 'short' }) + '  ' + now.toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit' });
    $('#lock-time').textContent = now.toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit' });
    $('#lock-date').textContent = now.toLocaleDateString(undefined, { weekday: 'long', day: 'numeric', month: 'long' });
    tickKeralaTime();
  }
  function tickKeralaTime() {
    var t;
    try { t = new Date().toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit', timeZone: 'Asia/Kolkata' }); } catch (e) { t = ''; }
    $$('[data-kerala-time]').forEach(function (n) { n.textContent = t; });
  }

  function toggleMenu(open) {
    var menu = $('#sys-menu'), btn = $('#mb-logo');
    open = open == null ? menu.hidden : open;
    menu.hidden = !open; btn.setAttribute('aria-expanded', String(open));
    if (open) { var first = $('button', menu); if (first) first.focus(); }
  }

  function toast(title, text) {
    var t = $('#toast');
    t.innerHTML = '<b></b><span></span>';
    t.firstChild.textContent = title; t.lastChild.textContent = text;
    t.hidden = false;
    clearTimeout(toast.timer);
    toast.timer = setTimeout(function () { t.hidden = true; }, 7000);
  }

  function boot(force) {
    var bootEl = $('#boot');
    if (!force && session.get('os-booted')) { bootEl.remove(); welcome(false); return; }
    var ms = reduceMotion.matches ? 300 : 1600;
    bootEl.style.setProperty('--boot-ms', ms + 'ms');
    bootEl.hidden = false; bootEl.classList.remove('run'); void bootEl.offsetWidth; bootEl.classList.add('run');
    setTimeout(function () { bootEl.hidden = true; showLock(); }, ms + 150);
  }

  function showLock() {
    var lock = $('#lock');
    lock.hidden = false; lock.classList.remove('leaving');
    $('#lock-enter').focus();
    function enter(e) {
      if (e && e.type === 'keydown' && (e.key === 'Tab' || e.key === 'Shift')) return;
      document.removeEventListener('keydown', enter); lock.removeEventListener('click', enter);
      session.set('os-booted', '1');
      lock.classList.add('leaving');
      setTimeout(function () { lock.hidden = true; welcome(true); }, reduceMotion.matches ? 0 : 330);
    }
    document.addEventListener('keydown', enter); lock.addEventListener('click', enter);
  }

  function welcome(first) {
    if (!isMobile() && !topWindow()) openApp('about');
    if (first) toast('Welcome aboard 👋', isMobile() ? 'Tap an app to open it. Try the Terminal.' : 'Drag windows around, open apps from the dock, or press Ctrl K to search. Try the Terminal.');
  }

  function restart() {
    Object.keys(wins).forEach(function (id) { wins[id].remove(); delete wins[id]; });
    updateDock(); focusWin(null);
    if (!$('#boot')) {
      var b = el('div', 'boot', '<div class="boot-logo">SP</div><div class="boot-bar"><span></span></div>');
      b.id = 'boot'; b.setAttribute('aria-hidden', 'true'); document.body.appendChild(b);
    }
    boot(true);
  }

  /* ================= Wiring ================= */

  function init() {
    windowsEl = $('#windows'); dockEl = $('#dock');
    spot = $('#spotlight'); spotIn = $('#spot-in'); spotList = $('#spot-list');
    buildDock(); buildIcons();
    tickClock(); setInterval(tickClock, 15000);

    document.addEventListener('click', function (e) {
      var opener = e.target.closest('[data-open]');
      if (opener) { toggleMenu(false); openApp(opener.dataset.open); return; }
      var act = e.target.closest('[data-act]');
      if (act) {
        toggleMenu(false);
        ({ wall: nextWall, theme: function () { setTheme(); }, spotlight: openSpotlight, restart: restart })[act.dataset.act]();
        return;
      }
      if (!e.target.closest('#sys-menu, #mb-logo')) toggleMenu(false);
    });
    $('#mb-logo').addEventListener('click', function () { toggleMenu(); });
    $('#mb-theme').addEventListener('click', function () { setTheme(); });
    $('#mb-wall').addEventListener('click', nextWall);
    $('#mb-search').addEventListener('click', openSpotlight);

    spotIn.addEventListener('input', filterSpot);
    spotIn.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowDown') { e.preventDefault(); selectSpot(Math.min(spotItems.length - 1, spotSel + 1)); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); selectSpot(Math.max(0, spotSel - 1)); }
      else if (e.key === 'Enter') { e.preventDefault(); runSpot(spotSel); }
    });
    spot.addEventListener('click', function (e) { if (e.target === spot) closeSpotlight(); });

    document.addEventListener('keydown', function (e) {
      if (!$('#lock').hidden || ($('#boot') && !$('#boot').hidden)) return;
      var typing = /INPUT|TEXTAREA/.test(document.activeElement.tagName);
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); spot.hidden ? openSpotlight() : closeSpotlight(); }
      else if (e.key === '/' && !typing && spot.hidden) { e.preventDefault(); openSpotlight(); }
      else if (e.key === 'Escape') {
        if (!spot.hidden) closeSpotlight();
        else if (!$('#sys-menu').hidden) { toggleMenu(false); $('#mb-logo').focus(); }
        else closeWin(topWindow());
      }
    });

    window.__osReady = true;
    boot(false);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
