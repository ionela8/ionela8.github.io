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

  /* ---------- Chronological axis ---------- */
  function renderTimeline(C) {
    const items = C.institutions;
    const min = 2018;
    const max = 2027.25;
    const now = new Date();
    const nowY = Math.min(max, now.getFullYear() + now.getMonth() / 12);
    const pct = (y) => ((y - min) / (max - min)) * 100;
    const lanes = Math.max(...items.map((i) => i.lane)) + 1;

    const bars = items
      .map((i, k) => {
        const end = i.end == null ? nowY : i.end;
        const width = Math.max(pct(end) - pct(i.start), 0.9);
        const cls = ["tl-item", `tl-item--${i.type}`, i.align === "end" ? "tl-item--end" : "", i.end == null ? "is-current" : ""].join(" ");
        return `<div class="${cls}" style="left:${pct(i.start)}%;width:${width}%;top:${i.lane * 62}px;--d:${k * 0.07}s">
          <span class="tl-bar"></span>
          <span class="tl-label"><span class="tl-name">${i.name}</span><span class="tl-meta">${i.meta}</span></span>
        </div>`;
      })
      .join("");

    let ticks = "";
    for (let y = min; y <= 2027; y++) ticks += `<span class="tl-tick" style="left:${pct(y)}%"><span>${y}</span></span>`;

    $("journey").innerHTML = `
      <div class="tl-legend">
        <span class="tl-key tl-key--study">${C.ui.timelineStudy}</span>
        <span class="tl-key tl-key--research">${C.ui.timelineResearch}</span>
      </div>
      <div class="tl-scroll">
        <div class="tl">
          <div class="tl-lanes" style="height:${lanes * 62 + 6}px">
            ${bars}
            <span class="tl-now" style="left:${pct(nowY)}%"><span>${C.ui.now}</span></span>
          </div>
          <div class="tl-axis">${ticks}</div>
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
    setText("t-clock-label", `${tl.contact.timeLabel} · ${tl.location}`);
    setText("t-contact-email", C.contact.email);
    tickClock();

    // Research
    setText("research-kicker", C.research.kicker);
    setHTML("research-title", C.research.heading);
    setText("research-intro", C.research.intro);
    $("research-list").innerHTML = C.research.groups
      .map((g) => `<div class="block"><p class="label">${g.title}</p><div class="card-grid">${cardsHTML(g.items)}</div></div>`)
      .join("");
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
        <figure class="g-tile g-tile--${i}">
          <img src="${it.image}" alt="${it.alt}" loading="lazy" decoding="async" style="object-position:${it.focus}" />
          <figcaption class="photo-caption">
            <span class="label label--light">${it.duration}</span>
            <span class="tile-title tile-title--light">${it.title}</span>
            <span class="photo-line">${it.line}</span>
          </figcaption>
        </figure>`
      )
      .join("");

    // Mentorship
    const M = C.mentorship;
    setText("mentor-kicker", M.kicker);
    setHTML("mentor-title", M.heading);
    setText("mentor-lead", M.lead);
    $("mentor-route").innerHTML = M.countries.map((c) => `<li class="chip">${c}</li>`).join("");
    setText("mentor-teaching-title", M.teachingTitle);
    setText("mentor-teaching-body", M.teachingParagraph);
    $("mentor-img").alt = M.alt;
    setText("mentor-badge", M.badge);
    setText("mentor-history-title", M.historyTitle);
    $("mentor-list").innerHTML = cardsHTML(M.items);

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
              <li>
                <span class="cv-period">${e.period}</span>
                <span class="cv-main"><span class="cv-role">${e.role}</span>${e.place ? `<span class="cv-place">${e.place}</span>` : ""}</span>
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
    setText("contact-affiliation", C.contact.affiliation);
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

  document.addEventListener("DOMContentLoaded", () => {
    setupLanguage();
    setupTheme();
    setupControls();
    navigate((location.hash || "#home").slice(1));
    startQuestionCycle();
    setInterval(tickClock, 30000);
    setTimeout(() => document.body.classList.add("intro-done"), 1600);
  });
})();
