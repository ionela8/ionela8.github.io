/**
 * SITE CONTENT — IONELA POPA (EN / RO)
 * Portfolio structure: Home (index) → Research · Questions · Art · Mentorship · CV · Contact
 */

const INSTITUTIONS_EN = [
  { name: "UWC Mostar", meta: "Mostar · 2018–20", logo: "assets/logos/uwc.png", start: 2018.67, end: 2020.42, type: "study", lane: 0 },
  { name: "St. Olaf College", meta: "Minnesota · 2020–24", logo: "assets/logos/stolaf.png", start: 2020.67, end: 2024.42, type: "study", lane: 0 },
  { name: "University of Rochester", meta: "New York · 2023", logo: "assets/logos/rochester.png", seal: true, start: 2023.37, end: 2023.67, type: "research", lane: 1 },
  { name: "KU Leuven", meta: "Belgium · 2025", logo: "assets/logos/kuleuven.png", start: 2025.0, end: 2025.5, type: "study", lane: 2 },
  { name: "Fermilab", meta: "Illinois · 2025", logo: "assets/logos/fermilab.png", start: 2025.67, end: 2025.95, type: "research", lane: 1 },
  { name: "Northwestern University", meta: "Illinois · 2025–26", logo: "assets/logos/northwestern.png", start: 2025.67, end: 2026.25, type: "research", lane: 3, align: "end" },
  { name: "Texas A&M University", meta: "Texas · 2026–", logo: "assets/logos/tamu.png", seal: true, start: 2026.6, end: null, type: "study", lane: 0, align: "end" },
];

const INSTITUTIONS_RO = [
  { name: "UWC Mostar", meta: "Mostar · 2018–20", logo: "assets/logos/uwc.png", start: 2018.67, end: 2020.42, type: "study", lane: 0 },
  { name: "St. Olaf College", meta: "Minnesota · 2020–24", logo: "assets/logos/stolaf.png", start: 2020.67, end: 2024.42, type: "study", lane: 0 },
  { name: "University of Rochester", meta: "New York · 2023", logo: "assets/logos/rochester.png", seal: true, start: 2023.37, end: 2023.67, type: "research", lane: 1 },
  { name: "KU Leuven", meta: "Belgia · 2025", logo: "assets/logos/kuleuven.png", start: 2025.0, end: 2025.5, type: "study", lane: 2 },
  { name: "Fermilab", meta: "Illinois · 2025", logo: "assets/logos/fermilab.png", start: 2025.67, end: 2025.95, type: "research", lane: 1 },
  { name: "Northwestern University", meta: "Illinois · 2025–26", logo: "assets/logos/northwestern.png", start: 2025.67, end: 2026.25, type: "research", lane: 3, align: "end" },
  { name: "Texas A&M University", meta: "Texas · 2026–", logo: "assets/logos/tamu.png", seal: true, start: 2026.6, end: null, type: "study", lane: 0, align: "end" },
];

const SOCIALS = [
  { name: "Email", href: "mailto:ionela@tamu.edu", icon: "email" },
  { name: "LinkedIn", href: "https://www.linkedin.com/in/popajoan", icon: "linkedin" },
  { name: "Google Scholar", href: "https://scholar.google.com", icon: "scholar" },
  { name: "Instagram", href: "https://instagram.com", icon: "instagram" },
];

window.SITE_LOCALES = {
  /* ======================================================================
     ENGLISH
     ====================================================================== */
  en: {
    lang: "en",
    pageTitle: "Ionela Popa · Physics, Texas A&M University",
    ui: {
      nav: {
        research: "Research",
        questions: "Questions",
        art: "Art",
        mentorship: "Mentorship",
        cv: "CV",
        contact: "Contact",
      },
      themeToDark: "Switch to dark mode",
      themeToLight: "Switch to light mode",
      videoPause: "Pause",
      videoPlay: "Play",
      back: "← Home",
      timelineStudy: "Study",
      timelineResearch: "Research",
      now: "Now",
      explore: "Explore",
      footerNote: "Ionela Popa · Department of Physics, Texas A&M University",
    },

    hero: {
      eyebrow: "PhD student · Department of Physics, Texas A&M",
      first: "Ionela",
      last: "Popa",
      tagline: "Theoretical physics: quantum field theory and gravity.",
      portraitAlt: "Ionela Popa at CERN",
      intro:
        "I'm a first-year PhD student in physics at Texas A&M, focusing on theoretical physics. Before that, I studied at St. Olaf College and KU Leuven and did research at Fermilab and Northwestern. Outside physics, I play guitar and mentor students in science.",
    },

    tiles: {
      location: "College Station, TX",
      photoCaption: "CERN · Geneva",
      research: { label: "Research", title: "Theoretical physics", topics: ["Quantum field theory", "Gravity", "Symmetry"] },
      questions: { label: "Questions I think about" },
      art: { label: "Music & theater", title: "Guitar · Stage" },
      mentorship: { label: "Mentorship", title: "Teaching students in science" },
      cv: { label: "CV", title: "Education & experience" },
      contact: { label: "Contact", timeLabel: "Local time" },
    },

    cards: [
      {
        target: "research",
        title: "Research",
        line: "Theory, plus earlier lab work.",
        media: { type: "topics", items: ["Quantum field theory", "Gravity", "Symmetry"] },
      },
      {
        target: "questions",
        title: "Questions",
        line: "Open problems I like thinking about.",
        media: { type: "diagram", motif: "emergence" },
      },
      {
        target: "art",
        title: "Music & theater",
        line: "Classical guitar and stage acting.",
        media: { type: "image", src: "assets/art-guitar.jpg", alt: "Ionela playing guitar", focus: "50% 78%" },
      },
      {
        target: "mentorship",
        title: "Mentorship",
        line: "Teaching and mentoring students in science.",
        media: { type: "image", src: "assets/moldova-crop.jpg", alt: "Ionela with the flag of Moldova", focus: "50% 30%" },
      },
      {
        target: "cv",
        title: "CV",
        line: "Education, research, honors, skills.",
        media: { type: "list" },
      },
    ],

    research: {
      kicker: "Research",
      heading: "Research",
      intro:
        "I'm working in theoretical physics, with interests in quantum field theory and gravity. My earlier research was mostly computational and experimental.",
      videoAlt: "Ionela writing on a blackboard",
      journeyTitle: "Timeline",
      publications: {
        title: "Publications",
        emptyNote: "Preprints and manuscripts in preparation. Links to arXiv and published work will appear here.",
        items: [],
      },
      groups: [
        {
          title: "Theory",
          items: [
            {
              year: "2025",
              category: "KU Leuven",
              title: "Graduate coursework in theoretical physics",
              summary: "Quantum field theory, gauge theories and the Standard Model, renormalization, and symmetry breaking.",
            },
            {
              year: "2022–24",
              category: "St. Olaf College",
              title: "Theoretical models in biophysics and acoustics",
              summary: "Analyzed the triplet–singlet hypothesis of magnetoreception in zebra finches, and built a Lagrangian coupled-oscillator model of the Ormia ear.",
            },
          ],
        },
        {
          title: "Earlier research · computational & experimental",
          items: [
            {
              year: "2025",
              category: "Fermilab · SQMS Center",
              title: "Circuit-QED simulation of a lithium niobate–RF cavity system",
              summary: "Modeled a hybrid lithium niobate–cavity system for quantum transduction.",
            },
            {
              year: "2025–26",
              category: "Northwestern University",
              title: "Cryogenic 3ω thermal transport and Kondo physics in lithium niobate",
              summary: "Microfabrication and low-temperature thermal measurements using the 3ω method.",
            },
            {
              year: "2023",
              category: "University of Rochester",
              title: "Atomic Layer Deposition for superconducting qubits",
              summary: "Integrated and automated an ALD system in MATLAB for qubit fabrication.",
            },
            {
              year: "2022–24",
              category: "St. Olaf College",
              title: "A low-cost 1.42 GHz hydrogen-line radio telescope",
              summary: "Built with a small team as a teaching resource for students.",
            },
          ],
        },
      ],
    },
    institutions: INSTITUTIONS_EN,

    questions: {
      kicker: "Questions",
      heading: "Questions",
      intro: "The open questions I find most interesting.",
      items: [
        {
          tag: "Emergent spacetime",
          motif: "emergence",
          question: "Is spacetime fundamental?",
          short: "To be, or not to be. In theoretical physics, the question is what it means for spacetime itself to be. Holographic dualities suggest geometry can emerge from entanglement in a quantum system without gravity.",
        },
        {
          tag: "Black holes",
          motif: "horizon",
          question: "Is information lost in black hole evaporation?",
          short: "To be, or not to be. At an event horizon, physics asks whether information ever truly ceases to be, offering a sharp test of how gravity and quantum mechanics fit together.",
        },
        {
          tag: "Time",
          motif: "time",
          question: "Why does time have a direction?",
          short: "To be, or to become. Microscopic laws are nearly time-symmetric, yet entropy increases. The asymmetry seems to trace back to a low-entropy early universe.",
        },
        {
          tag: "Symmetry",
          motif: "symmetry",
          question: "What links superconductors and the Higgs mechanism?",
          short: "To be symmetric, or to break symmetry. Spontaneous symmetry breaking connects condensed matter and particle physics in a surprisingly direct way.",
        },
        {
          tag: "Access",
          motif: "humanity",
          question: "Who gets to do physics?",
          short: "To be in the room, or not to be. Access to science still depends too much on where you grow up and on gender. That is why I mentor.",
        },
      ],
    },

    art: {
      kicker: "Art",
      heading: "Music &amp; theater",
      text: "To be, or not to be. Theater asks what it means to exist inside a world; physics asks how a world comes to be at all.",
      items: [
        {
          image: "assets/guitar-crop.jpg",
          focus: "45% 50%",
          duration: "UWC & St. Olaf · 5 years",
          title: "Guitar",
          line: "During my time at UWC and St. Olaf, I practiced guitar for five years. Playing gave me a direct way to approach sound and its relationship with nature, and a different perspective on physical vibrations.",
          alt: "Ionela playing classical guitar in an open field",
        },
        {
          image: "assets/art-theater.jpg",
          focus: "50% 35%",
          duration: "IB Theater · UWC Mostar",
          title: "Theater",
          line: "Studying theater in the IB taught me that each play is its own world, governed by its own internal logic, much like a physical theory.",
          alt: "Ionela performing on stage under a spotlight",
        },
      ],
    },

    mentorship: {
      kicker: "Teaching & mentorship",
      heading: "Teaching &amp; mentorship",
      countries: [
        { code: "md", name: "Moldova" },
        { code: "ba", name: "Bosnia & Herzegovina" },
        { code: "ch", name: "Switzerland" },
        { code: "be", name: "Belgium" },
        { code: "us", name: "United States" },
      ],
      teachingTitle: "Teaching & global mentorship",
      teachingParagraph:
        "Teaching is one of the things I love most, and as I continue gaining experience as a scientist, I intend to be a mentor for students in science. My current focus is mentoring girls from Afghanistan through the HAQ Foundation, and in the future I hope to expand this into a global mentorship network across the world to give back the UWC values of peace, curiosity, and equal opportunity through education.",
      image: "assets/moldova-crop.jpg",
      alt: "Ionela holding the flag of Moldova",
      badge: "Moldova",
      coursesTitle: "Teaching",
      evaluations: {
        label: "Student teaching evaluations",
        status: "Link coming soon",
        href: "",
      },
      teachingGroups: [
        {
          institution: "Texas A&M University",
          role: "Graduate Teaching Assistant · Department of Physics",
          courses: [
            { title: "Classical Mechanics (Lagrangian & Hamiltonian), Grader under Dr. Abanov", term: "Spring 2027" },
            { title: "PHYS 206 Newtonian Mechanics, recitation sections (4 sections, ~25 students each)", term: "Fall 2026" },
          ],
        },
        {
          institution: "St. Olaf College",
          role: "Astronomy & Mathematics Teaching Assistant",
          courses: [
            { title: "Astronomy observation sessions", term: "Feb 2023 – May 2024" },
            { title: "Calculus reviews & quantitative problem-solving office hours", term: "Feb 2023 – May 2024" },
          ],
        },
        {
          institution: "Breakthrough Miami Program",
          role: "Physics Teaching Fellow",
          courses: [
            { title: "Inquiry-Based Physics (curriculum design & instruction)", term: "Summer 2022" },
            { title: "Interactive Newtonian Mechanics", term: "Summer 2021" },
          ],
        },
      ],
      activitiesTitle: "Mentoring & outreach",
      activities: [
        {
          institution: "HAQ Foundation",
          role: "Mathematics & Physics Mentor",
          period: "Aug 2026 – Present",
          summary: "Mentoring girls from Afghanistan in mathematics and physics while formal schooling for girls is restricted.",
        },
        {
          institution: "St. Olaf College · TEAM-UP & SWiPE",
          role: "Student Organizer & Mentor",
          period: "2020 – 2024",
          summary: "Organized an alumni career panel and community events supporting women and underrepresented students in physics.",
        },
        {
          institution: "United World College in Mostar",
          role: "Academic Peer Mentor",
          period: "2019 – 2020",
          summary: "Mentored 15 first-year IB students in biology and physics alongside academic and cultural guidance.",
        },
        {
          institution: "Pestalozzi Children's Foundation",
          role: "Community Workshop Facilitator",
          period: "2017",
          summary: "Facilitated an intercultural and gender-equity workshop for 50 students in Floresti, Moldova following an exchange in Trogen, Switzerland.",
        },
      ],
    },

    cv: {
      kicker: "CV",
      heading: "Curriculum vitae",
      downloadLabel: "Request PDF",
      downloadHref: "mailto:ionela@tamu.edu?subject=CV%20Request",
      sections: [
        {
          title: "Education",
          entries: [
            { period: "2026 –", role: "PhD in Physics", place: "Texas A&M University", logo: "assets/logos/tamu.png" },
            { period: "2025", role: "Graduate coursework, theoretical physics", place: "KU Leuven", logo: "assets/logos/kuleuven.png" },
            { period: "2024", role: "BA in Physics with Distinction", place: "St. Olaf College", logo: "assets/logos/stolaf.png" },
            { period: "2020", role: "IB Bilingual Diploma", place: "UWC Mostar", logo: "assets/logos/uwc.png" },
          ],
        },
        {
          title: "Research",
          entries: [
            { period: "2025 – 26", role: "Quantum Computing Scholar", place: "Northwestern University", logo: "assets/logos/northwestern.png" },
            { period: "2025", role: "Intern, SQMS Center", place: "Fermilab", logo: "assets/logos/fermilab.png" },
            { period: "2023", role: "Quantum Computing Researcher", place: "University of Rochester", logo: "assets/logos/rochester.png" },
            { period: "2022 – 24", role: "Undergraduate Researcher", place: "St. Olaf College", logo: "assets/logos/stolaf.png" },
          ],
        },
        {
          title: "Honors",
          entries: [
            { period: "2025", role: "Best Poster Award", place: "Fermilab Quantum Universe Symposium", logo: "assets/logos/fermilab.png" },
            { period: "2025", role: "Global Quantum Leap Program", place: "Fermilab & Northwestern", logo: "assets/logos/northwestern.png" },
            { period: "2020 – 24", role: "UWC scholarship", place: "St. Olaf College", logo: "assets/logos/uwc.png" },
            { period: "2023", role: "Steen Research Fellowship", place: "St. Olaf College", logo: "assets/logos/stolaf.png" },
            { period: "2023", role: "Johnson & Johnson Innovation Award", place: "St. Olaf College", logo: "assets/logos/stolaf.png" },
          ],
        },
        {
          title: "Skills",
          entries: [
            { period: "Theory", role: "QFT, gauge theories, renormalization group, Kondo physics", place: "" },
            { period: "Lab", role: "Cleanroom, photolithography, thin films, cryogenics", place: "" },
            { period: "Tools", role: "Python / QuTiP, MATLAB, ANSYS", place: "" },
            { period: "Languages", role: "Romanian (native), Russian, English", place: "" },
          ],
        },
      ],
    },

    contact: {
      kicker: "Contact",
      heading: "Contact",
      text: "For research, mentorship, or collaboration.",
      email: "ionela@tamu.edu",
      secondaryEmail: "ipopa.research@gmail.com",
      affiliation: "Department of Physics · Texas A&M University · College Station, TX",
    },

    socials: SOCIALS,
  },

  /* ======================================================================
     ROMÂNĂ
     ====================================================================== */
  ro: {
    lang: "ro",
    pageTitle: "Ionela Popa · Fizică, Texas A&M University",
    ui: {
      nav: {
        research: "Cercetare",
        questions: "Întrebări",
        art: "Artă",
        mentorship: "Mentorat",
        cv: "CV",
        contact: "Contact",
      },
      themeToDark: "Mod întunecat",
      themeToLight: "Mod luminos",
      videoPause: "Pauză",
      videoPlay: "Redă",
      back: "← Acasă",
      timelineStudy: "Studii",
      timelineResearch: "Cercetare",
      now: "Acum",
      explore: "Explorează",
      footerNote: "Ionela Popa · Departamentul de Fizică, Texas A&M University",
    },

    hero: {
      eyebrow: "Doctorandă · Departamentul de Fizică, Texas A&M",
      first: "Ionela",
      last: "Popa",
      tagline: "Fizică teoretică: teoria cuantică a câmpurilor și gravitație.",
      portraitAlt: "Ionela Popa la CERN",
      intro:
        "Sunt doctorandă în anul întâi la Departamentul de Fizică al Texas A&M, cu accent pe fizica teoretică. Înainte am studiat la St. Olaf College și KU Leuven și am făcut cercetare la Fermilab și Northwestern. În afara fizicii cânt la chitară și fac mentorat pentru elevi și studenți în științe.",
    },

    tiles: {
      location: "College Station, TX",
      photoCaption: "CERN · Geneva",
      research: { label: "Cercetare", title: "Fizică teoretică", topics: ["Teoria cuantică a câmpurilor", "Gravitație", "Simetrie"] },
      questions: { label: "Întrebări la care chibzuiesc" },
      art: { label: "Muzică & teatru", title: "Chitară · Scenă" },
      mentorship: { label: "Mentorat", title: "Predare și mentorat în știință" },
      cv: { label: "CV", title: "Educație & experiență" },
      contact: { label: "Contact", timeLabel: "Ora locală" },
    },

    cards: [
      {
        target: "research",
        title: "Cercetare",
        line: "Teorie și experiență de laborator.",
        media: { type: "topics", items: ["Teoria cuantică a câmpurilor", "Gravitație", "Simetrie"] },
      },
      {
        target: "questions",
        title: "Întrebări",
        line: "Probleme deschise la care îmi place să mă gândesc.",
        media: { type: "diagram", motif: "emergence" },
      },
      {
        target: "art",
        title: "Muzică & teatru",
        line: "Chitară clasică și actorie.",
        media: { type: "image", src: "assets/art-guitar.jpg", alt: "Ionela cântând la chitară", focus: "50% 78%" },
      },
      {
        target: "mentorship",
        title: "Mentorat",
        line: "Predare și mentorat pentru elevi și studenți în știință.",
        media: { type: "image", src: "assets/moldova-crop.jpg", alt: "Ionela cu drapelul Moldovei", focus: "50% 30%" },
      },
      {
        target: "cv",
        title: "CV",
        line: "Educație, cercetare, distincții, competențe.",
        media: { type: "list" },
      },
    ],

    research: {
      kicker: "Cercetare",
      heading: "Cercetare",
      intro:
        "Lucrez în fizică teoretică, cu interes pentru teoria cuantică a câmpurilor și gravitație. Cercetarea mea anterioară a fost în mare parte computațională și experimentală.",
      videoAlt: "Ionela scriind pe tablă",
      journeyTitle: "Cronologie",
      publications: {
        title: "Publicații",
        emptyNote: "Preprinturi și articole în pregătire. Linkurile către arXiv și lucrările publicate vor fi adăugate aici.",
        items: [],
      },
      groups: [
        {
          title: "Teorie",
          items: [
            {
              year: "2025",
              category: "KU Leuven",
              title: "Cursuri postuniversitare în fizică teoretică",
              summary: "Teoria cuantică a câmpurilor, teorii de etalonare și Modelul Standard, renormalizare și ruperea simetriei.",
            },
            {
              year: "2022–24",
              category: "St. Olaf College",
              title: "Modele teoretice în biofizică și acustică",
              summary: "Am analizat ipoteza triplet–singlet a magnetorecepției la cintezele zebră și am construit un model Lagrangian de oscilatori cuplați pentru urechea insectei Ormia.",
            },
          ],
        },
        {
          title: "Cercetare anterioară · computațională și experimentală",
          items: [
            {
              year: "2025",
              category: "Fermilab · Centrul SQMS",
              title: "Simulare circuit-QED a unui sistem niobat de litiu – cavitate RF",
              summary: "Modelarea unui sistem hibrid pentru transducție cuantică.",
            },
            {
              year: "2025–26",
              category: "Northwestern University",
              title: "Transport termic criogenic 3ω și fizică Kondo în niobat de litiu",
              summary: "Microfabricare și măsurători termice la temperaturi joase prin metoda 3ω.",
            },
            {
              year: "2023",
              category: "University of Rochester",
              title: "Depunere de straturi atomice pentru qubiți supraconductori",
              summary: "Integrarea și automatizarea unui sistem ALD în MATLAB pentru fabricarea qubiților.",
            },
            {
              year: "2022–24",
              category: "St. Olaf College",
              title: "Un radiotelescop accesibil de 1,42 GHz pentru linia hidrogenului",
              summary: "Construit într-o echipă mică, ca resursă didactică pentru studenți.",
            },
          ],
        },
      ],
    },
    institutions: INSTITUTIONS_RO,

    questions: {
      kicker: "Întrebări",
      heading: "Întrebări",
      intro: "Întrebările deschise care mă interesează cel mai mult.",
      items: [
        {
          tag: "Spațiu-timp emergent",
          motif: "emergence",
          question: "Este spațiu-timpul fundamental?",
          short: "A fi sau a nu fi. În fizica teoretică, întrebarea este ce înseamnă ca spațiu-timpul însuși să existe. Dualitățile holografice sugerează că geometria poate emerge din corelațiile cuantice ale unui sistem fără gravitație.",
        },
        {
          tag: "Găuri negre",
          motif: "horizon",
          question: "Se pierde informația în evaporarea găurilor negre?",
          short: "A fi sau a nu fi. La orizontul unei găuri negre, fizica întreabă dacă informația încetează vreodată să existe, oferind un test clar al felului în care gravitația și mecanica cuantică se potrivesc.",
        },
        {
          tag: "Timp",
          motif: "time",
          question: "De ce are timpul o direcție?",
          short: "A fi sau a deveni. Legile microscopice sunt aproape simetrice în timp, totuși entropia crește. Asimetria pare să provină dintr-un univers timpuriu cu entropie scăzută.",
        },
        {
          tag: "Simetrie",
          motif: "symmetry",
          question: "Ce leagă supraconductorii de mecanismul Higgs?",
          short: "A păstra simetria sau a o rupe. Ruperea spontană a simetriei leagă fizica materiei condensate de fizica particulelor într-un mod surprinzător de direct.",
        },
        {
          tag: "Acces",
          motif: "humanity",
          question: "Cine ajunge să facă fizică?",
          short: "A fi în sală sau a lipsi. Accesul la știință depinde încă prea mult de locul în care crești și de gen. De aceea fac mentorat.",
        },
      ],
    },

    art: {
      kicker: "Artă",
      heading: "Muzică &amp; teatru",
      text: "A fi sau a nu fi. Teatrul întreabă ce înseamnă să exiști într-o lume; fizica întreabă cum ajunge o lume să existe.",
      items: [
        {
          image: "assets/guitar-crop.jpg",
          focus: "45% 50%",
          duration: "UWC & St. Olaf · 5 ani",
          title: "Chitară",
          line: "În perioada de la UWC și St. Olaf am studiat chitara timp de cinci ani. Cântatul mi-a oferit o cale directă de a înțelege sunetul și legătura lui cu natura, precum și o perspectivă diferită asupra vibrațiilor fizice.",
          alt: "Ionela cântând la chitară clasică pe un câmp",
        },
        {
          image: "assets/art-theater.jpg",
          focus: "50% 35%",
          duration: "Teatru IB · UWC Mostar",
          title: "Teatru",
          line: "Studiind teatrul în programul IB, am învățat că fiecare piesă este propria sa lume, guvernată de o logică internă proprie, într-un mod asemănător teoriilor fizice.",
          alt: "Ionela pe scenă, în lumina reflectorului",
        },
      ],
    },

    mentorship: {
      kicker: "Predare & mentorat",
      heading: "Predare &amp; mentorat",
      countries: [
        { code: "md", name: "Moldova" },
        { code: "ba", name: "Bosnia și Herțegovina" },
        { code: "ch", name: "Elveția" },
        { code: "be", name: "Belgia" },
        { code: "us", name: "Statele Unite" },
      ],
      teachingTitle: "Predare & mentorat global",
      teachingParagraph:
        "Predarea este unul dintre lucrurile pe care le iubesc cel mai mult, iar pe măsură ce acumulez experiență ca cercetătoare, îmi doresc să fiu mentor pentru elevii și studenții pasionați de știință. În prezent, efortul meu principal este mentoratul fetelor din Afganistan prin Fundația HAQ, iar în viitor îmi doresc să extind această rețea de mentorat în întreaga lume, pentru a da mai departe valorile UWC ale păcii, curiozității și șanselor egale prin educație.",
      image: "assets/moldova-crop.jpg",
      alt: "Ionela ținând drapelul Republicii Moldova",
      badge: "Moldova",
      coursesTitle: "Predare",
      evaluations: {
        label: "Evaluări și feedback de la studenți",
        status: "Link în curând",
        href: "",
      },
      teachingGroups: [
        {
          institution: "Texas A&M University",
          role: "Asistentă universitară · Departamentul de Fizică",
          courses: [
            { title: "Mecanică Clasică (Lagrangiană și Hamiltoniană), evaluatoare sub îndrumarea Dr. Abanov", term: "Primăvara 2027" },
            { title: "PHYS 206 Mecanică Newtoniană, seminarii (4 grupe, ~25 de studenți fiecare)", term: "Toamna 2026" },
          ],
        },
        {
          institution: "St. Olaf College",
          role: "Asistentă universitară de Astronomie & Matematică",
          courses: [
            { title: "Sesiuni de observații astronomice", term: "Feb 2023 – Mai 2024" },
            { title: "Seminarii de calcul diferențial & consultații", term: "Feb 2023 – Mai 2024" },
          ],
        },
        {
          institution: "Breakthrough Miami Program",
          role: "Profesoară de Fizică (Teaching Fellow)",
          courses: [
            { title: "Fizică prin investigație (proiectare curriculară și predare)", term: "Vara 2022" },
            { title: "Mecanică Newtoniană interactivă", term: "Vara 2021" },
          ],
        },
      ],
      activitiesTitle: "Mentorat & implicare",
      activities: [
        {
          institution: "Fundația HAQ",
          role: "Mentor de Matematică & Fizică",
          period: "Aug 2026 – Prezent",
          summary: "Mentorat în matematică și fizică pentru fete din Afganistan, într-un context în care accesul lor la școală este restricționat.",
        },
        {
          institution: "St. Olaf College · TEAM-UP & SWiPE",
          role: "Organizatoare & Mentor",
          period: "2020 – 2024",
          summary: "Am organizat un panel cu absolvenți și evenimente comunitare pentru femei și studenți subreprezentați în fizică.",
        },
        {
          institution: "United World College Mostar",
          role: "Mentor academic",
          period: "2019 – 2020",
          summary: "Am mentorat 15 eleve în primul an de program IB la biologie și fizică, alături de sprijin academic și intercultural.",
        },
        {
          institution: "Fundația Pestalozzi",
          role: "Facilitatoare de atelier",
          period: "2017",
          summary: "Am facilitat un atelier intercultural și de echitate de gen pentru 50 de elevi în Florești, Moldova, după un schimb de studiu în Trogen, Elveția.",
        },
      ],
    },

    cv: {
      kicker: "CV",
      heading: "Curriculum vitae",
      downloadLabel: "Solicită PDF",
      downloadHref: "mailto:ionela@tamu.edu?subject=Solicitare%20CV",
      sections: [
        {
          title: "Educație",
          entries: [
            { period: "2026 –", role: "Doctorat în fizică", place: "Texas A&M University", logo: "assets/logos/tamu.png" },
            { period: "2025", role: "Cursuri postuniversitare, fizică teoretică", place: "KU Leuven", logo: "assets/logos/kuleuven.png" },
            { period: "2024", role: "Licență în fizică cu distincție", place: "St. Olaf College", logo: "assets/logos/stolaf.png" },
            { period: "2020", role: "Diplomă bilingvă IB", place: "UWC Mostar", logo: "assets/logos/uwc.png" },
          ],
        },
        {
          title: "Cercetare",
          entries: [
            { period: "2025 – 26", role: "Quantum Computing Scholar", place: "Northwestern University", logo: "assets/logos/northwestern.png" },
            { period: "2025", role: "Stagiară, Centrul SQMS", place: "Fermilab", logo: "assets/logos/fermilab.png" },
            { period: "2023", role: "Cercetătoare în calcul cuantic", place: "University of Rochester", logo: "assets/logos/rochester.png" },
            { period: "2022 – 24", role: "Cercetătoare în fizică", place: "St. Olaf College", logo: "assets/logos/stolaf.png" },
          ],
        },
        {
          title: "Distincții",
          entries: [
            { period: "2025", role: "Premiul pentru cel mai bun poster", place: "Fermilab Quantum Universe Symposium", logo: "assets/logos/fermilab.png" },
            { period: "2025", role: "Global Quantum Leap Program", place: "Fermilab & Northwestern", logo: "assets/logos/northwestern.png" },
            { period: "2020 – 24", role: "Bursă UWC", place: "St. Olaf College", logo: "assets/logos/uwc.png" },
            { period: "2023", role: "Bursa de cercetare Steen", place: "St. Olaf College", logo: "assets/logos/stolaf.png" },
            { period: "2023", role: "Johnson & Johnson Innovation Award", place: "St. Olaf College", logo: "assets/logos/stolaf.png" },
          ],
        },
        {
          title: "Competențe",
          entries: [
            { period: "Teorie", role: "QFT, teorii de etalonare, grupul de renormalizare, fizică Kondo", place: "" },
            { period: "Laborator", role: "Cameră curată, fotolitografie, filme subțiri, criogenie", place: "" },
            { period: "Instrumente", role: "Python / QuTiP, MATLAB, ANSYS", place: "" },
            { period: "Limbi", role: "Română (nativă), rusă, engleză", place: "" },
          ],
        },
      ],
    },

    contact: {
      kicker: "Contact",
      heading: "Contact",
      text: "Pentru cercetare, mentorat sau colaborare.",
      email: "ionela@tamu.edu",
      secondaryEmail: "ipopa.research@gmail.com",
      affiliation: "Departamentul de Fizică · Texas A&M University · College Station, TX",
    },

    socials: SOCIALS,
  },
};
