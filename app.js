/**
 * APP.JS — IONELA POPA
 * Tile-grid home, one page per section, bilingual rendering, theme.
 */
(function () {
  const L = window.SITE_LOCALES;
  if (!L) return;

  let lang = "en";
  let qIndex = 0;
  let qTimer = null;
  const VIEWS = ["home", "research", "questions", "art", "mentorship", "cv", "contact"];
  const ALIASES = { science: "research", roots: "mentorship", outreach: "mentorship" };

  const $ = (id) => document.getElementById(id);
  const T = () => L[lang] || L.en;
  const setText = (id, v) => {
    const el = $(id);
    if (el && v != null) el.textContent = v;
  };
  const setHTML = (id, v) => {
    const el = $(id);
    if (el && v != null) el.innerHTML = v;
  };

  const ICONS = {
    email:
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 4H4C2.9 4 2.01 4.9 2.01 6L2 18C2 19.1 2.9 20 4 20H20C21.1 20 22 19.1 22 18V6C22 4.9 21.1 4 20 4ZM20 8L12 13L4 8V6L12 11L20 6V8Z"/></svg>',
    linkedin:
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5C4.14 3.5 3.25 4.39 3.25 5.5C3.25 6.6 4.14 7.5 5.25 7.5C6.35 7.5 7.25 6.6 7.25 5.5C7.25 4.39 6.35 3.5 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.16 8.22C14.37 8.22 13.48 9.2 13.02 9.93V8.5H9.65C9.7 9.48 9.65 19.5 9.65 19.5H13.02V13.36C13.02 13.02 13.05 12.69 13.15 12.45C13.42 11.78 14.03 11.09 15.07 11.09C16.41 11.09 17.06 12.11 17.06 13.61V19.5H20.44V13.02Z"/></svg>',
    scholar:
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3L1 9L12 15L21 10.09V17H23V9L12 3ZM5 13.18V17.18L12 21L19 17.18V13.18L12 17L5 13.18Z"/></svg>',
    instagram:
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7.8 2H16.2C19.4 2 22 4.6 22 7.8V16.2C22 19.4 19.4 22 16.2 22H7.8C4.6 22 2 19.4 2 16.2V7.8C2 4.6 4.6 2 7.8 2ZM7.6 4C5.61 4 4 5.61 4 7.6V16.4C4 18.39 5.61 20 7.6 20H16.4C18.39 20 20 18.39 20 16.4V7.6C20 5.61 18.39 4 16.4 4H7.6ZM17.25 5.5C17.94 5.5 18.5 6.06 18.5 6.75C18.5 7.44 17.94 8 17.25 8C16.56 8 16 7.44 16 6.75C16 6.06 16.56 5.5 17.25 5.5ZM12 7C14.76 7 17 9.24 17 12C17 14.76 14.76 17 12 17C9.24 17 7 14.76 7 12C7 9.24 9.24 7 12 7ZM12 9C10.34 9 9 10.34 9 12C9 13.66 10.34 15 12 15C13.66 15 15 13.66 15 12C15 10.34 13.66 9 12 9Z"/></svg>',
  };

  // Crisp inline SVG country flags (renders cleanly on Windows, macOS, and mobile)
  const FLAGS = {
    md: '<svg class="flag-icon" viewBox="0 0 18 12" aria-hidden="true"><rect width="6" height="12" fill="#0046AE"/><rect x="6" width="6" height="12" fill="#FFD200"/><rect x="12" width="6" height="12" fill="#CC092F"/><path d="M9 3.6L10.3 5.2L9.8 7.8L9 8.4L8.2 7.8L7.7 5.2Z" fill="#8B5A2B"/><rect x="8.45" y="5.1" width="1.1" height="1.8" fill="#CC092F"/></svg>',
    ba: '<svg class="flag-icon" viewBox="0 0 18 12" aria-hidden="true"><rect width="18" height="12" fill="#002395"/><polygon points="5.2,0 14.4,0 14.4,12" fill="#FECB00"/><g fill="#FFFFFF"><circle cx="4.3" cy="1.4" r="0.65"/><circle cx="6.1" cy="3.6" r="0.65"/><circle cx="7.9" cy="5.8" r="0.65"/><circle cx="9.7" cy="8.0" r="0.65"/><circle cx="11.5" cy="10.2" r="0.65"/></g></svg>',
    ch: '<svg class="flag-icon flag-icon--sq" viewBox="0 0 12 12" aria-hidden="true"><rect width="12" height="12" fill="#D52B1E"/><rect x="4.8" y="2.2" width="2.4" height="7.6" fill="#FFFFFF"/><rect x="2.2" y="4.8" width="7.6" height="2.4" fill="#FFFFFF"/></svg>',
    be: '<svg class="flag-icon" viewBox="0 0 18 12" aria-hidden="true"><rect width="6" height="12" fill="#151515"/><rect x="6" width="6" height="12" fill="#FDDA24"/><rect x="12" width="6" height="12" fill="#EF3340"/></svg>',
    us: '<svg class="flag-icon" viewBox="0 0 18 12" aria-hidden="true"><rect width="18" height="12" fill="#FFFFFF"/><g fill="#B22234"><rect y="0" width="18" height="1.1"/><rect y="2.2" width="18" height="1.1"/><rect y="4.4" width="18" height="1.1"/><rect y="6.6" width="18" height="1.1"/><rect y="8.8" width="18" height="1.1"/><rect y="11" width="18" height="1.0"/></g><rect width="7.6" height="6.6" fill="#3C3B6E"/><g fill="#FFFFFF"><circle cx="1.6" cy="1.5" r="0.45"/><circle cx="3.8" cy="1.5" r="0.45"/><circle cx="6.0" cy="1.5" r="0.45"/><circle cx="2.7" cy="3.3" r="0.45"/><circle cx="4.9" cy="3.3" r="0.45"/><circle cx="1.6" cy="5.1" r="0.45"/><circle cx="3.8" cy="5.1" r="0.45"/><circle cx="6.0" cy="5.1" r="0.45"/></g></svg>',
  };

  const PIN_ICON =
    '<svg class="pin-icon" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 14.2S3 9.7 3 6.2a5 5 0 1 1 10 0c0 3.5-5 8-5 8Z"/><circle cx="8" cy="6.2" r="1.6"/></svg>';

  function cardsHTML(items) {
    return items
      .map(
        (it) => `
        <article class="card">
          <div class="card-top"><span class="card-year">${it.year}</span><span class="card-cat">${it.category}</span></div>
          <h2 class="card-title">${it.title}</h2>
          <p class="card-text">${it.summary}</p>
        </article>`
      )
      .join("");
  }

  function socialsHTML(list) {
    return list
      .map(
        (s) =>
          `<a class="social-link" href="${s.href}" target="_blank" rel="noopener noreferrer" aria-label="${s.name}" title="${s.name}">${ICONS[s.icon] || ""}</a>`
      )
      .join("");
  }

  function updateThemeButton() {
    const C = T();
    const dark = document.documentElement.getAttribute("data-theme") === "dark";
    const label = dark ? C.ui.themeToLight : C.ui.themeToDark;
    $("theme-toggle").setAttribute("aria-label", label);
    $("theme-toggle").title = label;
  }

  /* ---------- Rotating question on the home tile ---------- */
  function showQuestion(i, animate) {
    const items = T().questions.items;
    qIndex = ((i % items.length) + items.length) % items.length;
    const el = $("t-questions-text");
    const apply = () => {
      el.textContent = items[qIndex].question;
      el.classList.remove("is-fading");
      document.querySelectorAll("#t-questions-dots span").forEach((d, k) => d.classList.toggle("is-active", k === qIndex));
    };
    if (!animate) return apply();
    el.classList.add("is-fading");
    setTimeout(apply, 380);
  }

  function startQuestionCycle() {
    clearInterval(qTimer);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    qTimer = setInterval(() => {
      if (!$("view-home").hidden) showQuestion(qIndex + 1, true);
    }, 4200);
  }

  /* ---------- Local clock (College Station) ---------- */
  function tickClock() {
    try {
      const time = new Intl.DateTimeFormat(lang === "ro" ? "ro-RO" : "en-US", {
        timeZone: "America/Chicago",
        hour: "2-digit",
        minute: "2-digit",
      }).format(new Date());
      setText("t-clock", time);
    } catch (_) {}
  }

  /* ---------- Simplified single-axis chronological arrow with official PNG logos ---------- */
  function renderTimeline(C) {
    const items = C.institutions;

    // Airy, non-crowded chronological positions (Study on one clean level above, Research on one clean level below)
    const layout = [
      { side: "top", x: 10, span: [6, 17] },     // UWC Mostar (2018–20)
      { side: "top", x: 35, span: [23, 47] },    // St. Olaf College (2020–24)
      { side: "bottom", x: 39, span: [36, 42] }, // University of Rochester (2023 — overlapping St. Olaf!)
      { side: "top", x: 60, span: [56, 64] },    // KU Leuven (2025)
      { side: "bottom", x: 67, span: [65, 71] }, // Fermilab (2025)
      { side: "bottom", x: 82, span: [70, 84] }, // Northwestern (2025–26)
      { side: "top", x: 92, span: [88, 96] },    // Texas A&M (2026–)
    ];

    let spans = "";
    let callouts = "";

    items.forEach((item, k) => {
      const cfg = layout[k] || { side: item.type === "research" ? "bottom" : "top", x: 50, span: [48, 52] };
      const isCurrent = item.end == null;
      const x1 = cfg.span[0];
      const w = Math.max(cfg.span[1] - cfg.span[0], 2);

      spans += `<span class="ax-span ax-span--${item.type}${isCurrent ? " is-current" : ""}" style="left:${x1}%;width:${w}%"></span>`;

      callouts += `
        <div class="ax-node ax-node--${cfg.side} ax-node--${item.type}${isCurrent ? " is-current" : ""}" style="left:${cfg.x}%" title="${item.name} — ${item.meta}">
          <span class="ax-dot"></span>
          <span class="ax-stem"></span>
          <span class="ax-label">
            ${item.logo ? `<img class="ax-logo${item.seal ? " ax-logo--seal" : ""}" src="${item.logo}" alt="${item.name}" loading="lazy" decoding="async" />` : `<span class="ax-name">${item.name}</span>`}
            <span class="ax-meta">${item.meta}</span>
          </span>
        </div>`;
    });

    $("journey").innerHTML = `
      <div class="ax-legend">
        <span class="ax-key ax-key--study">${C.ui.timelineStudy}</span>
        <span class="ax-key ax-key--research">${C.ui.timelineResearch}</span>
      </div>
      <div class="ax-scroll">
        <div class="ax">
          <div class="ax-line" aria-hidden="true"></div>
          ${spans}
          ${callouts}
        </div>
      </div>`;
  }

  function render() {
    const C = T();
    document.documentElement.lang = C.lang;
    document.title = C.pageTitle;

    document.querySelectorAll("[data-nav-label]").forEach((el) => {
      const v = C.ui.nav[el.dataset.navLabel];
      if (v) el.textContent = v;
    });
    document.querySelectorAll("[data-ui]").forEach((el) => {
      const v = C.ui[el.dataset.ui];
      if (v) el.textContent = v;
    });
    document.querySelectorAll("[data-lang]").forEach((b) => {
      const on = b.dataset.lang === C.lang;
      b.classList.toggle("is-active", on);
      b.setAttribute("aria-pressed", String(on));
    });

    // Home tiles
    const tl = C.tiles;
    setText("hero-eyebrow", C.hero.eyebrow);
    setText("hero-name-1", C.hero.first);
    setText("hero-name-2", C.hero.last);
    setText("hero-tagline", C.hero.tagline);
    setText("hero-intro", C.hero.intro);
    $("portrait-img").alt = C.hero.portraitAlt;
    setText("portrait-chip", tl.photoCaption);

    setText("t-research-label", tl.research.label);
    setText("t-research-title", tl.research.title);
    $("t-research-topics").innerHTML = tl.research.topics.map((t) => `<li class="chip">${t}</li>`).join("");

    setText("t-questions-label", tl.questions.label);
    $("t-questions-dots").innerHTML = C.questions.items.map(() => "<span></span>").join("");
    showQuestion(qIndex, false);

    setText("t-art-label", tl.art.label);
    setText("t-art-title", tl.art.title);
    setText("t-mentor-label", tl.mentorship.label);
    setText("t-mentor-title", tl.mentorship.title);

    setText("t-cv-label", tl.cv.label);
    $("t-cv-list").innerHTML = C.institutions
      .slice()
      .reverse()
      .slice(0, 4)
      .map((i) => `<li>${i.name}</li>`)
      .join("");

    setText("t-contact-label", tl.contact.label);
    setHTML("t-clock-label", `${PIN_ICON}<span>${tl.contact.timeLabel} · ${tl.location}</span>`);
    setText("t-contact-email", C.contact.email);
    tickClock();

    // Research
    setText("research-kicker", C.research.kicker);
    setHTML("research-title", C.research.heading);
    setText("research-intro", C.research.intro);
    $("research-list").innerHTML = C.research.groups
      .map((g) => `<div class="block"><p class="label">${g.title}</p><div class="card-grid">${cardsHTML(g.items)}</div></div>`)
      .join("");
    if (C.research.publications) {
      const pub = C.research.publications;
      const body = pub.items && pub.items.length
        ? `<div class="card-grid">${cardsHTML(pub.items)}</div>`
        : `<div class="pub-placeholder"><p>${pub.emptyNote}</p></div>`;
      $("research-publications").innerHTML = `<p class="label">${pub.title}</p>${body}`;
    }
    setText("journey-title", C.research.journeyTitle);
    renderTimeline(C);

    // Questions
    setText("questions-kicker", C.questions.kicker);
    setHTML("questions-title", C.questions.heading);
    setText("questions-intro", C.questions.intro);
    $("q-grid").innerHTML = C.questions.items
      .map(
        (q, i) => `
        <article class="q-card">
          <div class="card-top"><span class="card-year">${String(i + 1).padStart(2, "0")}</span><span class="card-cat">${q.tag}</span></div>
          <h2 class="q-question">${q.question}</h2>
          <p class="card-text">${q.short}</p>
        </article>`
      )
      .join("");

    // Art
    setText("art-kicker", C.art.kicker);
    setHTML("art-title", C.art.heading);
    setText("art-text", C.art.text);
    $("art-gallery").innerHTML = C.art.items
      .map(
        (it, i) => `
        <figure class="g-card g-card--${i}">
          <div class="g-media">
            <img src="${it.image}" alt="${it.alt}" loading="lazy" decoding="async" style="object-position:${it.focus}" />
          </div>
          <figcaption class="g-body">
            <span class="label">${it.duration}</span>
            <h2 class="g-title">${it.title}</h2>
            <p class="g-line">${it.line}</p>
          </figcaption>
        </figure>`
      )
      .join("");

    // Mentorship & Teaching (academic Institution -> Role -> Courses/Activities ledger)
    const M = C.mentorship;
    setHTML("mentor-title", M.heading);
    $("mentor-route").innerHTML = M.countries
      .map((c) => `<li class="chip chip--country">${FLAGS[c.code] || ""}<span>${c.name}</span></li>`)
      .join("");
    setText("mentor-teaching-title", M.teachingTitle);
    setText("mentor-teaching-body", M.teachingParagraph);
    $("mentor-img").alt = M.alt;
    setText("mentor-badge", M.badge);

    setText("mentor-courses-title", M.coursesTitle);
    $("mentor-courses").innerHTML = M.teachingGroups
      .map(
        (g) => `
        <div class="ledger-group">
          <h3 class="ledger-inst">${g.institution}</h3>
          <p class="ledger-role">${g.role}</p>
          <ul class="ledger-courses">
            ${g.courses
              .map(
                (c) => `<li><span class="ledger-course-title">${c.title}</span> <span class="ledger-term">(${c.term})</span></li>`
              )
              .join("")}
          </ul>
        </div>`
      )
      .join("");

    if (M.evaluations) {
      const ev = M.evaluations;
      $("mentor-eval").innerHTML = ev.href
        ? `<a class="eval-link" href="${ev.href}" target="_blank" rel="noopener noreferrer"><span>${ev.label}</span><span aria-hidden="true">↗</span></a>`
        : `<div class="eval-placeholder"><span class="eval-label">${ev.label}</span><span class="eval-status">${ev.status}</span></div>`;
    }

    setText("mentor-activities-title", M.activitiesTitle);
    $("mentor-activities").innerHTML = M.activities
      .map(
        (a) => `
        <div class="ledger-group">
          <h3 class="ledger-inst">${a.institution}</h3>
          <p class="ledger-role"><span>${a.role}</span> <span class="ledger-term">(${a.period})</span></p>
          <p class="ledger-summary">${a.summary}</p>
        </div>`
      )
      .join("");

    // CV
    setText("cv-kicker", C.cv.kicker);
    setHTML("cv-title", C.cv.heading);
    setText("cv-download", C.cv.downloadLabel);
    $("cv-download").href = C.cv.downloadHref;
    $("cv-sections").innerHTML = C.cv.sections
      .map(
        (sec) => `
        <section class="cv-block">
          <p class="label">${sec.title}</p>
          <ul class="cv-list">
            ${sec.entries
              .map(
                (e) => `
              <li class="${e.logo ? "cv-has-logo" : ""}">
                <span class="cv-period">${e.period}</span>
                <span class="cv-main"><span class="cv-role">${e.role}</span>${e.place ? `<span class="cv-place">${e.place}</span>` : ""}</span>
                ${e.logo ? `<span class="cv-logo"><img src="${e.logo}" alt="${e.place || e.role} logo" loading="lazy" decoding="async" /></span>` : ""}
              </li>`
              )
              .join("")}
          </ul>
        </section>`
      )
      .join("");

    // Contact
    setText("contact-kicker", C.contact.kicker);
    setHTML("contact-title", C.contact.heading);
    setText("contact-text", C.contact.text);
    $("contact-email").textContent = C.contact.email;
    $("contact-email").href = `mailto:${C.contact.email}`;
    $("contact-secondary").textContent = C.contact.secondaryEmail;
    $("contact-secondary").href = `mailto:${C.contact.secondaryEmail}`;
    setHTML("contact-affiliation", `${PIN_ICON}<span>${C.contact.affiliation}</span>`);
    $("contact-socials").innerHTML = socialsHTML(C.socials);

    // Footer
    $("social-bar").innerHTML = socialsHTML(C.socials);
    setText("footer-note", C.ui.footerNote);

    updateThemeButton();
  }

  /* ---------- Routing ---------- */
  function closeMenu() {
    $("mobile-overlay").classList.remove("is-open");
    $("mobile-overlay").setAttribute("aria-hidden", "true");
    $("menu-toggle").classList.remove("is-open");
    $("menu-toggle").setAttribute("aria-expanded", "false");
    document.body.style.overflow = "";
  }

  function navigate(raw) {
    const target = VIEWS.includes(raw) ? raw : ALIASES[raw] || "home";
    closeMenu();
    document.querySelectorAll(".view").forEach((v) => {
      v.hidden = v.dataset.view !== target;
    });
    document.querySelectorAll(".nav-link, .mobile-nav-link").forEach((a) => {
      a.classList.toggle("is-active", a.dataset.nav === target);
    });
    document.body.dataset.view = target;
    window.scrollTo({ top: 0, behavior: "instant" });
    if (target === "questions" && window.bhMeshResize) {
      requestAnimationFrame(window.bhMeshResize);
    }
    return target;
  }

  /* ---------- Setup ---------- */
  function setupLanguage() {
    let saved = null;
    try {
      saved = localStorage.getItem("spacetime-lang");
    } catch (_) {}
    const browser = (navigator.language || "en").toLowerCase();
    lang = saved && L[saved] ? saved : browser.startsWith("ro") ? "ro" : "en";
    render();
    document.querySelectorAll("[data-lang]").forEach((b) => {
      b.addEventListener("click", () => {
        if (!L[b.dataset.lang] || b.dataset.lang === lang) return;
        lang = b.dataset.lang;
        render();
        try {
          localStorage.setItem("spacetime-lang", lang);
        } catch (_) {}
      });
    });
  }

  function setupTheme() {
    const root = document.documentElement;
    const apply = (theme) => {
      root.setAttribute("data-theme", theme);
      updateThemeButton();
      try {
        localStorage.setItem("ip-theme-v2", theme);
      } catch (_) {}
    };
    let saved = "light";
    try {
      saved = localStorage.getItem("ip-theme-v2") || "light";
    } catch (_) {}
    apply(saved);
    $("theme-toggle").addEventListener("click", () => apply(root.getAttribute("data-theme") === "dark" ? "light" : "dark"));
  }

  function setupControls() {
    document.addEventListener("click", (e) => {
      const a = e.target.closest("[data-nav]");
      if (!a) return;
      e.preventDefault();
      const t = navigate(a.dataset.nav);
      history.pushState(null, "", `#${t}`);
    });

    window.addEventListener("popstate", () => navigate((location.hash || "#home").slice(1)));

    $("menu-toggle").addEventListener("click", () => {
      const overlay = $("mobile-overlay");
      const open = !overlay.classList.contains("is-open");
      overlay.classList.toggle("is-open", open);
      overlay.setAttribute("aria-hidden", String(!open));
      $("menu-toggle").classList.toggle("is-open", open);
      $("menu-toggle").setAttribute("aria-expanded", String(open));
      document.body.style.overflow = open ? "hidden" : "";
    });

    const header = $("site-header");
    const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 10);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  /* ---------- 3D Wireframe Mesh Black Hole (Questions page) ---------- */
  function setupBlackHoleMesh() {
    const canvas = $("bh-mesh-canvas");
    const frame = $("mesh-frame");
    if (!canvas || !frame) return;
    const ctx = canvas.getContext("2d");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let width = 0;
    let height = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let t = 0;
    let last = performance.now();
    const tilt = { pitch: 0.62, tPitch: 0.62, yaw: 0, tYaw: 0 };

    function resize() {
      const r = frame.getBoundingClientRect();
      if (!r.width || !r.height) return;
      width = r.width;
      height = r.height;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
    }
    window.bhMeshResize = resize;
    window.addEventListener("resize", resize);
    if ("ResizeObserver" in window) new ResizeObserver(resize).observe(frame);

    frame.addEventListener("pointermove", (e) => {
      const r = frame.getBoundingClientRect();
      const nx = (e.clientX - r.left) / r.width - 0.5;
      const ny = (e.clientY - r.top) / r.height - 0.5;
      tilt.tPitch = 0.62 + ny * 0.32;
      tilt.tYaw = nx * 0.45;
    });
    frame.addEventListener("pointerleave", () => {
      tilt.tPitch = 0.62;
      tilt.tYaw = 0;
    });

    function project(x, y, z, scale) {
      // Yaw around vertical Z axis, then pitch around X axis
      const cy = Math.cos(tilt.yaw);
      const sy = Math.sin(tilt.yaw);
      const x1 = x * cy - y * sy;
      const y1 = x * sy + y * cy;

      const cp = Math.cos(tilt.pitch);
      const sp = Math.sin(tilt.pitch);
      const y2 = y1 * cp - z * sp;
      const z2 = y1 * sp + z * cp;

      const cam = 4.4;
      const persp = cam / (cam + y2 * 0.52);
      return {
        sx: width * 0.5 + x1 * scale * persp,
        sy: height * 0.44 - z2 * scale * persp,
        depth: y2,
      };
    }

    // Flamm's paraboloid gravitational funnel height
    function funnelZ(u) {
      // u in [0, 1]: 0 at event horizon throat, 1 at flat outer edge
      return -1.08 * Math.pow(1 - Math.sqrt(u), 1.45) + 0.16;
    }

    function render() {
      if (!width || !height) return;
      const dark = document.documentElement.getAttribute("data-theme") === "dark";
      const ink = dark ? "242,239,233" : "19,18,21";
      const accent = dark ? "224,138,149" : "138,36,50";

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      const scale = Math.min(width, height) * 0.47;
      const rMin = 0.34;
      const rMax = 1.62;
      const rot = t * 0.14;
      const breathe = Math.sin(t * 0.7) * 0.025;

      // Soft central void glow inside the throat
      const throatC = project(0, 0, funnelZ(0) - 0.08, scale);
      const voidR = scale * 0.44;
      const vg = ctx.createRadialGradient(throatC.sx, throatC.sy, voidR * 0.08, throatC.sx, throatC.sy, voidR);
      vg.addColorStop(0, dark ? "rgba(0,0,0,0.75)" : "rgba(19,18,21,0.14)");
      vg.addColorStop(0.55, `rgba(${accent},${dark ? 0.12 : 0.06})`);
      vg.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = vg;
      ctx.beginPath();
      ctx.arc(throatC.sx, throatC.sy, voidR, 0, Math.PI * 2);
      ctx.fill();

      // 1. Radial meridian curves plunging smoothly into the horizon
      const radials = 28;
      const rSteps = 26;
      for (let j = 0; j < radials; j++) {
        const baseA = (j / radials) * Math.PI * 2 + rot;
        let prev = null;
        for (let s = 0; s <= rSteps; s++) {
          const u = s / rSteps;
          const r = rMin + Math.pow(u, 1.15) * (rMax - rMin);
          const swirl = (1 - u) * (1 - u) * 0.42;
          const a = baseA + swirl;
          const z = funnelZ(u) + breathe * (1 - u);
          const pt = project(Math.cos(a) * r, Math.sin(a) * r, z, scale);

          if (prev) {
            const dFactor = Math.max(0.18, Math.min(1, 0.62 - pt.depth * 0.24));
            const edgeFade = u > 0.82 ? 1 - (u - 0.82) / 0.18 : 1;
            const alpha = (0.12 + (1 - u) * 0.3) * dFactor * edgeFade;
            ctx.strokeStyle =
              u < 0.16
                ? `rgba(${accent},${Math.min(0.85, alpha * 1.65).toFixed(3)})`
                : `rgba(${ink},${alpha.toFixed(3)})`;
            ctx.lineWidth = u < 0.18 ? 0.9 : 0.65;
            ctx.beginPath();
            ctx.moveTo(prev.sx, prev.sy);
            ctx.lineTo(pt.sx, pt.sy);
            ctx.stroke();
          }
          prev = pt;
        }
      }

      // 2. Concentric latitude mesh rings (outer flat sheet -> event horizon throat)
      const rings = 13;
      const segs = 72;
      for (let i = 0; i < rings; i++) {
        const u = i / (rings - 1);
        const r = rMin + Math.pow(u, 1.15) * (rMax - rMin);
        const z = funnelZ(u) + breathe * (1 - u);
        const isHorizon = i === 0;
        let prev = null;

        for (let s = 0; s <= segs; s++) {
          const a = (s / segs) * Math.PI * 2 + rot;
          const pt = project(Math.cos(a) * r, Math.sin(a) * r, z, scale);
          if (prev) {
            const dFactor = Math.max(0.22, Math.min(1, 0.66 - pt.depth * 0.26));
            const edgeFade = u > 0.85 ? 1 - (u - 0.85) / 0.18 : 1;
            if (isHorizon) {
              ctx.strokeStyle = `rgba(${accent},${(0.88 * dFactor).toFixed(3)})`;
              ctx.lineWidth = 1.45;
            } else {
              const alpha = (0.14 + (1 - u) * 0.28) * dFactor * edgeFade;
              ctx.strokeStyle = `rgba(${ink},${alpha.toFixed(3)})`;
              ctx.lineWidth = 0.65;
            }
            ctx.beginPath();
            ctx.moveTo(prev.sx, prev.sy);
            ctx.lineTo(pt.sx, pt.sy);
            ctx.stroke();
          }
          prev = pt;
        }
      }

      // 3. Three gentle orbiting points along the curved spacetime mesh
      const orbits = [
        { u: 0.08, speed: 0.9, phase: 0.4 },
        { u: 0.24, speed: 0.55, phase: 2.5 },
        { u: 0.5, speed: 0.34, phase: 4.7 },
      ];
      for (let k = 0; k < orbits.length; k++) {
        const o = orbits[k];
        const r = rMin + Math.pow(o.u, 1.15) * (rMax - rMin);
        const a = o.phase + t * o.speed + rot;
        const pt = project(Math.cos(a) * r, Math.sin(a) * r, funnelZ(o.u) + breathe * (1 - o.u), scale);
        ctx.fillStyle = `rgba(${accent},0.9)`;
        ctx.beginPath();
        ctx.arc(pt.sx, pt.sy, 2.2, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    function loop(now) {
      const dt = Math.max(0, Math.min((now - last) / 1000, 0.05));
      last = now;
      if (!reduced) t += dt;
      tilt.pitch += (tilt.tPitch - tilt.pitch) * 0.07;
      tilt.yaw += (tilt.tYaw - tilt.yaw) * 0.07;

      const qView = $("view-questions");
      if (qView && !qView.hidden) {
        if (!width) resize();
        render();
      }
      requestAnimationFrame(loop);
    }

    resize();
    requestAnimationFrame(loop);
  }

  document.addEventListener("DOMContentLoaded", () => {
    setupLanguage();
    setupTheme();
    setupControls();
    setupBlackHoleMesh();
    navigate((location.hash || "#home").slice(1));
    startQuestionCycle();
    setInterval(tickClock, 30000);
    setTimeout(() => document.body.classList.add("intro-done"), 1600);
  });
})();
