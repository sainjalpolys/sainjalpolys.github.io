/* Sainjal OS — window manager, dock, spotlight and apps. Content lives in DATA below.
   Public portfolio: no client names, internal codenames, phone numbers or other private details. */
(function () {
  'use strict';

  /* ================= Content ================= */

  /* After editing DATA, run: node tools/build-quick.js (it rebuilds the one-page quick view). */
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
    facts: [['Based in', 'Ernakulam, Kerala · remote, for logistics clients in Europe'], ['Company', 'Rappit · since June 2018'], ['Education', 'B.Tech Computer Science & Engineering, FISAT (M G University), GPA 8.50/10'], ['Domain', 'Global container logistics: rates, quotes, orders, planning, fleet, invoicing'], ['Exploring', 'GenAI, LLM agents and AI-assisted engineering']],
    voyage: [
      { when: '2014 – 2018', title: 'Set sail', place: 'FISAT · M G University', text: 'B.Tech in Computer Science & Engineering, GPA 8.50/10. Best subjects: English and Math — which still shows in how I work.', points: [] },
      { when: '2017', title: 'First harbour · TCS', place: 'Software Intern · TCS, Kochi', text: 'Built a cross-browser Selenium tool that captures the locators of any element on a page.', points: [] },
      { when: 'Jun 2018', title: 'Associate Software Engineer', place: 'Rappit · Remote', text: 'Joined Rappit: Java, Spring and my first enterprise logistics platform.', points: [] },
      { when: 'Jan 2020', title: 'Software Engineer', place: 'Rappit · Remote', text: 'Data structures, algorithms and the core framework every module runs on.', points: [] },
      { when: 'Jan 2022', title: 'Team Lead', place: 'Rappit · Remote', text: 'Led the team that ships it: Core Java, delivery and code reviews.', points: [] },
      { when: 'Jan 2023', title: 'Technical Lead', place: 'Rappit · Remote', text: 'Owned platforms end to end: design, integrations, CI/CD and performance.', points: [] },
      { when: 'Jan 2024 — now', title: 'Solution Architect', place: 'Rappit · Remote', text: 'Architecture, solution design and a cloud-native logistics platform on Google Cloud — microservices, events and the shared building blocks they run on.', points: ['Shared platform framework used across the microservices', 'Event-driven integration, search read models, dynamic security', 'Design docs, architecture reviews and engineering standards'] }
    ],
    nextPort: 'Next port: GenAI & LLM apps — where agents and automation fit inside dependable enterprise systems.',
    projects: [
      {
        id: 'cloud', name: 'Logistics Cloud Platform', sub: 'Cloud-native logistics & TMS platform', status: 'ongoing', role: 'Solution Architect',
        where: 'Global logistics provider · Europe', stack: ['Java 25', 'Spring Boot 4', 'PostgreSQL', 'Elasticsearch', 'GCP'],
        blurb: 'A modern platform for planning, pricing and tracking container movements — microservices, event-driven, built for scale on Google Cloud.',
        flow: [['Web & partners', 'portals · REST APIs'], ['Edge', 'SAML2 SSO · JWT · RBAC'], ['Microservices', 'Cloud Run · Spring Boot'], ['Outbox', 'Pub/Sub async events'], ['Read / write', 'PostgreSQL · Elasticsearch']],
        points: [
          'Architected the shared platform framework of 8 reusable modules — security, persistence, search, streaming, caching, audit and more — used across the platform’s microservices.',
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
          'Built the quotation and pricing engine for procurement, sales and tenders, with route suggestions from a partner system.',
          'Integrated 5+ partner systems — route planning, carrier booking, tracking, document management and booking platforms — and shipped the Bill of Lading and customer portals.',
          'Scaled search horizontally with Solr sharding and caching; automated delivery with Jenkins CI/CD.'
        ]
      }
    ],
    /* Engineering highlights: the kinds of systems designed and built, described without client specifics. */
    highlights: [
      ['Platform building blocks', 'Eight reusable modules — security, persistence, search, streaming, caching, audit and more — used across the platform’s microservices.'],
      ['Events without dual writes', 'Transactional outbox feeding Pub/Sub: no dual-write inconsistency, decoupled services, and search indexes that follow the events.'],
      ['Search that scales', 'CQRS read models on Elasticsearch with bulk indexing and aggregations; on the earlier platform, Solr sharding for large data.'],
      ['Security by configuration', 'Roles and field-level permissions configured at runtime, SAML2 single sign-on and JWT, with KMS and Secret Manager on Google Cloud.'],
      ['Pricing & routing', 'A quotation and business-rules engine for procurement, sales and tenders; now designing cost and route optimisation for multi-leg moves as a weighted graph.'],
      ['Rates & currencies', 'Designed how rate agreements become searchable rate lines, and a shared exchange-rate library for consistent currency conversion.'],
      ['Long-running work', 'Async and batch processing on Cloud Tasks and Cloud Scheduler for bulk uploads, jobs and data migration, with status and retry for the people waiting on them.'],
      ['Real-time collaboration', 'Designed a notification hub on server-sent events, with edit leases and version checks so two people don’t overwrite each other.'],
      ['Audit you can read', 'Audit logging that records each change with readable labels, so “who changed what” has a clear answer.'],
      ['Documents on demand', 'Designed a document generation service for offers, quotations and business documents.'],
      ['AI-assisted engineering', 'Coding-standard and review skills that teach AI coding assistants the team’s conventions.'],
      ['Design docs & standards', 'HLD and LLD documents, architecture and code reviews, engineering standards and code-quality gates.']
    ],
    skills: [
      { id: 'design', name: 'System Design', note: 'Leading designs since 2022', groups: [['', ['HLD', 'LLD', 'Scalability', 'High availability', 'Caching', 'Fault tolerance', 'Sharding', 'Async processing', 'API design', 'Data modelling']]] },
      { id: 'dist', name: 'Distributed Systems', note: 'Event-driven by default', groups: [['', ['Event-driven', 'Transactional outbox', 'Pub/Sub', 'CQRS', 'Saga', 'Eventual consistency', 'Concurrency', 'Optimistic locking', 'Microservices', 'Server-sent events']]] },
      { id: 'dsa', name: 'Data Structures & Algorithms', note: 'Left brain at work', groups: [['', ['Time complexity', 'Space complexity', 'Big-O analysis', 'Hashing', 'Trees & graphs', 'BFS / DFS', 'Binary search', 'Heaps']]] },
      { id: 'soft', name: 'Software Design', note: 'Patterns that age well', groups: [['', ['OOP & SOLID', 'Design patterns', 'AOP', 'Domain-driven design']]] },
      { id: 'stack', name: 'Tech Stack', note: 'Java and Spring daily since 2018', groups: [
        ['lang', ['Java 25', 'SQL']],
        ['backend', ['Spring Boot 4', 'Spring Security', 'Spring Data JPA', 'Hibernate', 'OpenFeign', 'REST', 'OpenAPI']],
        ['gcp', ['Cloud Run', 'Pub/Sub', 'Cloud Tasks', 'Cloud Scheduler', 'Secret Manager', 'KMS', 'Cloud Logging', 'Cloud Storage', 'BigQuery']],
        ['data', ['PostgreSQL', 'MSSQL', 'Elasticsearch', 'Apache Solr', 'Redis', 'Memcached']],
        ['infra', ['Docker', 'Kubernetes', 'GitHub Actions', 'GitLab CI', 'Jenkins', 'Maven', 'Git']],
        ['security', ['RBAC', 'Field-level authorization', 'SAML2 SSO', 'JWT', 'KMS']]
      ] },
      { id: 'lead', name: 'Leadership', note: 'Design docs people read', groups: [['', ['Tech leadership', 'Design docs & RFCs', 'Architecture reviews', 'Code reviews', 'Engineering standards', 'Mentoring', 'Ownership']]] },
      { id: 'ai', name: 'AI & What’s Next', note: 'The next port', groups: [['', ['GenAI & LLMs', 'AI coding assistants', 'Prompt & skill design', 'Python', 'JavaScript', 'OpenCV', 'Selenium']]] }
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
  var mobileQuery = window.matchMedia('(max-width: 767px), (max-height: 480px)');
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
    files: sq('url(#os-light)') + '<path d="M20 30a5 5 0 0 1 5-5h16l6 6h28a5 5 0 0 1 5 5v8H20z" fill="url(#os-fback)"/>' +
      '<rect x="20" y="38" width="60" height="17" rx="4" fill="url(#os-ffront)"/><rect x="20" y="58" width="60" height="17" rx="4" fill="url(#os-ffront)"/>' +
      '<path d="M43 46.5h14M43 66.5h14" stroke="#fff" stroke-width="3.5" stroke-linecap="round"/>',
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
  function paintAccent(c) { root.style.setProperty('--accent', c); root.style.setProperty('--on-accent', c === '#ff9f0a' || c === '#30d158' ? '#000' : '#fff'); }
  function setAccent(c) { settings.accent = c; paintAccent(c); local.set('os-accent', c); emit('settings'); }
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
  function on(name, fn, owner) { (listeners[name] = listeners[name] || []).push({ fn: fn, owner: owner }); } // with an owner element, the listener ends when that element is removed
  function emit(name) {
    listeners[name] = (listeners[name] || []).filter(function (l) { return !l.owner || l.owner.isConnected; });
    listeners[name].forEach(function (l) { l.fn(); });
  }

  /* ================= Apps ================= */

  var APPS = {
    files:      { title: 'Files', w: 820, h: 520, render: renderFiles },
    about:      { title: 'About Me', w: 640, h: 560, render: renderAbout },
    experience: { title: 'Experience', w: 760, h: 520, render: renderExperience },
    projects:   { title: 'Projects', w: 780, h: 580, render: renderProjects },
    architecture: { title: 'Architecture', w: 1180, h: 760, render: renderArchitecture },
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
  var DOCK = ['files', 'launchpad', 'about', 'experience', 'projects', 'architecture', 'skills', 'notes', 'music', '|', 'terminal', 'browser', 'resume', 'mail', 'assistant', 'settings', '|', 'trash'];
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
      '<button class="btn" data-open="mail">Email me</button><a class="btn" href="quick/">One-page view</a>' +
      '<a class="btn" href="' + DATA.linkedin + '" target="_blank" rel="noopener">LinkedIn</a>' +
      '<a class="btn" href="' + DATA.github + '" target="_blank" rel="noopener">GitHub</a></div>';
    tickKeralaTime();
  }

  /* Files: everything in the portfolio as folders. Click selects, double-click opens, Space previews. */
  function fileTree() {
    function app(id) { return { name: label(id), icon: id, kind: 'Application', about: 'Opens ' + APPS[id].title + '.', open: function () { openApp(id); } }; }
    return [
      ['Documents', [{ name: 'Résumé.pdf', icon: 'resume', kind: 'PDF document', about: DATA.summary, open: function () { openApp('resume'); } }].concat(NOTE_TITLES.map(function (n) {
        return { name: n[0], icon: 'notes', kind: 'Note', about: n[1], open: function () { openApp('notes', { pane: n[0] }); } };
      }))],
      ['Projects', DATA.projects.map(function (p) { return { name: p.name, icon: 'projects', kind: p.role + ' · ' + (p.status === 'ongoing' ? 'ongoing' : 'delivered'), about: p.blurb, open: function () { openApp('projects', { project: p.id }); } }; })],
      ['Architecture', ARCH.groups.reduce(function (all, g) { return all.concat(g[1].map(function (id) {
        var extra = ARCH.extra.filter(function (p) { return p.id === id; })[0], t = archTitle(id);
        return { name: t, icon: 'architecture', kind: 'Diagram · ' + g[0], about: extra ? extra.intro : 'Part of the Architecture app: ' + t + '.', open: function () { openApp('architecture', { pane: t }); } };
      })); }, [])],
      ['Applications', Object.keys(APPS).filter(function (id) { return id !== 'files'; }).map(app)],
      ['Older versions', versions().map(function (v) { return { name: 'Portfolio ' + v, icon: 'browser', kind: 'Website', about: DATA.versionLabels[v] || 'An earlier version of this portfolio.', open: function () { window.open('/' + v + '/', '_blank', 'noopener'); } }; })]
    ];
  }
  function renderFiles(body) {
    var tree = fileTree(), at = 0, trail = [0], step = 0, view = 'grid', sel = null, shown = [];
    body.innerHTML = '<div class="split files"><nav class="side" aria-label="Folders"><h3>Favourites</h3></nav><div class="files-main"><div class="toolbar">' +
      '<button class="btn" data-f="back" aria-label="Back">‹</button><button class="btn" data-f="fwd" aria-label="Forward">›</button><b class="files-title"></b>' +
      '<button class="btn" data-f="view" aria-label="Show as list"></button><input type="search" class="files-search" placeholder="Search" aria-label="Search files"></div>' +
      '<div class="files-grid" aria-label="Files"></div><div class="files-foot" aria-live="polite"></div></div></div>';
    var side = $('.side', body), grid = $('.files-grid', body), search = $('.files-search', body);
    tree.forEach(function (f, i) {
      var b = el('button', 'side-item'); b.textContent = f[0];
      b.addEventListener('click', function () { if (i !== at) { trail = trail.slice(0, step + 1).concat(i); step++; } go(i); });
      side.appendChild(b);
    });
    function go(i) { at = i; search.value = ''; draw(); }
    function pick(i) {
      sel = i;
      $$('.file', grid).forEach(function (b, j) { b.setAttribute('aria-pressed', String(i === j)); });
      foot();
    }
    function foot() { $('.files-foot', body).textContent = sel == null ? shown.length + (shown.length === 1 ? ' item' : ' items') : shown[sel].name + ' · ' + shown[sel].kind + ' · Space to preview, Enter to open'; }
    function draw() {
      var q = search.value.trim().toLowerCase(); sel = null;
      shown = q ? tree.reduce(function (all, f) { return all.concat(f[1]); }, []).filter(function (x) { return (x.name + ' ' + x.kind).toLowerCase().indexOf(q) !== -1; }) : tree[at][1];
      $$('.side-item', side).forEach(function (b, j) { b.setAttribute('aria-current', String(!q && j === at)); });
      $('.files-title', body).textContent = q ? 'Search results' : tree[at][0];
      $('[data-f="back"]', body).disabled = step === 0; $('[data-f="fwd"]', body).disabled = step === trail.length - 1;
      var v = $('[data-f="view"]', body); v.textContent = view === 'grid' ? '☰' : '▦'; v.setAttribute('aria-label', view === 'grid' ? 'Show as list' : 'Show as icons');
      grid.className = 'files-grid ' + view; grid.innerHTML = '';
      shown.forEach(function (x, i) {
        var b = el('button', 'file', icon(x.icon) + '<span></span><small></small>');
        b.children[1].textContent = x.name; b.children[2].textContent = x.kind; b.setAttribute('aria-pressed', 'false');
        b.addEventListener('click', function (e) { if (e.detail === 0 || e.pointerType === 'touch') x.open(); else pick(i); }); // keyboard and touch open straight away
        b.addEventListener('dblclick', x.open);
        b.addEventListener('focus', function () { if (b.matches(':focus-visible')) pick(i); });
        b.addEventListener('keydown', function (e) {
          var step = { ArrowRight: 1, ArrowLeft: -1, ArrowDown: columns(), ArrowUp: -columns() }[e.key], all = $$('.file', grid);
          if (e.key === ' ') { e.preventDefault(); if (quick) closeQuickLook(); else quickLook(x, b); }
          else if (step && all[i + step]) { e.preventDefault(); all[i + step].focus(); pick(i + step); }
        });
        grid.appendChild(b);
      });
      foot();
    }
    function columns() { var all = $$('.file', grid), top = all[0].offsetTop, n = 0; while (all[n] && all[n].offsetTop === top) n++; return n; }
    body.addEventListener('click', function (e) {
      var f = e.target.closest('[data-f]'); if (!f) return;
      if (f.dataset.f === 'view') { view = view === 'grid' ? 'list' : 'grid'; draw(); return; }
      step += f.dataset.f === 'back' ? -1 : 1; go(trail[step]);
    });
    search.addEventListener('input', draw);
    draw();
    body.showPane = function (name) { tree.forEach(function (f, i) { if (f[0] === name) go(i); }); };
  }

  /* Quick Look: a peek at the selected file without opening it. */
  var quick = null;
  function quickLook(x, from) {
    closeQuickLook();
    quick = el('div', 'quick', '<div class="quick-box" role="dialog" aria-modal="true" aria-label="Quick Look"><header><button class="sai-close" aria-label="Close preview">×</button><b></b><button class="btn primary">Open</button></header>' +
      '<div class="quick-body"><span class="quick-icon">' + icon(x.icon) + '</span><div><h2></h2><p class="meta"></p><p></p></div></div></div>');
    $('header b', quick).textContent = x.name; $('h2', quick).textContent = x.name; $('.meta', quick).textContent = x.kind; $('.meta + p', quick).textContent = x.about;
    quick.from = from; document.body.appendChild(quick); $('.btn', quick).focus();
    $('.btn', quick).addEventListener('click', function () { closeQuickLook(); x.open(); });
    quick.addEventListener('click', function (e) { if (e.target === quick || e.target.closest('.sai-close')) closeQuickLook(); });
    quick.addEventListener('keydown', function (e) {
      if (e.key === ' ') { e.preventDefault(); closeQuickLook(); }
      if (e.key === 'Tab') { e.preventDefault(); var b = $$('button', quick); b[(b.indexOf(document.activeElement) + 1) % b.length].focus(); }
    });
  }
  function closeQuickLook() { if (!quick) return; var f = quick.from; quick.remove(); quick = null; if (f && f.isConnected) f.focus(); }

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
        (v.points.length ? '<ul class="ticks">' + v.points.map(function (t) { return '<li>' + t + '</li>'; }).join('') + '</ul>' : '') +
        (i === list.length - 1 ? '<p class="next-port">' + DATA.nextPort + '</p>' : '') +
        '<p class="meta" style="margin-top:22px">Stop ' + (i + 1) + ' of ' + list.length + ' · at Rappit since June 2018, building logistics platforms for teams across Europe.</p>';
    }
    show(list.length - 1);
  }

  function renderProjects(body) {
    body.classList.add('pad');
    function grid() {
      body.dataset.sub = '';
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
      body.dataset.sub = p.id;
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
    toolkit: ['Whiteboard first', 'C4 model', 'Decision records', 'Event storming', 'Sequence diagrams', 'OpenAPI contracts', 'Load tests', 'Dashboards', 'AI assistants'],
    /* More panes, as data for the shared renderers (flow / sequence / graph). */
    extra: [
      {"id":"saga-multi-leg","sidebar":"Saga: multi-leg booking","eyebrow":"Distributed transactions","heading":"Booking a three-leg move without a global transaction","intro":"A door-to-door move needs barge, rail and truck capacity from three services that each own their data. There is no shared transaction, so the order service runs the saga over Pub/Sub, with a planned undo for every leg.","kind":"sequence","sequence":{"actors":["Order (saga)","Barge leg","Rail leg","Truck leg"],"steps":[{"from":0,"to":0,"label":"Save saga: status Booking legs"},{"from":0,"to":1,"label":"BookBargeSlot (sagaId, leg 1)","dashed":true},{"from":1,"to":0,"label":"BargeLegBooked","dashed":true},{"from":0,"to":2,"label":"BookRailSlot (sagaId, leg 2)","dashed":true},{"from":2,"to":0,"label":"RailLegRejected: no slot","dashed":true},{"from":0,"to":0,"label":"Status Compensating, undo in reverse"},{"from":0,"to":1,"label":"ReleaseBargeSlot (sagaId, leg 1)","dashed":true},{"from":1,"to":0,"label":"BargeLegReleased","dashed":true},{"from":0,"to":0,"label":"Order back to Planning with reason"}]},"cards":[{"t":"Compensation is business logic","p":"Releasing a rail slot is a cancellation, not a rollback. It can carry a fee or a deadline, so the domain team designs it, not the framework."},{"t":"Undo steps must be idempotent","p":"A release can arrive twice or before its booking. Legs key on sagaId + leg and record the release, so repeats are no-ops and a late booking is refused."},{"t":"The order owns the saga","p":"Saga state lives on the order as a visible status. Planners see 'Booking legs' or 'Back to planning' and the reason, not a stuck spinner."},{"t":"Why orchestrate here","p":"Compensation must know which legs succeeded. One owner of that state beats every leg listening to every other. Choreography suits short linear flows."}],"points":["Book the scarcest leg first. Here the truck is never booked, so there is nothing to undo.","Commands and replies go through the outbox and Pub/Sub, so a crash between save and send loses nothing.","Each step has a deadline. No reply in time counts as a failure and starts compensation.","A compensation that cannot complete opens a task for a human. It never retries forever."]},
      {"id":"edit-lease-concurrency","sidebar":"Edit leases + If-Match","eyebrow":"Concurrent editing","heading":"Two planners, one order, no lost update","intro":"Planners work the same orders in parallel. A server-enforced edit lease keeps others out while someone edits, and a version check on every write makes sure nobody overwrites a change they never saw.","kind":"sequence","sequence":{"actors":["Planner A","Planner B","Order API","PostgreSQL"],"steps":[{"from":0,"to":2,"label":"POST /orders/42/lease"},{"from":2,"to":3,"label":"Claim lease: holder A, expires in 2 min"},{"from":2,"to":1,"label":"SSE: LeaseTaken, A is editing","dashed":true},{"from":1,"to":2,"label":"PUT /orders/42, If-Match: \"v7\""},{"from":2,"to":1,"label":"423 Locked: lease held by A"},{"from":0,"to":2,"label":"PUT /orders/42, If-Match: \"v7\""},{"from":2,"to":3,"label":"UPDATE … WHERE id=42 AND version=7"},{"from":2,"to":0,"label":"200, ETag: \"v8\", lease released"},{"from":1,"to":2,"label":"PUT /orders/42, If-Match: \"v7\" (stale)"},{"from":2,"to":1,"label":"412 Precondition Failed: re-read v8"}]},"cards":[{"t":"The lease is coordination","p":"While a lease is live, the server refuses writes from anyone else. It expires on a short TTL with heartbeats, so a closed tab frees it with no help."},{"t":"The version is the guarantee","p":"Leases lapse and events get lost. A write that carries an old ETag still gets 412, so correctness never depends on the lease or the push."},{"t":"Check in the UPDATE, not before it","p":"The version goes in the WHERE clause. Zero rows updated means 412. A read-then-compare leaves a race window between the read and the write."},{"t":"Push is a hint, fetch is the truth","p":"B saw the banner but kept a stale tab open. The 412 sends B back to re-read v8 and reapply. A missed event costs a reload, never a lost update."}],"points":["423 Locked: someone else holds the lease. 412 Precondition Failed: your copy is stale.","A PUT without If-Match gets 428 Precondition Required, so no client can skip the check.","The lease check and the versioned UPDATE run in one transaction.","Leases and versions are per aggregate, not per field, to keep the rules simple.","The TTL and order number in the diagram are illustrative."]},
      {"id":"exactly-once-effect","sidebar":"Exactly-once effect","eyebrow":"Messaging guarantees","heading":"At-least-once delivery, exactly-once effect","intro":"Pub/Sub can deliver a message more than once, and out of order unless ordering keys are on. The consumer makes that harmless by recording the event id and applying the change in one transaction.","kind":"flow","flow":{"cols":4,"rows":3,"nodes":[{"k":"relay","t":"Outbox relay","s":"eventId = outbox row id","c":"compute","col":0,"row":0,"d":"Publishes committed outbox rows. The event id is fixed at write time, so a re-publish after a crash carries the same id."},{"k":"topic","t":"Pub/Sub topic","s":"at-least-once, unordered","c":"msg","col":1,"row":0,"d":"Delivers at least once and retries any 5xx or timeout with backoff. Duplicates and reordering are normal, not errors."},{"k":"consumer","t":"Consumer (Cloud Run)","s":"push endpoint, one tx","c":"compute","col":2,"row":0,"d":"Receives the push, opens one database transaction and does the dedupe and the domain write inside it. Any failure returns 5xx, so the message comes back later."},{"k":"dlq","t":"Dead-letter topic","s":"after max delivery attempts","c":"msg","col":1,"row":1,"d":"A message that keeps failing is parked here with its error. An operator replays it once the cause is fixed."},{"k":"inbox","t":"Inbox table","s":"PK (subscription, eventId)","c":"data","col":2,"row":1,"d":"INSERT ... ON CONFLICT DO NOTHING on the primary key is the dedupe, with no read-then-check race. A concurrent duplicate, for example a redelivery after an ack-deadline timeout, waits on the key and then sees the conflict."},{"k":"dup","t":"Duplicate","s":"conflict: ack, no effect","c":"ops","col":3,"row":1,"d":"Zero rows inserted means the event was already applied. The consumer writes nothing, returns 2xx and Pub/Sub stops redelivering."},{"k":"state","t":"Domain tables","s":"write + version guard","c":"data","col":2,"row":2,"d":"Applies the change only if the event version is newer than the stored one. Older events are recorded in the inbox and skipped."},{"k":"ack","t":"Ack (HTTP 2xx)","s":"only after commit","c":"msg","col":3,"row":2,"d":"The 2xx response goes out after the commit succeeds. A crash before it only causes a redelivery, which the inbox absorbs."}],"edges":[{"from":"relay","to":"topic","label":"publish(eventId)"},{"from":"topic","to":"consumer","label":"push delivery"},{"from":"topic","to":"dlq","label":"after max attempts","dashed":true},{"from":"consumer","to":"inbox","label":"insert eventId"},{"from":"inbox","to":"dup","label":"0 rows: already seen"},{"from":"inbox","to":"state","label":"new: apply change"},{"from":"state","to":"ack","label":"commit, then 2xx"},{"from":"dup","to":"ack","label":"ack, skip effect"}],"zones":[{"t":"One database transaction","col0":2,"row0":1,"col1":2,"row1":2}]},"cards":[{"t":"Dedupe and change commit together","p":"The inbox row and the domain write share one transaction. If either fails, both roll back and the redelivery is processed as new. No gap between them."},{"t":"Ack after commit, never before","p":"Acking first loses the event on a crash. Committing first and acking second can only cause a duplicate, and the inbox absorbs duplicates."},{"t":"Order is not guaranteed","p":"Each event carries the entity version. The consumer ignores anything older than what it holds, so a late 'Planned' never overwrites 'Departed'."},{"t":"External calls need their own key","p":"The inbox guards my database only. A partner booking call goes through its own task with an idempotency key from eventId, so a retry never books twice."}],"points":["No broker feature makes my side effects exactly-once. The consumer has to.","Keep inbox rows longer than any redelivery or replay window, dead-letter replays included, then purge.","Version guards suit events that carry full state. Delta events need per-entity ordering keys or a re-read of current state.","A poison message goes to the dead-letter topic with its error. Replaying it is a deliberate operator action."]},
      {"id":"realtime-notifications","sidebar":"Real-time notifications","eyebrow":"Server-sent events","heading":"Tell screens something changed, let them ask what","intro":"Users work on shared records. A notification hub pushes small change hints over server-sent events, and each screen decides whether to refetch.","kind":"sequence","sequence":{"actors":["Browser A","Notify hub","Pub/Sub","Order service","Browser B"],"steps":[{"from":0,"to":1,"label":"GET /events, Last-Event-ID: 1041"},{"from":1,"to":1,"label":"verify JWT cookie, register stream"},{"from":4,"to":3,"label":"PUT /orders/42, If-Match: \"7\""},{"from":3,"to":3,"label":"commit v8 + outbox row, one tx"},{"from":3,"to":4,"label":"200 OK, ETag: \"8\""},{"from":3,"to":2,"label":"outbox relay: order.updated {42, v8}","dashed":true},{"from":2,"to":1,"label":"every hub instance gets a copy","dashed":true},{"from":1,"to":1,"label":"filter streams by record scope"},{"from":1,"to":0,"label":"id 1042: order.updated {42, v8}","dashed":true},{"from":0,"to":3,"label":"GET /orders/42, render if newer"}]},"cards":[{"t":"Notify, then refetch","p":"Events carry id, version and scope, not data. The screen refetches through the normal API, so field-level rights are enforced in one place."},{"t":"Every instance hears all","p":"Each hub instance pulls from its own subscription, so it sees every event. Any instance can serve any user. No sticky routing needed."},{"t":"Disconnects are normal","p":"Timeouts end long streams. The browser reconnects to any instance with Last-Event-ID. Ids are global, so it replays a short buffer or asks for a reload."},{"t":"Hints, not guarantees","p":"Lost-update safety comes from If-Match and versions, not SSE. Duplicates or reordering are harmless: screens ignore anything not newer."}],"points":["Send a heartbeat comment every 20 to 30 seconds so idle streams survive proxies.","Serve over HTTP/2. Browsers allow only six HTTP/1.1 connections per origin, and every open tab holds one.","Create each instance's subscription at startup, delete it on shutdown, and set an expiry so crashed instances leave nothing behind.","Edit leases ride the same channel: 'someone else is editing' appears before anyone types a conflicting change.","Cap streams per user, or share one stream across tabs. Ten forgotten tabs should not hold ten connections."]},
      {"id":"micro-frontends","sidebar":"Micro-frontends","eyebrow":"Frontend architecture","heading":"One app for users, many deployables for teams","intro":"Users see one application with one login. Behind it, each domain team ships its own Angular remote next to its own service, loaded by a thin shell at runtime with Native Federation.","kind":"flow","flow":{"cols":5,"rows":3,"nodes":[{"k":"man","t":"Remote manifest","s":"remote URLs per environment","c":"platform","col":0,"row":0,"d":"A small JSON file deployed per environment. It maps each remote to its URL, so the same shell build runs everywhere."},{"k":"shell","t":"Angular shell","s":"login, menu, routing","c":"client","col":0,"row":1,"d":"A thin host. It owns login, the menu, the notification stream and error pages, and lazy-loads a remote when its route is first visited."},{"k":"shared","t":"Shared packages","s":"design system, auth, http","c":"platform","col":0,"row":2,"d":"Angular, the router, design-system components, the auth client and HTTP interceptors. Resolved once through the import map and reused by every remote."},{"k":"ro","t":"Orders remote","s":"ships with its service","c":"client","col":1,"row":0,"d":"All screens under /orders. Lives in the same repo and pipeline as the order service, so screen and API release together."},{"k":"rr","t":"Rates remote","s":"ships with its service","c":"client","col":1,"row":1,"d":"All screens under /rates. Can release on a different day from the other remotes without coordination."},{"k":"rf","t":"Fleet remote","s":"ships with its service","c":"client","col":1,"row":2,"d":"All screens under /fleet. Fails in isolation: if it cannot load, the shell shows an error for that route only."},{"k":"lb","t":"HTTPS load balancer","s":"one origin, path routing","c":"edge","col":2,"row":1,"d":"Serves the shell and remote bundles from Cloud Storage and sends each /<domain>/api path to its Cloud Run service. Browsers see a single origin."},{"k":"so","t":"Order service","s":"UI-shaped REST + OpenAPI","c":"compute","col":3,"row":0,"d":"Exposes endpoints shaped for the order screens. The OpenAPI contract generates the remote's typed client."},{"k":"sr","t":"Rate service","s":"UI-shaped REST + OpenAPI","c":"compute","col":3,"row":1,"d":"Exposes endpoints shaped for the rate screens. Composes data from other domains on the server, not in the browser."},{"k":"sf","t":"Fleet service","s":"UI-shaped REST + OpenAPI","c":"compute","col":3,"row":2,"d":"Exposes endpoints shaped for the fleet screens. Owns its data and its UI contract end to end."},{"k":"plat","t":"Platform services","s":"identity, rights, notify","c":"platform","col":4,"row":1,"d":"Shared identity, runtime permissions and notifications. Services check rights from a short-lived cache; the shell builds its menu from the same rights."}],"edges":[{"from":"shell","to":"man","label":"fetch at startup"},{"from":"shell","to":"shared","label":"import-map singletons","dashed":true},{"from":"shell","to":"ro","label":"lazy route /orders"},{"from":"shell","to":"rr","label":"lazy route /rates"},{"from":"shell","to":"rf","label":"lazy route /fleet"},{"from":"ro","to":"lb","label":"/orders/api"},{"from":"rr","to":"lb","label":"/rates/api"},{"from":"rf","to":"lb","label":"/fleet/api"},{"from":"lb","to":"so"},{"from":"lb","to":"sr"},{"from":"lb","to":"sf"},{"from":"so","to":"plat"},{"from":"sr","to":"plat","label":"rights + notify"},{"from":"sf","to":"plat"}],"zones":[{"t":"Browser","col0":0,"row0":0,"col1":1,"row1":2},{"t":"Google Cloud","col0":2,"row0":0,"col1":4,"row1":2}]},"cards":[{"t":"Wire remotes at runtime","p":"The shell reads remote URLs from a manifest at startup. A team deploys its remote with its service; the shell is not rebuilt. One build, five environments."},{"t":"Share little, as singletons","p":"Angular, the router, the design system and the auth client load once, with strict version ranges. Everything else is bundled per remote."},{"t":"Screen and API ship together","p":"Each remote calls the API its team owns, shaped for its screens. A UI change and its endpoint change land in one pull request."},{"t":"One origin, one session","p":"Path routing on the load balancer puts shell, remotes and APIs on one origin. No CORS, one session, one content security policy."}],"points":["The shell owns login, menu, notifications and error pages. Remotes own everything under their route prefix.","The menu is built from runtime permissions. Hiding an item is only UX; every API still enforces the same rights.","The shell-to-remote contract is small: a route entry and a few injected services. Version it like any API.","The cost of shared singletons: an Angular major upgrade is the one release every remote must make together. Plan it."]},
      {"id":"delivery-pipeline","sidebar":"Delivery pipeline","eyebrow":"Operability · CI/CD","heading":"One image, five environments, gates as code","intro":"Every change takes the same path from pull request to production. The artifact never changes on the way; only its configuration does, and the evidence behind it grows.","kind":"flow","flow":{"cols":5,"rows":3,"nodes":[{"k":"pr","t":"Pull request","s":"Review + branch protection","c":"client","col":0,"row":0,"d":"Every change enters through a reviewed pull request. Direct pushes to protected branches are blocked."},{"k":"build","t":"Build + tests","s":"Maven, unit + contract tests","c":"compute","col":1,"row":0,"d":"A clean Maven build runs unit and contract tests on every push. Contract tests catch API breaks before another service finds them."},{"k":"gate","t":"Quality gate","s":"Coverage, smells, CVEs","c":"ops","col":2,"row":0,"d":"Static analysis, coverage on new code and dependency scanning run automatically. A failed gate stops the pipeline, and changing a threshold is a reviewed code change, not a click."},{"k":"image","t":"Immutable image","s":"Built once, pinned by digest","c":"data","col":3,"row":0,"d":"The Docker image is built once and promoted by its digest, not by a movable tag. Later stages deploy this exact image and never rebuild it."},{"k":"dev","t":"Dev","s":"Auto-deploy on merge","c":"compute","col":4,"row":0,"d":"Every merge to the main branch deploys automatically. It gives fast feedback on real cloud wiring."},{"k":"test","t":"Test","s":"Integration + API suites","c":"compute","col":4,"row":1,"d":"Automated integration and API suites run against real queues, databases and search. A red suite blocks promotion."},{"k":"acc","t":"Acceptance","s":"Business sign-off","c":"compute","col":3,"row":1,"d":"Key users check the change against the requirement. Here a human adds information that no automated test has."},{"k":"approve","t":"Release approval","s":"Named approvers, audited","c":"ops","col":2,"row":1,"d":"A named approver releases to the upper environments. The pipeline records who approved which digest, and when."},{"k":"preprod","t":"Pre-production","s":"Prod-like config and load","c":"compute","col":1,"row":1,"d":"It mirrors production settings, scaling limits and integrations. Migration and performance problems show up here, not in production."},{"k":"prod","t":"Production","s":"Zero-traffic, then shift","c":"compute","col":0,"row":1,"d":"The new revision deploys with no traffic, reachable only on a tag URL. After smoke checks pass, traffic shifts to it in steps while the previous revision stays deployed."},{"k":"smoke","t":"Smoke + rollback","s":"Previous revision retained","c":"ops","col":0,"row":2,"d":"Smoke checks hit the key journeys on the new revision before it takes real traffic. If they fail, or errors rise during the shift, traffic returns to the last good revision without a rebuild."},{"k":"migr","t":"Schema migration","s":"Expand first, contract later","c":"data","col":1,"row":2,"d":"In every environment, backward-compatible expand steps run before the code that needs them. Destructive steps wait one release."},{"k":"cfg","t":"Per-env config","s":"Secret Manager, no rebuild","c":"platform","col":3,"row":2,"d":"Each stage's Cloud Run service references its own secrets and settings, which are resolved when an instance starts. A service account per environment can read only that environment's secrets."}],"edges":[{"from":"pr","to":"build"},{"from":"build","to":"gate"},{"from":"gate","to":"image","label":"pass"},{"from":"image","to":"dev","label":"promote digest"},{"from":"dev","to":"test","label":"auto"},{"from":"test","to":"acc","label":"green suites"},{"from":"acc","to":"approve","label":"signed off"},{"from":"approve","to":"preprod","label":"approved"},{"from":"preprod","to":"prod","label":"same digest"},{"from":"prod","to":"smoke"},{"from":"smoke","to":"prod","label":"revert on failure","dashed":true},{"from":"migr","to":"preprod","label":"before each deploy","dashed":true},{"from":"cfg","to":"acc","label":"per environment","dashed":true}],"zones":[{"t":"Continuous integration","col0":0,"row0":0,"col1":3,"row1":0},{"t":"Promotion path","col0":0,"row0":1,"col1":4,"row1":1}]},"cards":[{"t":"Build once, promote by digest","p":"If you rebuild per environment, production runs a binary nobody tested. Between stages only the configuration changes, and it is supplied per environment."},{"t":"Gates are code","p":"Coverage, static analysis and dependency scans fail the build automatically. People approve only where they add judgement: business fit and timing."},{"t":"Expand, then contract","p":"During a rollout, old and new revisions share one schema. Add first, ship the code, and remove what is no longer needed one release later."},{"t":"Rollback is a traffic switch","p":"Cloud Run keeps earlier revisions, so moving traffic back takes seconds. Data changes need a forward fix, which is why migrations stay additive."}],"points":["One pipeline definition serves all five environments. Only parameters differ.","Each promotion records who released which digest and the gate results behind it.","A red build on the main branch is the team's first priority."]},
      {"id":"read-write-data","sidebar":"Data: write vs read","eyebrow":"Data architecture","heading":"One source of truth, many shapes of the same data","intro":"Writes and reads have different jobs, so they get different stores. PostgreSQL owns business state, Cloud Storage owns file bytes, and every other store is fed by events.","kind":"flow","flow":{"cols":5,"rows":3,"nodes":[{"k":"ui","t":"Screens & partners","s":"commands and queries","c":"client","col":0,"row":0,"d":"Screens and partner integrations. They send commands to one side and queries to the other."},{"k":"cmd","t":"Command services","s":"validate, authorize, write","c":"compute","col":1,"row":0,"d":"Validates input, checks rights, applies business rules and writes the change. It never writes to search or caches directly."},{"k":"pg","t":"PostgreSQL","s":"write model + outbox table","c":"data","col":2,"row":0,"d":"The write model. The business row, its new version and its outbox event commit in one transaction, so no change exists without its event."},{"k":"ps","t":"Pub/Sub","s":"domain events, at-least-once","c":"msg","col":3,"row":0,"d":"Carries domain events from the outbox relay. Delivery is at-least-once and order is not guaranteed, so every consumer must be idempotent."},{"k":"bq","t":"BigQuery","s":"event history, analytics","c":"data","col":4,"row":0,"d":"A BigQuery subscription writes every event straight into an append-only table. Delivery is at-least-once, so reports deduplicate by event id."},{"k":"gcs","t":"Cloud Storage","s":"document bytes, signed URLs","c":"data","col":0,"row":1,"d":"Holds generated and uploaded documents. Clients use short-lived signed URLs, so large files never pass through the services."},{"k":"qry","t":"Query services","s":"lists, search, detail","c":"compute","col":1,"row":1,"d":"Serves lists, search and detail screens. Applies row and field rights before any data leaves the service."},{"k":"es","t":"Elasticsearch","s":"denormalised read models","c":"data","col":2,"row":1,"d":"Documents shaped for screens: joined names, flattened legs, precomputed totals. Rebuildable from PostgreSQL at any time."},{"k":"proj","t":"Projectors","s":"idempotent, version-aware","c":"async","col":3,"row":1,"d":"Turn events into read models, indexing with the aggregate version as an external version so stale or duplicate writes are rejected. Repeated failures land in a dead-letter topic."},{"k":"cache","t":"Redis / Memcached","s":"cache-aside reference data","c":"data","col":2,"row":2,"d":"Cache-aside for slow-changing reference data such as units, currencies and locations. Evicted by events, bounded by a TTL."}],"edges":[{"from":"ui","to":"cmd","label":"POST / PUT + If-Match"},{"from":"cmd","to":"pg","label":"row + outbox, one tx"},{"from":"pg","to":"ps","label":"relay publishes","dashed":true},{"from":"ps","to":"bq","label":"BigQuery subscription","dashed":true},{"from":"ps","to":"proj","label":"push, 2xx acks","dashed":true},{"from":"proj","to":"es","label":"versioned upsert","dashed":true},{"from":"proj","to":"cache","label":"evict key","dashed":true},{"from":"ui","to":"qry","label":"GET / search"},{"from":"qry","to":"es","label":"search, filter, page"},{"from":"qry","to":"pg","label":"detail by id"},{"from":"qry","to":"cache","label":"get or load"},{"from":"ui","to":"gcs","label":"signed URL up/down"}],"zones":[{"t":"Write side","col0":1,"row0":0,"col1":2,"row1":0},{"t":"Events & history","col0":3,"row0":0,"col1":4,"row1":0},{"t":"Read side (CQRS)","col0":1,"row0":1,"col1":3,"row1":2}]},"cards":[{"t":"PostgreSQL decides","p":"Every change commits once, with its outbox row. Elasticsearch and caches are projections: drop either and a rebuild from PostgreSQL restores it."},{"t":"Versions beat ordering","p":"Pub/Sub may redeliver or reorder. The aggregate version travels with each event, and Elasticsearch rejects any write that is not newer."},{"t":"Read your own write","p":"The save response carries the new state and version. Lists come from Elasticsearch and may lag; the screen keeps its saved row until the index catches up."},{"t":"Cache what rarely changes","p":"Cache-aside for reference data, evicted by events with a TTL as backstop. Never cache results filtered by one user's rights under a shared key."}],"points":["Bytes never pass through services: clients upload and download with short-lived signed URLs. PostgreSQL keeps only metadata and the object key.","Re-index without downtime: build a new index from PostgreSQL, catch up from events, then swap the alias. Version checks make the overlap harmless.","A rename that touches many documents runs as a background update-by-query, not inside the event handler.","BigQuery stores events, not table dumps, so analytics can answer what was true on a past date."]},
      {"id":"route-optimisation","sidebar":"Route optimisation","eyebrow":"Algorithms in the domain","heading":"Cheapest multi-leg route as a weighted graph","intro":"Terminals, depots and ports are nodes, and each priced leg is an edge. Dijkstra finds the cheapest chain, which is often not the one with the fewest legs.","kind":"graph","graph":{"nodes":[{"k":"shipper","t":"Shipper site","x":80,"y":230},{"k":"depot","t":"Inland depot","x":260,"y":100},{"k":"rail","t":"Rail terminal","x":90,"y":390},{"k":"barge","t":"Barge terminal","x":510,"y":180},{"k":"hub","t":"Rail hub","x":580,"y":360},{"k":"river","t":"River port","x":680,"y":100},{"k":"sea","t":"Sea port","x":730,"y":320},{"k":"overseas","t":"Overseas port","x":920,"y":230}],"edges":[{"a":"shipper","b":"depot","cost":4,"mode":"truck"},{"a":"shipper","b":"rail","cost":3,"mode":"truck"},{"a":"shipper","b":"sea","cost":22,"mode":"truck"},{"a":"depot","b":"barge","cost":5,"mode":"truck"},{"a":"depot","b":"river","cost":14,"mode":"truck"},{"a":"rail","b":"barge","cost":4,"mode":"rail"},{"a":"rail","b":"hub","cost":5,"mode":"rail"},{"a":"barge","b":"hub","cost":3,"mode":"rail"},{"a":"hub","b":"sea","cost":8,"mode":"rail"},{"a":"barge","b":"river","cost":6,"mode":"barge"},{"a":"barge","b":"sea","cost":8,"mode":"barge"},{"a":"river","b":"overseas","cost":10,"mode":"sea"},{"a":"sea","b":"overseas","cost":7,"mode":"sea"}],"source":"shipper","target":"overseas"},"cards":[{"t":"Fewest legs is not cheapest","p":"Here, trucking straight to the sea port costs 29 units over two legs. Truck, rail, barge and sea cost 22 over four. All weights are illustrative."},{"t":"Put handling cost in the edge","p":"Each weight is linehaul plus the lift at the arriving terminal. Where the lift price depends on both modes, split the terminal into one node per mode."},{"t":"Prune before you search","p":"Container type, dangerous goods and closed terminals remove edges before Dijkstra runs. Filter afterwards and the only route returned may be invalid."},{"t":"Give planners alternatives","p":"Return the k cheapest routes, for example with Yen's algorithm. Planners also weigh transit time, reliability and capacity, which one cost cannot capture."}],"points":["Edge weights come from the rates service. The graph is built per request for one container type and date.","Dijkstra needs non-negative weights. Net a leg discount into that leg's cost and never go below zero. Use route-level discounts to re-rank the k candidates.","Cutoffs and sailing schedules limit when a leg can be used. Then each node becomes a terminal at a point in time, and waiting is an edge too."]},
      {"id":"context-map","sidebar":"Context map","eyebrow":"Domain architecture","heading":"Eight bounded contexts, one value chain","intro":"Each step of the logistics value chain owns its data and its language. Contexts meet through published APIs and events, never through shared tables. Partners connect through an anti-corruption layer.","kind":"flow","flow":{"cols":5,"rows":3,"nodes":[{"k":"master","t":"Master data","s":"Locations, parties, codes","c":"platform","col":0,"row":0,"d":"Upstream of everything. It publishes locations, parties and equipment types as a versioned published language. Every other context conforms to it; only the link to Rates is drawn."},{"k":"rates","t":"Rates","s":"Agreements to rate lines","c":"data","col":1,"row":0,"d":"Turns carrier agreements into normalised rate lines indexed for search. Downstream contexts query rate lines through its API. They never read agreement tables."},{"k":"procurement","t":"Procurement","s":"Buy-side cost per leg","c":"compute","col":2,"row":0,"d":"Decides which carrier to buy each leg from, and at what cost. It reads rate lines and produces a costed leg plan."},{"k":"route","t":"Route optimiser","s":"Weighted multi-leg graph","c":"compute","col":2,"row":1,"d":"A domain service, not a context. It builds a graph of terminals and legs from rate lines and returns ranked multi-leg options to Quotation."},{"k":"quotation","t":"Quotation","s":"Sell price and margin","c":"compute","col":3,"row":0,"d":"Builds the customer price on top of buy costs, using ranked routes for multi-leg options. An accepted quote is frozen. Any later change needs a new version."},{"k":"order","t":"Order","s":"Copies the accepted quote","c":"compute","col":4,"row":0,"d":"Copies the quoted terms at acceptance instead of reading live rates. A rate change next week never rewrites a deal already agreed."},{"k":"planning","t":"Planning","s":"Legs to trips and assets","c":"compute","col":4,"row":1,"d":"Downstream of Order. It subscribes to OrderConfirmed, turns legs into trips, slots and equipment assignments, and publishes TripPlanned."},{"k":"invoicing","t":"Invoicing","s":"Bills what was delivered","c":"compute","col":3,"row":1,"d":"Combines the order snapshot carried by OrderConfirmed with completed legs. It stores the events it consumes, so every invoice line can be traced without calling upstream contexts."},{"k":"fleet","t":"Fleet & execution","s":"Trips, milestones, events","c":"compute","col":4,"row":2,"d":"Runs the trips and records milestones. When a leg is done it publishes LegCompleted. Partner traffic goes through the anti-corruption layer, so partner formats never reach this model."},{"k":"acl","t":"Partner ACL","s":"Translates partner models","c":"edge","col":3,"row":2,"d":"The anti-corruption layer between Fleet and outside partners. Bookings go out and milestones come back. It maps partner codes to master data and holds anything it cannot map for review."},{"k":"partners","t":"Partners","s":"Carriers, terminals, GPS","c":"external","col":2,"row":2,"d":"External carriers, terminals and tracking providers. Their models change on their own schedule, which is why they stay outside the boundary."}],"edges":[{"from":"master","to":"rates","label":"versioned codes"},{"from":"rates","to":"procurement","label":"rate lines"},{"from":"rates","to":"route","label":"edge weights"},{"from":"procurement","to":"quotation","label":"buy cost per leg"},{"from":"route","to":"quotation","label":"ranked routes"},{"from":"quotation","to":"order","label":"accepted quote"},{"from":"order","to":"planning","label":"OrderConfirmed","dashed":true},{"from":"order","to":"invoicing","label":"OrderConfirmed","dashed":true},{"from":"planning","to":"fleet","label":"TripPlanned","dashed":true},{"from":"fleet","to":"invoicing","label":"LegCompleted","dashed":true},{"from":"fleet","to":"acl","label":"bookings, tracking"},{"from":"acl","to":"partners","label":"partner APIs"}],"zones":[{"t":"Commercial","col0":1,"row0":0,"col1":4,"row1":0},{"t":"Execution and finance","col0":3,"row0":1,"col1":4,"row1":2}]},"cards":[{"t":"Upstream decides, downstream adapts","p":"Master data is an open host with a versioned published language. Downstream contexts conform to it instead of each inventing its own location codes."},{"t":"Copy at the boundary","p":"Order copies the accepted quote. Rates can change tomorrow; the agreed price must not. A live reference to another context would rewrite history."},{"t":"Events carry the handover","p":"From order confirmation on, contexts react to events on Pub/Sub. Schemas change additively, so each consumer upgrades on its own release."},{"t":"Partners stay outside","p":"Only the anti-corruption layer knows partner formats. When a carrier changes its API, one adapter changes and the Fleet model does not."}],"points":["Draw a boundary where a word changes meaning: a 'leg' is a cost line in Procurement and a physical movement in Fleet.","Each context has one owning team and its own data store. Others read through its API or keep their own read model.","Solid arrows are API calls or data handed downstream. Dashed arrows are published events."]},
      {"id":"observability-slo","sidebar":"Observability & SLOs","eyebrow":"Operability · Signals","heading":"From one log line to a page that matters","intro":"A signal is only useful if it leads to an action. This chain starts with one structured log line and ends with an SLO alert that has a runbook attached.","kind":"flow","flow":{"cols":4,"rows":3,"nodes":[{"k":"edge","t":"Inbound request","s":"Trace ID minted or kept","c":"edge","col":0,"row":0,"d":"The edge keeps an incoming trace ID or creates one. From here on, every hop carries it."},{"k":"svc","t":"Order service","s":"Trace ID + user ID in MDC","c":"compute","col":1,"row":0,"d":"The trace ID and an internal user ID go into the logging context, never a name or email. Every line logged on the request thread carries them. Async executors copy the context."},{"k":"bus","t":"Pub/Sub, Cloud Tasks","s":"Trace ID travels along","c":"msg","col":2,"row":0,"d":"The trace ID travels as a Pub/Sub message attribute or a Cloud Tasks HTTP header. An async hop does not break the trail."},{"k":"worker","t":"Consumer","s":"Restores the log context","c":"async","col":3,"row":0,"d":"The consumer puts the trace ID back into its logging context before any work starts. Retries keep the same ID, and the attempt number is logged when the platform supplies it."},{"k":"logs","t":"Structured logs","s":"One JSON line per event","c":"platform","col":2,"row":1,"d":"Services write JSON with fixed field names to Cloud Logging. Load balancer request logs land there too. Searching by trace ID shows the whole story across services."},{"k":"sink","t":"BigQuery sink","s":"Months of logs, plain SQL","c":"data","col":3,"row":1,"d":"A log sink exports to BigQuery for long-term analysis. Trends, slow endpoints and post-incident questions become SQL queries."},{"k":"metrics","t":"Log-based metrics","s":"Rate, errors, duration","c":"platform","col":1,"row":1,"d":"Request rate, error count and latency are derived from the logs. Load balancer logs count too, so a service that is down still shows up as errors. Trace and user IDs never become metric labels."},{"k":"runbook","t":"Runbook","s":"Symptom, checks, actions","c":"ops","col":3,"row":2,"d":"Each alert links a runbook: what users feel, the first checks to run, and the safe actions to take. A page without a runbook does not ship."},{"k":"dash","t":"Cause dashboards","s":"Plus CPU, pools, queues","c":"ops","col":0,"row":1,"d":"Request metrics sit next to platform metrics such as CPU, connection pools and queue depth. These help explain why the SLO is burning. They do not page anyone on their own."},{"k":"slo","t":"SLO + error budget","s":"Illustrative: 99.5% / 28 d","c":"ops","col":1,"row":2,"d":"The SLO is a target for good events divided by valid events over a rolling window. For async work, a good event is a message processed in time. The remaining budget shows how much risk the team can still take."},{"k":"burn","t":"Burn-rate alert","s":"Fast and slow windows","c":"ops","col":2,"row":2,"d":"A fast burn over a short window pages right away. A slow burn over a long window opens a ticket. Both measure how quickly the budget is being spent, not a raw error count."}],"edges":[{"from":"edge","to":"svc","label":"trace ID header"},{"from":"svc","to":"bus","label":"send + trace ID"},{"from":"bus","to":"worker","label":"async hop","dashed":true},{"from":"svc","to":"logs","label":"JSON + trace ID"},{"from":"worker","to":"logs","label":"same trace ID"},{"from":"logs","to":"sink","label":"export","dashed":true},{"from":"logs","to":"metrics","label":"count + latency"},{"from":"metrics","to":"dash","label":"context, no paging","dashed":true},{"from":"metrics","to":"slo","label":"good / valid events"},{"from":"slo","to":"burn","label":"budget burn"},{"from":"burn","to":"runbook","label":"alert links to"}],"zones":[{"t":"Request path","col0":0,"row0":0,"col1":3,"row1":0}]},"cards":[{"t":"Page on symptoms","p":"Alerts fire on what users feel: errors, latency and late async work. CPU, pool usage and queue depth go to dashboards for diagnosis."},{"t":"One ID across every hop","p":"The trace ID rides in HTTP headers, Pub/Sub attributes and Cloud Tasks headers. One query rebuilds a request that crossed three services and a retry."},{"t":"Burn rate, not raw counts","p":"A high burn rate over a short window catches outages fast. A low rate over a long window catches slow leaks. Both are tied to the error budget."},{"t":"Logs are a schema","p":"Fixed fields (traceId, operation, entity, outcome, durationMs) keep metrics and BigQuery queries stable. Never log secrets or personal data."}],"points":["ERROR means someone must act. Everything else is WARN or lower.","Every alert links a runbook with the first checks to run.","When the error budget is spent, risky releases pause until the reliability work lands."]},
      {"id":"partner-integration","sidebar":"Partner integration","eyebrow":"Integration architecture","heading":"Adding a partner should not touch the domain","intro":"The domain calls a port in its own language. Behind the port, an anticorruption layer and one adapter per partner handle every format, outage and quirk.","kind":"flow","flow":{"cols":5,"rows":3,"nodes":[{"k":"domain","t":"Order & planning","s":"Domain model, own language","c":"compute","col":0,"row":1,"d":"Calls BookingPort.book(leg) with domain types only. It never sees a partner payload, partner code or partner error format."},{"k":"consumer","t":"Idempotent consumer","s":"Dedupe, ignore stale","c":"compute","col":0,"row":2,"d":"Drops duplicates by source event id. A late event is kept in the history but never moves the status backwards. Feeds repeat and arrive out of order."},{"k":"port","t":"Booking port","s":"Interface owned by domain","c":"platform","col":0,"row":0,"d":"A Java interface in the domain module. The integration module implements it, so dependencies point inward."},{"k":"tasks","t":"Cloud Tasks queue","s":"Outbound, with backoff","c":"async","col":1,"row":0,"d":"The port's implementation queues a command after commit and returns at once. If a partner is down, the call is retried. When retries run out, the booking is flagged for a person."},{"k":"pubsub","t":"Pub/Sub topic","s":"Normalised partner events","c":"msg","col":1,"row":2,"d":"Translated events in the domain language, such as ContainerGatedIn. Several contexts can subscribe without knowing which partner sent the event."},{"k":"mapping","t":"Code mappings","s":"Partner codes to our codes","c":"data","col":2,"row":0,"d":"Rows in PostgreSQL that map each partner's location, equipment and status codes to master data. A new partner is mostly new rows."},{"k":"acl","t":"Anticorruption layer","s":"Translate or reject","c":"edge","col":2,"row":1,"d":"Translates between domain and partner models in both directions. An outbound request it cannot map is rejected with a clear reason. An inbound event is parked for review."},{"k":"raw","t":"Raw message store","s":"Cloud Storage, as received","c":"data","col":2,"row":2,"d":"The adapter stores each inbound payload before anything is translated. A mapping bug can then be fixed by replaying messages, and a dispute has the original evidence."},{"k":"bookad","t":"Booking adapter","s":"One client per partner","c":"compute","col":3,"row":0,"d":"Owns auth, rate limits and the partner's REST contract. It sends a stable booking key, or looks the booking up before a retry if the partner has no such key. The answer returns as an event."},{"k":"trackad","t":"Tracking adapter","s":"Webhook or polling","c":"compute","col":3,"row":2,"d":"Receives pushed status events, or polls on a Cloud Scheduler trigger. It archives the payload, then acknowledges it. Both routes emit the same raw event shape."},{"k":"docad","t":"Document adapter","s":"Transport documents","c":"compute","col":3,"row":1,"d":"Sends document data to the partner and stores the returned files in Cloud Storage. Partner templates stay out of the domain."},{"k":"bookapi","t":"Carrier booking","s":"Partner REST API","c":"external","col":4,"row":0,"d":"An external booking API. It is versioned, rate-limited and sometimes unavailable, on the partner's schedule."},{"k":"trackapi","t":"Tracking provider","s":"Push or pull status","c":"external","col":4,"row":2,"d":"An external status feed. It may send duplicates, events out of order, and codes that change without notice."},{"k":"docapi","t":"Document platform","s":"Partner document service","c":"external","col":4,"row":1,"d":"An external service that produces or exchanges transport documents in its own format."}],"edges":[{"from":"domain","to":"port","label":"book(leg)"},{"from":"port","to":"tasks","label":"enqueue command"},{"from":"tasks","to":"acl","label":"deliver, retry"},{"from":"acl","to":"mapping","label":"look up codes"},{"from":"acl","to":"bookad","label":"partner request"},{"from":"bookad","to":"bookapi","label":"idempotency key"},{"from":"acl","to":"docad","label":"document request"},{"from":"docad","to":"docapi","label":"document data"},{"from":"trackapi","to":"trackad","label":"status events","dashed":true},{"from":"trackad","to":"raw","label":"archive first","dashed":true},{"from":"trackad","to":"acl","label":"raw event","dashed":true},{"from":"raw","to":"acl","label":"replay","dashed":true},{"from":"acl","to":"pubsub","label":"ContainerGatedIn","dashed":true},{"from":"pubsub","to":"consumer","label":"at-least-once","dashed":true},{"from":"consumer","to":"domain","label":"apply if newer"}],"zones":[{"t":"Domain","col0":0,"row0":0,"col1":0,"row1":2},{"t":"Integration boundary","col0":1,"row0":0,"col1":3,"row1":2},{"t":"Partners","col0":4,"row0":0,"col1":4,"row1":2}]},"cards":[{"t":"One contract per capability","p":"Booking, tracking and documents each get a contract and one adapter per partner. A new carrier means an adapter plus mapping rows, not a domain change."},{"t":"Never call a partner in a request","p":"Outbound calls go through Cloud Tasks with backoff. The user sees 'booking requested' at once, and a short partner outage becomes a delay, not an error."},{"t":"Idempotency on both sides","p":"Outbound calls carry a stable key, so a retry does not double-book. Inbound events are deduped by event id, and stale ones never overwrite newer status."},{"t":"Store raw before you translate","p":"Keep every inbound payload in Cloud Storage. Mapping bugs become replays, and disputes are settled with the partner's own message."}],"points":["Dependencies point inward: the integration module depends on the domain, never the other way round.","The anticorruption layer never guesses. A silent default location is worse than a visible failure.","Partner status codes collapse into a small domain status set. Unknown codes are parked for review and replayed once mapped."]},
      {"id":"partner-resilience","sidebar":"Resilience toolkit","eyebrow":"Resilience · Partners","heading":"Wrapping a flaky partner API without hurting callers","intro":"Partner APIs time out, rate-limit and fail at the worst moment. These wrappers stop a slow partner from becoming our outage, and they keep writes from being lost or applied twice.","kind":"flow","flow":{"cols":5,"rows":3,"nodes":[{"k":"svc","t":"Booking service","s":"Caller with a deadline","c":"compute","col":0,"row":0,"d":"The caller has its own deadline from the user request. Every in-process retry and wait must fit inside it."},{"k":"retry","t":"Retry","s":"Backoff + full jitter","c":"platform","col":1,"row":0,"d":"Retries only transient failures: timeouts, 429, 502, 503 and 504. It honours Retry-After when the wait fits the deadline. An open breaker or a full bulkhead is not retried."},{"k":"breaker","t":"Circuit breaker","s":"Failure + slow-call rate","c":"platform","col":2,"row":0,"d":"It opens when the failure or slow-call rate over a sliding window passes a threshold. In half-open, a few trial calls decide whether it closes again."},{"k":"bulkhead","t":"Bulkhead","s":"Call limit per partner","c":"platform","col":3,"row":0,"d":"It caps concurrent calls to this partner from each instance. When it is full, calls are rejected at once. The breaker ignores those rejections, because they say nothing about the partner."},{"k":"timeout","t":"Timeout","s":"Per-attempt limit","c":"platform","col":4,"row":0,"d":"Each attempt gets a connect timeout and a limit on its total time. Without one, a slow partner can hold threads and connections until the whole service stalls."},{"k":"partner","t":"Partner API","s":"Outside our control","c":"external","col":4,"row":1,"d":"An external system we do not control. It can be slow, rate-limited, or succeed after we have stopped waiting."},{"k":"fallback","t":"Fallback (reads)","s":"Cached copy, flagged stale","c":"data","col":0,"row":1,"d":"When a read fails or the breaker is open, return the last known value, marked as stale. If nothing is cached, the caller gets a clear error."},{"k":"defer","t":"Deferred write","s":"Cloud Task + stable key","c":"async","col":1,"row":1,"d":"The write is saved as pending, then handed to a Cloud Task. Cloud Tasks does the retrying here, so the handler skips the in-process retry. Every attempt sends the same idempotency key."},{"k":"metrics","t":"Resilience metrics","s":"Breaker state, rejections","c":"ops","col":2,"row":1,"d":"Breaker transitions, bulkhead rejections and retry counts are emitted as metrics. A breaker that stays open raises an alert."},{"k":"parked","t":"Parked writes","s":"Table, not a built-in DLQ","c":"data","col":1,"row":2,"d":"Cloud Tasks has no dead-letter queue. The handler marks the saved row as parked on its last attempt, with the error. A scheduled sweep finds rows stuck in pending."},{"k":"ops","t":"Runbook replay","s":"Fix cause, then re-enqueue","c":"ops","col":2,"row":2,"d":"An operator fixes the cause, then replays the row as a new task with the same idempotency key. Partner keys can expire, so the runbook checks the booking status first."}],"edges":[{"from":"svc","to":"retry","label":"call"},{"from":"retry","to":"breaker","label":"each attempt"},{"from":"breaker","to":"bulkhead","label":"closed: pass"},{"from":"bulkhead","to":"timeout","label":"permit acquired"},{"from":"timeout","to":"partner","label":"HTTP, keyed writes"},{"from":"retry","to":"fallback","label":"read failed","dashed":true},{"from":"fallback","to":"svc","label":"stale copy","dashed":true},{"from":"retry","to":"defer","label":"write failed","dashed":true},{"from":"defer","to":"breaker","label":"task attempt","dashed":true},{"from":"breaker","to":"metrics","label":"state change","dashed":true},{"from":"defer","to":"parked","label":"last attempt failed","dashed":true},{"from":"parked","to":"ops","label":"alert + inspect","dashed":true},{"from":"ops","to":"defer","label":"replay","dashed":true}],"zones":[{"t":"Call wrappers, outer to inner","col0":1,"row0":0,"col1":4,"row1":0},{"t":"Recovery","col0":1,"row0":2,"col1":2,"row1":2}]},"cards":[{"t":"Order the wrappers","p":"Retry sits outside the breaker, and the timeout sits inside each attempt. Retry must treat an open breaker as final, or it keeps knocking on a closed door."},{"t":"Jitter or stampede","p":"Clients that fail together retry together, even with exponential backoff. Full jitter spreads them out. Total retry time must fit the caller's deadline."},{"t":"A timeout is not a no","p":"The partner may have made the booking anyway. Resend with the same idempotency key, or check the status first if the partner ignores keys."},{"t":"Isolate per partner","p":"A bulkhead caps concurrent calls per partner, so one slow integration uses up its own permits and not the capacity serving every other request."}],"points":["Retry only transient failures. Never retry a 400. Retry a 401 once at most, with a fresh token.","Reads fall back to stale data. Transient write failures become 'accepted, pending'.","Failed writes are parked with their error, so nothing is silently dropped."]}
    ],
    titles: { process: 'How I architect', reference: 'Reference architecture', outbox: 'Events without dual writes', jobs: 'Long-running jobs', security: 'Security in layers', capacity: 'Capacity on a napkin', adrs: 'Trade-offs I weigh' },
    /* Sidebar order. Ids are the hand-drawn panes in renderArchitecture plus the ids in extra. */
    groups: [
      ['Method', ['process', 'capacity', 'adrs']],
      ['Big picture', ['reference', 'context-map', 'partner-integration', 'route-optimisation']],
      ['Patterns', ['outbox', 'exactly-once-effect', 'saga-multi-leg', 'edit-lease-concurrency', 'jobs', 'security']],
      ['Data & screens', ['read-write-data', 'realtime-notifications', 'micro-frontends']],
      ['Run it', ['partner-resilience', 'observability-slo', 'delivery-pipeline']]
    ]
  };

  function archTitle(id) { return ARCH.titles[id] || ARCH.extra.filter(function (p) { return p.id === id; })[0].sidebar; }
  function renderArchitecture(body) {
    var own = { process: ['How I architect', paneProcess], reference: ['Reference architecture', paneReference], outbox: ['Events without dual writes', paneOutbox],
      jobs: ['Long-running jobs', paneJobs], security: ['Security in layers', paneSecurity], capacity: ['Capacity on a napkin', paneCapacity], adrs: ['Trade-offs I weigh', paneAdrs] };
    ARCH.extra.forEach(function (p) { own[p.id] = [p.sidebar, function () { paneGeneric(p); }]; });
    var panes = [], ids = [];
    body.innerHTML = '<div class="split arch"><nav class="side" aria-label="Architecture"></nav><section class="main" aria-live="polite"></section></div>';
    var side = $('.side', body), main = $('.main', body), anim = !motionOff();
    ARCH.groups.forEach(function (g) {
      side.appendChild(el('h3', '', g[0]));
      g[1].forEach(function (id) {
        ids.push(id);
        var i = panes.push(own[id]) - 1, b = el('button', 'side-item', own[id][0]);
        b.addEventListener('click', function () { show(i); });
        side.appendChild(b);
      });
    });
    function show(i) {
      $$('.side-item', side).forEach(function (b, j) { b.setAttribute('aria-current', String(i === j)); });
      $$('.side-item', side)[i].scrollIntoView({ block: 'nearest', inline: 'nearest' });
      body.dataset.sub = ids[i];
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
    function dot(pathId, i, dur) { return anim ? '<circle r="4.5" class="adot"><animateMotion dur="' + (dur || 2.6) + 's" begin="-' + (i * 0.35).toFixed(2) + 's" repeatCount="indefinite" rotate="auto"><mpath href="#' + pathId + '"/></animateMotion></circle>' : ''; }
    function legend(used) {
      return '<div class="arch-legend">' + [['client', 'Clients & screens'], ['external', 'External systems'], ['edge', 'Edge & security'], ['compute', 'Services'], ['data', 'Data'], ['msg', 'Messaging'], ['async', 'Background work'], ['platform', 'Platform'], ['ops', 'Operations']]
        .filter(function (l) { return used.indexOf(l[0]) !== -1; }).map(function (l) { return '<span class="lg lg-' + l[0] + '">' + l[1] + '</span>'; }).join('') + '</div>';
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
      main.insertAdjacentHTML('beforeend', '<h3 class="sub">Principles behind it</h3><div class="cards3">' + DATA.principles.map(function (p) { return '<div class="card"><b>' + p[0] + '</b><p>' + p[1] + '</p></div>'; }).join('') + '</div>' +
        '<h3 class="sub">The toolkit</h3>' + chips(ARCH.toolkit, 'accent'));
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
      main.insertAdjacentHTML('beforeend', '<div class="diagram">' + svg + '</svg></div>' + legend(ARCH.nodes.map(function (n) { return n.c; })) + '<div class="arch-detail" id="ref-detail"><b>Click a component</b><p>Every box on the diagram explains its job.</p></div>');
      explain(ARCH.nodes);
    }

    function paneOutbox() {
      head('Pattern', 'Events without dual writes', 'The transactional outbox: the change and its event are saved together, then published reliably. Press play to watch one order flow through.');
      var svg = drawSequence({ actors: ARCH.seq.cols, steps: ARCH.seq.steps.map(function (t) { return { from: t[0], to: t[1], label: t[2], dashed: t[3] }; }) });
      main.insertAdjacentHTML('beforeend', '<div class="row"><button class="btn primary" id="seq-play">▶ Play the flow</button></div><div class="diagram seq">' + svg + '</div>' +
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
        { k: 'u', c: 'client', x: 20, y: 90, w: 150, h: 64, t: 'User / screen', s: 'starts an upload', d: 'Starts the job and gets a task id back at once. The screen stays usable while the work runs.' },
        { k: 'a', c: 'edge', x: 215, y: 90, w: 150, h: 64, t: 'API', s: 'validate · queue task', d: 'Checks the request, saves a task record and queues the work. It never does the heavy lifting itself.' },
        { k: 'q', c: 'async', x: 410, y: 90, w: 150, h: 64, t: 'Cloud Tasks', s: 'queue · rate limits', d: 'Holds the work and hands it out at a safe pace. Failed attempts are retried with growing pauses.' },
        { k: 'w', c: 'compute', x: 605, y: 90, w: 160, h: 64, t: 'Worker', s: 'processes in chunks', d: 'Handles the rows in small chunks, each in its own transaction, and records progress as it goes. A repeated attempt skips what is already done.' },
        { k: 's', c: 'data', x: 810, y: 90, w: 170, h: 64, t: 'Task status', s: 'progress · errors', d: 'One place to ask how the job is going: progress, result, and the error for each failed row.' }
      ];
      var svg = '<svg class="arch-svg" viewBox="0 0 1000 280" role="img" aria-label="Background job flow">' + ARROW;
      var paths = ['M170 122H215', 'M365 122H410', 'M560 122H605', 'M765 122H810', 'M685 154C685 230 485 230 485 160', 'M895 154C895 260 95 260 95 160'];
      paths.forEach(function (d, i) { svg += '<path id="aj' + i + '" class="ae' + (i > 3 ? ' dashed' : '') + '" d="' + d + '" marker-end="url(#arch-arr)"/>' + dot('aj' + i, i, i > 3 ? 3.4 : 2); });
      svg += '<text class="edge-l" x="585" y="214" text-anchor="middle">retry with back-off</text><text class="edge-l" x="495" y="268" text-anchor="middle">screen polls status · user can retry</text>';
      n.forEach(function (x) { svg += box(x); });
      main.insertAdjacentHTML('beforeend', '<div class="diagram">' + svg + '</svg></div><div class="arch-detail"><b>Click a component</b><p>Each box explains its part in the design.</p></div><ul class="ticks">' +
        ['The request returns at once with a task id — no timeouts.', 'Workers process in chunks inside their own transactions, so one bad row doesn’t sink the batch.', 'A status endpoint lets the screen show progress and the errors per row.', 'Failed work can be retried by the system with back-off, or by the user with one click.']
          .map(function (t) { return '<li>' + t + '</li>'; }).join('') + '</ul>');
      explain(n);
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

    /* ---- Generic renderers: panes are data (ARCH.extra), the drawing is shared. ---- */
    function esc(t) { return String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
    function wrap2(t, max) {
      if (t.length <= max) return [t];
      var cut = t.lastIndexOf(' ', max); if (cut < 1) cut = max;
      return [t.slice(0, cut), t.slice(cut).trim()];
    }
    function cards(list) { return list && list.length ? '<div class="cards3">' + list.map(function (c) { return '<div class="card"><b>' + esc(c.t) + '</b><p>' + esc(c.p) + '</p></div>'; }).join('') + '</div>' : ''; }
    function ticks(list) { return list && list.length ? '<ul class="ticks">' + list.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ul>' : ''; }
    function clickable(selector, onPick) {
      $$(selector, main).forEach(function (g) {
        g.addEventListener('click', function () { onPick(g); });
        g.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onPick(g); } });
      });
    }

    function explain(nodes) {
      clickable('.an[data-k]', function (g) {
        var n = nodes.filter(function (x) { return x.k === g.dataset.k; })[0];
        $$('.an', main).forEach(function (o) { o.classList.toggle('on', o === g); });
        $('.arch-detail', main).innerHTML = '<b>' + esc(n.t) + '</b><p>' + esc(n.d) + '</p>';
      });
    }
    /* Grid diagram. Edges are cubic curves; labelled ones get a numbered badge placed clear of every box, explained in a key. */
    function drawFlow(f, uid) {
      var CW = 214, RH = 124, NW = 164, NH = 78, PX = 20, PY = 34;
      var W = (f.cols - 1) * CW + NW + PX * 2, H = (f.rows - 1) * RH + NH + PY + 40;
      var pos = {}, cell = {}, lines = '', badges = '', key = [], placed = [];
      f.nodes.forEach(function (n) { pos[n.k] = { x: PX + n.col * CW, y: PY + n.row * RH, n: n }; cell[n.col + ',' + n.row] = true; });
      function blocked(a, b) {
        var dc = Math.sign(b.col - a.col), dr = Math.sign(b.row - a.row), c = a.col + dc, r = a.row + dr;
        for (; c !== b.col || r !== b.row; c += dc, r += dr) if (cell[c + ',' + r]) return true;
        return false;
      }
      function curve(e) {
        var a = pos[e.from], b = pos[e.to], cx = NW / 2, cy = NH / 2;
        var back = f.edges.some(function (o) { return o.from === e.to && o.to === e.from; }) ? (a.y > b.y || a.x > b.x ? 14 : -14) : 0;
        if (a.n.row === b.n.row) {
          if (blocked(a.n, b.n)) return [[a.x + cx, a.y + NH], [a.x + cx, a.y + NH + 42], [b.x + cx, b.y + NH + 42], [b.x + cx, b.y + NH]];
          var r = b.x > a.x, p = [r ? a.x + NW : a.x, a.y + cy + back], q = [r ? b.x : b.x + NW, b.y + cy + back];
          return [p, [(p[0] + q[0]) / 2, p[1]], [(p[0] + q[0]) / 2, q[1]], q];
        }
        if (a.n.col === b.n.col) {
          if (blocked(a.n, b.n)) return [[a.x + NW, a.y + cy], [a.x + NW + 44, a.y + cy], [b.x + NW + 44, b.y + cy], [b.x + NW, b.y + cy]];
          var d = b.y > a.y, u = [a.x + cx + back, d ? a.y + NH : a.y], v = [b.x + cx + back, d ? b.y : b.y + NH];
          return [u, [u[0], (u[1] + v[1]) / 2], [v[0], (u[1] + v[1]) / 2], v];
        }
        var right = b.x > a.x, s = [right ? a.x + NW : a.x, a.y + cy], t = [right ? b.x : b.x + NW, b.y + cy], m = (s[0] + t[0]) / 2;
        return [s, [m, s[1]], [m, t[1]], t];
      }
      function at(c, t) { var u = 1 - t; return [0, 1].map(function (i) { return u * u * u * c[0][i] + 3 * u * u * t * c[1][i] + 3 * u * t * t * c[2][i] + t * t * t * c[3][i]; }); }
      function spot(c) {
        var tries = [0.5, 0.42, 0.58, 0.34, 0.66, 0.26, 0.74, 0.18, 0.82], best = at(c, 0.5);
        for (var i = 0; i < tries.length; i++) {
          var p = at(c, tries[i]);
          var clear = f.nodes.every(function (n) { var b = pos[n.k]; return p[0] < b.x - 9 || p[0] > b.x + NW + 9 || p[1] < b.y - 9 || p[1] > b.y + NH + 9; }) &&
            placed.every(function (o) { return Math.hypot(o[0] - p[0], o[1] - p[1]) > 21; });
          if (clear) { best = p; break; }
        }
        placed.push(best); return best;
      }
      f.edges.forEach(function (e, i) {
        var c = curve(e), id = uid + '-e' + i;
        lines += '<path id="' + id + '" class="ae' + (e.dashed ? ' dashed' : '') + '" d="M' + c[0].join(' ') + 'C' + c[1].join(' ') + ' ' + c[2].join(' ') + ' ' + c[3].join(' ') + '" marker-end="url(#arch-arr)"/>' + dot(id, i);
        if (!e.label) return;
        var p = spot(c); key.push('<li><b>' + esc(pos[e.from].n.t) + ' → ' + esc(pos[e.to].n.t) + '</b> ' + esc(e.label) + '</li>');
        badges += '<g class="badge"><circle cx="' + p[0].toFixed(1) + '" cy="' + p[1].toFixed(1) + '" r="10"/><text x="' + p[0].toFixed(1) + '" y="' + (p[1] + 4).toFixed(1) + '">' + key.length + '</text></g>';
      });
      var svg = '<svg class="arch-svg wide" viewBox="0 0 ' + W + ' ' + H + '" role="group" aria-label="Architecture diagram">' + ARROW;
      (f.zones || []).forEach(function (z) {
        var x = PX + z.col0 * CW - 12, y = PY + z.row0 * RH - 12;
        svg += '<rect class="zone" x="' + x + '" y="' + y + '" width="' + ((z.col1 - z.col0) * CW + NW + 24) + '" height="' + ((z.row1 - z.row0) * RH + NH + 24) + '" rx="14"/><text class="zone-l" x="' + (x + 10) + '" y="' + (y - 5) + '">' + esc(z.t) + '</text>';
      });
      svg += lines;
      f.nodes.forEach(function (n) {
        var p = pos[n.k], sub = wrap2(n.s, 22), y = p.y + (sub.length > 1 ? 27 : 34);
        svg += '<g class="an an-' + n.c + '" data-k="' + n.k + '" tabindex="0" role="button" aria-label="' + esc(n.t) + '"><rect class="an-box" x="' + p.x + '" y="' + p.y + '" width="' + NW + '" height="' + NH + '" rx="12"/>' +
          '<rect class="an-bar" x="' + p.x + '" y="' + p.y + '" width="5" height="' + NH + '" rx="2.5"/><text class="an-t" x="' + (p.x + 14) + '" y="' + y + '">' + esc(n.t) + '</text>' +
          sub.map(function (l, j) { return '<text class="an-s" x="' + (p.x + 14) + '" y="' + (y + 18 + j * 15) + '">' + esc(l) + '</text>'; }).join('') + '</g>';
      });
      return { svg: svg + badges + '</svg>', key: key.length ? '<ol class="edge-key">' + key.join('') + '</ol>' : '' };
    }

    function drawSequence(s) {
      var n = s.actors.length, gap = Math.min(280, 840 / Math.max(1, n - 1)), X = function (i) { return 85 + i * gap; };
      var W = X(n - 1) + 85, H = 100 + s.steps.length * 46;
      var svg = '<svg class="arch-svg wide" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Sequence diagram: ' + esc(s.actors.join(', ')) + '">' + ARROW;
      s.actors.forEach(function (a, i) {
        svg += '<line class="life" x1="' + X(i) + '" y1="60" x2="' + X(i) + '" y2="' + (H - 6) + '"/>' +
          '<g class="actor"><rect class="an-box" x="' + (X(i) - 68) + '" y="12" width="136" height="44" rx="10"/><text class="an-t center" x="' + X(i) + '" y="39">' + esc(a) + '</text></g>';
      });
      s.steps.forEach(function (st, i) {
        var y = 96 + i * 46, a = X(st.from), b = X(st.to), text = (i + 1) + '. ' + esc(st.label), last = st.from === n - 1;
        svg += '<g class="seq-step' + (st.dashed ? ' dashed' : '') + '" style="--i:' + i + '">';
        if (st.from === st.to) svg += '<path class="ae" d="M' + a + ' ' + (y - 8) + (last ? 'h-40v18h34' : 'h40v18h-34') + '" marker-end="url(#arch-arr)"/><text class="seq-l" x="' + (a + (last ? -48 : 48)) + '" y="' + (y + 5) + '" text-anchor="' + (last ? 'end' : 'start') + '">' + text + '</text>';
        else svg += '<path class="ae" d="M' + a + ' ' + y + 'H' + (b + (b > a ? -4 : 4)) + '" marker-end="url(#arch-arr)"/><text class="seq-l" x="' + ((a + b) / 2) + '" y="' + (y - 8) + '" text-anchor="middle">' + text + '</text>';
        svg += '</g>';
      });
      return svg + '</svg>';
    }

    /* Route optimisation: Dijkstra over the legs, animated so you can watch it settle on the cheapest path. */
    var MODE = { truck: '#ff9f0a', rail: '#30d158', barge: '#64d2ff', sea: '#0a84ff' };
    function dijkstra(g) {
      var dist = {}, prev = {}, done = {}, order = [];
      g.nodes.forEach(function (n) { dist[n.k] = Infinity; });
      dist[g.source] = 0;
      for (;;) {
        var u = null;
        g.nodes.forEach(function (n) { if (!done[n.k] && dist[n.k] < Infinity && (u === null || dist[n.k] < dist[u])) u = n.k; });
        if (u === null) break;
        done[u] = true; order.push(u);
        if (u === g.target) break;
        g.edges.forEach(function (e) {
          var v = e.a === u ? e.b : e.b === u ? e.a : null;
          if (v && !done[v] && dist[u] + e.cost < dist[v]) { dist[v] = dist[u] + e.cost; prev[v] = u; }
        });
      }
      var path = [], k = g.target;
      while (k) { path.unshift(k); k = prev[k]; }
      return { dist: dist, order: order, path: path[0] === g.source ? path : [] };
    }
    function drawGraph(g) {
      var at = {}; g.nodes.forEach(function (n) { at[n.k] = n; });
      var costs = '', svg = '<svg class="arch-svg graph" viewBox="0 0 1000 460" role="img" aria-label="Route network">';
      g.edges.forEach(function (e, i) {
        var a = at[e.a], b = at[e.b]; if (!a || !b) return;
        svg += '<g class="leg" data-a="' + e.a + '" data-b="' + e.b + '"><line x1="' + a.x + '" y1="' + a.y + '" x2="' + b.x + '" y2="' + b.y + '" stroke="' + MODE[e.mode] + '"/></g>';
        costs += '<text class="leg-c" x="' + ((a.x + b.x) / 2) + '" y="' + ((a.y + b.y) / 2 + 5) + '">' + e.cost + '</text>';
      });
      g.nodes.forEach(function (n) {
        var role = n.k === g.source ? ' src' : n.k === g.target ? ' dst' : '';
        svg += '<g class="stop' + role + '" data-k="' + n.k + '"><circle cx="' + n.x + '" cy="' + n.y + '" r="15"/><text class="stop-t" x="' + n.x + '" y="' + (n.y + 34) + '">' + n.t + '</text>' +
          '<text class="stop-d" x="' + n.x + '" y="' + (n.y + 5) + '"></text></g>';
      });
      return svg + costs + '</svg>';
    }
    function runGraph(g, wrap, out) {
      var r = dijkstra(g), at = {}; g.nodes.forEach(function (n) { at[n.k] = n; });
      $$('.stop', wrap).forEach(function (s) { s.classList.remove('seen', 'onpath'); $('.stop-d', s).textContent = ''; });
      $$('.leg', wrap).forEach(function (l) { l.classList.remove('onpath'); });
      var step = 0, speed = motionOff() ? 0 : 420, run = wrap.run = (wrap.run || 0) + 1;
      function finish() {
        for (var i = 0; i < r.path.length - 1; i++) {
          var a = r.path[i], b = r.path[i + 1];
          $$('.leg', wrap).forEach(function (l) { if ((l.dataset.a === a && l.dataset.b === b) || (l.dataset.a === b && l.dataset.b === a)) l.classList.add('onpath'); });
        }
        r.path.forEach(function (k) { $('.stop[data-k="' + k + '"]', wrap).classList.add('onpath'); });
        out.innerHTML = '<b>Cheapest route: ' + r.path.map(function (k) { return at[k].t; }).join(' → ') + '</b><p>Total cost ' + r.dist[g.target] + ' (illustrative units). Dijkstra visited ' + r.order.length + ' stops before it could be sure.</p>';
      }
      (function tick() {
        if (wrap.run !== run) return;
        if (step >= r.order.length) { finish(); return; }
        var k = r.order[step++], s = $('.stop[data-k="' + k + '"]', wrap);
        s.classList.add('seen'); $('.stop-d', s).textContent = r.dist[k];
        out.innerHTML = '<b>Exploring ' + at[k].t + '</b><p>Cheapest known cost to reach it: ' + r.dist[k] + '.</p>';
        if (speed) setTimeout(tick, speed); else tick();
      })();
    }

    function paneGeneric(p) {
      head(esc(p.eyebrow), esc(p.heading), esc(p.intro));
      var uid = 'x' + p.id.replace(/[^a-z0-9]/gi, '');
      if (p.kind === 'flow' && p.flow) {
        var flow = drawFlow(p.flow, uid);
        main.insertAdjacentHTML('beforeend', '<div class="diagram">' + flow.svg + '</div>' + flow.key + legend(p.flow.nodes.map(function (n) { return n.c; })) + '<div class="arch-detail"><b>Click a component</b><p>Each box explains its part in the design.</p></div>');
        explain(p.flow.nodes);
      } else if (p.kind === 'sequence' && p.sequence) {
        main.insertAdjacentHTML('beforeend', '<div class="row"><button class="btn primary seq-play">▶ Play the flow</button></div><div class="diagram seq">' + drawSequence(p.sequence) + '</div>');
        var dia = $('.seq', main);
        var play = function () { dia.classList.remove('playing', 'shown'); void dia.offsetWidth; dia.classList.add(anim ? 'playing' : 'shown'); };
        $('.seq-play', main).addEventListener('click', play);
        if (!anim) dia.classList.add('shown'); else setTimeout(play, 250);
      } else if (p.kind === 'graph' && p.graph) {
        main.insertAdjacentHTML('beforeend', '<div class="row"><button class="btn primary graph-run">▶ Find the cheapest route</button><span class="modes-key">' +
          Object.keys(MODE).map(function (m) { return '<span><i style="background:' + MODE[m] + '"></i>' + m + '</span>'; }).join('') + '</span></div>' +
          '<div class="diagram">' + drawGraph(p.graph) + '</div><div class="arch-detail"><b>Press the button</b><p>Watch the algorithm explore the network and settle on the cheapest multi-leg route.</p></div>');
        var wrap = $('.diagram', main), out = $('.arch-detail', main);
        $('.graph-run', main).addEventListener('click', function () { runGraph(p.graph, wrap, out); });
      }
      main.insertAdjacentHTML('beforeend', ticks(p.points) + cards(p.cards));
    }

    /* Back-of-the-envelope capacity estimate: the habit matters more than the numbers. */
    function paneCapacity() {
      head('Habit', 'Capacity on a napkin', 'Before choosing databases or instance sizes, I estimate the load. Move the sliders — the numbers are illustrative, the reasoning is the point.');
      var IN = [['users', 'Active users per day', 200, 50000, 100, 3000, ''], ['actions', 'Actions per user per day', 10, 500, 10, 120, ''], ['peak', 'Peak vs average traffic', 2, 12, 1, 5, '×'],
        ['writes', 'Share of actions that write', 5, 60, 5, 20, '%'], ['events', 'Events per write', 1, 6, 1, 2, ''], ['kb', 'Average record size', 1, 64, 1, 6, 'KB'], ['years', 'Years kept', 1, 10, 1, 7, 'yr']];
      main.insertAdjacentHTML('beforeend', '<div class="calc"><div class="calc-in">' + IN.map(function (f) {
        return '<label><span>' + f[1] + ' <b data-v="' + f[0] + '"></b></span><input type="range" data-k="' + f[0] + '" min="' + f[2] + '" max="' + f[3] + '" step="' + f[4] + '" value="' + f[5] + '"></label>';
      }).join('') + '</div><div class="calc-out"></div></div><div class="arch-detail calc-verdict"></div>' +
        cards([{ t: 'Average lies', p: 'Systems fall over at the peak, not the average. I always size for peak × safety margin.' },
          { t: 'Writes are the hard part', p: 'Reads scale with caches and read models; writes decide the database design and the event volume.' },
          { t: 'Storage grows quietly', p: 'Retention × record size × write rate. Decide archiving and index lifecycles on day one.' }]));
      var units = {}; IN.forEach(function (f) { units[f[0]] = f[6]; });
      function fmt(n) { return n >= 1e6 ? (n / 1e6).toFixed(1) + 'M' : n >= 1e4 ? Math.round(n / 1e3) + 'k' : n >= 100 ? Math.round(n) : n.toFixed(n < 10 ? 2 : 1); }
      function bytes(kb) { var u = ['KB', 'MB', 'GB', 'TB', 'PB'], i = 0; while (kb >= 1024 && i < 4) { kb /= 1024; i++; } return (kb < 10 ? kb.toFixed(1) : Math.round(kb)) + ' ' + u[i]; }
      function calc() {
        var v = {}; $$('.calc-in input', main).forEach(function (i) { v[i.dataset.k] = +i.value; $('[data-v="' + i.dataset.k + '"]', main).textContent = (+i.value).toLocaleString() + (units[i.dataset.k] ? ' ' + units[i.dataset.k] : ''); });
        var daily = v.users * v.actions, avg = daily / 86400, peak = avg * v.peak, wps = peak * v.writes / 100, eps = wps * v.events;
        var perYearKb = daily * (v.writes / 100) * v.kb * 365, totalKb = perYearKb * v.years, instances = Math.max(2, Math.ceil(peak / 40) + 1);
        $('.calc-out', main).innerHTML = [['Requests / day', fmt(daily)], ['Average req/s', fmt(avg)], ['Peak req/s', fmt(peak)], ['Peak writes/s', fmt(wps)], ['Peak events/s', fmt(eps)],
          ['Data per year', bytes(perYearKb)], ['Data kept', bytes(totalKb)], ['Service instances*', instances]].map(function (o) { return '<div class="stat"><b>' + o[1] + '</b><span>' + o[0] + '</span></div>'; }).join('');
        var verdict = wps < 50 ? 'A single PostgreSQL primary with a read model is plenty. Keep it simple and spend the effort on correctness.'
          : wps < 400 ? 'Comfortable for PostgreSQL with batching and connection pooling. Pub/Sub fan-out handles the events easily; watch hot rows and index bloat.'
            : 'Time to partition: split write-heavy aggregates, batch inserts, consider sharding by tenant or region, and keep search entirely on read models.';
        if (totalKb > 1024 * 1024 * 1024) verdict += ' With more than a terabyte kept, partition tables by date and archive old data to cheaper storage.';
        $('.calc-verdict', main).innerHTML = '<b>What I would do</b><p>' + verdict + '</p><p class="meta">* rough guide: about 40 req/s per container instance, plus one spare, never fewer than two.</p>';
      }
      $$('.calc-in input', main).forEach(function (i) { i.addEventListener('input', calc); });
      calc();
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

  var NOTE_TITLES = [['How I think', 'Six cards I always play'], ['Left brain, right brain', 'Exactly in the middle'], ['The whole chain', 'Not just ships'], ['Now', 'What I’m up to']];
  function renderNotes(body) {
    var notes = [
      { title: NOTE_TITLES[0][0], sub: NOTE_TITLES[0][1], html: function () {
        return '<ol>' + DATA.principles.map(function (p) { return '<li><b>' + p[0] + '</b><span>' + p[1] + '</span></li>'; }).join('') + '</ol>';
      } },
      { title: NOTE_TITLES[1][0], sub: NOTE_TITLES[1][1], html: function () {
        return '<p>I once took one of those personality tests that are supposed to tell you if you’re left-brained or right-brained. I’m exactly in the middle, which is apparently pretty rare. That probably explains why my two best subjects in school were English and Math — and why I chose a career that’s both highly creative and highly technical.</p>' +
          '<div class="modes"><div><b>∑ Math</b>Logic & algorithms · data structures · systems that add up</div><div><b>¶ English</b>Words & stories · design docs people read · systems that make sense</div></div>' +
          '<p class="meta">Just for fun, of course. My real favourite subject? Maths — then science.</p>';
      } },
      { title: NOTE_TITLES[2][0], sub: NOTE_TITLES[2][1], html: function () {
        return '<p>Across the platforms I’ve built, the software covers logistics end to end — from master data and rates to orders, fleet, execution and invoicing — for every mode that moves a container.</p>' +
          '<div class="modes">' + DATA.modes.map(function (m) { return '<div><b>' + m[0] + '</b>' + m[1] + '</div>'; }).join('') + '</div>' +
          '<p class="meta">From master data to invoice:</p>' + chips(DATA.chain.map(function (c, i) { return (i + 1) + ' · ' + c; }), 'accent');
      } },
      { title: NOTE_TITLES[3][0], sub: NOTE_TITLES[3][1], html: function () {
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
    body.showPane = function (name) { NOTE_TITLES.forEach(function (t, i) { if (t[0] === name) show(i); }); };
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
      ['Accessibility', '#0a84ff', '♿', accessibility], ['Keyboard', '#636366', '⌨', keyboard], ['Privacy & Security', '#636366', '⛨', privacy], ['About', '#8e8e93', 'ⓘ', about]
    ];
    var panes = PANES.map(function (p) { return p[0]; });
    body.innerHTML = '<div class="split settings"><nav class="side" aria-label="Settings"><div class="side-profile"><img src="' + DATA.photo + '" alt=""><span><b>' + DATA.name + '</b><small>Portfolio account</small></span></div></nav><section class="main" aria-live="polite"></section></div>';
    var side = $('.side', body), main = $('.main', body), current = 0, sliding = false;
    PANES.forEach(function (p, i) {
      var b = el('button', 'side-item', '<span class="sym" style="background:' + p[1] + '">' + p[2] + '</span>' + p[0]);
      b.addEventListener('click', function () { show(i); stagger(main); });
      side.appendChild(b);
    });
    function show(i) {
      current = i;
      $$('.side-item', side).forEach(function (b, j) { b.setAttribute('aria-current', String(i === j)); });
      main.innerHTML = '';
      PANES[i][3]();
    }
    function group(title, rows, note) { var g = el('div', 'set-group', title ? '<h4>' + title + '</h4>' : ''); rows.forEach(function (r) { g.appendChild(r); }); main.appendChild(g); if (note) main.appendChild(el('p', 'set-note', note)); }
    function row(labelText, control) { var r = el('div', 'set-row', '<span>' + labelText + '</span>'); r.appendChild(control); return r; }
    function toggle(on, label, fn) { var t = el('input'); t.type = 'checkbox'; t.className = 'switch'; t.checked = on; t.setAttribute('aria-label', label); t.addEventListener('change', function () { fn(t.checked); }); return t; }
    function slider(min, max, step, value, label, fn) { var s = el('input'); s.type = 'range'; s.min = min; s.max = max; s.step = step; s.value = value; s.setAttribute('aria-label', label); s.addEventListener('input', function () { sliding = true; fn(+s.value); sliding = false; }); return s; }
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
    function keyboard() {
      main.appendChild(el('h2', 'h', 'Keyboard shortcuts'));
      var mac = /Mac|iPhone|iPad/.test(navigator.platform), cmd = mac ? '⌘' : 'Ctrl', alt = mac ? '⌥' : 'Alt';
      [['General', [['Search', cmd + ' K'], ['Search, when not typing', '/'], ['Close a menu or panel', 'Esc']]],
        ['Windows', [['Mission Control', 'F3'], ['Mission Control', 'Ctrl ↑'], ['Launchpad', 'F4'], ['Close window', alt + ' W'], ['Minimise window', alt + ' M']]],
        ['Files', [['Open', 'Enter'], ['Quick Look', 'Space'], ['Move between files', '← ↑ ↓ →']]]
      ].forEach(function (g) { group(g[0], g[1].map(function (k) { return row(k[0], el('kbd', '', k[1])); })); });
      main.appendChild(el('p', 'set-note', 'With the mouse: drag a window to the left or right edge to fill half the screen, or to the top to fill it all. Drag any edge to resize.'));
    }
    function privacy() {
      main.appendChild(el('h2', 'h', 'Privacy & Security'));
      main.appendChild(el('div', 'privacy-list',
        '<p><b>Saved in your browser only:</b> your settings — theme, wallpaper, dock and these preferences. Nothing is sent to a server, and there are no cookies, trackers or analytics.</p>' +
        '<p><b>Weather:</b> the widget asks Open-Meteo for Kochi’s weather. No information about you is included.</p>' +
        '<p><b>Microphone:</b> only used when you press the mic button in Sai, and only for that question. Speech recognition is handled by your browser.</p>' +
        '<p><b>Battery and network:</b> the menu bar shows your device’s own battery and connection status, where your browser allows it. It is never stored or sent.</p>' +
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
      var size = slider(40, 72, 1, settings.dockSize, 'Dock size', function (v) { setDock(v); });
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
    stagger(main);
    on('settings', function () {
      if (sliding) return;
      var focusable = 'button, input', at = $$(focusable, main).indexOf(document.activeElement), top = main.scrollTop;
      show(current); main.scrollTop = top;
      if (at !== -1 && $$(focusable, main)[at]) $$(focusable, main)[at].focus();
    }, body);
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
    if (navigator.audioSession) navigator.audioSession.type = 'playback'; // iPhone: play even with the silent switch on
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
      drawing = music.playing;
      if (drawing) requestAnimationFrame(draw);
    }
    var drawing = false;
    refresh(); draw();
    on('music', function () { refresh(); if (!drawing) draw(); }, body);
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
      else if (e.key === 'Tab' && !e.shiftKey && input.value) {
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
  var APP_WORDS = { files: 'files', file: 'files', finder: 'files', architecture: 'architecture', architect: 'architecture', diagrams: 'architecture', diagram: 'architecture', about: 'about', experience: 'experience', career: 'experience', projects: 'projects', project: 'projects', skills: 'skills', notes: 'notes', music: 'music', terminal: 'terminal', resume: 'resume', cv: 'resume', mail: 'mail', contact: 'mail', settings: 'settings', versions: 'browser', browser: 'browser' };

  function answer(raw) {
    var q = (raw || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[?!.]/g, ' ').trim(); // résumé = resume
    var cur = DATA.voyage[DATA.voyage.length - 1];
    var m = q.match(/\b(open|launch|show|start)\s+(?:the\s+|my\s+)?(\w+)/);
    if (m && APP_WORDS[m[2]]) return { text: 'Opening ' + APPS[APP_WORDS[m[2]]].title + '.', act: function () { openApp(APP_WORDS[m[2]]); } };
    if (!q) return { text: 'Ask me anything about Sainjal — experience, projects, skills, or how to get in touch.' };
    if (/\b(hi|hello|hey|namaste|good (morning|evening|afternoon))\b/.test(q)) return { text: 'Hi! I’m Sai, the assistant built into Sainjal OS. Ask me about Sainjal’s experience, projects or skills — or say “play some music”.' };
    if (/your name|who are you|what are you/.test(q)) return { text: 'I’m Sai — a small assistant that lives in this portfolio. I answer from what’s on these pages, and I can open apps, play music or switch to dark mode.' };
    if (/joke|funny|laugh/.test(q)) return { text: 'Why did the container refuse to leave the port? It had too many attachments.', topic: 'music' };
    if (/thank/.test(q)) return { text: 'You’re welcome! Anything else?' };
    if (/dark mode|night mode/.test(q)) return { text: 'Dark mode on.', act: function () { setTheme('dark'); }, topic: 'look' };
    if (/light mode/.test(q)) return { text: 'Light mode on.', act: function () { setTheme('light'); }, topic: 'look' };
    if (/wallpaper|background/.test(q)) return { text: 'New wallpaper. How’s this one?', act: function () { setWall(); }, topic: 'look' };
    if (/full ?screen/.test(q)) return { text: 'Toggling full screen.', act: toggleFullscreen };
    if (/\b(pause|stop)\b/.test(q)) return { text: 'Paused.', act: pauseMusic, topic: 'music' };
    if (/\bnext\b/.test(q) && /song|track|music/.test(q)) return { text: 'Skipping ahead.', act: function () { changeTrack(1); }, topic: 'music' };
    if (/\b(play|music|song|lo-?fi)\b/.test(q)) return { text: 'Playing ' + TRACKS[music.track].name + ' on Sainjal OS Radio.', act: playMusic, topic: 'music' };
    if (/resume|cv\b|curriculum/.test(q)) return { text: 'Here’s Sainjal’s one-page résumé.', topic: 'resume' };
    if (/contact|email|reach|hire|get in touch|mail/.test(q)) return { text: 'The best way is email: ' + DATA.email + '. LinkedIn works too.', topic: 'contact' };
    if (/design|architect(ure)?\b(?!.*\bwho)|how do(es)? .*(system|solution)|approach|process/.test(q) && !/who/.test(q)) return { text: 'In six steps: understand the problem, model the domain, decide, design, prove the risky parts, then run it and keep improving. These diagrams show the thinking.', topic: 'architecture' };
    if (/cloud platform|logistics platform|current project|microservice/.test(q)) return { text: 'The Logistics Cloud Platform is the cloud-native logistics and TMS platform Sainjal is architecting on Google Cloud: microservices, Pub/Sub with a transactional outbox, Elasticsearch read models and a runtime RBAC engine.', topic: 'cloud' };
    if (/\btms\b|transport management/.test(q)) return { text: 'The Integrated TMS is the transport management system Sainjal led end to end as technical lead — five business domains, 5+ partner integrations and sharded Solr search.', topic: 'tms' };
    if (/highlight|achievement|proud|best work|built what/.test(q)) return { text: 'A few highlights: shared platform building blocks, outbox-based event integration, Elasticsearch read models, runtime-configurable security, a quotation and pricing engine, and readable audit logging.', topic: 'projects' };
    if (/\bai\b|genai|llm|claude|assistant|machine learning/.test(q)) return { text: 'Sainjal is exploring GenAI and LLM agents, and already uses AI-assisted engineering day to day — including coding-standard and review skills for AI coding assistants used by the team.' };
    if (/frontend|front-end|angular|ui\b/.test(q)) return { text: 'Sainjal is a backend and architecture person: Java, Spring Boot and Google Cloud. The APIs and platforms Sainjal designs serve web portals, but front-end work isn’t the main craft.' };
    if (/project|built|work on|portfolio|platform/.test(q)) return { text: 'Two platforms: an ongoing cloud-native Logistics Cloud Platform on Google Cloud, and a delivered end-to-end Integrated TMS. Pick one to look inside.', topic: 'projects' };
    if (/educat|degree|college|universit|study|studied|b\.?\s?tech/.test(q)) return { text: DATA.voyage[0].text + ' (' + DATA.voyage[0].place + ', 2014–2018).' };
    if (/where|location|live|based|kerala|india|from/.test(q)) return { text: 'Sainjal is based in ' + DATA.location + ' and works remotely. It’s ' + timeStr(new Date(), 'Asia/Kolkata') + ' there right now.' };
    if (/\btime\b/.test(q)) return { text: 'It’s ' + timeStr(new Date()) + ' for you, and ' + timeStr(new Date(), 'Asia/Kolkata') + ' in Kerala.' };
    if (/\b(date|today|day)\b/.test(q)) return { text: 'Today is ' + new Date().toLocaleDateString(undefined, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }) + '.' };
    if (/experience|career|years|job|role|position|current|company|rappit|work/.test(q)) return { text: 'Sainjal has 8+ years at Rappit, from Associate Software Engineer in 2018 to ' + cur.title + ' today, building enterprise logistics platforms for clients in Europe.', topic: 'experience' };
    var hitSkill = allSkills.filter(function (s) { var k = s[0].toLowerCase().replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); return k.length > 2 && new RegExp('(^|[^a-z0-9])' + k + '($|[^a-z0-9])').test(q); })[0];
    if (hitSkill) return { text: 'Yes — ' + hitSkill[0] + ' is in Sainjal’s toolbox, under ' + hitSkill[1] + '.', topic: 'skills' };
    if (/skill|stack|tech|language|tools|cloud|good at|know/.test(q)) return { text: 'Java and Spring Boot on Google Cloud, event-driven microservices with Pub/Sub and the outbox pattern, PostgreSQL and Elasticsearch, plus system design and leadership. Tap a skill to ask about it.', topic: 'skills' };
    if (/who|about|tell me|summary|introduce|sainjal/.test(q)) return { text: 'Sainjal Poly is a Solution Architect with 8+ years building distributed, event-driven systems for global logistics — hands-on in Java and Spring Boot on GCP while leading the team.', topic: 'who' };
    return { text: 'I’m not sure about that one. Try asking about experience, projects, skills, or how to get in touch.', topic: 'who' };
  }

  /* What Sai offers under an answer: a card to click, and questions that follow from it. */
  var ASK = { who: 'Who is Sainjal?', skills: 'What’s the tech stack?', projects: 'What has Sainjal built?', cloud: 'What’s the current project?', tms: 'Tell me about the TMS', experience: 'Walk me through the career',
    architecture: 'How does Sainjal design systems?', contact: 'How do I get in touch?', resume: 'Can I see the résumé?', music: 'Play some music', look: 'Dark mode', where: 'Where is Sainjal based?', joke: 'Tell me a joke' };
  var FOLLOW = { who: ['projects', 'experience', 'skills'], skills: ['architecture', 'cloud', 'experience'], projects: ['architecture', 'skills', 'contact'], cloud: ['architecture', 'tms', 'skills'], tms: ['cloud', 'experience', 'contact'],
    experience: ['projects', 'resume', 'contact'], architecture: ['cloud', 'skills', 'contact'], contact: ['resume', 'where', 'projects'], resume: ['contact', 'experience', 'architecture'], music: ['who', 'joke', 'look'], look: ['music', 'who', 'projects'] };
  function saiGo(id, opts) { if (isMobile()) toggleSai(false); openApp(id, opts); } // on a phone the panel would cover the app
  function saiCard(topic) {
    var c = el('div', 'sai-card');
    function btn(text, run, main) { var b = el('button', 'btn' + (main ? ' primary' : '')); b.textContent = text; b.addEventListener('click', run); return b; }
    function link(text, href) { var l = el('a', 'btn'); l.textContent = text; l.href = href; if (/^http/.test(href)) { l.target = '_blank'; l.rel = 'noopener'; } return l; }
    function actions() { var r = el('div', 'sai-actions'); Array.prototype.forEach.call(arguments, function (b) { r.appendChild(b); }); c.appendChild(r); }
    function row(iconId, title, note, run) {
      var b = el('button', 'sai-row', icon(iconId) + '<span><b></b><small></small></span><i aria-hidden="true">›</i>');
      $('b', b).textContent = title; $('small', b).textContent = note; b.addEventListener('click', run); c.appendChild(b);
    }
    function tags(list, onPick) {
      var t = el('div', 'sai-tags');
      list.forEach(function (k) { var b = el('button'); b.textContent = k; b.addEventListener('click', function () { onPick(k); }); t.appendChild(b); });
      c.appendChild(t);
    }
    function askSkill(k) { saiAsk('Does Sainjal know ' + k + '?', false); }
    if (topic === 'who') {
      c.appendChild(el('div', 'sai-stats', DATA.stats.map(function (x) { return '<div><b>' + x[0] + '</b><span>' + x[1] + '</span></div>'; }).join('')));
      actions(btn('About Sainjal', function () { saiGo('about'); }, true), link('One-page view', 'quick/'));
    } else if (topic === 'skills') {
      tags(['Java 25', 'Spring Boot 4', 'Pub/Sub', 'Cloud Run', 'PostgreSQL', 'Elasticsearch', 'CQRS', 'RBAC'], askSkill);
      actions(btn('See all skills', function () { saiGo('skills'); }, true));
    } else if (topic === 'projects') {
      DATA.projects.forEach(function (p) { row('projects', p.name, p.role + ' · ' + (p.status === 'ongoing' ? 'ongoing' : 'delivered'), function () { saiGo('projects', { project: p.id }); }); });
    } else if (topic === 'cloud' || topic === 'tms') {
      var p = DATA.projects.filter(function (x) { return x.id === topic; })[0];
      tags(p.stack.filter(function (k) { return allSkills.some(function (a) { return a[0] === k; }); }), askSkill);
      actions(btn('Open the project', function () { saiGo('projects', { project: topic }); }, true), btn('See the architecture', function () { saiGo('architecture', { pane: archTitle(topic === 'cloud' ? 'reference' : 'partner-integration') }); }));
    } else if (topic === 'experience') {
      var ol = el('ol', 'sai-years');
      DATA.voyage.slice(2).reverse().forEach(function (v) { var li = el('li', '', '<span></span><b></b>'); li.firstChild.textContent = v.when.replace(' — now', ''); li.lastChild.textContent = v.title; ol.appendChild(li); });
      c.appendChild(ol);
      actions(btn('Open Experience', function () { saiGo('experience'); }, true), btn('Résumé', function () { saiGo('resume'); }));
    } else if (topic === 'architecture') {
      [['reference', 'The whole platform on one animated diagram'], ['route-optimisation', 'Find the cheapest route, step by step'], ['adrs', 'Five decisions and what they cost']]
        .forEach(function (d) { row('architecture', archTitle(d[0]), d[1], function () { saiGo('architecture', { pane: archTitle(d[0]) }); }); });
    } else if (topic === 'contact') {
      row('mail', 'Write a message', DATA.email, function () { saiGo('mail'); });
      var copy = btn('Copy email', function () { if (navigator.clipboard) navigator.clipboard.writeText(DATA.email).then(function () { copy.textContent = 'Copied ✓'; setTimeout(function () { copy.textContent = 'Copy email'; }, 1800); }); });
      actions(link('LinkedIn', DATA.linkedin), link('GitHub', DATA.github), copy);
    } else if (topic === 'resume') {
      actions(btn('Open résumé', function () { saiGo('resume'); }, true), btn('Download', ACTIONS.download));
    } else if (topic === 'look') {
      actions(btn('Light or dark', function () { setTheme(); }), btn('Next wallpaper', function () { setWall(); }));
    } else if (topic === 'music') {
      var name = el('b', 'sai-track'), play = btn('', toggleMusic, true);
      var paint = function () { name.textContent = TRACKS[music.track].name; play.textContent = music.playing ? 'Pause' : 'Play'; };
      c.appendChild(name); actions(play, btn('Next track', function () { changeTrack(1); }), btn('Open Music', function () { saiGo('music'); }));
      on('music', paint, c); paint();
    } else return null;
    return c;
  }

  var sai = { el: null, log: null, input: null, rec: null, listening: false, asked: {} };
  function toggleSai(open) {
    open = open == null ? sai.el.hidden : open;
    sai.el.hidden = !open;
    if (open) { closeOverlays('sai'); setTimeout(function () { sai.input.focus(); }, 30); }
    else stopListening();
  }
  function saiSay(text, who) {
    var b = el('div', 'bubble ' + who);
    if (who === 'me') b.textContent = text;
    else text.split(' ').forEach(function (w, i) { var t = el('span'); t.textContent = w; t.style.setProperty('--i', i); b.appendChild(t); b.appendChild(document.createTextNode(' ')); }); // words fade in one by one
    sai.log.insertBefore(b, $('#sai-typing'));
    return b;
  }
  function saiSuggest(topics) {
    var box = $('#sai-chips'), had = box.contains(document.activeElement);
    var fresh = topics.concat(Object.keys(ASK)).filter(function (t, i, all) { return all.indexOf(t) === i && !sai.asked[ASK[t]]; });
    box.innerHTML = '';
    fresh.slice(0, 3).forEach(function (t) {
      var b = el('button', 'sai-chip'); b.textContent = ASK[t];
      b.addEventListener('click', function () { saiAsk(ASK[t], false); });
      box.appendChild(b);
    });
    if (had) ($('button', box) || sai.input).focus();
  }
  function saiReset() {
    $$('.bubble:not(.typing), .sai-card', sai.log).forEach(function (n) { n.remove(); });
    sai.asked = {};
    saiSay('Hi, I’m Sai. Ask me about Sainjal’s work, skills or experience.', 'bot');
    saiSuggest(['who', 'cloud', 'architecture']);
  }
  function saiAsk(text, spoken) {
    text = text.trim(); if (!text || sai.el.classList.contains('thinking')) return;
    if (/\b(play|music|song|lo-?fi|next)\b/i.test(text) && ensureAudio()) music.ctx.resume();
    var mine = saiSay(text, 'me');
    sai.asked[text] = true;
    saiState('thinking', true); sai.log.scrollTop = sai.log.scrollHeight;
    setTimeout(function () {
      saiState('thinking', false);
      if (!mine.isConnected) return; // the chat was cleared meanwhile
      var a = answer(text), card;
      saiSay(a.text, 'bot');
      if (a.act) a.act();
      card = a.topic && saiCard(a.topic);
      if (card) { card.style.setProperty('--i', a.text.split(' ').length); sai.log.insertBefore(card, $('#sai-typing')); }
      saiSuggest(FOLLOW[a.topic] || FOLLOW.who);
      sai.log.scrollTo({ top: mine.offsetTop - 14, behavior: motionOff() ? 'auto' : 'smooth' }); // question on top, answer readable from its start
      if (spoken && window.speechSynthesis) { var u = new SpeechSynthesisUtterance(a.text); u.rate = 1.02; speechSynthesis.cancel(); speechSynthesis.speak(u); }
    }, motionOff() ? 0 : 480);
  }
  function saiState(name, on) {
    sai.el.classList.toggle(name, on);
    $('#sai-status').textContent = !on ? 'Ask me about Sainjal' : name === 'thinking' ? 'Thinking…' : 'Listening…';
  }
  function stopListening() { if (sai.rec && sai.listening) sai.rec.stop(); }
  function buildSai() {
    sai.el = $('#sai'); sai.log = $('#sai-log'); sai.input = $('#sai-in');
    saiReset();
    $('#sai-reset').addEventListener('click', function () { saiReset(); sai.input.focus(); });
    $('#sai-form').addEventListener('submit', function (e) { e.preventDefault(); saiAsk(sai.input.value, false); sai.input.value = ''; });
    $('#sai-close').addEventListener('click', function () { toggleSai(false); });
    var SR = window.SpeechRecognition || window.webkitSpeechRecognition, mic = $('#sai-mic');
    if (!SR) { mic.hidden = true; return; }
    sai.rec = new SR(); sai.rec.lang = navigator.language || 'en-US'; sai.rec.interimResults = false;
    sai.rec.onstart = function () { sai.listening = true; saiState('listening', true); };
    sai.rec.onend = function () { sai.listening = false; saiState('listening', false); };
    sai.rec.onerror = function () { saiSay('I couldn’t hear that — check the microphone permission, or just type.', 'bot'); };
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
      if (w.leaving) { w.leaving.cancel(); w.leaving = null; } // re-opened while still shrinking into the Dock
      focusWin(w); takeFocus(w); applyOpts(w, opts); return w;
    }
    w = el('section', 'win');
    w.dataset.app = id;
    w.setAttribute('role', 'dialog'); w.tabIndex = -1;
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
    takeFocus(w);
    return w;
  }
  function takeFocus(w) { if (!w.contains(document.activeElement)) w.focus({ preventScroll: true }); }
  function passFocus(w) { var t = topWindow() || $('.dock-item[data-app="' + w.dataset.app + '"]', dockEl); if (t && !t.contains(document.activeElement)) t.focus({ preventScroll: true }); }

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
    w.leaving = a;
    a.onfinish = function () { w.leaving = null; done(); };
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
    w.wish = { x: left, y: y, w: app.w, h: app.h };
  }

  function bindWin(w) {
    var bar = $('.win-bar', w);
    $('.light.close', w).addEventListener('click', function () { closeWin(w); });
    $('.light.min', w).addEventListener('click', function () { minimizeWin(w); });
    $('.light.max', w).addEventListener('click', function () { toggleZoom(w); });
    bar.addEventListener('dblclick', function (e) { if (!e.target.closest('button')) toggleZoom(w); });
    w.addEventListener('pointerdown', function () { focusWin(w); }, true);
    w.addEventListener('focusin', function () { if (!w.classList.contains('active')) focusWin(w); });
    bar.addEventListener('pointerdown', function (e) { if (!e.target.closest('button')) startDrag(w, bar, e); });
    ['n', 's', 'e', 'w', 'ne', 'nw', 'se', 'sw'].forEach(function (dir) {
      var h = el('span', 'rz rz-' + dir); h.setAttribute('aria-hidden', 'true');
      h.addEventListener('pointerdown', function (e) { startResize(w, h, dir, e); });
      w.appendChild(h);
    });
  }

  function track(handle, e, move, done) {
    handle.setPointerCapture(e.pointerId);
    function up(ev) { handle.removeEventListener('pointermove', move); handle.removeEventListener('pointerup', up); handle.removeEventListener('pointercancel', up); done(ev); }
    handle.addEventListener('pointermove', move); handle.addEventListener('pointerup', up); handle.addEventListener('pointercancel', up);
  }
  function setBox(w, b) { w.style.left = b.x + 'px'; w.style.top = b.y + 'px'; w.style.width = b.w + 'px'; w.style.height = b.h + 'px'; }
  function getBox(w) { return { x: w.offsetLeft, y: w.offsetTop, w: w.offsetWidth, h: w.offsetHeight }; }

  /* Space a window may fill: below the menu bar, above the Dock. */
  function workArea() {
    var top = $('.menubar').offsetHeight, bottom = prefs.dockHide ? 0 : dockEl.offsetHeight + 18;
    return { x: 0, y: top, w: window.innerWidth, h: window.innerHeight - top - bottom };
  }
  function tileBox(zone) {
    var a = workArea(), g = 8;
    if (zone === 'left') return { x: g, y: a.y + g, w: a.w / 2 - g * 1.5, h: a.h - g * 2 };
    if (zone === 'right') return { x: a.w / 2 + g / 2, y: a.y + g, w: a.w / 2 - g * 1.5, h: a.h - g * 2 };
    return { x: g, y: a.y + g, w: a.w - g * 2, h: a.h - g * 2 };
  }
  function tile(w, zone) {
    if (!w || isMobile()) return;
    if (!w.tiled && !w.classList.contains('maxed')) w.floatBox = getBox(w);
    w.classList.remove('maxed');
    w.tiled = zone; setBox(w, tileBox(zone));
  }
  function untile(w) {
    if (!w || (!w.tiled && !w.classList.contains('maxed'))) return;
    w.classList.remove('maxed'); w.tiled = null;
    if (w.floatBox) setBox(w, w.floatBox);
  }
  function toggleZoom(w) {
    if (!w || isMobile()) return;
    if (w.tiled || w.classList.contains('maxed')) { untile(w); return; }
    w.floatBox = getBox(w); w.classList.add('maxed');
  }

  function startDrag(w, bar, e) {
    if (e.button !== 0 || isMobile() || mission) return;
    var sx = e.clientX, sy = e.clientY, dx = sx - w.offsetLeft, dy = sy - w.offsetTop, zone = null, moving = false, hint = $('#tile-hint');
    track(bar, e, function (ev) {
      if (!moving) {
        if (Math.hypot(ev.clientX - sx, ev.clientY - sy) < 4) return;
        moving = true; w.classList.add('moving');
        if (w.tiled || w.classList.contains('maxed')) { // pull a tiled window off: it returns to its own size under the pointer
          var ratio = dx / w.offsetWidth; untile(w); dx = ratio * w.offsetWidth; dy = Math.min(dy, 30);
        }
      }
      w.style.left = Math.max(80 - w.offsetWidth, Math.min(ev.clientX - dx, window.innerWidth - 80)) + 'px';
      w.style.top = Math.max(30, Math.min(ev.clientY - dy, window.innerHeight - 44)) + 'px';
      zone = ev.clientX <= 6 ? 'left' : ev.clientX >= window.innerWidth - 6 ? 'right' : ev.clientY <= 8 ? 'fill' : null;
      hint.hidden = !zone;
      if (zone) setBox(hint, tileBox(zone));
    }, function (ev) {
      w.classList.remove('moving'); hint.hidden = true;
      if (zone && ev.type === 'pointerup') tile(w, zone); else if (moving) { w.wish.x = w.offsetLeft; w.wish.y = w.offsetTop; }
    });
  }
  function startResize(w, handle, dir, e) {
    if (e.button !== 0 || isMobile() || mission) return;
    e.preventDefault();
    var b = getBox(w), sx = e.clientX, sy = e.clientY, minW = 300, minH = 200;
    w.classList.remove('maxed'); w.tiled = null; setBox(w, b); w.classList.add('moving');
    track(handle, e, function (ev) {
      var mx = ev.clientX - sx, my = ev.clientY - sy, n = { x: b.x, y: b.y, w: b.w, h: b.h };
      if (dir.indexOf('e') !== -1) n.w = Math.max(minW, b.w + mx);
      if (dir.indexOf('s') !== -1) n.h = Math.max(minH, b.h + my);
      if (dir.indexOf('w') !== -1) { n.w = Math.max(minW, b.w - mx); n.x = b.x + b.w - n.w; }
      if (dir.indexOf('n') !== -1) { n.h = Math.max(minH, Math.min(b.h - my, b.y + b.h - 30)); n.y = b.y + b.h - n.h; }
      setBox(w, n);
    }, function (ev) { w.classList.remove('moving'); if (ev.clientX !== sx || ev.clientY !== sy) w.wish = getBox(w); });
  }
  /* The browser window changed size: keep every window reachable. Each works from the box its owner chose
     (w.wish), so windows squeezed by a small browser grow back in a bigger one. */
  function refitWindows() {
    if (mission) endMission();
    if (isMobile()) return;
    var a = workArea();
    Object.keys(wins).forEach(function (id) {
      var w = wins[id];
      if (w.tiled) { setBox(w, tileBox(w.tiled)); return; }
      var b = w.wish, width = Math.min(b.w, a.w - 20), height = Math.min(b.h, a.h - 12);
      setBox(w, { x: Math.max(10, Math.min(b.x, a.w - width - 10)), y: Math.max(a.y + 6, Math.min(b.y, a.y + a.h - height - 6)), w: width, h: height });
    });
  }

  /* Mission Control: spread every open window out, pick one. */
  var mission = null;
  function toggleMission() { if (mission) endMission(); else startMission(); }
  function startMission() {
    var list = $$('.win:not(.minimized):not(.closing)');
    if (isMobile() || !list.length) return;
    closeOverlays('mission'); toggleSai(false);
    list.sort(function (a, b) { return a.offsetLeft - b.offsetLeft; });
    var a = workArea(), cols = Math.ceil(Math.sqrt(list.length)), rows = Math.ceil(list.length / cols), gap = 36;
    var cw = (a.w - gap * (cols + 1)) / cols, ch = (a.h - gap * (rows + 1)) / rows;
    mission = list; $('#desktop').classList.add('mission');
    list.forEach(function (w, i) {
      var row = Math.floor(i / cols), inRow = row === rows - 1 ? list.length - row * cols : cols, s = Math.min(cw / w.offsetWidth, ch / w.offsetHeight, 0.9);
      var x = (a.w - inRow * (cw + gap) + gap) / 2 + (i % cols) * (cw + gap) + (cw - w.offsetWidth * s) / 2, y = a.y + gap + row * (ch + gap) + (ch - w.offsetHeight * s) / 2;
      w.style.transformOrigin = '0 0';
      w.style.transform = 'translate(' + (x - w.offsetLeft) + 'px,' + (y - w.offsetTop) + 'px) scale(' + s + ')';
    });
  }
  function endMission(pick) {
    if (!mission) return;
    var list = mission; mission = null;
    list.forEach(function (w) { w.style.transform = ''; });
    if (pick) focusWin(pick);
    setTimeout(function () { if (!mission) { $('#desktop').classList.remove('mission'); list.forEach(function (w) { w.style.transformOrigin = ''; }); } }, motionOff() ? 0 : 300);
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
    var had = w.contains(document.activeElement);
    focusWin(topWindow());
    if (had) passFocus(w);
  }
  function minimizeWin(w) {
    if (!w || w.leaving || w.classList.contains('minimized')) return;
    var had = w.contains(document.activeElement);
    w.classList.remove('active');
    genieToDock(w, w.dataset.app, function () { w.classList.add('minimized'); focusWin(topWindow()); if (had) passFocus(w); });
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
    dockEl.addEventListener('contextmenu', function (e) {
      e.preventDefault(); closeOverlays('menu');
      var b = e.target.closest('.dock-item'), r = (b || dockEl).getBoundingClientRect();
      showMenu(b ? dockMenu(b.dataset.app) : [[prefs.dockHide ? 'Turn Hiding Off' : 'Turn Hiding On', function () { setPref('dockHide', !prefs.dockHide); }],
        [settings.magnify ? 'Turn Magnification Off' : 'Turn Magnification On', function () { setDock(null, !settings.magnify); }], '-', ['Dock Settings…', 'pane:Desktop & Dock']],
        b ? r.left : e.clientX, r.top - 8, 'context', true);
    });
    dockEl.addEventListener('mouseleave', function () { items.forEach(function (it) { it.style.setProperty('--s', 1); }); });
  }
  function dockMenu(id) {
    var w = wins[id], open = [w ? 'Show' : 'Open', function () { launch(id); }];
    if (!w) return [[label(id)], '-', open];
    return [[label(id)], '-', open].concat(w.classList.contains('minimized') ? [] : [['Minimise', function () { minimizeWin(w); }]]).concat(['-', ['Quit', function () { closeWin(w); }]]);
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
      b.addEventListener('click', function (e) { if (isMobile() || e.pointerType === 'touch' || e.detail !== 1) launch(id); else b.focus(); });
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

  /* Real device status. Battery: Chromium browsers only, so the icon stays hidden elsewhere.
     Network: online/offline everywhere; the speed estimate is Chromium only. */
  var battery = null;
  function duration(sec) { var m = Math.max(1, Math.round(sec / 60)); return m < 60 ? m + ' min' : Math.floor(m / 60) + ' h ' + (m % 60 ? m % 60 + ' min' : ''); }
  function batteryInfo() {
    var pct = Math.round(battery.level * 100), list = [['Battery: ' + pct + '%'], ['Power source: ' + (battery.charging ? 'Power adapter' : 'Battery')]];
    if (battery.charging && pct === 100) list.push(['Fully charged']);
    else if (battery.charging && isFinite(battery.chargingTime) && battery.chargingTime > 0) list.push([duration(battery.chargingTime) + ' until full']);
    else if (!battery.charging && isFinite(battery.dischargingTime)) list.push([duration(battery.dischargingTime) + ' remaining']);
    return list;
  }
  function networkInfo() {
    var c = navigator.connection, list = [[navigator.onLine ? 'Online' : 'Offline']];
    if (navigator.onLine && c) {
      if (c.type === 'wifi' || c.type === 'cellular' || c.type === 'ethernet') list.push(['Connection: ' + { wifi: 'Wi-Fi', cellular: 'Mobile data', ethernet: 'Ethernet' }[c.type]]);
      if (c.downlink) list.push(['Speed: about ' + (c.downlink >= 10 ? '10 Mbps or more' : c.downlink + ' Mbps')]);
      if (c.rtt) list.push(['Response time: about ' + c.rtt + ' ms']);
      if (c.saveData) list.push(['Data Saver is on']);
    }
    return list;
  }
  function networkBars() {
    var c = navigator.connection;
    if (!navigator.onLine) return 0;
    if (!c || !c.effectiveType) return 3;
    return { 'slow-2g': 1, '2g': 1, '3g': 2 }[c.effectiveType] || 3;
  }
  function paintStatus(btn, svg, info) {
    btn.innerHTML = svg;
    btn.setAttribute('aria-label', info.map(function (l) { return l[0]; }).join(', '));
    if (menuState.open === btn) openMenuFor(btn);
  }
  function paintBattery() {
    var pct = Math.round(battery.level * 100), low = pct <= 20 && !battery.charging;
    paintStatus($('#mb-battery'), '<span class="mb-pct">' + pct + '%</span><svg viewBox="0 0 28 14" aria-hidden="true"><rect x="1" y="2" width="22" height="10" rx="3" fill="none" stroke="currentColor" stroke-opacity=".5"/>' +
      '<rect x="3" y="4" width="' + (18 * battery.level).toFixed(1) + '" height="6" rx="1.5" fill="' + (low ? '#ff453a' : battery.charging ? '#30d158' : 'currentColor') + '"/><path d="M25 5.5v3" stroke="currentColor" stroke-opacity=".5" stroke-width="1.6" stroke-linecap="round"/>' +
      (battery.charging ? '<path class="bolt" d="M13.2 1.2L8.4 7.8h3.2l-.8 5 4.8-6.6h-3.2z"/>' : '') + '</svg>', batteryInfo());
  }
  function paintNetwork() {
    var bars = networkBars(), o = function (n) { return bars >= n ? 1 : 0.28; };
    paintStatus($('#mb-net'), '<svg viewBox="0 0 20 14" aria-hidden="true"><path d="M10 13.2L7.6 10.4a3.6 3.6 0 0 1 4.8 0z" fill="currentColor" opacity="' + o(1) + '"/>' +
      '<g fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><path d="M5.2 7.8a7 7 0 0 1 9.6 0" opacity="' + o(2) + '"/><path d="M2.2 4.6a11.4 11.4 0 0 1 15.6 0" opacity="' + o(3) + '"/>' +
      (bars ? '' : '<path d="M3.5 1.2l13 11.6" stroke="#ff453a"/>') + '</g></svg>', networkInfo());
  }
  function buildStatus() {
    paintNetwork();
    window.addEventListener('online', function () { paintNetwork(); toast('Back online', 'Your connection is working again.', 'settings'); });
    window.addEventListener('offline', function () { paintNetwork(); toast('You’re offline', 'The desktop still works. Weather and the other versions need a connection.', 'settings'); });
    if (navigator.connection && navigator.connection.addEventListener) navigator.connection.addEventListener('change', paintNetwork);
    if (!navigator.getBattery) return;
    navigator.getBattery().then(function (b) {
      battery = b; $('#mb-battery').hidden = false; paintBattery();
      ['levelchange', 'chargingchange', 'chargingtimechange', 'dischargingtimechange'].forEach(function (e) { b.addEventListener(e, paintBattery); });
    }).catch(function () { /* blocked by the browser: the icon stays hidden */ });
  }

  var MENUS = {
    battery: batteryInfo, network: networkInfo,
    system: function () { return [['About Sainjal OS', 'pane:About'], ['System Settings…', 'open:settings'], '-', ['Launchpad', 'act:launchpad'], ['Ask Sai', 'act:sai'], '-', ['Sleep', 'act:sleep'], ['Restart…', 'act:restart'], ['Shut Down…', 'act:shutdown'], '-', ['Lock Screen', 'act:lock']]; },
    File: function () { return [['New Message', 'open:mail'], ['Open Résumé', 'open:resume'], ['Download Résumé', 'act:download'], '-', ['Copy Link to This App', 'act:copyLink'], '-', ['Close Window', 'act:close']]; },
    View: function () {
      return [[root.getAttribute('data-theme') === 'dark' ? 'Use Light Appearance' : 'Use Dark Appearance', 'act:theme'], ['Next Wallpaper', 'act:wall'], '-',
        [document.fullscreenElement ? 'Exit Full Screen' : 'Enter Full Screen', 'act:fullscreen'], '-', ['Notification Centre', 'act:notifications'], ['Quick View Page', 'act:quick']];
    },
    Go: function () { return ['files', 'about', 'experience', 'projects', 'skills', 'notes', 'music'].map(function (id) { return [APPS[id].title, 'open:' + id]; }).concat(['-', ['Portfolio Versions', 'open:browser'], ['Terminal', 'open:terminal']]); },
    Window: function () {
      var list = [['Minimise', 'act:min'], ['Zoom', 'act:zoom'], ['Close', 'act:close'], '-', ['Fill', 'act:tileFill'], ['Left Half', 'act:tileLeft'], ['Right Half', 'act:tileRight'], ['Return to Previous Size', 'act:untile'], '-', ['Mission Control', 'act:mission']];
      var open = Object.keys(wins);
      if (open.length) list.push('-');
      var top = topWindow();
      open.forEach(function (id) { list.push([(top && top.dataset.app === id ? '✓ ' : '   ') + APPS[id].title, 'open:' + id]); });
      return list;
    },
    Help: function () { return [['Search…', 'act:spotlight'], ['Keyboard Shortcuts', 'pane:Keyboard'], ['Ask Sai…', 'act:sai'], ['Terminal Commands', 'open:terminal'], '-', ['Contact Sainjal', 'open:mail']]; }
  };
  var ACTIONS = {
    theme: function () { setTheme(); }, wall: function () { setWall(); }, fullscreen: toggleFullscreen,
    spotlight: function () { openSpotlight(); }, launchpad: function () { toggleLaunchpad(true); }, sai: function () { toggleSai(true); },
    restart: function () { confirmPower('restart'); }, shutdown: function () { confirmPower('shutdown'); }, sleep: sleep,
    lock: function () { closeOverlays('lock'); showLock(true); }, widgets: function () { setWidgets(local.get('os-widgets') === 'off'); }, close: function () { closeWin(topWindow()); }, min: function () { minimizeWin(topWindow()); },
    copyLink: copyLink, quick: function () { location.href = 'quick/'; }, zoom: function () { toggleZoom(topWindow()); }, mission: toggleMission, notifications: function () { toggleNC(true); },
    tileLeft: function () { tile(topWindow(), 'left'); }, tileRight: function () { tile(topWindow(), 'right'); }, tileFill: function () { tile(topWindow(), 'fill'); }, untile: function () { untile(topWindow()); },
    download: function () { var a = el('a'); a.href = DATA.resume; a.download = ''; document.body.appendChild(a); a.click(); a.remove(); }
  };
  function runCommand(cmd) {
    var i = cmd.indexOf(':'), kind = cmd.slice(0, i), arg = cmd.slice(i + 1);
    if (kind === 'open') openApp(arg);
    else if (kind === 'pane') openApp('settings', { pane: arg });
    else if (kind === 'act') ACTIONS[arg]();
  }

  var menuState = { open: null };
  function showMenu(items, x, y, owner, above) {
    var menu = $('#menu');
    menu.innerHTML = '';
    items.forEach(function (it) {
      if (it === '-') { menu.appendChild(el('hr')); return; }
      if (it.length === 1) { var info = el('div', 'menu-info'); info.textContent = it[0]; menu.appendChild(info); return; }
      var b = el('button'); b.setAttribute('role', 'menuitem'); b.textContent = it[0];
      b.addEventListener('click', function () { hideMenu(); if (typeof it[1] === 'function') it[1](); else runCommand(it[1]); });
      menu.appendChild(b);
    });
    menu.hidden = false;
    var w = menu.offsetWidth, h = menu.offsetHeight;
    menu.style.left = Math.max(6, Math.min(x, window.innerWidth - w - 6)) + 'px';
    menu.style.top = Math.max(32, Math.min(above ? y - h : y, window.innerHeight - h - 6)) + 'px';
    menuState.open = owner;
    $$('.mb-title').forEach(function (t) { t.setAttribute('aria-expanded', String(t === owner)); });
  }
  function hideMenu() {
    var back = $('#menu').contains(document.activeElement) && menuState.open;
    if (back && back.focus) back.focus();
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
      b.addEventListener('click', function (e) { e.stopPropagation(); menuState.open === b ? hideMenu() : (closeOverlays('menu'), openMenuFor(b)); if (e.detail === 0 && $('#menu button')) $('#menu button').focus(); });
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
        tog('night', prefs.nightShift, '☼', 'Night Shift') + (canFullscreen ? tog('fullscreen', !!document.fullscreenElement, '⤢', 'Full Screen') : '') +
        '<div class="cc-tile cc-wide cc-slider"><b>Display</b><label><span aria-hidden="true">☀</span><input type="range" min="0.4" max="1" step="0.02" value="' + prefs.brightness + '" data-ccs="brightness" aria-label="Brightness"></label></div>' +
        '<div class="cc-tile cc-wide cc-slider"><b>Sound</b><label><span aria-hidden="true">♪</span><input type="range" min="0" max="1" step="0.05" value="' + music.volume + '" data-ccs="volume" aria-label="Music volume"></label></div>' +
        tog('calm', prefs.calm, '≋', 'Reduce Motion') + (isMobile() ? '' : tog('dockhide', prefs.dockHide, '▭', 'Hide Dock')) +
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
    function refresh() {
      if (cc.hidden) return;
      var a = document.activeElement, key = cc.contains(a) && a.dataset.cc, wall = key && a.dataset.w, top = cc.scrollTop;
      render(); cc.scrollTop = top;
      var again = key && $('[data-cc="' + key + '"]' + (wall ? '[data-w="' + wall + '"]' : ''), cc);
      if (again) again.focus({ preventScroll: true });
    }
    on('settings', refresh); on('music', refresh);
    cc.render = render;
  }
  function toggleCC(open) {
    var cc = $('#cc');
    open = open == null ? cc.hidden : open;
    if (open) { closeOverlays('cc'); cc.render(); }
    else if (cc.contains(document.activeElement)) $('#mb-cc').focus();
    cc.hidden = !open;
    if (open) $('button', cc).focus();
    $('#mb-cc').setAttribute('aria-expanded', String(open));
  }

  /* Only one floating thing at a time: menus, Control Centre, Launchpad, Spotlight, Sai. */
  function closeOverlays(except) {
    if (except !== 'menu') hideMenu();
    if (except !== 'cc' && !$('#cc').hidden) toggleCC(false);
    if (except !== 'nc' && !$('#nc').hidden) toggleNC(false);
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
      { label: 'Quick view: everything on one page', hint: 'Page', icon: 'notes', run: ACTIONS.quick },
      { label: 'Copy link to this app', hint: 'Action', glyph: '⧉', run: copyLink },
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
  var spotBack = null;
  function openSpotlight() { spotBack = document.activeElement; closeOverlays('spotlight'); spot.hidden = false; spotIn.value = ''; filterSpot(); spotIn.focus(); }
  function closeSpotlight() { spot.hidden = true; if (spotBack && spotBack.isConnected) spotBack.focus({ preventScroll: true }); }
  function filterSpot() {
    var q = spotIn.value.trim().toLowerCase();
    spotItems = spotlightEntries().filter(function (e) { return !q || (e.label + ' ' + e.hint).toLowerCase().indexOf(q) !== -1; }).slice(0, 9);
    if (q) spotItems.push({ label: 'Ask Sai: “' + spotIn.value.trim() + '”', hint: 'Assistant', icon: 'assistant', run: function () { toggleSai(true); saiAsk(spotIn.value, false); } });
    spotSel = 0;
    spotList.innerHTML = '';
    spotItems.forEach(function (e, i) {
      var li = el('li', '', (e.icon ? icon(e.icon) : '<span class="glyph">' + e.glyph + '</span>') + '<span></span><small>' + e.hint + '</small>');
      li.children[1].textContent = e.label;
      li.setAttribute('role', 'option'); li.id = 'spot-' + i;
      li.addEventListener('click', function () { runSpot(i); });
      li.addEventListener('mousemove', function () { selectSpot(i); });
      spotList.appendChild(li);
    });
    selectSpot(0);
  }
  function selectSpot(i) { spotSel = i; spotIn.setAttribute('aria-activedescendant', 'spot-' + i); $$('li', spotList).forEach(function (li, j) { li.setAttribute('aria-selected', String(i === j)); if (i === j) li.scrollIntoView({ block: 'nearest' }); }); }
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
    var running = false;
    function animate() {
      running = music.playing; if (!running) return;
      levels(5).forEach(function (v, j) { bars.children[j].style.transform = 'scaleY(' + v.toFixed(2) + ')'; });
      requestAnimationFrame(animate);
    }
    on('music', function () { refresh(); if (!running) animate(); }); refresh();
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

  var notes = []; // this visit's notifications, newest first
  function toast(title, text, iconId, reply) { // reply: the answer to something just clicked, shown even in Do Not Disturb
    notes.unshift({ title: title, text: text, icon: iconId || 'about', at: new Date() });
    notes.length = Math.min(notes.length, 20);
    if (!$('#nc').hidden) { renderNC(); return; }
    if (prefs.dnd && !reply) return;
    var t = $('#toast');
    t.innerHTML = '<span class="toast-icon">' + icon(iconId || 'about') + '</span>' +
      '<span class="toast-body"><span class="toast-app">Sainjal OS<i>now</i></span><b class="toast-title"></b><span class="toast-text"></span></span>';
    $('.toast-title', t).textContent = title; $('.toast-text', t).textContent = text;
    t.hidden = false; t.classList.remove('out');
    t.onclick = hideToast;
    clearTimeout(toast.timer);
    toast.timer = setTimeout(hideToast, 7000);
  }
  /* Notification Centre: opens from the clock, keeps what you missed. */
  function renderNC() {
    var nc = $('#nc');
    nc.innerHTML = '<div class="nc-head"><b>Notifications</b>' + (notes.length ? '<button class="nc-clear">Clear all</button>' : '') + '</div>' +
      (notes.length ? '' : '<p class="nc-empty">No new notifications</p>') + '<ul class="nc-list"></ul><div class="widget w-cal">' + calendarHTML() + '</div>';
    notes.forEach(function (n) {
      var li = el('li', '', '<span class="toast-icon">' + icon(n.icon) + '</span><span class="toast-body"><b class="toast-title"></b><span class="toast-text"></span></span><small>' + timeStr(n.at) + '</small>');
      $('.toast-title', li).textContent = n.title; $('.toast-text', li).textContent = n.text;
      $('.nc-list', nc).appendChild(li);
    });
    var clear = $('.nc-clear', nc);
    if (clear) clear.addEventListener('click', function (e) { e.stopPropagation(); notes = []; renderNC(); });
  }
  function toggleNC(open) {
    var nc = $('#nc');
    open = open == null ? nc.hidden : open;
    if (open) { closeOverlays('nc'); toggleSai(false); hideToast(); renderNC(); }
    nc.hidden = !open;
    $('#mb-clock').setAttribute('aria-expanded', String(open));
  }

  function hideToast() {
    var t = $('#toast');
    if (t.hidden) return;
    t.classList.add('out');
    setTimeout(function () { t.hidden = true; t.classList.remove('out'); }, motionOff() ? 0 : 260);
  }

  /* Links straight to an app: #projects, #contact, or one level deeper such as #projects/cloud and
     #architecture/route-optimisation. They skip the boot and login screens. */
  var LINK_NAMES = { mail: 'contact', browser: 'versions' };
  function readLink() {
    var parts, own = Object.prototype.hasOwnProperty;
    try { parts = decodeURIComponent(location.hash.slice(1)).toLowerCase().split('/'); } catch (e) { return null; }
    var id = own.call(APPS, parts[0]) ? parts[0] : own.call(APP_WORDS, parts[0]) ? APP_WORDS[parts[0]] : null, sub = parts[1];
    if (!id) return null;
    if (id === 'projects' && sub) return { id: id, opts: { project: sub } };
    if (id === 'architecture' && ARCH.groups.some(function (g) { return g[1].indexOf(sub) !== -1; })) return { id: id, opts: { pane: archTitle(sub) } };
    return { id: id };
  }
  var linkUsed = null; // each link opens once, so a restart or unlock doesn't bring back an app that was closed
  function openLink() {
    if (location.hash === linkUsed) return false;
    linkUsed = location.hash;
    var l = readLink(); if (l) openApp(l.id, l.opts);
    return !!l;
  }
  function copyLink() {
    var w = topWindow(), id = w && w.dataset.app, sub = w && $('.win-body', w).dataset.sub;
    var url = location.href.split('#')[0] + (id ? '#' + (LINK_NAMES[id] || id) + (sub ? '/' + sub : '') : '');
    function byHand() { window.prompt('Copy this link:', url); }
    if (!navigator.clipboard) { byHand(); return; }
    navigator.clipboard.writeText(url).then(function () { toast('Link copied', url, id || 'files', true); }, byHand);
  }

  function boot(force) {
    var bootEl = $('#boot');
    if (!force && (session.get('os-booted') || readLink())) { session.set('os-booted', '1'); bootEl.remove(); welcome(false); return; }
    var ms = motionOff() ? 300 : 1600;
    bootEl.style.setProperty('--boot-ms', ms + 'ms');
    bootEl.hidden = false; bootEl.classList.remove('run'); void bootEl.offsetWidth; bootEl.classList.add('run');
    setTimeout(function () { bootEl.hidden = true; showLock(); }, ms + 150);
  }
  var canFullscreen = !!root.requestFullscreen;
  var stopUnlock = function () {};
  function showLock(resume) { // resume: the desktop is as the visitor left it
    var lock = $('#lock'), fs = $('#lock-fs');
    stopUnlock(); $('#desktop').inert = true;
    lock.hidden = false; lock.classList.remove('leaving', 'sleeping');
    fs.checked = local.get('os-fs') === 'on';
    $('#lock-fs-row').hidden = !canFullscreen;
    $('#lock-enter').focus();
    function enter(e) {
      if (lock.classList.contains('sleeping')) { e.preventDefault(); lock.classList.remove('sleeping'); $('#lock-enter').focus(); return; }
      if (e.type === 'keydown' && e.key !== 'Enter' && e.key !== ' ') return;
      if (e.type === 'click' && e.target.closest('.lock-actions, .lock-fs, .lock-quick')) return;
      if (e.type === 'keydown' && e.target.closest && e.target.closest('.lock-actions, .lock-fs, .lock-quick')) return;
      stopUnlock(); $('#desktop').inert = false;
      session.set('os-booted', '1');
      if (fs.checked && canFullscreen && !document.fullscreenElement) root.requestFullscreen().catch(function () { /* refused: stay windowed */ });
      lock.classList.add('leaving');
      setTimeout(function () { lock.hidden = true; if (!resume) welcome(true); else if (!openLink() && topWindow()) takeFocus(topWindow()); }, motionOff() ? 0 : 330);
    }
    stopUnlock = function () { document.removeEventListener('keydown', enter); lock.removeEventListener('click', enter); };
    document.addEventListener('keydown', enter); lock.addEventListener('click', enter);
  }
  function welcome(first) {
    var reopen = (session.get('os-reopen') || '').split(',').filter(function (id) { return APPS[id]; });
    session.del('os-reopen');
    reopen.forEach(function (id) { openApp(id); });
    if (!openLink() && !reopen.length && !isMobile() && !topWindow()) openApp('about');
    if (first) toast('Welcome aboard 👋', isMobile() ? 'Tap an app to open it, or ask Sai anything.' : 'Open apps from the dock, press Ctrl K to search, or ask Sai anything.', 'assistant');
  }
  function powerDown(reopen) {
    closeOverlays();
    pauseMusic();
    stopUnlock();
    if (!reopen || Object.keys(wins).length) session.set('os-reopen', reopen ? Object.keys(wins).join(',') : ''); // starting up after Shut Down must not wipe the list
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
    function wake() { document.removeEventListener('keydown', wake); s.remove(); showLock(true); }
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
    $('.w-cal', w).innerHTML = calendarHTML(); tickWidgetClock(); setInterval(tickWidgetClock, 1000);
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
  function calendarHTML() {
    var now = new Date(), y = now.getFullYear(), mo = now.getMonth(), first = new Date(y, mo, 1).getDay(), days = new Date(y, mo + 1, 0).getDate();
    var html = '<b class="w-month">' + now.toLocaleDateString(undefined, { month: 'long' }).toUpperCase() + '</b><div class="w-grid">';
    ['S', 'M', 'T', 'W', 'T', 'F', 'S'].forEach(function (d) { html += '<span class="dow">' + d + '</span>'; });
    for (var i = 0; i < first; i++) html += '<span></span>';
    for (var d = 1; d <= days; d++) html += '<span' + (d === now.getDate() ? ' class="today"' : '') + '>' + d + '</span>';
    return html + '</div>';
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
    paintAccent(settings.accent);
    root.setAttribute('data-wall', settings.wall);
    applyTheme(); applyPrefs();
    var fx = el('div', 'screen-fx'); fx.setAttribute('aria-hidden', 'true'); document.body.appendChild(fx);
    var zone = el('div', 'dock-zone'); zone.setAttribute('aria-hidden', 'true'); $('#desktop').insertBefore(zone, dockEl);
    lightQuery.addEventListener('change', function () { if (settings.theme === 'auto') applyTheme(); });

    buildDock(); fitDock(); buildIcons(); buildLaunchpad(); buildMenus(); buildControlCentre(); buildSai(); buildNotch(); buildStatus();
    $('#mb-search-icon').innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg>';
    $('#mb-sai').innerHTML = '<span class="mini-orb"></span>';
    tickClock(); setInterval(tickClock, 15000);
    window.addEventListener('resize', function () { fitDock(); refitWindows(); });
    document.addEventListener('click', function (e) {
      if (!mission) return;
      e.stopPropagation(); e.preventDefault(); endMission(e.target.closest('.win'));
    }, true);

    document.addEventListener('click', function (e) {
      var opener = e.target.closest('[data-open]');
      if (opener) { openApp(opener.dataset.open); return; }
      if (!e.target.closest('#menu, .mb-title')) hideMenu();
      var inside = function (ids) { return e.composedPath().some(function (n) { return ids.indexOf(n.id) !== -1; }); }; // the clicked button may have been redrawn already
      if (!inside(['cc', 'mb-cc']) && !$('#cc').hidden) toggleCC(false);
      if (!inside(['nc', 'mb-clock']) && !$('#nc').hidden) toggleNC(false);
    });
    $('#mb-cc').addEventListener('click', function () { toggleCC(); });
    $('#mb-clock').addEventListener('click', function () { toggleNC(); });
    $('#mb-search').addEventListener('click', openSpotlight);
    $('#mb-sai').addEventListener('click', function () { toggleSai(); });
    $('#mb-fs').addEventListener('click', toggleFullscreen);
    document.addEventListener('fullscreenchange', function () { syncFullscreenButton(); emit('settings'); }); syncFullscreenButton();
    $('#lock-fs').addEventListener('change', function (e) { local.set('os-fs', e.target.checked ? 'on' : 'off'); });
    $$('[data-power]').forEach(function (b) {
      b.addEventListener('click', function (e) {
        var lock = $('#lock');
        if (b.dataset.power === 'sleep') { e.stopPropagation(); b.blur(); lock.classList.add('sleeping'); }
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
      if (!$('#lock').hidden || !$('#off').hidden || $('#sleep') || ($('#boot') && !$('#boot').hidden)) return;
      if ($('#power')) { if (e.key === 'Escape') $('#power').remove(); return; }
      var typing = /INPUT|TEXTAREA/.test(document.activeElement.tagName);
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); spot.hidden ? openSpotlight() : closeSpotlight(); }
      else if (e.key === '/' && !typing && spot.hidden) { e.preventDefault(); openSpotlight(); }
      else if (e.key === 'F3' || (e.ctrlKey && e.key === 'ArrowUp')) { e.preventDefault(); toggleMission(); }
      else if (e.key === 'F4') { e.preventDefault(); toggleLaunchpad(); }
      else if (e.altKey && e.code === 'KeyW') { e.preventDefault(); closeWin(topWindow()); }
      else if (e.altKey && e.code === 'KeyM') { e.preventDefault(); minimizeWin(topWindow()); }
      else if (e.key === 'Escape') {
        if (mission) endMission();
        else if (quick) closeQuickLook();
        else if (!spot.hidden) closeSpotlight();
        else if (!$('#menu').hidden) hideMenu();
        else if (!$('#nc').hidden) toggleNC(false);
        else if (!$('#cc').hidden) toggleCC(false);
        else if (!$('#launchpad').hidden) toggleLaunchpad(false);
        else if (!sai.el.hidden) toggleSai(false);
      }
    });

    window.addEventListener('hashchange', function () { if ($('#lock').hidden && $('#off').hidden) openLink(); });
    window.__osReady = true;
    boot(false);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
