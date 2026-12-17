export const portfolioConfig = {
  personal: {
    name: "EUAN SMITH",
    displayName: "Euan Smith",
    title: "BSc Cybersecurity & Digital Forensics · Technological University Dublin",
    tagline: "I build counter-disinformation tools at EDMO Ireland and created RadicalMap, an open-source tool for mapping extremist-content networks.",
    profileSummary: "Euan Smith is a Dublin-based researcher and software developer at EDMO Ireland, the Irish hub of the European Digital Media Observatory at Dublin City University. He built a dataset of 25,300+ articles for an investigation into foreign information manipulation and interference, and published RadicalMap, an open-source tool for mapping extremist-content networks. He was selected for the Council of Europe’s Youth Facing Disinformation programme and studies digital forensics and cybersecurity at TU Dublin.",
    // Single source of truth for the role strings used across <title>, the
    // hero, the meta description, and the Person structured data.
    roles: {
      jobTitle: "Researcher & Software Developer",
      h1Descriptor:
        "Euan Smith — counter-disinformation researcher and software developer at EDMO Ireland, creator of RadicalMap",
      metaDescription:
        "Euan Smith is a researcher and software developer at EDMO Ireland, creator of RadicalMap, and a cybersecurity and digital forensics student at TU Dublin.",
      ogDescription:
        "Euan Smith builds counter-disinformation tools at EDMO Ireland. He published RadicalMap and was selected for the Council of Europe’s Youth Facing Disinformation programme.",
    },
    avatar: "/profile.jpg",
    linkedin: "https://www.linkedin.com/in/euansmith2/",
    tryhackme: "https://tryhackme.com/p/EuanSmithTUD",
    credly: "https://www.credly.com/users/euansmith",
    github: "https://github.com/EuanSmith2",
    orcid: "https://orcid.org/0009-0002-3699-9357",
    wikidata: "https://www.wikidata.org/wiki/Q141223826",
    edmoAuthor: "https://edmohub.ie/index.php/author/euan-smith/",
    gravatar: "https://gravatar.com/euansmith2",
    connectively: "https://www.connectively.us/p/euan-smith",
    emailEncoded: "YnVzaW5lc3MuZXVhbkBob3RtYWlsLmNvbQ==", // btoa("business.euan@hotmail.com")
    cv: "/cv",
  },

  rotatingTitles: [
    { text: "Researcher & Software Developer",  funny: false },
    { text: "Interdisciplinary Polymath",       funny: false },
    { text: "Counter-Disinformation Researcher", funny: false },
    { text: "Wannabe Mr. Robot",                funny: true  },
    { text: "Digital Forensics Student",        funny: false },
    { text: "EU Changemaker (Team Ireland)",    funny: false },
    { text: "D&D Nerd (Gimbo the Wizard)",      funny: true  },
    { text: "Uploading GitHub Repos",           funny: false },
    { text: "Strasbourg-Bound This November",   funny: true  },
    { text: "Building Weird AI Things",         funny: false },
    { text: "Sometimes Breaking Things",        funny: true  },
    { text: "Publishing Websites",              funny: false },
  ],

  about: {
    // Single source for the About copy. About.tsx renders these as paragraphs and
    // markdown-mirror.ts joins them for the AI-facing mirror — keep it that way so
    // the human page and the crawler page can never drift apart again.
    narrative: [
      "I'm an interdisciplinary polymath: a researcher and software developer who studies cybersecurity at Technological University Dublin. A lot of my work sits where security meets European politics. For EDMO Ireland I built the data analysis for a foreign interference investigation and a weekly fact-check pipeline. I'm on Ireland's team in the EU-funded ChangingTIDE programme in Brussels, and the Council of Europe selected me for its youth disinformation initiative in Strasbourg. Outside that, I build automation tools that turn a profit and run a home lab that mirrors production environments.",
      "I'm drawn to complex systems, how they fail, how they can be exploited, and how to make them resilient. I follow threads others overlook, sit with problems until patterns emerge, and rarely accept \u201Cthat\u2019s just how it works\u201D as an answer.",
    ],
    tags: [
      "Cybersecurity", "Linux", "Python", "AI/ML", "Networking",
      "OSINT", "Hardware", "Virtualization", "Systems Admin", "Digital Forensics",
    ],
  },

  timeline: [
    { year: "2016", label: "First Code",      description: "CoderDojo: Scratch game development, first exposure to programming logic",                                 era: "early"   as const },
    { year: "2018", label: "STEM Camp",        description: "Trinity College Dublin STEM camp: Python fundamentals, physics simulations, algorithmic thinking",         era: "early"   as const },
    { year: "2020", label: "Hardware Era",     description: "Built custom PC during COVID, game modding, console repair, hardware modification",                         era: "mid"     as const },
    { year: "2021", label: "AI Experiments",   description: "First AI automation experiments, exploring generative tools and scripting",                                 era: "mid"     as const },
    { year: "2023", label: "Systems Depth",    description: "Linux home lab, virtualization, advanced AI projects, cybersecurity self-study",                            era: "mid"     as const },
    { year: "2026", label: "EDMO & Research",   description: "Counter-disinformation research with EDMO Ireland; built fact-check automation pipeline; large-scale attribution study for a FIMI investigation; research project shared at DCU MA level", era: "present" as const },
    { year: "2026", label: "TU Dublin",        description: "Began BSc (Hons) Digital Forensics & Cyber Security at TU Dublin, Blanchardstown", era: "present" as const },
    { year: "2026", label: "Kalos Security",   description: "Co-founded Kalos Security Limited (CRO 831883) with TU Dublin classmates Tomas Whooley and Rhys Garbutt: penetration testing for Irish businesses. Offensive Security Lead", era: "present" as const },
  ],

  edmo: {
    organisation: "European Digital Media Observatory",
    affiliation: "Dublin City University · European Commission",
    role: "Researcher & Software Developer · June 2026 – Present",
    mission:
      "EDMO is the EU's hub for countering disinformation: a network of fact-checkers, academics, and researchers across every member state, with the Irish team based at DCU's FuJo Institute. I work with the Irish team as a researcher and software developer.",
    responsibilities: [
      "Delivered the data analysis for a foreign information manipulation and interference (FIMI) investigation: built the collection pipeline, normalised 25,300+ articles into structured datasets, and measured authorship and source attribution on a random sample with confidence intervals, alongside domain registration and hosting analysis across the network. Shipped as a ten-sheet workbook in which every published rate recomputes from the raw CSVs. EDMO passed the findings to academic and journalistic partners.",
      "Built and shipped EDMO Ireland's weekly fact-check round-up: it pulls new fact-checks, formats them to house style, and posts a draft to edmohub.ie through the WordPress REST API for an editor to review and publish. Runs on GitHub Actions with scheduled canary checks. The offline unit suite passed 81 tests at commit 3066c97.",
      "Verified and rebuilt an Irish media opinion dataset for an EDMO research team: parsed 287 opinion pieces into clean author-by-outlet counts across seven national titles, enriched a 197-person contributor roster, and found and corrected 15 defective record matches out of 72 before the data reached analysis.",
      "Wrote a Python client and CLI against Meta's official Ad Library API to measure advertising spend and volume across a set of news outlets, handling authentication, pagination, rate limits and schema normalisation. Documented the two fields the API genuinely cannot return rather than approximating them, and grounded the tool in the GDPR Article 89 research exemption and CDSM Article 3 rather than scraping around Meta's controls.",
      "Conducted original counter-disinformation research: a controlled two-account social media experiment documenting algorithmic radicalisation, plus an interview with EDMO Ireland's lead researcher on radical recruitment tactics, Digital Services Act enforcement gaps, and Big Tech's Dublin-based accountability failures. Presented to ~60 students, and shared by EDMO Ireland with Dr Eileen Culloty and Professor Jane Suiter at DCU, who are considering adapting it into an MA journalism module in 2027.",
      "RadicalMap, the extremist-network mapping instrument now published on Zenodo with a DOI, came out of this work and was shown to EDMO Ireland's lead researcher during project kickoff.",
    ],
  },

  // Policy & international relations work. Deliberately separate from `edmo`:
  // that section is the engineering and research contract, this one is the
  // institutional side. Keep them apart — a recruiter reading one should not
  // have to untangle it from the other.
  policy: {
    heading: "Policy & International Relations",
    intro:
      "Counter-disinformation is written into European law and funded through European programmes, so a lot of the work happens in rooms rather than repositories. These are the two I was selected into.",
    entries: [
      {
        organisation: "Council of Europe",
        programme: "Youth Facing Disinformation: Why Journalists Matter",
        role: "Selected Participant · Strasbourg, November 2026",
        body:
          "Selected through an open Europe-wide call, under the Journalists Matter campaign and the Monaco Presidency, alongside the Youth Department's Youth Revitalising Democracy project. Participants are drawn from the 46 member States.",
        points: [
          "The secretariat described the selection as drawing \u201Ca very high number of applications from across Europe, making the selection process particularly competitive\u201D, assessed on the quality and relevance of the application, existing experience and expertise, and potential to act as a multiplier.",
          "Day one is a high-level conference at the Palais de l'Europe with journalists, media professionals, researchers, policymakers and Council of Europe representatives.",
          "Day two is participant-only workshops at the European Youth Centre Strasbourg on disinformation, media and information literacy, quality journalism and democratic resilience.",
        ],
      },
      {
        organisation: "Trans European Policy Studies Association (TEPSA)",
        programme: "ChangingTIDE Changemakers",
        role: "Changemaker, Ireland team · Brussels, October 2026",
        body:
          "One of four people representing Ireland, selected through a two-stage process from a multi-country field of applicants across EU member states. An EU-funded project under the European Commission's Citizens, Equality, Rights and Values (CERV) programme, coordinated by TEPSA in Brussels with DCU's FuJo Institute as Irish partner.",
        points: [
          "The Ireland team co-creates a national campaign countering disinformation, information manipulation and foreign interference (FIMI).",
          "Mentoring from Young European Leadership (YEL), ChangeLab sessions in Brussels, and meetings with MEPs.",
          "Campaigns are brought into dialogue with policymakers at national and EU level.",
        ],
      },
    ],
  },

  projects: [
    {
      id: "nzt-48",
      number: "01",
      name: "NZT-48",
      tags: ["Python", "AI Agents", "Self-Hosted", "Automation"],
      description:
        "A self-hosted personal AI system built on Claude Code: a Telegram interface, Obsidian-backed memory, and a set of background agents and monitors that handle briefings, research, and scheduling. Runs at zero marginal cost with no cloud dependency. My most-starred repository.",
      status: "Active",
      githubUrl: "https://github.com/EuanSmith2/NZT-48",
      caseStudy: {
        problem:
          "I wanted a genuinely capable personal assistant without paying per message or handing my notes to a third-party cloud API. Off-the-shelf tools either cost per use or lock your data in.",
        approach:
          "Built a personal AI operating system on top of a single Claude Code subscription: a Telegram bot as the interface, an Obsidian vault as long-term memory, a set of task agents (briefing, research, scheduling, recall) and background monitors, outbound email over SMTP, and a small web dashboard. Everything runs locally.",
        outcome:
          "Runs at zero marginal cost. Public on GitHub and my most-starred repository; reviewers described it as “clean code, no red flags, does what it says on the tin.”",
      },
    },
    {
      id: "radical-map",
      number: "02",
      name: "RadicalMap",
      tags: ["OSINT", "Python", "Network Analysis", "Counter-Disinformation"],
      description:
        "A research instrument for detecting, classifying, and mapping extremist content networks on short-form video platforms using only publicly accessible metadata. Flags coded language, numerical dog whistles, and hidden capitalisation sequences that evade automated moderation, then visualises the results as an interactive network graph. Grounded in DSA Article 40 researcher-access provisions and the GDPR Article 89 research exemption.",
      impact: "Archived on Zenodo as v1.0.0 on 24 August 2026. The archive includes analysis code, a database layer, and the web interface.",
      status: "Active",
      githubUrl: "https://github.com/EuanSmith2/radicalmap",
      caseStudy: {
        problem:
          "Extremist content spreads on short-form video platforms through coded language and numeric dog whistles that automated moderation misses. Researchers have a legal basis to study platform data under the DSA, but few practical tools to do it.",
        approach:
          "Built a Python instrument that scrapes public TikTok metadata, classifies content across categories (antisemitic, white-nationalist, conspiracy, radicalisation pipeline), and renders the connections as an interactive network graph. Framed explicitly as academic research tooling under DSA Article 40, GDPR Article 89, and CDSM Directive Article 3 — not activism.",
        outcome:
          "A working prototype (FastAPI + SQLite, dev dataset of one interconnected cluster). Shown to EDMO Ireland's lead researcher during a project kickoff — it was already a small-scale version of the network-mapping tool they were scoping. The downloadable v1.0.0 source archive is available on Zenodo: https://zenodo.org/records/22083808",
      },
    },
    {
      id: "marketplace",
      number: "03",
      name: "Marketplace Intelligence System",
      tags: ["Computer Vision", "Python", "ROI Modeling", "Automation"],
      description:
        "Autonomous system that identifies resale opportunities across online marketplaces using computer vision and pricing intelligence. Incorporates ROI calculation, risk scoring, and human-in-the-loop decision gates. It's turned a profit, all of it donated to Merchants Quay Ireland.",
      impact: "Donated to Merchants Quay Ireland",
      charityLogo: "/logos/mqi-logo.png",
      status: "Active",
      caseStudy: {
        problem:
          "Resale arbitrage is a real opportunity, but scanning listings across marketplaces by hand doesn't scale and it's easy to buy badly.",
        approach:
          "An autonomous pipeline: computer vision to read the item and its condition from listing photos, a pricing model for expected resale value, ROI and risk scoring, and a human-in-the-loop gate before any purchase is made.",
        outcome:
          "It's turned a profit, all of it donated to Merchants Quay Ireland.",
      },
    },
    {
      id: "reflex",
      number: "04",
      name: "Reflex",
      tags: ["Python", "Web Security", "XSS", "Security Tooling"],
      description:
        "A Python web-vulnerability toolkit for lab and authorised testing: reflected and DOM-based XSS detection, open-redirect checks and a mutation fuzzer, with coloured output and HTML reports.",
      status: "Complete",
      githubUrl: "https://github.com/EuanSmith2/reflex",
      caseStudy: {
        problem:
          "The best way to understand a vulnerability class is to implement its detection yourself, not read about it.",
        approach:
          "A Python toolkit covering reflected and DOM-based XSS, open redirects, and a mutation fuzzer, with coloured terminal output and HTML reports. Inspired by Google's Project Zero. Built for learning and demonstration against intentionally vulnerable test targets.",
        outcome:
          "Public on GitHub and pinned on my profile. Defensive framing throughout — it's a learning tool, not an attack tool.",
      },
    },
  ],

  learning: [
    { tag: "Stanford",   platform: "Stanford Online", name: "Cryptography I", status: "Earned",   kind: "cert" as const, verifyUrl: "https://www.coursera.org/account/accomplishments/verify/U4EOABHVMMX7" },
    { tag: "CompTIA",    platform: "CompTIA",       name: "Security+ (SY0-701)",        status: "In progress", kind: "cert"     as const },
    { tag: "CompTIA",    platform: "CompTIA",       name: "A+ (Core 1 & 2)",            status: "Paused",      kind: "cert"     as const },
    { tag: "CompTIA",    platform: "CompTIA",       name: "Network+ (N10-009)",         status: "Paused",      kind: "cert"     as const },
    { tag: "ISC²",       platform: "ISC2",          name: "Certified in Cybersecurity", status: "Candidate",   kind: "cert"     as const },
    { tag: "CS50",       platform: "Harvard CS50",  name: "Introduction to Computer Science (CS50x)", status: "In progress", kind: "cert" as const },
    { tag: "HTB",        platform: "Hack The Box",  name: "Active player",              status: "Active",      kind: "practice" as const },
    { tag: "THM",        platform: "TryHackMe",     name: "Active player",              status: "Active",      kind: "practice" as const },
  ],

  lifestyle: {
    interests: [
      { icon: "", label: "Chess Club",      detail: "Competitive play" },
      { icon: "", label: "Student Council", detail: "Class representative" },
      { icon: "", label: "Academic Awards", detail: "Spirit of the Class, Stealth Award & Attendance Award" },
      { icon: "", label: "D&D Player",      detail: "Gimbo the Wizard (homebrew campaign)" },
      { icon: "", label: "Bouldering",      detail: "Indoor and outdoor rock climbing" },
    ],
    reading: [
      { title: "The Web Application Hacker's Handbook", author: "Stuttard & Pinto",    cover: "/books/web-hackers.jpg" },
      { title: "The Age of Surveillance Capitalism",    author: "Shoshana Zuboff",     cover: "/books/surveillance.jpg" },
      { title: "Thinking in Systems",                   author: "Donella H. Meadows",  cover: "/books/thinking-systems.jpg" },
      { title: "This Is How They Tell Me the World Ends", author: "Nicole Perlroth",    cover: "/books/world-ends.jpg" },
    ],
    finishedReading: [
      { title: "Atomic Habits",                          author: "James Clear",       cover: "/books/atomic-habits.jpg" },
      { title: "1984",                                   author: "George Orwell",     cover: "/books/1984.jpg" },
      { title: "Rich Dad Poor Dad",                      author: "Robert Kiyosaki",   cover: "/books/rich-dad.jpg" },
      { title: "The Art of Speaking Made Simple",        author: "",                  cover: "/books/art-speaking.jpg" },
      { title: "How to Win Friends and Influence People",author: "Dale Carnegie",     cover: "/books/how-to-win.jpg" },
      { title: "Thinking, Fast and Slow",                author: "Daniel Kahneman",   cover: "/books/thinking-fast.jpg" },
    ],
  },

  contact: {
    closing: "Working on something in security, disinformation, or odd automation? I'd like to hear about it.",
    subtext:
      "Mostly I'm after a technical internship, but I'm happy to talk about security work, disinformation research, or whatever you're building.",
    github: "https://github.com/EuanSmith2",
  },

  floatingBadge: {
    title: "Open to internships",
    subtitle: "and collaboration",
    link: "https://www.linkedin.com/in/euansmith2/",
    tooltip: "Click to connect on LinkedIn",
  },
};
