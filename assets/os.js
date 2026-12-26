/* Sainjal OS — window manager, dock, spotlight and apps. Content lives in DATA below.
   Public portfolio: no client names, internal codenames, phone numbers or other private details. */
(function () {
  'use strict';

  /* ================= Content ================= */

  var DATA = {
    name: 'Sainjal Poly',
    role: 'Solution Architect',
    photo: 'assets/img/me/avatar-512.jpg',
    portrait: 'assets/img/me/portrait-720.jpg',
    tagline: 'I build the software that <em>moves the world’s cargo.</em>',
    location: 'Ernakulam, Kerala, India',
    email: 'sainjalpoly123@gmail.com',
    linkedin: 'https://www.linkedin.com/in/sainjal-poly/',
    github: 'https://github.com/sainjalpolys',
    resume: 'attachments/Sainjal_Poly_Resume.pdf',
    summary: 'Solution Architect with 8+ years building distributed, event-driven systems for global logistics, strong in data structures, algorithms and system design. I turn ambiguous requirements into clear designs — architecture, APIs, data models, integrations and infrastructure — defend trade-offs on performance, security, reliability and cost, and stay hands-on in Java and Spring Boot on GCP while leading the team.',
    focus: ['Backend Engineering', 'Distributed Systems', 'System Design', 'Microservices', 'Event-Driven', 'Cloud-Native', 'AI-assisted Engineering'],
    stats: [['8+', 'years in enterprise backend'], ['2', 'platforms built end to end'], ['10+', 'frameworks developed'], ['15+', 'partner integrations']],
    whatIDo: [
      ['Design', 'Turn fuzzy requirements into clear architecture: service boundaries, APIs, data models, integrations and the trade-offs behind them — written up as design docs people actually read.'],
      ['Build', 'Stay hands-on in Java 25 and Spring Boot 4 on Google Cloud: the shared frameworks, the tricky engines, and the bits everyone else builds on.'],
      ['Lead', 'Set the engineering bar with standards, reviews and CI/CD, mentor the team, and own platforms end to end — from first design to production.']
    ],
    facts: [['Based in', 'Ernakulam, Kerala · works remotely with teams in Europe'], ['Company', 'Rappit · since June 2018'], ['Education', 'B.Tech Computer Science & Engineering, FISAT (M G University), GPA 8.50/10'], ['Domain', 'Global container logistics: rates, quotes, orders, planning, fleet, invoicing'], ['Exploring', 'GenAI, LLM agents and AI-assisted engineering']],
    voyage: [
      { when: '2014 – 2018', title: 'Set sail', place: 'FISAT · M G University', text: 'B.Tech in Computer Science & Engineering, GPA 8.50/10. Best subjects: English and Math — which still shows in how I work.', points: ['Data structures, algorithms and software engineering foundations', 'Final-year projects in automation and testing'] },
      { when: '2017', title: 'First harbour · TCS', place: 'Software Intern · TCS, Kochi', text: 'Built a cross-browser Selenium tool that captures the locators of any element on a page, so testers could write automation faster.', points: ['Selenium WebDriver across browsers', 'First taste of building tools other engineers use'] },
      { when: 'Jun 2018', title: 'Associate Software Engineer', place: 'Rappit · Remote', text: 'Java, Spring and my first enterprise logistics platform — learning the domain from master data to invoicing.', points: ['Java, Spring, Hibernate and SQL in production', 'Feature work across procurement, sales and operations modules'] },
      { when: 'Jan 2020', title: 'Software Engineer', place: 'Rappit · Remote', text: 'Data structures, algorithms and the core framework every module runs on.', points: ['Core framework: search and sort, attachments, caching, ACL, record locking', 'Job engine, expiry processing and dashboards', 'Search scaled out with Apache Solr sharding and caching'] },
      { when: 'Jan 2022', title: 'Team Lead', place: 'Rappit · Remote', text: 'Leading the team that ships it — Core Java, delivery and code reviews.', points: ['Quotation and business-rules engine for procurement, sales and tenders', 'Partner integrations for route planning, carrier booking, tracking and documents', 'Code reviews and delivery planning'] },
      { when: 'Jan 2023', title: 'Technical Lead', place: 'Rappit · Remote', text: 'Owning a transport management platform end to end: design, integrations, CI/CD and performance.', points: ['Five business domains: procurement, sales, operations, finance, customer portals', 'Bill of Lading and customer portals', 'Jenkins CI/CD and performance tuning'] },
      { when: 'Jan 2024 — now', title: 'Associate Solution Architect', place: 'Rappit · Remote', text: 'Architecture, solution design and a cloud-native logistics platform on Google Cloud — microservices, events and the shared building blocks they run on.', points: ['Shared platform framework used by every microservice', 'Event-driven integration, search read models, dynamic security', 'Design docs, architecture reviews and engineering standards'] }
    ],
    nextPort: 'Next port: GenAI & LLM apps — where agents and automation fit inside dependable enterprise systems.',
    projects: [
      {
        id: 'cloud', name: 'Logistics Cloud Platform', sub: 'Cloud-native logistics & TMS platform', status: 'ongoing', role: 'Solution Architect',
        where: 'Global logistics provider · Europe', stack: ['Java 25', 'Spring Boot 4', 'PostgreSQL', 'Elasticsearch', 'GCP', 'Angular'],
        blurb: 'A modern platform for planning, pricing and tracking container movements — microservices, event-driven, built for scale on Google Cloud.',
        flow: [['Web & partners', 'portals · REST APIs'], ['Edge', 'SAML2 SSO · JWT · RBAC'], ['Microservices', 'Cloud Run · Spring Boot'], ['Outbox', 'Pub/Sub async events'], ['Read / write', 'PostgreSQL · Elasticsearch']],
        points: [
          'Architected the shared platform framework of reusable modules — security, persistence, search, streaming, caching and audit — that every microservice builds on.',
          'Designed event-driven integration with the Transactional Outbox pattern over GCP Pub/Sub, removing dual-write inconsistency and decoupling services.',
          'Built a CQRS-style read path on Elasticsearch (outbox-fed index sync, bulk indexing, aggregations) that keeps search traffic off the transactional database.',
          'Architected a fully dynamic RBAC and field-level authorization engine, configured at runtime and served from cache-aside caches off the request path.',
          'Designing cost calculation and route optimisation for multi-leg container moves, modelling legs, modes and tariffs as a weighted graph.',
          'Engineered async and batch processing on Cloud Tasks and Cloud Scheduler — bulk uploads, jobs, data migration — with status and retry so screens can follow long-running work.',
          'Set the engineering bar: HLD / LLD design docs, architecture and code reviews, and GitHub Actions CI/CD across five environments with code-quality gates.'
        ]
      },
      {
        id: 'tms', name: 'Integrated TMS', sub: 'Transport management, quote to invoice', status: 'done', role: 'Technical Lead',
        where: 'Container logistics company · Europe', stack: ['Java', 'Hibernate', 'MSSQL', 'Apache Solr', 'Jenkins'],
        blurb: 'One system for procurement, sales, operations, finance and customer portals — from the first quote to the final invoice.',
        points: [
          'Owned the TMS end to end across five business domains — procurement, sales, operations, finance and customer portals — for global container movements.',
          'Designed the core framework: search and sort, attachments, caching, ACL, record locking, job engine, expiry processor and dashboards.',
          'Built the quotation and pricing engine for procurement, sales and tenders, including route suggestions.',
          'Integrated 5+ partner systems — route planning, carrier booking, tracking, document management and booking platforms — and shipped the Bill of Lading and customer portals.',
          'Scaled search horizontally with Solr sharding and caching; automated delivery with Jenkins CI/CD.'
        ]
      }
    ],
    /* Engineering highlights: the kinds of systems designed and built, described without client specifics. */
    highlights: [
      ['Platform building blocks', 'Shared modules for security, persistence, search, streaming, caching and audit, plus shared Angular packages — so each new service starts from a working base.'],
      ['Events without dual writes', 'Transactional outbox feeding Pub/Sub, keeping search indexes and older systems in sync without losing or duplicating changes.'],
      ['Search that scales', 'CQRS read models on Elasticsearch with bulk indexing and aggregations; earlier, Solr sharding for fast-growing data.'],
      ['Security by configuration', 'Runtime-configurable roles and field-level permissions, SAML2 single sign-on, JWT and secrets kept in KMS and Secret Manager.'],
      ['Pricing & routing engines', 'Cost calculation and route optimisation for multi-leg moves as a weighted graph; quotation and business-rules engines for sales and procurement.'],
      ['Rates & currencies', 'Normalising rate agreements into searchable rate lines, and a shared exchange-rate library for consistent currency conversion.'],
      ['Long-running work', 'Cloud Tasks and Scheduler pipelines for bulk uploads and migrations, with status and retry endpoints so users can follow and recover their jobs.'],
      ['Real-time collaboration', 'A notification hub with server-sent events, plus edit leases and optimistic concurrency so two people don’t overwrite each other.'],
      ['Audit you can read', 'Change-set based audit logging with human-readable record labels, so “who changed what” has a clear answer.'],
      ['Documents on demand', 'A document generation service for offers, quotations and business documents.'],
      ['AI-assisted engineering', 'Coding-standard and review skills for AI coding assistants, so the whole team gets consistent, standards-aware help.'],
      ['Design docs & standards', 'Software design documents, architecture reviews, coding standards and pre-PR review checklists.']
    ],
    skills: [
      { id: 'design', name: 'System Design', note: 'Leading designs since 2022', groups: [['', ['HLD', 'LLD', 'Scalability', 'High availability', 'Caching', 'Fault tolerance', 'Sharding', 'Async processing', 'API design', 'Data modelling']]] },
      { id: 'dist', name: 'Distributed Systems', note: 'Event-driven by default', groups: [['', ['Event-driven', 'Transactional outbox', 'Pub/Sub', 'CQRS', 'Saga', 'Eventual consistency', 'Concurrency', 'Optimistic locking', 'Microservices', 'Server-sent events']]] },
      { id: 'dsa', name: 'Data Structures & Algorithms', note: 'Left brain at work', groups: [['', ['Time complexity', 'Space complexity', 'Big-O analysis', 'Hashing', 'Trees & graphs', 'BFS / DFS', 'Shortest paths', 'Binary search', 'Heaps']]] },
      { id: 'soft', name: 'Software Design', note: 'Patterns that age well', groups: [['', ['OOP & SOLID', 'Design patterns', 'AOP', 'Domain-driven design', 'Clean layering']]] },
      { id: 'stack', name: 'Tech Stack', note: 'Daily since 2018', groups: [
        ['lang', ['Java 25', 'SQL', 'TypeScript', 'JavaScript', 'Python']],
        ['backend', ['Spring Boot 4', 'Spring Security', 'Spring Data JPA', 'Hibernate', 'OpenFeign', 'REST', 'OpenAPI']],
        ['frontend', ['Angular', 'Micro-frontends (Native Federation)']],
        ['gcp', ['Cloud Run', 'Pub/Sub', 'Cloud Tasks', 'Cloud Scheduler', 'Secret Manager', 'KMS', 'Cloud Logging', 'Cloud Storage', 'BigQuery']],
        ['data', ['PostgreSQL', 'MSSQL', 'Elasticsearch', 'Apache Solr', 'Redis', 'Memcached']],
        ['infra', ['Docker', 'Kubernetes', 'GitHub Actions', 'GitLab CI', 'Jenkins', 'Maven', 'Git']],
        ['security', ['RBAC', 'Field-level authorization', 'SAML2 SSO', 'JWT', 'KMS']]
      ] },
      { id: 'lead', name: 'Leadership', note: 'Design docs people read', groups: [['', ['Tech leadership', 'Design docs & RFCs', 'Architecture reviews', 'Code reviews', 'Engineering standards', 'Mentoring', 'Ownership']]] },
      { id: 'ai', name: 'AI & What’s Next', note: 'The next port', groups: [['', ['GenAI & LLMs', 'AI coding assistants', 'Prompt & skill design', 'Python', 'OpenCV', 'Selenium']]] }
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
  var lightQuery = window.matchMedia('(prefers-color-scheme: light)');
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  function motionOff() { return reduceMotion.matches || root.classList.contains('calm'); }
  function isMobile() { return mobileQuery.matches; }
  function store(kind) {
    return {
      get: function (k) { try { return window[kind].getItem(k); } catch (e) { return null; } },
      set: function (k, v) { try { window[kind].setItem(k, v); } catch (e) { /* storage blocked: settings just won't stick */ } },
      del: function (k) { try { window[kind].removeItem(k); } catch (e) { /* ignore */ } }
    };
  }
  var local = store('localStorage'), session = store('sessionStorage');
  function el(tag, cls, html) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (html != null) n.innerHTML = html;
    return n;
  }
  /* Content slides in, item by item, when a view appears. */
  function stagger(container) {
    if (motionOff()) return;
    Array.prototype.slice.call(container.children, 0, 14).forEach(function (c, i) {
      c.classList.remove('rise'); void c.offsetWidth; c.style.setProperty('--i', i); c.classList.add('rise');
    });
  }
  function chips(list, extra) { return '<ul class="chips' + (extra ? ' ' + extra : '') + '">' + list.map(function (c) { return '<li>' + c + '</li>'; }).join('') + '</ul>'; }
  function currentVersion() { var m = location.pathname.match(/\/(v\d+)\//); return m ? m[1] : ''; }
  function versions() {
    var list = window.PORTFOLIO_VERSIONS || ['v1', 'v2', 'v3', 'v4', 'v5'];
    return list.filter(function (v) { return v !== 'v5' && v !== currentVersion(); });
  }
  function timeStr(d, tz) {
    try { return d.toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit', timeZone: tz }); } catch (e) { return d.toLocaleTimeString(); }
  }

  /* ================= Icons =================
     Big Sur-style, drawn from scratch. Gradients live once in DEFS: gradients inside a
     display:none SVG don't paint in Chrome, so icons must not carry their own. */

  var FONT = "-apple-system,BlinkMacSystemFont,'SF Pro Display',Inter,'Segoe UI',sans-serif";
  function lin(id, a, b, x2, y2) { return '<linearGradient id="os-' + id + '" x1="0" y1="0" x2="' + (x2 || 0) + '" y2="' + (y2 == null ? 1 : y2) + '"><stop offset="0" stop-color="' + a + '"/><stop offset="1" stop-color="' + b + '"/></linearGradient>'; }
  var DEFS = '<svg class="svg-defs" aria-hidden="true" focusable="false"><defs>' +
    '<linearGradient id="os-gloss" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".32"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/></linearGradient>' +
    '<radialGradient id="os-orb" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#ff8ad8"/><stop offset=".35" stop-color="#a35bff"/><stop offset=".7" stop-color="#2f7bff"/><stop offset="1" stop-color="#00d4ff"/></radialGradient>' +
    lin('light', '#ffffff', '#e2e3e8') + lin('white', '#ffffff', '#efeff2') + lin('avatar', '#5ac8fa', '#5856d6', 1, 1) +
    lin('red', '#ff6b5e', '#e5342a') + lin('fback', '#5cb4f2', '#2b84d4') + lin('ffront', '#a8ddff', '#5db5f4') +
    lin('metal', '#f2f3f6', '#a6a9b1') + lin('gear', '#8d9098', '#45484f') + lin('term', '#4b4b50', '#141416') +
    lin('paper', '#fffef8', '#efece0') + lin('yellow', '#ffe36b', '#f5c200') + lin('blue', '#70d2ff', '#1677f2') +
    lin('globe', '#55c8ff', '#0a58d0', 1, 1) + lin('dark', '#5a5a60', '#232326') + lin('black', '#2c2c30', '#000000') +
    lin('pink', '#ff6f91', '#fa2d55') + lin('glass', 'rgba(232,236,244,.75)', 'rgba(150,160,178,.7)') +
    lin('b1', '#5ac8fa', '#0a84ff') + lin('b2', '#5fe08a', '#28b14c') + lin('b3', '#ffc35a', '#ff8a00') + lin('b4', '#d58bff', '#9b4dff') +
    '</defs></svg>';
  function sq(fill) { return '<rect x="6" y="6" width="88" height="88" rx="20" fill="' + fill + '"/>'; }
  var GLOSS = '<rect x="6" y="6" width="88" height="88" rx="20" fill="url(#os-gloss)"/><rect x="6.4" y="6.4" width="87.2" height="87.2" rx="19.6" fill="none" stroke="rgba(0,0,0,.14)" stroke-width=".8"/>';
  var BAND = 'M6 32V26A20 20 0 0 1 26 6H74A20 20 0 0 1 94 26V32Z';
  var ICONS = {
    about: sq('url(#os-light)') + '<clipPath id="os-face"><circle cx="50" cy="42" r="23"/></clipPath>' +
      '<circle cx="50" cy="42" r="24.5" fill="url(#os-avatar)"/><image href="assets/img/me/avatar-192.jpg" x="27" y="19" width="46" height="46" clip-path="url(#os-face)" preserveAspectRatio="xMidYMid slice"/>' +
      '<rect x="29" y="71" width="42" height="4.5" rx="2.25" fill="#a9acb6"/><rect x="36" y="79.5" width="28" height="3.5" rx="1.75" fill="#cbcdd4"/>',
    experience: sq('url(#os-white)') + '<path d="' + BAND + '" fill="url(#os-red)"/>' +
      '<text x="50" y="25" text-anchor="middle" font-family="' + FONT + '" font-size="12.5" font-weight="700" letter-spacing="1.5" fill="#fff">JUN</text>' +
      '<text x="50" y="78" text-anchor="middle" font-family="' + FONT + '" font-size="42" font-weight="300" fill="#1d1d1f">18</text>',
    projects: sq('url(#os-light)') + '<path d="M19 32a5 5 0 0 1 5-5h14.5l5.5 5.5h32a5 5 0 0 1 5 5V70a5 5 0 0 1-5 5H24a5 5 0 0 1-5-5z" fill="url(#os-fback)"/>' +
      '<path d="M17 43a5 5 0 0 1 5-5h56a5 5 0 0 1 5 5v27a5 5 0 0 1-5 5H22a5 5 0 0 1-5-5z" fill="url(#os-ffront)"/>' +
      '<path d="M22 41.5h56" stroke="rgba(255,255,255,.7)" stroke-width="1.2"/>',
    skills: sq('url(#os-white)') + '<path d="M20 78h60" stroke="#d3d5db" stroke-width="2" stroke-linecap="round"/>' +
      '<rect x="22" y="50" width="11" height="26" rx="3.5" fill="url(#os-b1)"/><rect x="37" y="34" width="11" height="42" rx="3.5" fill="url(#os-b2)"/>' +
      '<rect x="52" y="44" width="11" height="32" rx="3.5" fill="url(#os-b3)"/><rect x="67" y="24" width="11" height="52" rx="3.5" fill="url(#os-b4)"/>',
    terminal: sq('url(#os-term)') + '<rect x="12" y="12" width="76" height="76" rx="14" fill="none" stroke="rgba(255,255,255,.08)"/>' +
      '<text x="20" y="45" font-family="Menlo,Consolas,monospace" font-size="21" font-weight="700" fill="#f5f5f7">&gt;_</text>',
    notes: sq('url(#os-paper)') + '<path d="' + BAND + '" fill="url(#os-yellow)"/><path d="M6 32.5H94" stroke="#bf9a00" stroke-width="1.3" stroke-dasharray="1.6 2.6"/>' +
      '<path d="M18 46H82M18 57H82M18 68H82M18 79H62" stroke="#d6d2c4" stroke-width="1.8" stroke-linecap="round"/>',
    resume: sq('url(#os-light)') + '<path d="M27 15h31l16 16v54H27z" fill="#fff" stroke="#cfd1d8"/><path d="M58 15v16h16" fill="#eceef2" stroke="#cfd1d8"/>' +
      '<circle cx="38" cy="30" r="6" fill="url(#os-avatar)"/><path d="M33 45h32M33 52h32M33 59h24M33 66h20" stroke="#c4c7cf" stroke-width="2.6" stroke-linecap="round"/>' +
      '<rect x="51" y="64" width="32" height="18" rx="5" fill="url(#os-red)"/><text x="67" y="77" text-anchor="middle" font-family="' + FONT + '" font-size="11" font-weight="800" fill="#fff">CV</text>',
    mail: sq('url(#os-blue)') + '<rect x="19" y="29" width="62" height="42" rx="5" fill="#fff"/>' +
      '<path d="M21 68l21-17M79 68L58 51" stroke="#e2e9f3" stroke-width="2"/><path d="M21 31.5l29 21.5 29-21.5" fill="none" stroke="#bfd0e6" stroke-width="2.6" stroke-linejoin="round"/>',
    browser: sq('url(#os-light)') + '<circle cx="50" cy="50" r="30" fill="url(#os-globe)"/>' +
      '<g fill="none" stroke="rgba(255,255,255,.6)" stroke-width="1.7"><ellipse cx="50" cy="50" rx="12.5" ry="30"/><path d="M50 20v60M20 50h60M24.5 35h51M24.5 65h51"/></g>' +
      '<ellipse cx="40" cy="34" rx="12" ry="6.5" fill="rgba(255,255,255,.28)" transform="rotate(-25 40 34)"/>',
    settings: sq('url(#os-metal)') + '<circle cx="50" cy="50" r="25" fill="none" stroke="url(#os-gear)" stroke-width="12" stroke-dasharray="6.5 6.59"/>' +
      '<circle cx="50" cy="50" r="22" fill="url(#os-gear)"/><circle cx="50" cy="50" r="15" fill="none" stroke="rgba(255,255,255,.22)" stroke-width="1.6"/>' +
      '<circle cx="50" cy="50" r="8.5" fill="url(#os-metal)"/>',
    music: sq('url(#os-pink)') + '<path d="M42 28l28-6v38" fill="none" stroke="#fff" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"/>' +
      '<path d="M42 28v38" stroke="#fff" stroke-width="6" stroke-linecap="round"/><ellipse cx="35" cy="67" rx="9" ry="7.5" fill="#fff"/><ellipse cx="63" cy="61" rx="9" ry="7.5" fill="#fff"/>',
    assistant: sq('url(#os-black)') + '<circle cx="50" cy="50" r="27" fill="url(#os-orb)"/>' +
      '<path d="M26 52c8-10 16 8 24-2s16 10 24 0" fill="none" stroke="rgba(255,255,255,.85)" stroke-width="3" stroke-linecap="round"/>' +
      '<path d="M28 46c7 6 13-8 22 0s15-6 22 2" fill="none" stroke="rgba(255,255,255,.45)" stroke-width="2.2" stroke-linecap="round"/>',
    architecture: sq('url(#os-blue)') +
      '<g stroke="rgba(255,255,255,.18)" stroke-width="1"><path d="M6 26H94M6 46H94M6 66H94M26 6V94M46 6V94M66 6V94"/></g>' +
      '<g fill="#fff"><rect x="18" y="20" width="24" height="16" rx="3"/><rect x="58" y="20" width="24" height="16" rx="3"/><rect x="38" y="62" width="24" height="16" rx="3"/></g>' +
      '<g fill="none" stroke="#fff" stroke-width="2.5" stroke-linecap="round"><path d="M42 28H58M30 36V50H50V62M70 36V50H50"/></g>' +
      '<circle cx="50" cy="50" r="3.5" fill="#ffd60a"/>',
    launchpad: sq('url(#os-dark)') + [['#ff5f57', 24, 24], ['#febc2e', 43, 24], ['#28c840', 62, 24], ['#5ac8fa', 24, 43], ['#af52de', 43, 43], ['#ff9f0a', 62, 43], ['#0a84ff', 24, 62], ['#ff375f', 43, 62], ['#30d158', 62, 62]]
      .map(function (c) { return '<rect x="' + c[1] + '" y="' + c[2] + '" width="14" height="14" rx="4" fill="' + c[0] + '"/>'; }).join(''),
    trash: '<rect x="22" y="18" width="56" height="9" rx="4.5" fill="url(#os-metal)" stroke="rgba(0,0,0,.15)"/>' +
      '<path d="M26 28h48l-5 56a5 5 0 0 1-5 4.6H36a5 5 0 0 1-5-4.6z" fill="url(#os-glass)" stroke="rgba(255,255,255,.7)" stroke-width="1.2"/>' +
      '<path d="M39 35l1.6 46M50 35v46M61 35l-1.6 46" stroke="rgba(255,255,255,.65)" stroke-width="1.6" stroke-linecap="round"/>'
  };
  function icon(id) {
    return '<span class="app-icon"><svg viewBox="0 0 100 100" aria-hidden="true" focusable="false">' + ICONS[id] + (id === 'trash' ? '' : GLOSS) + '</svg></span>';
  }

  /* ================= Settings (appearance, accent, wallpaper, dock) ================= */

  var WALLS = [['valley-dawn', 'Valley · Dawn'], ['valley-night', 'Valley · Night'], ['glass', 'Glass Flow'], ['horizon', 'Horizon'], ['aurora', 'Aurora'],
    ['night-port', 'Night Port'], ['tide', 'Tide'], ['dunes', 'Dunes'], ['dusk', 'Dusk'],
    ['harbour', 'Harbour · 4K photo'], ['interchange', 'Interchange · 4K photo'], ['circuit', 'Circuit · 4K photo'], ['structure', 'Structure · 4K photo'], ['containers', 'Containers · photo']];
  var ACCENTS = [['#0a84ff', 'Blue'], ['#bf5af2', 'Purple'], ['#ff375f', 'Pink'], ['#ff453a', 'Red'], ['#ff9f0a', 'Orange'], ['#30d158', 'Green'], ['#8e8e93', 'Graphite']];
  var settings = {
    theme: local.get('os-theme') || 'auto',
    wall: local.get('os-wall') || 'valley-dawn',
    accent: local.get('os-accent') || '#0a84ff',
    dockSize: +(local.get('os-dock-size') || 56),
    magnify: local.get('os-magnify') !== 'off'
  };
  function applyTheme() {
    var t = settings.theme === 'auto' ? (lightQuery.matches ? 'light' : 'dark') : settings.theme;
    root.setAttribute('data-theme', t);
    emit('settings');
  }
  function setTheme(t) {
    settings.theme = t || (root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark');
    local.set('os-theme', settings.theme); applyTheme();
  }
  function setWall(w) {
    if (!w) { var i = WALLS.map(function (x) { return x[0]; }).indexOf(settings.wall); w = WALLS[(i + 1) % WALLS.length][0]; }
    settings.wall = w; root.setAttribute('data-wall', w); local.set('os-wall', w); emit('settings');
  }
  function setAccent(c) { settings.accent = c; root.style.setProperty('--accent', c); local.set('os-accent', c); emit('settings'); }
  function setDock(size, magnify) {
    if (size != null) { settings.dockSize = size; local.set('os-dock-size', size); }
    if (magnify != null) { settings.magnify = magnify; local.set('os-magnify', magnify ? 'on' : 'off'); }
    fitDock(); emit('settings');
  }
  function resetSettings() {
    ['os-theme', 'os-wall', 'os-accent', 'os-dock-size', 'os-magnify'].forEach(local.del);
    settings = { theme: 'auto', wall: 'valley-dawn', accent: '#0a84ff', dockSize: 56, magnify: true };
    setAccent(settings.accent); setWall('valley-dawn'); applyTheme(); fitDock();
  }
  function toggleFullscreen() {
    if (!document.fullscreenElement) { if (root.requestFullscreen) root.requestFullscreen().catch(function () { toast('Full screen', 'Your browser blocked full screen here.', 'settings'); }); }
    else document.exitFullscreen();
  }

  /* Comfort & accessibility preferences: each is a root class or a screen overlay, saved locally. */
  var PREF_KEYS = { dnd: 'os-dnd', nightShift: 'os-night', calm: 'os-calm', solid: 'os-solid', bigText: 'os-bigtext', dockHide: 'os-dockhide' };
  var prefs = {};
  Object.keys(PREF_KEYS).forEach(function (k) { prefs[k] = local.get(PREF_KEYS[k]) === 'on'; });
  prefs.brightness = +(local.get('os-brightness') || 1);
  function applyPrefs() {
    root.classList.toggle('calm', prefs.calm);
    root.classList.toggle('solid', prefs.solid);
    root.classList.toggle('big-text', prefs.bigText);
    root.classList.toggle('dock-hide', prefs.dockHide);
    root.classList.toggle('night-shift', prefs.nightShift);
    root.style.setProperty('--dim', (1 - prefs.brightness) * 0.75);
  }
  function setPref(k, v) {
    prefs[k] = v;
    if (k === 'brightness') local.set('os-brightness', v); else local.set(PREF_KEYS[k], v ? 'on' : 'off');
    applyPrefs(); emit('settings');
  }
  function clearSiteData() {
    Object.keys(PREF_KEYS).forEach(function (k) { local.del(PREF_KEYS[k]); });
    ['os-brightness', 'os-fs', 'os-widgets'].forEach(local.del);
    ['os-booted', 'os-weather', 'os-reopen'].forEach(session.del);
    Object.keys(PREF_KEYS).forEach(function (k) { prefs[k] = false; });
    prefs.brightness = 1;
    resetSettings(); applyPrefs(); applyWidgets(); emit('settings');
    toast('Data cleared', 'Everything this site saved in your browser has been removed.', 'settings');
  }

  /* Tiny event bus so open windows (Settings, Control Centre, Music) refresh when state changes. */
  var listeners = {};
  function on(name, fn) { (listeners[name] = listeners[name] || []).push(fn); }
  function emit(name) { (listeners[name] || []).forEach(function (fn) { try { fn(); } catch (e) { /* a closed window's listener */ } }); }

  /* ================= Apps ================= */

  var APPS = {
    about:      { title: 'About Me', w: 640, h: 560, render: renderAbout },
    experience: { title: 'Experience', w: 760, h: 520, render: renderExperience },
    projects:   { title: 'Projects', w: 780, h: 580, render: renderProjects },
    architecture: { title: 'Architecture', w: 1000, h: 660, render: renderArchitecture },
    skills:     { title: 'Skills', w: 720, h: 500, render: renderSkills },
    notes:      { title: 'Notes', w: 760, h: 540, render: renderNotes },
    music:      { title: 'Music', w: 720, h: 470, render: renderMusic },
    terminal:   { title: 'Terminal', w: 680, h: 430, render: renderTerminal },
    browser:    { title: 'Portfolio Versions', label: 'Versions', w: 980, h: 640, render: renderBrowser },
    resume:     { title: 'Résumé.pdf', label: 'Résumé', w: 720, h: 680, render: renderResume },
    mail:       { title: 'New Message', label: 'Contact', w: 600, h: 500, render: renderMail },
    settings:   { title: 'Settings', w: 780, h: 540, render: renderSettings }
  };
  /* Things that live in the dock or Launchpad but aren't windows. */
  var SPECIAL = {
    launchpad: { label: 'Launchpad', run: function () { toggleLaunchpad(); } },
    assistant: { label: 'Sai', run: function () { toggleSai(true); } },
    trash: { label: 'Trash', run: function () { toast('Trash is empty', 'Nothing gets thrown away here — everything ships.', 'trash'); } }
  };
  var DOCK = ['launchpad', 'about', 'experience', 'projects', 'architecture', 'skills', 'notes', 'music', '|', 'terminal', 'browser', 'resume', 'mail', 'assistant', 'settings', '|', 'trash'];
  var DESKTOP_ICONS = [['resume', 'Résumé.pdf'], ['architecture', 'Architecture'], ['projects', 'Projects'], ['terminal', 'Terminal'], ['browser', 'Other versions']];
  function label(id) { return SPECIAL[id] ? SPECIAL[id].label : (APPS[id].label || APPS[id].title); }
  function launch(id, opts) { if (SPECIAL[id]) SPECIAL[id].run(); else openApp(id, opts); }

  function renderAbout(body) {
    body.classList.add('pad');
    body.innerHTML =
      '<div class="about-hero"><img class="portrait" src="' + DATA.portrait + '" alt="Portrait of ' + DATA.name + '" width="720" height="900">' +
      '<div class="about-intro"><p class="eyebrow">Hello, I’m</p><h2>' + DATA.name + '</h2>' +
      '<p class="meta">' + DATA.role + ' · 8+ yrs · Java · GCP<br>' + DATA.location + ' · <span data-kerala-time></span> local time</p>' +
      '<p class="tagline">' + DATA.tagline + '</p><p>' + DATA.summary + '</p></div></div>' +
      '<div class="stats">' + DATA.stats.map(function (s) { return '<div class="stat"><b>' + s[0] + '</b><span>' + s[1] + '</span></div>'; }).join('') + '</div>' +
      '<h3 class="sub">What I do</h3><div class="cards3">' + DATA.whatIDo.map(function (w) { return '<div class="card"><b>' + w[0] + '</b><p>' + w[1] + '</p></div>'; }).join('') + '</div>' +
      '<h3 class="sub">At a glance</h3><dl class="facts">' + DATA.facts.map(function (f) { return '<dt>' + f[0] + '</dt><dd>' + f[1] + '</dd>'; }).join('') + '</dl>' +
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
        '<ul class="ticks">' + v.points.map(function (t) { return '<li>' + t + '</li>'; }).join('') + '</ul>' +
        (i === list.length - 1 ? '<p class="next-port">' + DATA.nextPort + '</p>' : '') +
        '<p class="meta" style="margin-top:22px">Stop ' + (i + 1) + ' of ' + list.length + ' · at Rappit since June 2018, building logistics platforms for teams across Europe.</p>';
    }
    show(list.length - 1);
  }

  function renderProjects(body) {
    body.classList.add('pad');
    function grid() {
      body.innerHTML = '<p class="eyebrow">Selected work</p><h2 class="h">Two platforms that move the world’s boxes</h2><p class="meta">Open a folder to look under the hood. Client names are left out on purpose.</p><div class="folder-grid"></div>' +
        '<h3 class="sub">Engineering highlights</h3><p class="meta">The kinds of systems I design and build.</p><div class="hl-grid">' +
        DATA.highlights.map(function (h) { return '<div class="card hl"><b>' + h[0] + '</b><p>' + h[1] + '</p></div>'; }).join('') + '</div>';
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

  /* ================= Architecture: how I design systems, as diagrams ================= */

  var ARCH = {
    process: [
      ['Understand', 'Listen before drawing. Users, business goals, constraints, volumes, deadlines — and what “done” really means.', ['Stakeholder interviews', 'Quality attributes', 'Constraints & risks']],
      ['Model the domain', 'Find the real boundaries: who owns which data, which events matter, and where consistency is non-negotiable.', ['Context map', 'Event storming', 'Data model']],
      ['Decide', 'List the options, weigh the trade-offs, pick one and write down why — so nobody has to re-argue it in six months.', ['Decision records (ADRs)', 'Option comparison', 'Cost estimate']],
      ['Design', 'Turn decisions into something a team can build: services, APIs, data flows, security and what happens when things fail.', ['C4 diagrams', 'HLD / LLD', 'API contracts (OpenAPI)']],
      ['Prove', 'De-risk the scariest part first with a spike, then build the shared foundations everything else stands on.', ['Spike / proof of concept', 'Platform building blocks', 'Load test']],
      ['Run & evolve', 'Ship small, watch it in production, and keep the design honest as the business changes.', ['CI/CD', 'Dashboards & logs', 'Runbooks', 'Design reviews']]
    ],
    nodes: [
      { k: 'users', c: 'client', x: 20, y: 222, w: 140, h: 70, t: 'Users & partners', s: 'web · portals · APIs', d: 'Customers, planners and partner systems reach the platform through web portals and REST APIs.' },
      { k: 'edge', c: 'edge', x: 205, y: 222, w: 145, h: 70, t: 'API edge', s: 'SSO · JWT · RBAC', d: 'One front door. Single sign-on (SAML2), short-lived JWTs and role checks happen here before any service is called.' },
      { k: 'svc1', c: 'compute', x: 405, y: 104, w: 160, h: 58, t: 'Quote service', s: 'Cloud Run · Spring Boot', d: 'Small services, each owning one part of the business and its own data. Stateless containers that scale with traffic.' },
      { k: 'svc2', c: 'compute', x: 405, y: 200, w: 160, h: 58, t: 'Order service', s: 'Cloud Run · Spring Boot', d: 'Each service has a clear boundary and talks to others through APIs and events — never through another service’s tables.' },
      { k: 'svc3', c: 'compute', x: 405, y: 296, w: 160, h: 58, t: 'Rate service', s: 'Cloud Run · Spring Boot', d: 'Services are deployed independently, so one team can ship without waiting for everyone else.' },
      { k: 'db', c: 'data', x: 625, y: 104, w: 160, h: 72, t: 'PostgreSQL', s: 'write model + outbox', d: 'The source of truth. Each change and its outgoing event are saved in the same transaction (the outbox), so nothing is lost or sent twice.' },
      { k: 'bus', c: 'msg', x: 625, y: 250, w: 160, h: 64, t: 'Pub/Sub', s: 'domain events', d: 'Pub/Sub carries domain events to everyone who cares, without the sender needing to know who they are.' },
      { k: 'legacy', c: 'client', x: 830, y: 120, w: 150, h: 60, t: 'Legacy & partners', s: 'kept in sync', d: 'Older systems and partners are updated from the same events, so integrations don’t need special code paths.' },
      { k: 'search', c: 'data', x: 830, y: 250, w: 150, h: 64, t: 'Elasticsearch', s: 'read models', d: 'Read models built from events: fast search, filters and aggregations without touching the transactional database.' },
      { k: 'sched', c: 'async', x: 205, y: 420, w: 145, h: 64, t: 'Scheduler', s: 'nightly · periodic', d: 'Time-based jobs: nightly clean-ups, periodic sync and reminders.' },
      { k: 'tasks', c: 'async', x: 405, y: 420, w: 160, h: 64, t: 'Cloud Tasks', s: 'jobs · retries', d: 'Long-running work — bulk uploads, migrations, documents — runs as background tasks with status and retry.' },
      { k: 'platform', c: 'platform', x: 625, y: 420, w: 355, h: 64, t: 'Platform building blocks', s: 'security · persistence · caching · audit · logging · secrets', d: 'Shared modules every service uses — security, persistence, caching, audit, logging, and secrets in KMS / Secret Manager — so each new service starts from a working base.' }
    ],
    edges: [
      ['M160 257H205'], ['M350 247C378 247 378 133 405 133'], ['M350 257C378 257 378 229 405 229'], ['M350 267C378 267 378 325 405 325'],
      ['M565 133C595 133 595 140 625 140'], ['M565 229C598 229 598 160 625 160'], ['M705 176V250', 'outbox relay'],
      ['M785 282H830'], ['M785 270C808 270 808 150 830 150'], ['M565 325C700 372 860 372 905 314', 'search queries', true],
      ['M350 452H405'], ['M485 420V354']
    ],
    seq: { cols: ['Service', 'Database', 'Relay', 'Pub/Sub', 'Search indexer', 'Legacy sync'], steps: [
      [0, 1, 'BEGIN · save order + outbox row · COMMIT'], [2, 1, 'read unpublished events', true], [2, 3, 'publish OrderCreated'],
      [2, 1, 'mark event as sent', true], [3, 4, 'deliver event'], [3, 5, 'deliver event'], [4, 4, 'upsert document — idempotent'], [5, 5, 'update partner system']
    ] },
    layers: [
      ['Edge & network', 'TLS everywhere, one API gateway, nothing else exposed'], ['Identity', 'Single sign-on with SAML2'], ['Tokens', 'Short-lived JWTs, verified on every call'],
      ['Roles', 'RBAC, configured at runtime'], ['Fields', 'Field-level permissions'], ['Audit', 'Every change recorded']
    ],
    adrs: [
      ['Transactional outbox over dual writes', 'Saving to the database and publishing an event separately meant a crash in between could lose or duplicate events.', 'Write the event to an outbox table in the same transaction; a relay publishes it afterwards.', ['No lost events', 'Consumers can replay'], ['Eventual consistency', 'Consumers must be idempotent']],
      ['Search read models in Elasticsearch', 'Complex filters and full-text search were slowing the transactional database.', 'Build read models from events in Elasticsearch and serve search from there.', ['Fast search and aggregations', 'Database load drops'], ['Index lags by seconds', 'Needs rebuild tooling']],
      ['Serverless containers on Cloud Run', 'A small team, spiky traffic and many services.', 'Run services on Cloud Run instead of operating a Kubernetes cluster.', ['Scales to zero', 'Far less operations work'], ['No shared memory across instances — locks and caches move to shared stores']],
      ['Permissions configured at runtime', 'Customers needed new roles and field rules without waiting for a release.', 'Store RBAC and field-level rules as data, cached off the request path.', ['New roles without a deploy'], ['Cache invalidation and auditing become essential']],
      ['Background tasks for long-running work', 'Bulk uploads and migrations timed out in a normal request.', 'Cloud Tasks with chunked workers, plus status and retry endpoints the screens can follow.', ['No timeouts', 'Users can follow and retry their jobs'], ['More moving parts to monitor']]
    ],
    hats: [['🗣️', 'Translator', 'Turns business goals into technical decisions — and explains them back in plain English.'], ['⚖️', 'Decision-maker', 'Weighs the trade-offs, picks one, and writes down why.'],
      ['🛠️', 'Builder', 'Still writes code, especially the foundations everyone else builds on.'], ['🛡️', 'Guardian', 'Keeps security, reliability and cost in the room when deadlines get loud.'],
      ['🌱', 'Mentor', 'Grows the team through reviews, pairing and clear standards.'], ['✍️', 'Storyteller', 'Draws the diagram and writes the doc people actually read.']],
    toolkit: ['Whiteboard first', 'C4 model', 'Decision records', 'Event storming', 'Sequence diagrams', 'OpenAPI contracts', 'Load tests', 'Dashboards', 'AI assistants']
  };

  function renderArchitecture(body) {
    var panes = [['How I architect', paneProcess], ['Reference architecture', paneReference], ['Events without dual writes', paneOutbox],
      ['Long-running jobs', paneJobs], ['Security in layers', paneSecurity], ['Trade-offs I weigh', paneAdrs], ['Meet the architect', paneMe]];
    body.innerHTML = '<div class="split arch"><nav class="side" aria-label="Architecture"><h3>Architecture</h3></nav><section class="main" aria-live="polite"></section></div>';
    var side = $('.side', body), main = $('.main', body), anim = !motionOff();
    panes.forEach(function (p, i) {
      var b = el('button', 'side-item', p[0]);
      b.addEventListener('click', function () { show(i); });
      side.appendChild(b);
    });
    function show(i) {
      $$('.side-item', side).forEach(function (b, j) { b.setAttribute('aria-current', String(i === j)); });
      main.innerHTML = ''; main.scrollTop = 0;
      panes[i][1]();
      stagger(main);
    }
    var ARROW = '<defs><marker id="arch-arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" class="arrowhead"/></marker></defs>';
    function head(eyebrow, title, intro) { main.insertAdjacentHTML('beforeend', '<p class="eyebrow">' + eyebrow + '</p><h2 class="h">' + title + '</h2><p class="meta">' + intro + '</p>'); }
    function box(n, extra) {
      return '<g class="an an-' + n.c + '" data-k="' + n.k + '" tabindex="0" role="button" aria-label="' + n.t + '"' + (extra || '') + '>' +
        '<rect class="an-box" x="' + n.x + '" y="' + n.y + '" width="' + n.w + '" height="' + n.h + '" rx="12"/>' +
        '<rect class="an-bar" x="' + n.x + '" y="' + n.y + '" width="6" height="' + n.h + '" rx="3"/>' +
        '<text class="an-t" x="' + (n.x + 18) + '" y="' + (n.y + n.h / 2 - 3) + '">' + n.t + '</text>' +
        '<text class="an-s" x="' + (n.x + 18) + '" y="' + (n.y + n.h / 2 + 15) + '">' + n.s + '</text></g>';
    }
    function dot(pathId, i, dur) { return anim ? '<circle r="4.5" class="adot"><animateMotion dur="' + (dur || 2.6) + 's" begin="' + (i * 0.35).toFixed(2) + 's" repeatCount="indefinite" rotate="auto"><mpath href="#' + pathId + '"/></animateMotion></circle>' : ''; }
    function legend() {
      return '<div class="arch-legend">' + [['client', 'Clients & partners'], ['edge', 'Edge & security'], ['compute', 'Services'], ['data', 'Data'], ['msg', 'Messaging'], ['async', 'Background work'], ['platform', 'Platform']]
        .map(function (l) { return '<span class="lg lg-' + l[0] + '">' + l[1] + '</span>'; }).join('') + '</div>';
    }

    function paneProcess() {
      head('My method', 'How I architect a solution', 'Six steps I follow on every system — big or small. Pick a step to see what happens and what it produces.');
      var steps = ARCH.process, svg = '<svg class="arch-svg" viewBox="0 0 1000 170" role="img" aria-label="Six-step architecture process">' + ARROW +
        '<path class="proc-line" d="M90 85H910" marker-end="url(#arch-arr)"/>';
      steps.forEach(function (s, i) {
        var x = 90 + i * 164;
        svg += '<g class="proc-step" data-i="' + i + '" tabindex="0" role="button" aria-label="Step ' + (i + 1) + ': ' + s[0] + '"><circle cx="' + x + '" cy="85" r="34"/><text class="proc-n" x="' + x + '" y="93">' + (i + 1) + '</text>' +
          '<text class="proc-l" x="' + x + '" y="150">' + s[0] + '</text></g>';
      });
      main.insertAdjacentHTML('beforeend', '<div class="diagram">' + svg + '</svg></div><div class="arch-detail" id="proc-detail"></div>');
      function pick(i) {
        $$('.proc-step', main).forEach(function (g) { g.classList.toggle('on', +g.dataset.i === i); });
        var s = steps[i];
        $('#proc-detail', main).innerHTML = '<b>Step ' + (i + 1) + ' · ' + s[0] + '</b><p>' + s[1] + '</p><p class="meta">What it produces</p>' + chips(s[2], 'accent');
      }
      $$('.proc-step', main).forEach(function (g) {
        g.addEventListener('click', function () { pick(+g.dataset.i); });
        g.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pick(+g.dataset.i); } });
      });
      pick(0);
      main.insertAdjacentHTML('beforeend', '<h3 class="sub">Principles behind it</h3><div class="cards3">' + DATA.principles.map(function (p) { return '<div class="card"><b>' + p[0] + '</b><p>' + p[1] + '</p></div>'; }).join('') + '</div>');
    }

    function paneReference() {
      head('Reference architecture', 'A cloud-native logistics platform', 'The shape I use for event-driven platforms on Google Cloud. The dots are requests and events moving through it — click any box to see what it does.');
      var svg = '<svg class="arch-svg" viewBox="0 0 1000 500" role="img" aria-label="Reference architecture diagram">' + ARROW;
      svg += '<rect class="zone" x="388" y="88" width="196" height="282" rx="16"/><text class="zone-l" x="400" y="80">Microservices · Cloud Run</text>';
      svg += '<rect class="zone" x="608" y="88" width="388" height="244" rx="16"/><text class="zone-l" x="620" y="80">Data & events</text>';
      svg += '<rect class="zone" x="188" y="404" width="808" height="94" rx="16"/><text class="zone-l" x="200" y="396">Background work & shared platform</text>';
      ARCH.edges.forEach(function (e, i) {
        svg += '<path id="ae' + i + '" class="ae' + (e[2] ? ' dashed' : '') + '" d="' + e[0] + '" marker-end="url(#arch-arr)"/>' + dot('ae' + i, i);
        if (e[1]) { var m = e[0].match(/M(\d+) (\d+)/) || e[0].match(/M(\d+)\s?(\d+)/); svg += '<text class="edge-l" x="' + (e[1] === 'outbox relay' ? 712 : 700) + '" y="' + (e[1] === 'outbox relay' ? 218 : 382) + '">' + e[1] + '</text>'; }
      });
      ARCH.nodes.forEach(function (n) { svg += box(n); });
      main.insertAdjacentHTML('beforeend', '<div class="diagram">' + svg + '</svg></div>' + legend() + '<div class="arch-detail" id="ref-detail"><b>Click a component</b><p>Every box on the diagram explains its job.</p></div>');
      function pick(k) {
        var n = ARCH.nodes.filter(function (x) { return x.k === k; })[0];
        $$('.an', main).forEach(function (g) { g.classList.toggle('on', g.dataset.k === k); });
        $('#ref-detail', main).innerHTML = '<b>' + n.t + '</b><p>' + n.d + '</p>';
      }
      $$('.an', main).forEach(function (g) {
        g.addEventListener('click', function () { pick(g.dataset.k); });
        g.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pick(g.dataset.k); } });
      });
    }

    function paneOutbox() {
      head('Pattern', 'Events without dual writes', 'The transactional outbox: the change and its event are saved together, then published reliably. Press play to watch one order flow through.');
      var cols = ARCH.seq.cols, steps = ARCH.seq.steps, X = function (i) { return 85 + i * 166; };
      var svg = '<svg class="arch-svg" viewBox="0 0 1000 480" role="img" aria-label="Outbox sequence diagram">' + ARROW;
      cols.forEach(function (c, i) {
        svg += '<line class="life" x1="' + X(i) + '" y1="62" x2="' + X(i) + '" y2="470"/>' +
          '<g class="an an-' + ['compute', 'data', 'msg', 'msg', 'data', 'client'][i] + '"><rect class="an-box" x="' + (X(i) - 70) + '" y="14" width="140" height="46" rx="10"/><text class="an-t center" x="' + X(i) + '" y="42">' + c + '</text></g>';
      });
      steps.forEach(function (s, i) {
        var y = 100 + i * 46, a = X(s[0]), b = X(s[1]), cls = 'seq-step' + (s[3] ? ' dashed' : '');
        if (a === b) svg += '<g class="' + cls + '" style="--i:' + i + '"><path class="ae" d="M' + a + ' ' + (y - 8) + 'h46v18h-40" marker-end="url(#arch-arr)"/><text class="seq-l" x="' + (a + 54) + '" y="' + (y + 4) + '">' + (i + 1) + '. ' + s[2] + '</text></g>';
        else svg += '<g class="' + cls + '" style="--i:' + i + '"><path class="ae" d="M' + a + ' ' + y + 'H' + (b + (b > a ? -6 : 6)) + '" marker-end="url(#arch-arr)"/><text class="seq-l" x="' + ((a + b) / 2) + '" y="' + (y - 8) + '" text-anchor="middle">' + (i + 1) + '. ' + s[2] + '</text></g>';
      });
      main.insertAdjacentHTML('beforeend', '<div class="row"><button class="btn primary" id="seq-play">▶ Play the flow</button></div><div class="diagram seq">' + svg + '</svg></div>' +
        '<div class="cards3"><div class="card"><b>Why</b><p>Saving and publishing separately means a crash in between loses or duplicates events.</p></div>' +
        '<div class="card"><b>How</b><p>One transaction writes the order and an outbox row. A relay publishes it, then marks it sent.</p></div>' +
        '<div class="card"><b>Rule for consumers</b><p>Every consumer is idempotent — receiving the same event twice changes nothing.</p></div></div>');
      var dia = $('.seq', main);
      function play() { dia.classList.remove('playing', 'shown'); void dia.offsetWidth; dia.classList.add(anim ? 'playing' : 'shown'); }
      $('#seq-play', main).addEventListener('click', play);
      if (!anim) dia.classList.add('shown'); else setTimeout(play, 250);
    }

    function paneJobs() {
      head('Pattern', 'Long-running jobs people can follow', 'Bulk uploads and migrations don’t fit in one request. They become background tasks with progress, status and retry.');
      var n = [
        { k: 'u', c: 'client', x: 20, y: 90, w: 150, h: 64, t: 'User / screen', s: 'starts an upload' },
        { k: 'a', c: 'edge', x: 215, y: 90, w: 150, h: 64, t: 'API', s: 'validates · creates task' },
        { k: 'q', c: 'async', x: 410, y: 90, w: 150, h: 64, t: 'Cloud Tasks', s: 'queue · rate limits' },
        { k: 'w', c: 'compute', x: 605, y: 90, w: 160, h: 64, t: 'Worker', s: 'processes in chunks' },
        { k: 's', c: 'data', x: 810, y: 90, w: 170, h: 64, t: 'Task status', s: 'progress · errors' }
      ];
      var svg = '<svg class="arch-svg" viewBox="0 0 1000 280" role="img" aria-label="Background job flow">' + ARROW;
      var paths = ['M170 122H215', 'M365 122H410', 'M560 122H605', 'M765 122H810', 'M685 154C685 230 485 230 485 160', 'M895 154C895 260 95 260 95 160'];
      paths.forEach(function (d, i) { svg += '<path id="aj' + i + '" class="ae' + (i > 3 ? ' dashed' : '') + '" d="' + d + '" marker-end="url(#arch-arr)"/>' + dot('aj' + i, i, i > 3 ? 3.4 : 2); });
      svg += '<text class="edge-l" x="585" y="214" text-anchor="middle">retry with back-off</text><text class="edge-l" x="495" y="268" text-anchor="middle">screen polls status · user can retry</text>';
      n.forEach(function (x) { svg += box(x); });
      main.insertAdjacentHTML('beforeend', '<div class="diagram">' + svg + '</svg></div><ul class="ticks">' +
        ['The request returns at once with a task id — no timeouts.', 'Workers process in chunks inside their own transactions, so one bad row doesn’t sink the batch.', 'A status endpoint lets the screen show progress and the errors per row.', 'Failed work can be retried by the system with back-off, or by the user with one click.']
          .map(function (t) { return '<li>' + t + '</li>'; }).join('') + '</ul>');
    }

    function paneSecurity() {
      head('Security', 'Security in layers', 'No single check protects everything. Each layer assumes the one outside it might fail.');
      var L = ARCH.layers, svg = '<svg class="arch-svg" viewBox="0 0 1000 430" role="img" aria-label="Layered security diagram">';
      L.forEach(function (l, i) {
        var pad = i * 52, x = 40 + pad, y = 10 + i * 34, w = 920 - pad * 2, h = 410 - i * 68;
        svg += '<g class="layer" style="--i:' + i + '" tabindex="0"><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (26 - i * 2) + '"/>' +
          '<text class="layer-t" x="' + (x + 20) + '" y="' + (y + 24) + '">' + l[0] + '</text><text class="layer-s" x="' + (x + w - 20) + '" y="' + (y + 24) + '" text-anchor="end">' + l[1] + '</text></g>';
      });
      svg += '<text class="core" x="500" y="232" text-anchor="middle">🔒 Your data</text>';
      main.insertAdjacentHTML('beforeend', '<div class="diagram">' + svg + '</svg></div><div class="cards3">' +
        '<div class="card"><b>Least privilege</b><p>Services and people get only what they need, and roles can change without a release.</p></div>' +
        '<div class="card"><b>Secrets out of code</b><p>Keys live in KMS and Secret Manager, never in a repository or a config file.</p></div>' +
        '<div class="card"><b>Trust, but record</b><p>Every change is audited with who, what and when, in words a person can read.</p></div></div>');
    }

    function paneAdrs() {
      head('Decisions', 'Trade-offs I weigh', 'Architecture is choosing what to give up. These are the kind of decisions I make and write down as decision records.');
      main.insertAdjacentHTML('beforeend', '<div class="adr-list">' + ARCH.adrs.map(function (a, i) {
        return '<article class="adr"><header><span class="adr-n">ADR-' + ('0' + (i + 1)).slice(-2) + '</span><b>' + a[0] + '</b><span class="adr-state">Accepted</span></header>' +
          '<dl><dt>Context</dt><dd>' + a[1] + '</dd><dt>Decision</dt><dd>' + a[2] + '</dd><dt>Consequences</dt><dd>' +
          a[3].map(function (p) { return '<span class="pro">+ ' + p + '</span>'; }).join('') + a[4].map(function (c) { return '<span class="con">− ' + c + '</span>'; }).join('') + '</dd></dl></article>';
      }).join('') + '</div>');
    }

    function paneMe() {
      head('Meet the architect', 'What a solution architect looks like', 'Mostly like someone standing at a whiteboard asking “and what happens when this fails?” Here’s mine, annotated.');
      main.insertAdjacentHTML('beforeend', '<div class="me-anno"><div class="me-photo"><img src="' + DATA.portrait + '" alt="' + DATA.name + '" width="720" height="900">' +
        [['3%', '40%', '🧠', 'Brain: 50% math · 50% english'], ['27%', '44%', '👀', 'Eyes on the whole system, not just the next ticket'], ['42%', '42%', '💬', 'Explains trade-offs in plain English'], ['74%', '55%', '🎨', 'Colourful ideas, structured systems']]
          .map(function (c, i) { return '<span class="pin" style="top:' + c[0] + ';left:' + c[1] + ';--i:' + i + '"></span><span class="callout" style="top:' + c[0] + ';--i:' + i + '"><i>' + c[2] + '</i>' + c[3] + '</span>'; }).join('') +
        '</div></div><h3 class="sub">The hats I wear</h3><div class="hats">' + ARCH.hats.map(function (h) { return '<div class="card"><span class="hat">' + h[0] + '</span><b>' + h[1] + '</b><p>' + h[2] + '</p></div>'; }).join('') +
        '</div><h3 class="sub">The toolkit</h3>' + chips(ARCH.toolkit, 'accent'));
    }

    show(0);
    body.showPane = function (name) { var i = panes.map(function (p) { return p[0]; }).indexOf(name); if (i >= 0) show(i); };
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
        return '<p>Solution Architect at Rappit, designing a cloud-native logistics platform on Google Cloud — currently the cost calculation and route optimisation engine for multi-leg container moves.</p><p>On the side: exploring where GenAI and LLM agents fit inside dependable enterprise systems.</p>';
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
      '<a class="btn" target="_blank" rel="noopener" href="/">Open in new tab</a></div><div class="bookmarks"></div></div>';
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
    go('');
  }

  function renderSettings(body) {
    var PANES = [
      ['Appearance', '#0a84ff', '◐', appearance], ['Wallpaper', '#30b0ff', '▧', wallpaper], ['Desktop & Dock', '#1d1d1f', '▭', dock],
      ['Displays', '#5e5ce6', '☀', displays], ['Notifications', '#ff453a', '◉', notifications], ['Sound', '#ff375f', '♪', sound],
      ['Accessibility', '#0a84ff', '♿', accessibility], ['Privacy & Security', '#636366', '⛨', privacy], ['About', '#8e8e93', 'ⓘ', about]
    ];
    var panes = PANES.map(function (p) { return p[0]; });
    body.innerHTML = '<div class="split settings"><nav class="side" aria-label="Settings"><div class="side-profile"><img src="' + DATA.photo + '" alt=""><span><b>' + DATA.name + '</b><small>Portfolio account</small></span></div></nav><section class="main" aria-live="polite"></section></div>';
    var side = $('.side', body), main = $('.main', body), current = 0;
    PANES.forEach(function (p, i) {
      var b = el('button', 'side-item', '<span class="sym" style="background:' + p[1] + '">' + p[2] + '</span>' + p[0]);
      b.addEventListener('click', function () { show(i); });
      side.appendChild(b);
    });
    function show(i) {
      current = i;
      $$('.side-item', side).forEach(function (b, j) { b.setAttribute('aria-current', String(i === j)); });
      main.innerHTML = '';
      PANES[i][3]();
      stagger(main);
    }
    function group(title, rows, note) { var g = el('div', 'set-group', title ? '<h4>' + title + '</h4>' : ''); rows.forEach(function (r) { g.appendChild(r); }); main.appendChild(g); if (note) main.appendChild(el('p', 'set-note', note)); }
    function row(labelText, control) { var r = el('div', 'set-row', '<span>' + labelText + '</span>'); r.appendChild(control); return r; }
    function toggle(on, label, fn) { var t = el('input'); t.type = 'checkbox'; t.className = 'switch'; t.checked = on; t.setAttribute('aria-label', label); t.addEventListener('change', function () { fn(t.checked); }); return t; }
    function slider(min, max, step, value, label, fn) { var s = el('input'); s.type = 'range'; s.min = min; s.max = max; s.step = step; s.value = value; s.setAttribute('aria-label', label); s.addEventListener('input', function () { fn(+s.value); }); return s; }
    function displays() {
      main.appendChild(el('h2', 'h', 'Displays'));
      group('', [row('Brightness', slider(0.4, 1, 0.02, prefs.brightness, 'Brightness', function (v) { setPref('brightness', v); })),
        row('Night Shift', toggle(prefs.nightShift, 'Night Shift', function (v) { setPref('nightShift', v); }))], 'Night Shift warms the colours of the screen to make it easier on your eyes at night.');
      var fs = el('button', 'btn', document.fullscreenElement ? 'Exit full screen' : 'Enter full screen');
      fs.addEventListener('click', toggleFullscreen);
      group('', [row('Full screen', fs)]);
    }
    function notifications() {
      main.appendChild(el('h2', 'h', 'Notifications'));
      group('', [row('Do Not Disturb', toggle(prefs.dnd, 'Do Not Disturb', function (v) { setPref('dnd', v); }))], 'While Do Not Disturb is on, Sainjal OS won’t show notifications.');
      var test = el('button', 'btn', 'Send a test notification');
      test.addEventListener('click', function () { var was = prefs.dnd; prefs.dnd = false; toast('Hello from Sainjal OS', 'Notifications are working. Thanks for stopping by!', 'settings'); prefs.dnd = was; });
      group('', [row('Preview', test)]);
    }
    function sound() {
      main.appendChild(el('h2', 'h', 'Sound'));
      group('Output', [row('Music volume', slider(0, 1, 0.05, music.volume, 'Music volume', setVolume))], 'Sainjal OS Radio is generated live in your browser — nothing is downloaded.');
      var play = el('button', 'btn', music.playing ? 'Pause music' : 'Play music');
      play.addEventListener('click', toggleMusic);
      group('', [row('Sainjal OS Radio', play)]);
    }
    function accessibility() {
      main.appendChild(el('h2', 'h', 'Accessibility'));
      group('Display', [
        row('Reduce motion', toggle(prefs.calm, 'Reduce motion', function (v) { setPref('calm', v); })),
        row('Reduce transparency', toggle(prefs.solid, 'Reduce transparency', function (v) { setPref('solid', v); })),
        row('Larger text', toggle(prefs.bigText, 'Larger text', function (v) { setPref('bigText', v); }))
      ], 'Reduce motion is also switched on automatically if your device asks for less motion.');
    }
    function privacy() {
      main.appendChild(el('h2', 'h', 'Privacy & Security'));
      main.appendChild(el('div', 'privacy-list',
        '<p><b>Saved in your browser only:</b> your settings — theme, wallpaper, dock and these preferences. Nothing is sent to a server, and there are no cookies, trackers or analytics.</p>' +
        '<p><b>Weather:</b> the widget asks Open-Meteo for Kochi’s weather. No information about you is included.</p>' +
        '<p><b>Microphone:</b> only used when you press the mic button in Sai, and only for that question. Speech recognition is handled by your browser.</p>' +
        '<p><b>Contact form:</b> opens your own email app; this site never sees your message.</p>'));
      var clear = el('button', 'btn', 'Clear saved data'); clear.addEventListener('click', clearSiteData);
      group('', [row('Remove everything this site saved', clear)]);
    }
    function appearance() {
      main.appendChild(el('h2', 'h', 'Appearance'));
      var modes = el('div', 'modes-pick');
      [['auto', 'Auto'], ['light', 'Light'], ['dark', 'Dark']].forEach(function (m) {
        var b = el('button', 'mode-tile mode-' + m[0], '<span class="mode-preview"></span>' + m[1]);
        b.setAttribute('aria-pressed', String(settings.theme === m[0]));
        b.addEventListener('click', function () { setTheme(m[0]); });
        modes.appendChild(b);
      });
      group('', [modes]);
      var sw = el('div', 'swatches');
      ACCENTS.forEach(function (a) {
        var b = el('button', 'swatch'); b.style.background = a[0]; b.title = a[1]; b.setAttribute('aria-label', a[1] + ' accent');
        b.setAttribute('aria-pressed', String(settings.accent === a[0]));
        b.addEventListener('click', function () { setAccent(a[0]); });
        sw.appendChild(b);
      });
      var fs = el('button', 'btn', document.fullscreenElement ? 'Exit full screen' : 'Enter full screen');
      fs.addEventListener('click', toggleFullscreen);
      group('', [row('Accent colour', sw), row('Full screen', fs)]);
    }
    function wallpaper() {
      main.appendChild(el('h2', 'h', 'Wallpaper'));
      var grid = el('div', 'wall-grid');
      WALLS.forEach(function (w) {
        var b = el('button', 'wall-pick', '<span class="wall-thumb" data-w="' + w[0] + '"></span>' + w[1]);
        b.setAttribute('aria-pressed', String(settings.wall === w[0]));
        b.addEventListener('click', function () { setWall(w[0]); });
        grid.appendChild(b);
      });
      group('', [grid]);
    }
    function dock() {
      main.appendChild(el('h2', 'h', 'Desktop & Dock'));
      var size = el('input'); size.type = 'range'; size.min = 40; size.max = 72; size.value = settings.dockSize; size.setAttribute('aria-label', 'Dock size');
      size.addEventListener('input', function () { setDock(+size.value); });
      var mag = el('input'); mag.type = 'checkbox'; mag.className = 'switch'; mag.checked = settings.magnify; mag.setAttribute('aria-label', 'Magnification');
      mag.addEventListener('change', function () { setDock(null, mag.checked); });
      group('Dock', [row('Size', size), row('Magnification', mag),
        row('Automatically hide and show the Dock', toggle(prefs.dockHide, 'Automatically hide the Dock', function (v) { setPref('dockHide', v); }))]);
      var wid = el('input'); wid.type = 'checkbox'; wid.className = 'switch'; wid.checked = local.get('os-widgets') !== 'off'; wid.setAttribute('aria-label', 'Show widgets');
      wid.addEventListener('change', function () { setWidgets(wid.checked); });
      var fsOn = el('input'); fsOn.type = 'checkbox'; fsOn.className = 'switch'; fsOn.checked = local.get('os-fs') === 'on'; fsOn.setAttribute('aria-label', 'Open in full screen after logging in');
      fsOn.addEventListener('change', function () { local.set('os-fs', fsOn.checked ? 'on' : 'off'); });
      group('Desktop', [row('Show widgets', wid), row('Open in full screen after logging in', fsOn)]);
    }
    function about() {
      main.appendChild(el('div', 'about-os',
        '<img class="avatar" src="' + DATA.photo + '" alt=""><h2>Sainjal OS</h2><p class="meta">Version 5.0 · built by hand, no framework</p>' +
        '<dl><dt>Engineer</dt><dd>' + DATA.name + ' · ' + DATA.role + '</dd><dt>Processor</dt><dd>One brain, 50% math · 50% english</dd>' +
        '<dt>Memory</dt><dd>8+ years of enterprise backend</dd><dt>Startup disk</dt><dd>Google Cloud</dd><dt>Location</dt><dd>' + DATA.location + '</dd></dl>'));
      var reset = el('button', 'btn', 'Reset settings'); reset.addEventListener('click', resetSettings);
      var restartBtn = el('button', 'btn', 'Restart…'); restartBtn.addEventListener('click', function () { confirmPower('restart'); });
      var r = el('div', 'row'); r.appendChild(reset); r.appendChild(restartBtn); main.appendChild(r);
    }
    show(0);
    on('settings', function () { if (body.isConnected) show(current); });
    document.addEventListener('fullscreenchange', function () { if (body.isConnected && current === 0) show(0); });
    body.showPane = function (name) { var i = panes.indexOf(name); if (i >= 0) show(i); };
  }

  /* ================= Music: original lo-fi, synthesised live with Web Audio ================= */

  var TRACKS = [
    { name: 'Harbour Lights', mood: 'Late-night lo-fi', bpm: 76, root: 57, prog: [[0, 3, 7, 10], [5, 8, 12, 15], [-2, 2, 5, 9], [3, 7, 10, 14]], color: ['#ff6f91', '#7c3aed'] },
    { name: 'Night Shift at the Terminal', mood: 'Focus beats', bpm: 84, root: 55, prog: [[0, 4, 7, 11], [9, 12, 16, 19], [5, 9, 12, 16], [7, 11, 14, 17]], color: ['#38bdf8', '#1e3a8a'] },
    { name: 'Container Drift', mood: 'Slow and warm', bpm: 68, root: 53, prog: [[0, 4, 7, 9], [-3, 0, 4, 7], [5, 9, 12, 14], [7, 11, 14, 16]], color: ['#fbbf24', '#b45309'] }
  ];
  var music = { ctx: null, master: null, analyser: null, playing: false, track: 0, step: 0, next: 0, timer: null, startedAt: 0, volume: 0.6, noise: null };

  function midi(m) { return 440 * Math.pow(2, (m - 69) / 12); }
  function ensureAudio() {
    if (music.ctx) return true;
    var AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) { toast('Music', 'This browser can’t play generated audio.', 'music'); return false; }
    music.ctx = new AC();
    music.master = music.ctx.createGain(); music.master.gain.value = music.volume;
    music.analyser = music.ctx.createAnalyser(); music.analyser.fftSize = 64;
    music.master.connect(music.analyser); music.analyser.connect(music.ctx.destination);
    var len = music.ctx.sampleRate, buf = music.ctx.createBuffer(1, len, len), data = buf.getChannelData(0);
    for (var i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
    music.noise = buf;
    return true;
  }
  function voice(type, freq, t, dur, gain, filterFreq) {
    var c = music.ctx, o = c.createOscillator(), g = c.createGain(), f = c.createBiquadFilter();
    o.type = type; o.frequency.value = freq; f.type = 'lowpass'; f.frequency.value = filterFreq || 1400;
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(gain, t + Math.min(0.08, dur / 3));
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(f); f.connect(g); g.connect(music.master); o.start(t); o.stop(t + dur + 0.05);
  }
  function hit(kind, t) {
    var c = music.ctx;
    if (kind === 'kick') {
      var o = c.createOscillator(), g = c.createGain();
      o.frequency.setValueAtTime(130, t); o.frequency.exponentialRampToValueAtTime(42, t + 0.18);
      g.gain.setValueAtTime(0.7, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.3);
      o.connect(g); g.connect(music.master); o.start(t); o.stop(t + 0.32); return;
    }
    var n = c.createBufferSource(), f = c.createBiquadFilter(), ng = c.createGain();
    n.buffer = music.noise; f.type = kind === 'hat' ? 'highpass' : 'bandpass'; f.frequency.value = kind === 'hat' ? 7500 : 1800;
    var len = kind === 'hat' ? 0.04 : 0.16, vol = kind === 'hat' ? 0.08 : 0.22;
    ng.gain.setValueAtTime(vol, t); ng.gain.exponentialRampToValueAtTime(0.0001, t + len);
    n.connect(f); f.connect(ng); ng.connect(music.master); n.start(t, Math.random() * 0.5); n.stop(t + len + 0.02);
  }
  function scheduleStep(step, t) {
    var tr = TRACKS[music.track], sixteenth = 60 / tr.bpm / 4, bar = Math.floor(step / 16) % tr.prog.length, s = step % 16;
    var chord = tr.prog[bar].map(function (n) { return tr.root + n; });
    if (s === 0) chord.forEach(function (m) { voice('triangle', midi(m), t, sixteenth * 16, 0.05, 900); });
    if (s === 0 || s === 7 || s === 10) voice('sine', midi(chord[0] - 12), t, sixteenth * 3, 0.22, 400);
    var arp = [0, 3, 6, 8, 11, 14], pick = (step * 7 + music.track * 3) % 4;
    if (arp.indexOf(s) !== -1) voice('square', midi(chord[pick] + 12), t, sixteenth * 1.6, 0.035, 1800);
    if (s === 0 || s === 8 || (s === 10 && bar % 2)) hit('kick', t);
    if (s === 4 || s === 12) hit('snare', t);
    if (s % 2 === 0) hit('hat', t + (s % 4 === 2 ? sixteenth * 0.12 : 0));
  }
  function tickMusic() {
    var sixteenth = 60 / TRACKS[music.track].bpm / 4;
    while (music.next < music.ctx.currentTime + 0.12) { scheduleStep(music.step, music.next); music.next += sixteenth; music.step++; }
  }
  function playMusic() {
    if (!ensureAudio()) return;
    music.ctx.resume();
    if (!music.timer) { music.next = music.ctx.currentTime + 0.05; music.timer = setInterval(tickMusic, 25); }
    if (!music.playing) music.startedAt = Date.now() - (music.elapsed || 0);
    music.playing = true; emit('music');
  }
  function pauseMusic() {
    if (!music.ctx) return;
    clearInterval(music.timer); music.timer = null;
    music.elapsed = Date.now() - music.startedAt;
    music.ctx.suspend(); music.playing = false; emit('music');
  }
  function toggleMusic() { music.playing ? pauseMusic() : playMusic(); }
  function changeTrack(delta) {
    music.track = (music.track + delta + TRACKS.length) % TRACKS.length;
    music.step = 0; music.elapsed = 0; music.startedAt = Date.now();
    if (music.ctx) music.next = music.ctx.currentTime + 0.05;
    if (!music.playing) playMusic(); else emit('music');
  }
  function setVolume(v) { music.volume = v; if (music.master) music.master.gain.value = v; }
  function levels(n) {
    var out = [];
    if (!music.analyser || !music.playing) { for (var i = 0; i < n; i++) out.push(0.08); return out; }
    var data = new Uint8Array(music.analyser.frequencyBinCount); music.analyser.getByteFrequencyData(data);
    for (var j = 0; j < n; j++) out.push(Math.max(0.08, data[Math.floor(j * data.length / n)] / 255));
    return out;
  }

  function renderMusic(body) {
    body.innerHTML = '<div class="music"><div class="music-now"><div class="cover" aria-hidden="true"><canvas width="220" height="220"></canvas></div>' +
      '<div class="music-info"><p class="eyebrow">Now playing · generated live</p><h2 class="h track-name"></h2><p class="meta track-mood"></p>' +
      '<div class="transport"><button class="tbtn" data-m="prev" aria-label="Previous track">⏮</button><button class="tbtn big" data-m="play" aria-label="Play">▶</button><button class="tbtn" data-m="next" aria-label="Next track">⏭</button></div>' +
      '<label class="vol">Volume <input type="range" min="0" max="1" step="0.05" aria-label="Volume"></label><p class="meta elapsed"></p></div></div>' +
      '<ol class="tracklist"></ol><p class="music-note">Original tracks, synthesised in your browser with the Web Audio API — no recordings, nothing downloaded.</p></div>';
    var list = $('.tracklist', body), canvas = $('canvas', body), ctx2d = canvas.getContext('2d'), vol = $('.vol input', body);
    vol.value = music.volume;
    vol.addEventListener('input', function () { setVolume(+vol.value); });
    TRACKS.forEach(function (t, i) {
      var li = el('li'), b = el('button', '', '<b></b><span>' + t.mood + ' · ' + t.bpm + ' bpm</span>');
      b.firstChild.textContent = t.name;
      b.addEventListener('click', function () { changeTrack(i - music.track); });
      li.appendChild(b); list.appendChild(li);
    });
    $$('[data-m]', body).forEach(function (b) {
      b.addEventListener('click', function () { ({ prev: function () { changeTrack(-1); }, next: function () { changeTrack(1); }, play: toggleMusic })[b.dataset.m](); });
    });
    function refresh() {
      var t = TRACKS[music.track];
      $('.track-name', body).textContent = t.name; $('.track-mood', body).textContent = t.mood + ' · Sainjal OS Radio';
      var play = $('[data-m="play"]', body); play.textContent = music.playing ? '⏸' : '▶'; play.setAttribute('aria-label', music.playing ? 'Pause' : 'Play');
      $$('.tracklist button', body).forEach(function (b, i) { b.setAttribute('aria-current', String(i === music.track)); });
    }
    function draw() {
      if (!body.isConnected) return;
      var t = TRACKS[music.track], w = canvas.width, h = canvas.height, g = ctx2d.createLinearGradient(0, 0, w, h);
      g.addColorStop(0, t.color[0]); g.addColorStop(1, t.color[1]);
      ctx2d.fillStyle = g; ctx2d.fillRect(0, 0, w, h);
      var lv = levels(16), bw = w / 16;
      ctx2d.fillStyle = 'rgba(255,255,255,.85)';
      lv.forEach(function (v, i) { var bh = v * h * 0.55; ctx2d.fillRect(i * bw + 3, h - bh - 18, bw - 6, bh); });
      ctx2d.font = '700 15px ' + FONT; ctx2d.fillText('SAINJAL OS RADIO', 16, 30);
      var secs = Math.floor(((music.playing ? Date.now() - music.startedAt : music.elapsed) || 0) / 1000);
      $('.elapsed', body).textContent = Math.floor(secs / 60) + ':' + ('0' + secs % 60).slice(-2) + ' · loops forever';
      requestAnimationFrame(draw);
    }
    refresh(); draw();
    on('music', function () { if (body.isConnected) refresh(); });
  }

  /* ================= Terminal ================= */

  function renderTerminal(body, win) {
    body.classList.add('term');
    body.innerHTML = '<div class="term-out" role="log" aria-live="polite"></div>' +
      '<form class="term-line"><label class="prompt" for="term-in">sainjal@harbour <b>~</b> %</label>' +
      '<input id="term-in" autocomplete="off" spellcheck="false" autocapitalize="off" aria-label="Terminal command"></form>';
    var out = $('.term-out', body), input = $('#term-in', body), history = [], hi = 0;

    function line(text, cls) { var d = el('div', cls); d.textContent = text; out.appendChild(d); return d; }
    function link(text, href) { var d = el('div'); var a = el('a'); a.textContent = text; a.href = href; if (/^https?:/.test(href)) { a.target = '_blank'; a.rel = 'noopener'; } d.appendChild(a); out.appendChild(d); }
    function lines(arr, cls) { arr.forEach(function (t) { line(t, cls); }); }
    function pad(s, n) { while (s.length < n) s += ' '; return s; }
    function slug(s) { return s.toLowerCase().replace(/[’']/g, '').replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''); }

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
          '  play, pause     Sainjal OS Radio',
          '  sai <question>  ask the assistant',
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
          var flat = [];
          s.groups.forEach(function (g) { flat = flat.concat(g[1]); });
          line((i === DATA.skills.length - 1 ? '└── ' : '├── ') + slug(s.name) + '/  ' + flat.slice(0, 6).join(', ') + (flat.length > 6 ? ', …' : ''));
        });
      },
      contact: function () { link('✉  ' + DATA.email, 'mailto:' + DATA.email); link('in ' + DATA.linkedin.replace('https://www.', ''), DATA.linkedin); link('gh ' + DATA.github.replace('https://', ''), DATA.github); },
      resume: function () { openApp('resume'); line('Opening Résumé.pdf…', 'ok'); },
      open: function (args) {
        var id = (args[0] || '').toLowerCase();
        if (APPS[id]) { openApp(id); line('Opening ' + APPS[id].title + '…', 'ok'); }
        else line('open: no such app: ' + (id || '(none)') + '. Try: ' + Object.keys(APPS).join(', '), 'err');
      },
      play: function () { playMusic(); line('♪ ' + TRACKS[music.track].name, 'ok'); },
      pause: function () { pauseMusic(); line('Paused.', 'dim'); },
      sai: function (args) { var a = answer(args.join(' ')); line('Sai: ' + a.text, 'hl'); if (a.act) a.act(); },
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
        var info = ['sainjal@harbour', '─────────────', 'OS: Sainjal OS v5', 'Host: Rappit · Remote', 'Uptime: 8+ years', 'Shell: Java 25 / Spring Boot 4', 'Cloud: Google Cloud', 'Brain: 50% math · 50% english'];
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

    function run(raw) {
      var cmd = raw.trim();
      line('sainjal@harbour ~ % ' + raw, 'cmd');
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
        else if (hits.length > 1) { line('sainjal@harbour ~ % ' + input.value, 'cmd'); line(hits.join('    '), 'dim'); body.scrollTop = body.scrollHeight; }
      }
    });
    body.addEventListener('click', function () { if (!String(window.getSelection())) input.focus(); });
    win.onFocus = function () { if (!isMobile()) input.focus(); };
  }

  /* ================= Sai: a Siri-style assistant that knows this portfolio ================= */

  var allSkills = [];
  DATA.skills.forEach(function (s) { s.groups.forEach(function (g) { g[1].forEach(function (k) { allSkills.push([k, s.name]); }); }); });
  var APP_WORDS = { architecture: 'architecture', architect: 'architecture', diagrams: 'architecture', diagram: 'architecture', about: 'about', experience: 'experience', career: 'experience', projects: 'projects', project: 'projects', skills: 'skills', notes: 'notes', music: 'music', terminal: 'terminal', resume: 'resume', cv: 'resume', mail: 'mail', contact: 'mail', settings: 'settings', versions: 'browser', browser: 'browser' };

  function answer(raw) {
    var q = (raw || '').toLowerCase().replace(/[?!.]/g, ' ').trim();
    var cur = DATA.voyage[DATA.voyage.length - 1];
    var m = q.match(/\b(open|launch|show|start)\s+(?:the\s+|my\s+)?(\w+)/);
    if (m && APP_WORDS[m[2]]) return { text: 'Opening ' + APPS[APP_WORDS[m[2]]].title + '.', act: function () { openApp(APP_WORDS[m[2]]); } };
    if (!q) return { text: 'Ask me anything about Sainjal — experience, projects, skills, or how to get in touch.' };
    if (/\b(hi|hello|hey|namaste|good (morning|evening|afternoon))\b/.test(q)) return { text: 'Hi! I’m Sai, the assistant built into Sainjal OS. Ask me about Sainjal’s experience, projects or skills — or say “play some music”.' };
    if (/your name|who are you|what are you/.test(q)) return { text: 'I’m Sai — a small assistant that lives in this portfolio. I answer from what’s on these pages, and I can open apps, play music or switch to dark mode.' };
    if (/dark mode|night mode/.test(q)) return { text: 'Dark mode on.', act: function () { setTheme('dark'); } };
    if (/light mode/.test(q)) return { text: 'Light mode on.', act: function () { setTheme('light'); } };
    if (/wallpaper|background/.test(q)) return { text: 'New wallpaper.', act: function () { setWall(); } };
    if (/full ?screen/.test(q)) return { text: 'Toggling full screen.', act: toggleFullscreen };
    if (/\b(pause|stop)\b/.test(q)) return { text: 'Paused.', act: pauseMusic };
    if (/\bnext\b/.test(q) && /song|track|music/.test(q)) return { text: 'Skipping ahead.', act: function () { changeTrack(1); } };
    if (/\b(play|music|song|lo-?fi)\b/.test(q)) return { text: 'Playing ' + TRACKS[music.track].name + ' on Sainjal OS Radio.', act: function () { playMusic(); openApp('music'); } };
    if (/resume|cv\b|curriculum/.test(q)) return { text: 'Here’s Sainjal’s one-page résumé.', act: function () { openApp('resume'); } };
    if (/contact|email|reach|hire|get in touch|mail/.test(q)) return { text: 'The best way is email: ' + DATA.email + '. I’ve opened a new message for you.', act: function () { openApp('mail'); } };
    if (/cloud platform|logistics platform|current project|microservice/.test(q)) return { text: 'The Logistics Cloud Platform is the cloud-native logistics and TMS platform Sainjal is architecting on Google Cloud: microservices, Pub/Sub with a transactional outbox, Elasticsearch read models and a runtime RBAC engine.', act: function () { openApp('projects', { project: 'cloud' }); } };
    if (/\btms\b|transport management/.test(q)) return { text: 'The Integrated TMS is the transport management system Sainjal led end to end as technical lead — five business domains, 5+ partner integrations and sharded Solr search.', act: function () { openApp('projects', { project: 'tms' }); } };
    if (/highlight|achievement|proud|best work|built what/.test(q)) return { text: 'A few highlights: shared platform building blocks, outbox-based event integration, Elasticsearch read models, runtime-configurable security, pricing and routing engines, and a real-time notification hub.', act: function () { openApp('projects'); } };
    if (/\bai\b|genai|llm|claude|assistant|machine learning/.test(q)) return { text: 'Sainjal is exploring GenAI and LLM agents, and already uses AI-assisted engineering day to day — including coding-standard and review skills for AI coding assistants used by the team.' };
    if (/frontend|front-end|angular|ui\b/.test(q)) return { text: 'Mostly backend, but comfortable on the front end too: Angular, shared Angular packages and micro-frontends with Native Federation.' };
    if (/project|built|work on|portfolio|platform/.test(q)) return { text: 'Two platforms: an ongoing cloud-native Logistics Cloud Platform on Google Cloud, and a delivered end-to-end Integrated TMS. Want the details?', act: function () { openApp('projects'); } };
    if (/educat|degree|college|universit|study|studied|b\.?\s?tech/.test(q)) return { text: DATA.voyage[0].text + ' (' + DATA.voyage[0].place + ', 2014–2018).' };
    if (/where|location|live|based|kerala|india|from/.test(q)) return { text: 'Sainjal is based in ' + DATA.location + ' and works remotely. It’s ' + timeStr(new Date(), 'Asia/Kolkata') + ' there right now.' };
    if (/\btime\b/.test(q)) return { text: 'It’s ' + timeStr(new Date()) + ' for you, and ' + timeStr(new Date(), 'Asia/Kolkata') + ' in Kerala.' };
    if (/\b(date|today|day)\b/.test(q)) return { text: 'Today is ' + new Date().toLocaleDateString(undefined, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }) + '.' };
    if (/experience|career|years|job|role|position|current|company|rappit|work/.test(q)) return { text: 'Sainjal has 8+ years at Rappit, from Associate Software Engineer in 2018 to ' + cur.title + ' today, building enterprise logistics platforms for teams across Europe.', act: function () { openApp('experience'); } };
    var hitSkill = allSkills.filter(function (s) { var k = s[0].toLowerCase(); return k.length > 2 && q.indexOf(k) !== -1; })[0];
    if (hitSkill) return { text: 'Yes — ' + hitSkill[0] + ' is in Sainjal’s toolbox, under ' + hitSkill[1] + '.' };
    if (/skill|stack|tech|language|tools|cloud|good at|know/.test(q)) return { text: 'Java and Spring Boot on Google Cloud, event-driven microservices with Pub/Sub and the outbox pattern, PostgreSQL and Elasticsearch, plus system design and leadership.', act: function () { openApp('skills'); } };
    if (/who|about|tell me|summary|introduce|sainjal/.test(q)) return { text: 'Sainjal Poly is a Solution Architect with 8+ years building distributed, event-driven systems for global logistics — hands-on in Java and Spring Boot on GCP while leading the team.' };
    if (/joke|funny|laugh/.test(q)) return { text: 'Why did the container refuse to leave the port? It had too many attachments.' };
    if (/thank/.test(q)) return { text: 'You’re welcome! Anything else?' };
    return { text: 'I’m not sure about that one. Try asking about experience, projects, skills, or how to get in touch.' };
  }

  var sai = { el: null, log: null, input: null, rec: null, listening: false };
  function toggleSai(open) {
    open = open == null ? sai.el.hidden : open;
    sai.el.hidden = !open;
    if (open) { closeOverlays('sai'); setTimeout(function () { sai.input.focus(); }, 30); }
    else stopListening();
  }
  function saiSay(text, who) {
    var b = el('div', 'bubble ' + who); b.textContent = text; sai.log.appendChild(b);
    sai.log.scrollTop = sai.log.scrollHeight;
  }
  function saiAsk(text, spoken) {
    text = text.trim(); if (!text) return;
    saiSay(text, 'me');
    sai.el.classList.add('thinking');
    setTimeout(function () {
      sai.el.classList.remove('thinking');
      var a = answer(text);
      saiSay(a.text, 'sai');
      if (spoken && window.speechSynthesis) { var u = new SpeechSynthesisUtterance(a.text); u.rate = 1.02; speechSynthesis.cancel(); speechSynthesis.speak(u); }
      if (a.act) setTimeout(a.act, 350);
    }, motionOff() ? 0 : 420);
  }
  function stopListening() { if (sai.rec && sai.listening) sai.rec.stop(); }
  function buildSai() {
    sai.el = $('#sai'); sai.log = $('#sai-log'); sai.input = $('#sai-in');
    var suggestions = ['Who is Sainjal?', 'What’s the tech stack?', 'What’s the current project?', 'Play some music', 'How do I get in touch?', 'Dark mode'];
    suggestions.forEach(function (s) {
      var b = el('button', 'sai-chip'); b.textContent = s;
      b.addEventListener('click', function () { saiAsk(s, false); });
      $('#sai-chips').appendChild(b);
    });
    $('#sai-form').addEventListener('submit', function (e) { e.preventDefault(); saiAsk(sai.input.value, false); sai.input.value = ''; });
    $('#sai-close').addEventListener('click', function () { toggleSai(false); });
    var SR = window.SpeechRecognition || window.webkitSpeechRecognition, mic = $('#sai-mic');
    if (!SR) { mic.hidden = true; return; }
    sai.rec = new SR(); sai.rec.lang = navigator.language || 'en-US'; sai.rec.interimResults = false;
    sai.rec.onstart = function () { sai.listening = true; sai.el.classList.add('listening'); };
    sai.rec.onend = function () { sai.listening = false; sai.el.classList.remove('listening'); };
    sai.rec.onerror = function () { saiSay('I couldn’t hear that — check the microphone permission, or just type.', 'sai'); };
    sai.rec.onresult = function (e) { saiAsk(e.results[0][0].transcript, true); };
    mic.addEventListener('click', function () { if (sai.listening) sai.rec.stop(); else { try { sai.rec.start(); } catch (err) { /* already started */ } } });
  }

  /* ================= Window manager ================= */

  var wins = {}, z = 10, cascade = 0;
  var windowsEl, dockEl;

  function openApp(id, opts) {
    var app = APPS[id];
    if (!app) return null;
    closeOverlays();
    var w = wins[id];
    if (w) {
      if (w.classList.contains('minimized')) { w.classList.remove('minimized'); zoomFromDock(w, id, false); }
      focusWin(w); applyOpts(w, opts); return w;
    }
    w = el('section', 'win');
    w.dataset.app = id;
    w.setAttribute('role', 'dialog');
    w.setAttribute('aria-label', app.title);
    w.innerHTML = '<header class="win-bar"><div class="lights">' +
      '<button class="light close" aria-label="Close ' + app.title + '"><svg viewBox="0 0 10 10"><path d="M2.5 2.5l5 5M7.5 2.5l-5 5"/></svg></button>' +
      '<button class="light min" aria-label="Minimise ' + app.title + '"><svg viewBox="0 0 10 10"><path d="M2 5h6"/></svg></button>' +
      '<button class="light max" aria-label="Zoom ' + app.title + '"><svg viewBox="0 0 10 10"><path d="M2.5 6.5v-4h4M7.5 3.5v4h-4"/></svg></button></div>' +
      '<h2 class="win-title">' + app.title + '</h2><span></span></header><div class="win-body"></div>';
    place(w, app);
    windowsEl.appendChild(w);
    app.render($('.win-body', w), w);
    wins[id] = w;
    bindWin(w);
    focusWin(w);
    bounce(id);
    updateDock();
    applyOpts(w, opts);
    zoomFromDock(w, id, true);
    return w;
  }

  /* Windows grow out of their dock icon and shrink back into it (a genie-style scale and squeeze). */
  function dockPoint(id, w) {
    var icon = $('.dock-item[data-app="' + id + '"]', dockEl), r = w.getBoundingClientRect();
    var t = icon && icon.offsetParent ? icon.getBoundingClientRect() : { left: window.innerWidth / 2, top: window.innerHeight, width: 0, height: 0 };
    return { dx: t.left + t.width / 2 - (r.left + r.width / 2), dy: t.top + t.height / 2 - (r.top + r.height / 2) };
  }
  function zoomFromDock(w, id, fresh) {
    if (motionOff() || isMobile() || !w.animate) return;
    var p = dockPoint(id, w), body = $('.win-body', w);
    w.animate([
      { transform: 'translate(' + p.dx + 'px,' + p.dy + 'px) scale(0.06, 0.04)', opacity: 0, borderRadius: '40px' },
      { offset: 0.6, opacity: 1 },
      { transform: 'none', opacity: 1, borderRadius: '12px' }
    ], { duration: 420, easing: 'cubic-bezier(.2,.9,.25,1.05)' });
    if (fresh) setTimeout(function () { stagger($('.pad', w) || $('.main', w) || body); }, 120);
  }
  function genieToDock(w, id, done) {
    if (motionOff() || isMobile() || !w.animate) { done(); return; }
    var p = dockPoint(id, w);
    var a = w.animate([
      { transform: 'none', opacity: 1 },
      { offset: 0.45, transform: 'translate(' + p.dx * 0.35 + 'px,' + p.dy * 0.55 + 'px) scale(0.55, 0.8) skewX(' + (p.dx > 0 ? -6 : 6) + 'deg)', opacity: 0.9 },
      { transform: 'translate(' + p.dx + 'px,' + p.dy + 'px) scale(0.05, 0.03)', opacity: 0 }
    ], { duration: 460, easing: 'cubic-bezier(.55,.05,.7,.4)' });
    a.onfinish = done;
  }
  function applyOpts(w, opts) {
    if (!opts) return;
    var body = $('.win-body', w);
    if (opts.project && body.openProject) body.openProject(opts.project);
    if (opts.pane && body.showPane) body.showPane(opts.pane);
  }

  function place(w, app) {
    var top = 34, bottom = settings.dockSize + 40, vw = window.innerWidth, vh = window.innerHeight;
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
    if (!w.classList.contains('active') || +w.style.zIndex < z) w.style.zIndex = ++z;
    $$('.win.active').forEach(function (o) { if (o !== w) o.classList.remove('active'); });
    w.classList.add('active');
    $('#mb-app').textContent = APPS[w.dataset.app].label || APPS[w.dataset.app].title;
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
    setTimeout(function () { w.remove(); }, motionOff() ? 0 : 140);
    updateDock();
    focusWin(topWindow());
  }
  function minimizeWin(w) {
    if (!w || w.classList.contains('minimized')) return;
    w.classList.remove('active');
    genieToDock(w, w.dataset.app, function () { w.classList.add('minimized'); focusWin(topWindow()); });
  }

  /* ================= Dock, desktop icons, Launchpad ================= */

  function buildDock() {
    DOCK.forEach(function (id) {
      if (id === '|') { dockEl.appendChild(el('span', 'dock-sep')); return; }
      var b = el('button', 'dock-item', icon(id) + '<span class="dock-tip">' + label(id) + '</span>');
      b.dataset.app = id;
      b.setAttribute('aria-label', label(id));
      b.addEventListener('click', function () { launch(id); });
      dockEl.appendChild(b);
    });
    var items = $$('.dock-item', dockEl);
    dockEl.addEventListener('mousemove', function (e) {
      if (motionOff() || !settings.magnify) return;
      items.forEach(function (it) {
        var r = it.getBoundingClientRect(), d = Math.abs(e.clientX - (r.left + r.width / 2));
        it.style.setProperty('--s', (1 + 0.5 * Math.max(0, 1 - d / 140)).toFixed(3));
      });
    });
    dockEl.addEventListener('mouseleave', function () { items.forEach(function (it) { it.style.setProperty('--s', 1); }); });
  }
  function fitDock() {
    var n = $$('.dock-item', dockEl).length || 1;
    var fit = Math.floor((window.innerWidth - 60 - 24) / n) - 6;
    root.style.setProperty('--dock-icon', Math.max(30, Math.min(settings.dockSize, fit)) + 'px');
  }
  function updateDock() { $$('.dock-item', dockEl).forEach(function (b) { b.classList.toggle('open', !!wins[b.dataset.app]); }); }
  function bounce(id) {
    var b = $('.dock-item[data-app="' + id + '"]', dockEl);
    if (!b || motionOff()) return;
    b.classList.remove('bounce'); void b.offsetWidth; b.classList.add('bounce');
  }

  function buildIcons() {
    var box = $('#icons'), shown = {};
    DESKTOP_ICONS.forEach(function (d) { shown[d[0]] = true; addIcon(d[0], d[1], ''); });
    Object.keys(APPS).concat(['assistant']).forEach(function (id) { if (!shown[id]) addIcon(id, label(id), 'mobile-only'); });
    function addIcon(id, text, cls) {
      var b = el('button', 'dicon ' + cls, icon(id) + '<span>' + text + '</span>');
      b.addEventListener('click', function () { launch(id); });
      box.appendChild(b);
    }
  }

  function buildLaunchpad() {
    var grid = $('#lp-grid'), lp = $('#launchpad'), search = $('#lp-search');
    Object.keys(APPS).concat(['assistant']).forEach(function (id, i) {
      var b = el('button', 'lp-app', icon(id) + '<span>' + label(id) + '</span>');
      b.style.setProperty('--i', i);
      b.dataset.name = label(id).toLowerCase();
      b.addEventListener('click', function () { toggleLaunchpad(false); launch(id); });
      grid.appendChild(b);
    });
    search.addEventListener('input', function () {
      var q = search.value.trim().toLowerCase();
      $$('.lp-app', grid).forEach(function (b) { b.hidden = q && b.dataset.name.indexOf(q) === -1; });
    });
    search.addEventListener('keydown', function (e) { if (e.key === 'Enter') { var first = $('.lp-app:not([hidden])', grid); if (first) first.click(); } });
    lp.addEventListener('click', function (e) { if (e.target === lp || e.target === grid) toggleLaunchpad(false); });
  }
  function toggleLaunchpad(open) {
    var lp = $('#launchpad');
    open = open == null ? lp.hidden : open;
    if (open) closeOverlays('launchpad');
    lp.hidden = !open;
    if (open) { var s = $('#lp-search'); s.value = ''; s.dispatchEvent(new Event('input')); s.focus(); }
  }

  /* ================= Menu bar menus, right-click menu, Control Centre ================= */

  var MENUS = {
    system: function () { return [['About Sainjal OS', 'pane:About'], ['System Settings…', 'open:settings'], '-', ['Launchpad', 'act:launchpad'], ['Ask Sai', 'act:sai'], '-', ['Sleep', 'act:sleep'], ['Restart…', 'act:restart'], ['Shut Down…', 'act:shutdown'], '-', ['Lock Screen', 'act:lock']]; },
    File: function () { return [['New Message', 'open:mail'], ['Open Résumé', 'open:resume'], ['Download Résumé', 'act:download'], '-', ['Close Window', 'act:close']]; },
    View: function () {
      return [[root.getAttribute('data-theme') === 'dark' ? 'Use Light Appearance' : 'Use Dark Appearance', 'act:theme'], ['Next Wallpaper', 'act:wall'], '-',
        [document.fullscreenElement ? 'Exit Full Screen' : 'Enter Full Screen', 'act:fullscreen']];
    },
    Go: function () { return ['about', 'experience', 'projects', 'skills', 'notes', 'music'].map(function (id) { return [APPS[id].title, 'open:' + id]; }).concat(['-', ['Portfolio Versions', 'open:browser'], ['Terminal', 'open:terminal']]); },
    Window: function () {
      var list = [['Minimise', 'act:min'], ['Zoom', 'act:zoom'], ['Close', 'act:close']];
      var open = Object.keys(wins);
      if (open.length) list.push('-');
      var top = topWindow();
      open.forEach(function (id) { list.push([(top && top.dataset.app === id ? '✓ ' : '   ') + APPS[id].title, 'open:' + id]); });
      return list;
    },
    Help: function () { return [['Search…', 'act:spotlight'], ['Ask Sai…', 'act:sai'], ['Terminal Commands', 'open:terminal'], '-', ['Contact Sainjal', 'open:mail']]; }
  };
  var ACTIONS = {
    theme: function () { setTheme(); }, wall: function () { setWall(); }, fullscreen: toggleFullscreen,
    spotlight: function () { openSpotlight(); }, launchpad: function () { toggleLaunchpad(true); }, sai: function () { toggleSai(true); },
    restart: function () { confirmPower('restart'); }, shutdown: function () { confirmPower('shutdown'); }, sleep: sleep,
    lock: function () { closeOverlays(); showLock(); }, widgets: function () { setWidgets(local.get('os-widgets') === 'off'); }, close: function () { closeWin(topWindow()); }, min: function () { minimizeWin(topWindow()); },
    zoom: function () { var w = topWindow(); if (w) w.classList.toggle('maxed'); },
    download: function () { var a = el('a'); a.href = DATA.resume; a.download = ''; document.body.appendChild(a); a.click(); a.remove(); }
  };
  function runCommand(cmd) {
    var i = cmd.indexOf(':'), kind = cmd.slice(0, i), arg = cmd.slice(i + 1);
    if (kind === 'open') openApp(arg);
    else if (kind === 'pane') openApp('settings', { pane: arg });
    else if (kind === 'act') ACTIONS[arg]();
  }

  var menuState = { open: null };
  function showMenu(items, x, y, owner) {
    var menu = $('#menu');
    menu.innerHTML = '';
    items.forEach(function (it) {
      if (it === '-') { menu.appendChild(el('hr')); return; }
      var b = el('button'); b.setAttribute('role', 'menuitem'); b.textContent = it[0];
      b.addEventListener('click', function () { hideMenu(); runCommand(it[1]); });
      menu.appendChild(b);
    });
    menu.hidden = false;
    var w = menu.offsetWidth, h = menu.offsetHeight;
    menu.style.left = Math.max(6, Math.min(x, window.innerWidth - w - 6)) + 'px';
    menu.style.top = Math.max(32, Math.min(y, window.innerHeight - h - 6)) + 'px';
    menuState.open = owner;
    $$('.mb-title').forEach(function (t) { t.setAttribute('aria-expanded', String(t === owner)); });
  }
  function hideMenu() {
    $('#menu').hidden = true; menuState.open = null;
    $$('.mb-title').forEach(function (t) { t.setAttribute('aria-expanded', 'false'); });
  }
  function openMenuFor(btn) {
    var r = btn.getBoundingClientRect();
    showMenu(MENUS[btn.dataset.menu](), r.left, r.bottom + 4, btn);
  }
  function buildMenus() {
    var nav = $('#mb-menus');
    ['File', 'View', 'Go', 'Window', 'Help'].forEach(function (name) {
      var b = el('button', 'mb-title'); b.textContent = name; b.dataset.menu = name;
      b.setAttribute('aria-haspopup', 'menu'); b.setAttribute('aria-expanded', 'false');
      nav.appendChild(b);
    });
    $$('.mb-title').forEach(function (b) {
      b.addEventListener('click', function (e) { e.stopPropagation(); menuState.open === b ? hideMenu() : (closeOverlays('menu'), openMenuFor(b)); });
      b.addEventListener('mouseenter', function () { if (menuState.open && menuState.open !== b && menuState.open.classList) openMenuFor(b); });
    });
    $('#menu').addEventListener('keydown', function (e) {
      var items = $$('button', $('#menu')), i = items.indexOf(document.activeElement);
      if (e.key === 'ArrowDown') { e.preventDefault(); items[(i + 1) % items.length].focus(); }
      if (e.key === 'ArrowUp') { e.preventDefault(); items[(i - 1 + items.length) % items.length].focus(); }
    });
    $('#desktop').addEventListener('contextmenu', function (e) {
      if (e.target.closest('.win, .dock, .menubar, input, textarea')) return;
      e.preventDefault(); closeOverlays('menu');
      showMenu([['New Message', 'open:mail'], ['Open Terminal', 'open:terminal'], '-', ['Change Wallpaper…', 'pane:Wallpaper'], [root.getAttribute('data-theme') === 'dark' ? 'Use Light Appearance' : 'Use Dark Appearance', 'act:theme'], [local.get('os-widgets') === 'off' ? 'Show Widgets' : 'Hide Widgets', 'act:widgets'], '-', ['Get Info', 'open:about']], e.clientX, e.clientY, 'context');
    });
  }

  function buildControlCentre() {
    var cc = $('#cc');
    function render() {
      var dark = root.getAttribute('data-theme') === 'dark', t = TRACKS[music.track];
      function tog(key, on, glyph, title) { return '<button class="cc-tile cc-toggle" data-cc="' + key + '" aria-pressed="' + on + '"><span class="cc-dot">' + glyph + '</span><b>' + title + '</b><small>' + (on ? 'On' : 'Off') + '</small></button>'; }
      cc.innerHTML =
        '<div class="cc-grid">' +
        tog('theme', dark, '◐', 'Dark Mode') + tog('dnd', prefs.dnd, '☾', 'Do Not Disturb') +
        tog('night', prefs.nightShift, '☼', 'Night Shift') + tog('fullscreen', !!document.fullscreenElement, '⤢', 'Full Screen') +
        '<div class="cc-tile cc-wide cc-slider"><b>Display</b><label><span aria-hidden="true">☀</span><input type="range" min="0.4" max="1" step="0.02" value="' + prefs.brightness + '" data-ccs="brightness" aria-label="Brightness"></label></div>' +
        '<div class="cc-tile cc-wide cc-slider"><b>Sound</b><label><span aria-hidden="true">♪</span><input type="range" min="0" max="1" step="0.05" value="' + music.volume + '" data-ccs="volume" aria-label="Music volume"></label></div>' +
        tog('calm', prefs.calm, '≋', 'Reduce Motion') + tog('dockhide', prefs.dockHide, '▭', 'Hide Dock') +
        '<div class="cc-tile cc-wide cc-music"><span class="cc-cover" style="background:linear-gradient(135deg,' + t.color[0] + ',' + t.color[1] + ')"></span><div><b></b><small>Sainjal OS Radio</small></div>' +
        '<button class="cc-play" data-cc="play" aria-label="' + (music.playing ? 'Pause' : 'Play') + '">' + (music.playing ? '⏸' : '▶') + '</button><button class="cc-play" data-cc="next" aria-label="Next track">⏭</button></div>' +
        '<div class="cc-tile cc-wide"><b>Wallpaper</b><div class="cc-walls">' + WALLS.map(function (w) { return '<button class="wall-thumb" data-w="' + w[0] + '" data-cc="wall" aria-label="' + w[1] + ' wallpaper" aria-pressed="' + (settings.wall === w[0]) + '"></button>'; }).join('') + '</div></div>' +
        '<button class="cc-tile cc-wide cc-link" data-cc="settings">System Settings…</button></div>';
      $('.cc-music b', cc).textContent = t.name;
    }
    cc.addEventListener('click', function (e) {
      var b = e.target.closest('[data-cc]'); if (!b) return;
      ({ theme: function () { setTheme(); }, fullscreen: toggleFullscreen, play: toggleMusic, next: function () { changeTrack(1); },
        dnd: function () { setPref('dnd', !prefs.dnd); }, night: function () { setPref('nightShift', !prefs.nightShift); },
        calm: function () { setPref('calm', !prefs.calm); }, dockhide: function () { setPref('dockHide', !prefs.dockHide); },
        wall: function () { setWall(b.dataset.w); }, settings: function () { toggleCC(false); openApp('settings'); } })[b.dataset.cc]();
    });
    cc.addEventListener('input', function (e) {
      var s = e.target.dataset.ccs; if (!s) return;
      if (s === 'brightness') { prefs.brightness = +e.target.value; local.set('os-brightness', prefs.brightness); applyPrefs(); }
      else setVolume(+e.target.value);
    });
    on('settings', function () { if (!cc.hidden) render(); });
    on('music', function () { if (!cc.hidden) render(); });
    document.addEventListener('fullscreenchange', function () { if (!cc.hidden) render(); });
    cc.render = render;
  }
  function toggleCC(open) {
    var cc = $('#cc');
    open = open == null ? cc.hidden : open;
    if (open) { closeOverlays('cc'); cc.render(); }
    cc.hidden = !open;
    $('#mb-cc').setAttribute('aria-expanded', String(open));
  }

  /* Only one floating thing at a time: menus, Control Centre, Launchpad, Spotlight, Sai. */
  function closeOverlays(except) {
    if (except !== 'menu') hideMenu();
    if (except !== 'cc' && !$('#cc').hidden) toggleCC(false);
    if (except !== 'launchpad') $('#launchpad').hidden = true;
    if (except !== 'spotlight') $('#spotlight').hidden = true;
    if (except !== 'sai' && except !== undefined && sai.el && !sai.el.hidden) toggleSai(false);
  }

  /* ================= Spotlight ================= */

  var spot, spotIn, spotList, spotItems = [], spotSel = 0;
  function spotlightEntries() {
    var list = Object.keys(APPS).map(function (id) { return { label: APPS[id].title, hint: 'App', icon: id, run: function () { openApp(id); } }; });
    list.push({ label: 'Ask Sai', hint: 'Assistant', icon: 'assistant', run: function () { toggleSai(true); } });
    list.push({ label: 'Launchpad', hint: 'App', icon: 'launchpad', run: function () { toggleLaunchpad(true); } });
    DATA.projects.forEach(function (p) { list.push({ label: p.name + ' — ' + p.sub, hint: 'Project', icon: 'projects', run: function () { openApp('projects', { project: p.id }); } }); });
    list.push(
      { label: 'Download résumé', hint: 'PDF', icon: 'resume', run: ACTIONS.download },
      { label: 'Play music', hint: 'Music', icon: 'music', run: function () { playMusic(); openApp('music'); } },
      { label: 'Email ' + DATA.email, hint: 'Link', icon: 'mail', run: function () { location.href = 'mailto:' + DATA.email; } },
      { label: 'LinkedIn', hint: 'Link', glyph: 'in', run: function () { window.open(DATA.linkedin, '_blank', 'noopener'); } },
      { label: 'GitHub', hint: 'Link', glyph: 'gh', run: function () { window.open(DATA.github, '_blank', 'noopener'); } },
      { label: 'Toggle dark mode', hint: 'Action', glyph: '◐', run: function () { setTheme(); } },
      { label: 'Toggle full screen', hint: 'Action', glyph: '⤢', run: toggleFullscreen },
      { label: 'Change wallpaper', hint: 'Action', glyph: '▧', run: function () { setWall(); } },
      { label: 'Restart…', hint: 'Action', glyph: '↻', run: function () { confirmPower('restart'); } },
      { label: 'Shut Down…', hint: 'Action', glyph: '⏻', run: function () { confirmPower('shutdown'); } }
    );
    versions().forEach(function (v) { list.push({ label: 'Portfolio ' + v + ' — ' + (DATA.versionLabels[v] || ''), hint: 'Version', glyph: v, run: function () { location.href = '/' + v + '/'; } }); });
    return list;
  }
  function openSpotlight() { closeOverlays('spotlight'); spot.hidden = false; spotIn.value = ''; filterSpot(); spotIn.focus(); }
  function closeSpotlight() { spot.hidden = true; }
  function filterSpot() {
    var q = spotIn.value.trim().toLowerCase();
    spotItems = spotlightEntries().filter(function (e) { return !q || (e.label + ' ' + e.hint).toLowerCase().indexOf(q) !== -1; }).slice(0, 9);
    if (q) spotItems.push({ label: 'Ask Sai: “' + spotIn.value.trim() + '”', hint: 'Assistant', icon: 'assistant', run: function () { toggleSai(true); saiAsk(q, false); } });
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

  /* ================= Notch: shows what's playing, Dynamic Island style ================= */

  function buildNotch() {
    var notch = $('#notch'), bars = $('.notch-bars', notch);
    for (var i = 0; i < 5; i++) bars.appendChild(el('i'));
    notch.addEventListener('click', function () { if (music.playing || music.ctx) openApp('music'); else toast('Sainjal OS', 'Psst — try the Music app, or ask Sai to “play some music”.', 'music'); });
    function refresh() {
      notch.classList.toggle('live', music.playing);
      $('.notch-title', notch).textContent = music.playing ? TRACKS[music.track].name : '';
      $('.notch-art', notch).style.background = 'linear-gradient(135deg,' + TRACKS[music.track].color[0] + ',' + TRACKS[music.track].color[1] + ')';
      notch.setAttribute('aria-label', music.playing ? 'Now playing: ' + TRACKS[music.track].name : 'Notch');
    }
    function animate() {
      if (music.playing) levels(5).forEach(function (v, j) { bars.children[j].style.transform = 'scaleY(' + v.toFixed(2) + ')'; });
      requestAnimationFrame(animate);
    }
    on('music', refresh); refresh(); animate();
  }

  /* ================= System: clock, toast, boot, lock ================= */

  function tickClock() {
    var now = new Date();
    $('#mb-clock').textContent = now.toLocaleDateString(undefined, { weekday: 'short', day: 'numeric', month: 'short' }) + '  ' + timeStr(now);
    $('#lock-time').textContent = timeStr(now);
    $('#lock-date').textContent = now.toLocaleDateString(undefined, { weekday: 'long', day: 'numeric', month: 'long' });
    tickKeralaTime();
  }
  function tickKeralaTime() { var t = timeStr(new Date(), 'Asia/Kolkata'); $$('[data-kerala-time]').forEach(function (n) { n.textContent = t; }); }

  function toast(title, text, iconId) {
    if (prefs.dnd) return;
    var t = $('#toast');
    t.innerHTML = '<span class="toast-icon">' + icon(iconId || 'about') + '</span>' +
      '<span class="toast-body"><span class="toast-app">Sainjal OS<i>now</i></span><b class="toast-title"></b><span class="toast-text"></span></span>';
    $('.toast-title', t).textContent = title; $('.toast-text', t).textContent = text;
    t.hidden = false; t.classList.remove('out');
    t.onclick = hideToast;
    clearTimeout(toast.timer);
    toast.timer = setTimeout(hideToast, 7000);
  }
  function hideToast() {
    var t = $('#toast');
    if (t.hidden) return;
    t.classList.add('out');
    setTimeout(function () { t.hidden = true; t.classList.remove('out'); }, motionOff() ? 0 : 260);
  }

  function boot(force) {
    var bootEl = $('#boot');
    if (!force && session.get('os-booted')) { bootEl.remove(); welcome(false); return; }
    var ms = motionOff() ? 300 : 1600;
    bootEl.style.setProperty('--boot-ms', ms + 'ms');
    bootEl.hidden = false; bootEl.classList.remove('run'); void bootEl.offsetWidth; bootEl.classList.add('run');
    setTimeout(function () { bootEl.hidden = true; showLock(); }, ms + 150);
  }
  var canFullscreen = !!root.requestFullscreen;
  function showLock() {
    var lock = $('#lock'), fs = $('#lock-fs');
    lock.hidden = false; lock.classList.remove('leaving', 'sleeping');
    fs.checked = local.get('os-fs') === 'on';
    $('#lock-fs-row').hidden = !canFullscreen;
    $('#lock-enter').focus();
    function enter(e) {
      if (lock.classList.contains('sleeping')) { lock.classList.remove('sleeping'); return; }
      if (e.type === 'keydown' && e.key !== 'Enter' && e.key !== ' ') return;
      if (e.type === 'click' && e.target.closest('.lock-actions, .lock-fs')) return;
      if (e.type === 'keydown' && e.target.closest && e.target.closest('.lock-actions, .lock-fs')) return;
      document.removeEventListener('keydown', enter); lock.removeEventListener('click', enter);
      session.set('os-booted', '1');
      if (fs.checked && canFullscreen && !document.fullscreenElement) root.requestFullscreen().catch(function () { /* refused: stay windowed */ });
      lock.classList.add('leaving');
      setTimeout(function () { lock.hidden = true; welcome(true); }, motionOff() ? 0 : 330);
    }
    document.addEventListener('keydown', enter); lock.addEventListener('click', enter);
  }
  function welcome(first) {
    var reopen = (session.get('os-reopen') || '').split(',').filter(function (id) { return APPS[id]; });
    session.del('os-reopen');
    if (reopen.length) reopen.forEach(function (id) { openApp(id); });
    else if (!isMobile() && !topWindow()) openApp('about');
    if (first) toast('Welcome aboard 👋', isMobile() ? 'Tap an app to open it, or ask Sai anything.' : 'Open apps from the dock, press Ctrl K to search, or ask Sai anything.', 'assistant');
  }
  function powerDown(reopen) {
    closeOverlays();
    pauseMusic();
    session.set('os-reopen', reopen ? Object.keys(wins).join(',') : '');
    Object.keys(wins).forEach(function (id) { wins[id].remove(); delete wins[id]; });
    updateDock(); focusWin(null);
  }
  function restart(reopen) {
    powerDown(reopen);
    if (!$('#boot')) {
      var b = el('div', 'boot', '<div class="boot-logo">SP</div><div class="boot-bar"><span></span></div>');
      b.id = 'boot'; b.setAttribute('aria-hidden', 'true'); document.body.appendChild(b);
    }
    boot(true);
  }
  function shutDown(reopen) {
    powerDown(reopen);
    if (document.fullscreenElement) document.exitFullscreen();
    $('#lock').hidden = true;
    $('#off').hidden = false; $('#off-btn').focus();
  }
  function sleep() {
    closeOverlays();
    var s = el('div', 'off', ''); s.id = 'sleep'; s.style.cursor = 'pointer'; document.body.appendChild(s);
    function wake() { document.removeEventListener('keydown', wake); s.remove(); showLock(); }
    setTimeout(function () { s.addEventListener('click', wake); document.addEventListener('keydown', wake); }, 400);
  }
  /* Mac-style "are you sure" sheet for Restart / Shut Down from the menu. */
  function confirmPower(kind) {
    closeOverlays();
    var old = $('#power'); if (old) old.remove();
    var verb = kind === 'restart' ? 'restart' : 'shut down';
    var d = el('div', 'power', '<div class="power-box" role="alertdialog" aria-modal="true" aria-labelledby="power-t">' +
      '<div class="power-logo" aria-hidden="true">SP</div><div class="power-text">' +
      '<h2 id="power-t">Do you want to ' + verb + ' Sainjal OS now?</h2>' +
      '<p>Your open windows will close. Nothing is lost — you can start it again whenever you like, or just put it to sleep.</p>' +
      '<label><input type="checkbox" id="power-reopen" checked> Reopen windows when logging back in</label></div>' +
      '<div class="power-btns"><button data-p="cancel">Cancel</button><button data-p="sleep">Sleep</button>' +
      '<button data-p="restart"' + (kind === 'restart' ? ' class="primary"' : '') + '>Restart</button>' +
      '<button data-p="shutdown"' + (kind !== 'restart' ? ' class="primary"' : '') + '>Shut Down</button></div></div>');
    d.id = 'power'; document.body.appendChild(d);
    $('.primary', d).focus();
    d.addEventListener('click', function (e) {
      var b = e.target.closest('[data-p]');
      if (!b && e.target !== d) return;
      var reopen = $('#power-reopen', d).checked, p = b ? b.dataset.p : 'cancel';
      d.remove();
      ({ cancel: function () {}, sleep: sleep, restart: function () { restart(reopen); }, shutdown: function () { shutDown(reopen); } })[p]();
    });
    d.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') { e.stopPropagation(); d.remove(); }
      if (e.key === 'Tab') { var bs = $$('button, input', d), i = bs.indexOf(document.activeElement); e.preventDefault(); bs[(i + (e.shiftKey ? -1 : 1) + bs.length) % bs.length].focus(); }
    });
  }
  function syncFullscreenButton() {
    var b = $('#mb-fs'), full = !!document.fullscreenElement;
    b.hidden = !canFullscreen;
    b.setAttribute('aria-label', full ? 'Exit full screen' : 'Enter full screen');
    b.innerHTML = full
      ? '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5"/></svg>'
      : '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg>';
  }

  /* ================= Desktop widgets: clock, weather, calendar, now playing ================= */

  var WEATHER = { 0: ['☀️', 'Clear'], 1: ['🌤️', 'Mostly clear'], 2: ['⛅', 'Partly cloudy'], 3: ['☁️', 'Cloudy'], 45: ['🌫️', 'Fog'], 48: ['🌫️', 'Fog'],
    51: ['🌦️', 'Drizzle'], 53: ['🌦️', 'Drizzle'], 55: ['🌦️', 'Drizzle'], 61: ['🌧️', 'Rain'], 63: ['🌧️', 'Rain'], 65: ['🌧️', 'Heavy rain'],
    80: ['🌦️', 'Showers'], 81: ['🌧️', 'Showers'], 82: ['⛈️', 'Heavy showers'], 95: ['⛈️', 'Thunderstorm'], 96: ['⛈️', 'Thunderstorm'], 99: ['⛈️', 'Thunderstorm'] };
  function buildWidgets() {
    var w = el('aside', 'widgets'); w.id = 'widgets'; w.setAttribute('aria-label', 'Widgets');
    w.innerHTML =
      '<div class="widget w-clock"><svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="46" class="face"/>' +
      Array.apply(null, Array(12)).map(function (_, i) { return '<line x1="50" y1="9" x2="50" y2="' + (i % 3 ? 13 : 16) + '" transform="rotate(' + i * 30 + ' 50 50)" class="tick"/>'; }).join('') +
      '<line x1="50" y1="50" x2="50" y2="28" class="hand h"/><line x1="50" y1="50" x2="50" y2="17" class="hand m"/><line x1="50" y1="56" x2="50" y2="14" class="hand s"/><circle cx="50" cy="50" r="2.5" class="pin"/></svg>' +
      '<div><b>Kerala</b><span data-kerala-time></span><small>Your time <span class="w-local"></span></small></div></div>' +
      '<div class="widget w-weather"><b>Kochi</b><span class="w-temp">—°</span><span class="w-cond">Loading weather…</span><small>Where Sainjal is based</small></div>' +
      '<div class="widget w-cal"></div>' +
      '<button class="widget w-music"><span class="w-cover"></span><span class="w-mtext"><b></b><small>Sainjal OS Radio</small></span><span class="w-play" aria-hidden="true"></span></button>';
    $('#desktop').insertBefore(w, $('#windows'));
    $('.w-music', w).addEventListener('click', function () { toggleMusic(); });
    function musicRefresh() {
      var t = TRACKS[music.track];
      $('.w-cover', w).style.background = 'linear-gradient(135deg,' + t.color[0] + ',' + t.color[1] + ')';
      $('.w-mtext b', w).textContent = t.name;
      $('.w-play', w).textContent = music.playing ? '⏸' : '▶';
      $('.w-music', w).setAttribute('aria-label', (music.playing ? 'Pause ' : 'Play ') + t.name);
    }
    on('music', musicRefresh); musicRefresh();
    renderCalendar(); tickWidgetClock(); setInterval(tickWidgetClock, 1000);
    loadWeather();
    applyWidgets();
  }
  function applyWidgets() { var w = $('#widgets'); if (w) w.hidden = local.get('os-widgets') === 'off'; }
  function setWidgets(show) { local.set('os-widgets', show ? 'on' : 'off'); applyWidgets(); emit('settings'); }
  function tickWidgetClock() {
    var w = $('#widgets'); if (!w || w.hidden) return;
    var k;
    try { k = new Date(new Date().toLocaleString('en-US', { timeZone: 'Asia/Kolkata' })); } catch (e) { k = new Date(); }
    var h = k.getHours() % 12, m = k.getMinutes(), s = k.getSeconds();
    $('.hand.h', w).setAttribute('transform', 'rotate(' + (h * 30 + m / 2) + ' 50 50)');
    $('.hand.m', w).setAttribute('transform', 'rotate(' + (m * 6 + s / 10) + ' 50 50)');
    $('.hand.s', w).setAttribute('transform', 'rotate(' + s * 6 + ' 50 50)');
    $('.w-local', w).textContent = timeStr(new Date());
  }
  function renderCalendar() {
    var now = new Date(), y = now.getFullYear(), mo = now.getMonth(), first = new Date(y, mo, 1).getDay(), days = new Date(y, mo + 1, 0).getDate();
    var html = '<b class="w-month">' + now.toLocaleDateString(undefined, { month: 'long' }).toUpperCase() + '</b><div class="w-grid">';
    ['S', 'M', 'T', 'W', 'T', 'F', 'S'].forEach(function (d) { html += '<span class="dow">' + d + '</span>'; });
    for (var i = 0; i < first; i++) html += '<span></span>';
    for (var d = 1; d <= days; d++) html += '<span' + (d === now.getDate() ? ' class="today"' : '') + '>' + d + '</span>';
    $('.w-cal').innerHTML = html + '</div>';
  }
  function loadWeather() {
    var box = $('.w-weather'), cached = session.get('os-weather');
    function show(c) {
      var info = WEATHER[c.weather_code] || ['🌡️', 'Weather'];
      $('.w-temp', box).textContent = Math.round(c.temperature_2m) + '°';
      $('.w-cond', box).textContent = info[0] + ' ' + info[1];
    }
    if (cached) { try { show(JSON.parse(cached)); return; } catch (e) { /* refetch */ } }
    fetch('https://api.open-meteo.com/v1/forecast?latitude=9.98&longitude=76.28&current=temperature_2m,weather_code&timezone=Asia%2FKolkata')
      .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
      .then(function (j) { session.set('os-weather', JSON.stringify(j.current)); show(j.current); })
      .catch(function () { $('.w-cond', box).textContent = '🌴 Tropical, as always'; });
  }

  /* ================= Wiring ================= */

  function init() {
    document.body.insertAdjacentHTML('afterbegin', DEFS);
    windowsEl = $('#windows'); dockEl = $('#dock');
    spot = $('#spotlight'); spotIn = $('#spot-in'); spotList = $('#spot-list');
    root.style.setProperty('--accent', settings.accent);
    root.setAttribute('data-wall', settings.wall);
    applyTheme(); applyPrefs();
    var fx = el('div', 'screen-fx'); fx.setAttribute('aria-hidden', 'true'); document.body.appendChild(fx);
    var zone = el('div', 'dock-zone'); zone.setAttribute('aria-hidden', 'true'); $('#desktop').insertBefore(zone, dockEl);
    lightQuery.addEventListener('change', function () { if (settings.theme === 'auto') applyTheme(); });

    buildDock(); fitDock(); buildIcons(); buildLaunchpad(); buildMenus(); buildControlCentre(); buildSai(); buildNotch();
    $('#mb-search-icon').innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg>';
    $('#mb-sai').innerHTML = '<span class="mini-orb"></span>';
    tickClock(); setInterval(tickClock, 15000);
    window.addEventListener('resize', fitDock);

    document.addEventListener('click', function (e) {
      var opener = e.target.closest('[data-open]');
      if (opener) { openApp(opener.dataset.open); return; }
      if (!e.target.closest('#menu, .mb-title')) hideMenu();
      if (!e.target.closest('#cc, #mb-cc') && !$('#cc').hidden) toggleCC(false);
    });
    $('#mb-cc').addEventListener('click', function () { toggleCC(); });
    $('#mb-search').addEventListener('click', openSpotlight);
    $('#mb-sai').addEventListener('click', function () { toggleSai(); });
    $('#mb-fs').addEventListener('click', toggleFullscreen);
    document.addEventListener('fullscreenchange', syncFullscreenButton); syncFullscreenButton();
    $('#lock-fs').addEventListener('change', function (e) { local.set('os-fs', e.target.checked ? 'on' : 'off'); });
    $$('[data-power]').forEach(function (b) {
      b.addEventListener('click', function () {
        var lock = $('#lock');
        if (b.dataset.power === 'sleep') lock.classList.add('sleeping');
        else if (b.dataset.power === 'restart') { lock.hidden = true; restart(false); }
        else shutDown(false);
      });
    });
    $('#off-btn').addEventListener('click', function () { $('#off').hidden = true; restart(true); });
    buildWidgets();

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
      else if (e.key === 'F4') { e.preventDefault(); toggleLaunchpad(); }
      else if (e.key === 'Escape') {
        if (!spot.hidden) closeSpotlight();
        else if (!$('#menu').hidden) hideMenu();
        else if (!$('#cc').hidden) toggleCC(false);
        else if (!$('#launchpad').hidden) toggleLaunchpad(false);
        else if (!sai.el.hidden) toggleSai(false);
        else closeWin(topWindow());
      }
    });

    window.__osReady = true;
    boot(false);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
