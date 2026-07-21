/*
  ==========================================================================
  SITE_DATA — everything you'd want to edit lives here.
  Change text, add/remove projects or timeline entries, swap image paths —
  none of it touches index.html, style.css, or script.js.

  Images: drop new files into the /images folder and point "src" at them,
  e.g. "images/profile.jpg". Keep photos under ~1500px wide so the page
  stays fast.
  ==========================================================================
*/

const SITE_DATA = {
  hero: {
    eyebrow: "// early career build",
    // this is the real headline now — what you do, not just your name.
    thesis: "I turn messy manual work into systems that run themselves.",
    nameLines: ["MIRZA ABDUL KARIM"],
    role: "computer science graduate",
    // quick, honest numbers pulled from what's actually on this page —
    // edit freely as the project list / timeline grows.
    stats: [
      { value: "4", label: "shipped projects" },
      { value: "2", label: "hackathon podiums" },
      { value: "89K+", label: "pages parsed by Genesis" },
    ],
    scrollHint: "scroll ↓",
    photo: {
      src: "images/profile.jpg",
      alt: "Portrait of Mirza Abdul Karim",
    },
  },

  about: {
    heading: "about",
    lede: "I like taking something messy and turning it into a system that just works. That's the thread running through everything on this page.",
    paragraphs: [
      "I'm <strong>Mirza</strong>, a computer science graduate from Kerala, India. Over the past couple of years I've built a Discord bot that tracks expenses and charts spending, five small automations that turn research and news into ready-to-post content, a tool that tells students exactly how many classes they can afford to miss, and an AI agent that answers grounded financial questions across 89,000 pages of U.S. Treasury Bulletins. Different domains, same instinct: find the annoying manual process, build the thing that removes it.",
      "I care most about <strong>architecture and evaluation</strong>. Deciding what a system actually needs to do, testing whether it does it, and cutting the parts that don't hold up. That instinct is what carried me through the hardest project I've built so far, an agent that had to read nested financial tables correctly, tell fiscal years apart from calendar years, and run exact calculations without guessing. It didn't get everything right. I documented exactly where it fell short and why, because that's more useful than pretending it was perfect.",
      "That's the standard for everything here: what worked, what broke, and what I'd do differently next time. Polished demos are easy to fake. A clear account of the process isn't.",
      "I'm still figuring out exactly where I want to specialize long-term. This site is a running log of what I've tried along the way, and it'll keep changing as I do.",
    ],
    stack: ["Python", "Flask", "n8n", "Firebase", "MCP", "Figma", "JavaScript"],
  },

  skills: {
    heading: "what I work with",
    groups: [
      {
        label: "languages",
        items: ["Python", "Java", "C", "JavaScript", "HTML", "CSS"],
      },
      {
        label: "tools",
        items: ["VS Code", "Zed", "Android Studio", "n8n", "Firebase"],
      },
      {
        label: "design",
        items: ["Figma", "DaVinci Resolve", "Canva", "Blender"],
      },
    ],
  },

  projects: {
    heading: "selected projects",
    items: [
      {
        label: "01 // AI AGENT",
        title: "Genesis",
        desc: "Grounded QA agent over 89,000 pages of Treasury Bulletins. Custom MCP tools, iterative scoring, honest write-up of what broke.",
      },
      {
        label: "02 // DISCORD BOT",
        title: "Galaro",
        desc: "Expense tracker with a Firebase backend and auto-generated spending charts, DM-only for privacy.",
      },
      {
        label: "03 // UTILITY",
        title: "ClassCalc",
        desc: "Tells students exactly how many classes they can miss and still stay compliant.",
      },
      {
        label: "04 // AUTOMATION",
        title: "n8n workflows",
        desc: "Five automations turning research and news into ready-to-post content.",
      },
    ],
  },

  timeline: {
    heading: "the path so far",
    items: [
      {
        date: "2026",
        role: "Built Genesis for the OfficeQA challenge",
        org: "Sentient Arena, grounded QA over U.S. Treasury Bulletins",
      },
      {
        date: "2024",
        role: "Global Nomination and People's Choice Award",
        org: "NASA Space Apps Challenge, Galactic Games",
        photo: {
          src: "images/award.jpg",
          alt: "Team Darknova receiving an award on stage at the NASA Space Apps Challenge Thrissur award ceremony",
          caption:
            "Team Darknova — NASA Space Apps Challenge, Thrissur award ceremony. (Double-check this caption against the placement you want listed — I matched it to this entry but wasn't 100% sure it's the same result.)",
        },
      },
      {
        date: "2024",
        role: "3rd place, CodeTrek hackathon",
        org: "ExamEval, OCR based exam evaluation platform",
      },
      {
        date: "2022 to 2026",
        role: "B.Tech, Computer Science",
        org: "MES College of Engineering, Kerala",
      },
    ],
  },

  footer: {
    line: "// let's build something",
    glitchLabel: "[ scan_cv.sh ]",
    links: [
      { label: "Email", href: "#" },
      { label: "GitHub", href: "https://github.com/kingmz816" },
      { label: "LinkedIn", href: "#" },
    ],
  },

  // the pixel companion that lives on the page — click it and it guides you
  // around the CV. section ids below must match the <section id="..."> values
  // in index.html (about / skills / projects / path).
  creature: {
    name: "Bitsy",
    introLines: [
      "hi! i'm Bitsy — click me again and i'll show you around.",
      "oh — hi! i'm Bitsy. tap me for a tour.",
      "beep — i'm Bitsy! want the tour?",
    ],
    tourStops: [
      { line: "here's what i've built →", target: "projects" },
      { line: "check out the toolkit →", target: "skills" },
      { line: "here's the timeline →", target: "path" },
      { line: "a bit more about me →", target: "about" },
    ],
    annoyedLines: [
      "hey, i already showed you around.",
      "okay, seriously, stop.",
      "i'm warning you...",
      "that tickles. stop it.",
    ],
    deathLines: [
      "SYSTEM FAILURE.",
      "bitsy.exe has stopped responding.",
      "rebooting...",
    ],
    reviveLines: [
      "RUNNING DIAGNOSTICS...",
      "BITSY.EXE RESTORED.",
      "WELCOME BACK, BITSY.",
    ],
  },
};
