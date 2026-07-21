/* ==========================================================================
   1. RENDER — pulls everything from SITE_DATA (data.js) into the page.
   ========================================================================== */

function renderSite() {
  const d = SITE_DATA;

  // hero
  document.getElementById("hero-photo").src = d.hero.photo.src;
  document.getElementById("hero-photo").alt = d.hero.photo.alt;
  document.getElementById("hero-eyebrow").textContent = d.hero.eyebrow;
  document.getElementById("hero-thesis").textContent = d.hero.thesis;
  document.getElementById("hero-name").innerHTML =
    d.hero.nameLines.join("<br>");
  document.getElementById("hero-role").innerHTML =
    d.hero.role + '<span class="cursor">_</span>';
  document.getElementById("hero-stats").innerHTML = d.hero.stats
    .map(
      (s, i) => `
    ${i > 0 ? '<span class="hstat-divider"></span>' : ""}
    <span class="hstat"><span class="hstat-value">${s.value}</span><span class="hstat-label">${s.label}</span></span>
  `,
    )
    .join("");
  document.getElementById("hero-scroll-hint").textContent = d.hero.scrollHint;

  // about
  document.getElementById("about-heading").textContent = d.about.heading;
  const introEl = document.getElementById("about-intro");
  introEl.innerHTML =
    `<p class="lede">${d.about.lede}</p>` +
    d.about.paragraphs.map((p) => `<p>${p}</p>`).join("");
  document.getElementById("about-stack").innerHTML = d.about.stack
    .map((s) => `<span>${s}</span>`)
    .join("");

  // skills
  document.getElementById("skills-heading").textContent = d.skills.heading;
  document.getElementById("skills-groups").innerHTML = d.skills.groups
    .map(
      (g) => `
    <div class="skill-row">
      <p class="skill-label">${g.label}</p>
      <div class="stack">${g.items.map((i) => `<span>${i}</span>`).join("")}</div>
    </div>
  `,
    )
    .join("");

  // projects
  document.getElementById("projects-heading").textContent = d.projects.heading;
  document.getElementById("projects-grid").innerHTML = d.projects.items
    .map(
      (p) => `
    <div class="card">
      <p class="card-label">${p.label}</p>
      <h3>${p.title}</h3>
      <p>${p.desc}</p>
    </div>
  `,
    )
    .join("");

  // timeline
  document.getElementById("path-heading").textContent = d.timeline.heading;
  document.getElementById("timeline-list").innerHTML = d.timeline.items
    .map(
      (t) => `
    <div class="t-item">
      <p class="t-date">${t.date}</p>
      <p class="t-role">${t.role}</p>
      <p class="t-org">${t.org}</p>
      ${
        t.photo
          ? `
        <button class="t-photo-btn" data-full="${t.photo.src}" data-alt="${t.photo.alt}">
          <img src="${t.photo.src}" alt="${t.photo.alt}" loading="lazy">
          <span class="t-photo-caption">${t.photo.caption}</span>
        </button>
      `
          : ""
      }
    </div>
  `,
    )
    .join("");

  // footer
  document.getElementById("footer-line").textContent = d.footer.line;
  document.getElementById("footer-links").innerHTML = d.footer.links
    .map((l) => `<a href="${l.href}">${l.label}</a>`)
    .join("");
  document.getElementById("glitch-btn").textContent = d.footer.glitchLabel;
}

renderSite();

/* ==========================================================================
   2. SCROLL REVEALS — sections and timeline items fade/slide in.
   ========================================================================== */

const sections = document.querySelectorAll("section");
const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) e.target.classList.add("visible");
    });
  },
  { threshold: 0.15 },
);
sections.forEach((s) => sectionObserver.observe(s));

const tItems = document.querySelectorAll(".t-item");
const tObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((e, i) => {
      if (e.isIntersecting) {
        setTimeout(() => e.target.classList.add("visible"), i * 120);
        tObserver.unobserve(e.target);
      }
    });
  },
  { threshold: 0.2 },
);
tItems.forEach((t) => tObserver.observe(t));

/* ==========================================================================
   3. CURSOR-FOLLOW GLOW on project cards
   ========================================================================== */

document.querySelectorAll(".card").forEach((card) => {
  card.addEventListener("mousemove", (e) => {
    const rect = card.getBoundingClientRect();
    card.style.setProperty("--mx", e.clientX - rect.left + "px");
    card.style.setProperty("--my", e.clientY - rect.top + "px");
  });
});

/* ==========================================================================
   4. FLOATING PARTICLES
   ========================================================================== */

const colors = ["#39ff9e", "#c04aff", "#ff2fb0", "#f4ff3c"];
const particleContainer = document.getElementById("particles");
for (let i = 0; i < 28; i++) {
  const p = document.createElement("div");
  p.className = "particle";
  p.style.left = Math.random() * 100 + "vw";
  p.style.background = colors[i % colors.length];
  p.style.boxShadow = "0 0 6px " + colors[i % colors.length];
  p.style.animationDuration = 8 + Math.random() * 10 + "s";
  p.style.animationDelay = Math.random() * 10 + "s";
  particleContainer.appendChild(p);
}

/* ==========================================================================
   5. ACTIVE SIDE-NAV DOT TRACKING
   ========================================================================== */

const navDots = document.querySelectorAll(".side-nav a");
const navMap = {};
navDots.forEach((dot) => (navMap[dot.dataset.section] = dot));
const navObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        navDots.forEach((d) => d.classList.remove("active"));
        const dot = navMap[e.target.id];
        if (dot) dot.classList.add("active");
      }
    });
  },
  { threshold: 0.4 },
);
sections.forEach((s) => {
  if (s.id) navObserver.observe(s);
});

/* ==========================================================================
   6. LIGHTBOX for timeline photos
   ========================================================================== */

const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");

function openLightbox(src, alt) {
  lightboxImg.src = src;
  lightboxImg.alt = alt;
  lightbox.classList.add("open");
}
function closeLightbox() {
  lightbox.classList.remove("open");
  lightboxImg.src = "";
}

document.getElementById("timeline-list").addEventListener("click", (e) => {
  const btn = e.target.closest(".t-photo-btn");
  if (btn) openLightbox(btn.dataset.full, btn.dataset.alt);
});
document
  .getElementById("lightbox-close")
  .addEventListener("click", closeLightbox);
lightbox.addEventListener("click", (e) => {
  if (e.target === lightbox) closeLightbox();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeLightbox();
});

/* ==========================================================================
   7. PIXEL CREATURE — dodges the cursor; catch it and it reacts.
   ========================================================================== */

// 0 = empty, 1 = body, 2 = eye, 3 = mouth, 4 = blush
const CREATURE_PATTERN = [
  [0, 0, 0, 1, 0, 0, 1, 0, 0, 0],
  [0, 0, 1, 1, 1, 1, 1, 1, 0, 0],
  [0, 1, 1, 1, 1, 1, 1, 1, 1, 0],
  [1, 1, 2, 2, 1, 1, 2, 2, 1, 1],
  [1, 1, 2, 2, 1, 1, 2, 2, 1, 1],
  [1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
  [1, 4, 1, 1, 3, 3, 1, 1, 4, 1],
  [1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
  [0, 1, 1, 1, 1, 1, 1, 1, 1, 0],
  [0, 0, 1, 1, 1, 1, 1, 1, 0, 0],
];

const creatureGrid = document.getElementById("creature-grid");
CREATURE_PATTERN.forEach((row) => {
  row.forEach((cell, colIdx) => {
    const px = document.createElement("div");
    if (cell === 1) {
      px.className = "px body";
    } else if (cell === 2) {
      const side = colIdx < 5 ? "eye-left" : "eye-right";
      px.className = `px eye ${side}`;
      const pupil = document.createElement("div");
      pupil.className = "pupil";
      px.appendChild(pupil);
    } else if (cell === 3) {
      px.className = "px mouth";
    } else if (cell === 4) {
      px.className = "px blush";
    } else {
      px.className = "px";
    }
    creatureGrid.appendChild(px);
  });
});

const creature = document.getElementById("creature");
const creatureRail = document.getElementById("creature-rail");
const creatureData = SITE_DATA.creature;

// --- vertical: tracks scroll position ---
let ticking = false;
function updateCreatureVertical() {
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  const fraction =
    scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0;
  const topPercent = 8 + fraction * 74; // stays within a comfortable vertical band
  creature.style.top = topPercent + "%";
  ticking = false;
}
window.addEventListener(
  "scroll",
  () => {
    if (!ticking) {
      requestAnimationFrame(updateCreatureVertical);
      ticking = true;
    }
  },
  { passive: true },
);
updateCreatureVertical();

// --- horizontal: wanders on its own, and dodges the cursor if it gets close ---
// (both stop for good the first time she's clicked — see 'interacted' below)
let wanderTimer = null;
let isHovering = false;
let isDead = false; // once true (after enough clicks), it stays dead until the page reloads
let interacted = false; // once clicked, she stays put — no more wandering or dodging
let fleeCooldownUntil = 0;
let catchGraceUntil = 0; // brief window after a click where it won't dodge, so rapid clicks land
const CREATURE_W = 54;
const FLEE_RADIUS = 100;

function pickWanderX() {
  const margin = 12;
  const maxX = Math.max(margin, window.innerWidth - margin - CREATURE_W);
  return Math.round(margin + Math.random() * (maxX - margin));
}

function moveCreatureTo(targetX, { fast = false, dodge = false } = {}) {
  const currentX = parseFloat(creature.style.left) || 16;
  creature.style.transition = fast
    ? "top 0.15s linear, left 0.55s cubic-bezier(.2,.8,.2,1)"
    : "top 0.15s linear, left 2.6s cubic-bezier(.45,0,.2,1)";
  creature.classList.remove("look-left", "look-right");
  creature.classList.add(targetX > currentX ? "look-right" : "look-left");
  if (dodge) {
    creature.classList.add("fleeing");
    setTimeout(() => creature.classList.remove("fleeing"), 620);
  }
  creature.style.left = targetX + "px";
}

// once she's caught, hop to whichever side margin is closer so she's never
// sitting on top of the centered text column
function settleToSide() {
  const margin = 14;
  const currentX = parseFloat(creature.style.left) || 16;
  const leftX = margin;
  const rightX = window.innerWidth - margin - CREATURE_W;
  const targetX = currentX < window.innerWidth / 2 ? leftX : rightX;
  moveCreatureTo(targetX, { fast: true });
}

function wander() {
  if (isDead || interacted) return; // permanently stopped — stays wherever it fell / was caught
  if (isHovering || document.hidden) {
    scheduleWander(1200);
    return;
  }
  const isDash = Math.random() < 0.25;
  moveCreatureTo(pickWanderX(), { fast: isDash });
  scheduleWander();
}

function scheduleWander(forceDelay) {
  if (isDead || interacted) return;
  clearTimeout(wanderTimer);
  const delay = forceDelay || 4500 + Math.random() * 5500;
  wanderTimer = setTimeout(wander, delay);
}

creature.style.left = "16px";
scheduleWander(3000); // let the page settle before it first wanders off

// dodge the cursor when it gets close — but only before she's ever been caught.
// once you've clicked her, she's done playing hard-to-get and just holds still
// so you can click through the rest of the tour without chasing her around.
window.addEventListener(
  "mousemove",
  (e) => {
    if (isDead) return;
    const now = Date.now();
    if (isHovering) return;
    const third = window.innerWidth / 3;
    creature.classList.remove("look-left", "look-right");
    if (e.clientX < third) creature.classList.add("look-left");
    else if (e.clientX > third * 2) creature.classList.add("look-right");

    if (interacted) return;
    if (now < catchGraceUntil || now < fleeCooldownUntil) return;
    const rect = creature.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const dist = Math.hypot(e.clientX - cx, e.clientY - cy);
    if (dist < FLEE_RADIUS) {
      const dir = cx >= e.clientX ? 1 : -1;
      const margin = 12;
      const maxX = window.innerWidth - margin - CREATURE_W;
      let target =
        (parseFloat(creature.style.left) || 16) +
        dir * (130 + Math.random() * 90);
      target = Math.min(maxX, Math.max(margin, target));
      clearTimeout(wanderTimer);
      moveCreatureTo(target, { fast: true, dodge: true });
      fleeCooldownUntil = now + 650;
      scheduleWander();
    }
  },
  { passive: true },
);

// hover: creature notices the cursor and brightens, but standing right on it
// (i.e. actually catching it) stops the dodging so a click can land
creatureGrid.addEventListener("mouseenter", () => {
  isHovering = true;
  if (isDead) return;
  creature.classList.add("alert");
});
creatureGrid.addEventListener("mouseleave", () => {
  isHovering = false;
  if (isDead) return;
  creature.classList.remove("alert");
  scheduleWander(1200);
});

// occasional blink, and occasional one-eyed wink — both stop permanently once dead
function scheduleBlink() {
  const delay = 2800 + Math.random() * 3200;
  setTimeout(() => {
    if (isDead) return;
    creature.classList.add("blinking");
    setTimeout(() => creature.classList.remove("blinking"), 160);
    scheduleBlink();
  }, delay);
}
scheduleBlink();

function doWink() {
  const side = Math.random() < 0.5 ? "wink-left" : "wink-right";
  creature.classList.add(side);
  setTimeout(() => creature.classList.remove(side), 220);
}
function scheduleWink() {
  const delay = 9000 + Math.random() * 7000;
  setTimeout(() => {
    if (isDead) return;
    doWink();
    scheduleWink();
  }, delay);
}
scheduleWink();

// --- click state machine: intro -> guided tour of the CV -> annoyed -> dead (permanent) ---
function pickLine(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function goToSection(id) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
}

const TOUR_STOPS = creatureData.tourStops;
const MASH_WINDOW = 6000; // clicks within this rolling window count toward "mashing"
const ANNOYED_AT = 5; // this many clicks in that window and it's had enough
const DEAD_AT = 9; // this many and it's game over

let hasIntroduced = false;
let tourIndex = 0; // which tour stop is next — keeps advancing no matter how long you take
let clickTimes = []; // timestamps of recent clicks, for the rolling mash count
let annoyedFadeTimer = null;

creatureGrid.addEventListener("click", () => {
  if (isDead) return; // it's gone until you refresh (or revive it with scan_cv.sh)
  if (!interacted) {
    interacted = true; // she's been caught — no more wandering or dodging from here on
    clearTimeout(wanderTimer);
    settleToSide(); // get out of the text column and stay there
  }
  const now = Date.now();
  catchGraceUntil = now + 1200;

  // count how many clicks landed in the last few seconds — a couple of normally-
  // paced clicks while touring won't trip this, but genuine repeated clicking will,
  // even if the person's click speed isn't perfectly consistent
  clickTimes.push(now);
  clickTimes = clickTimes.filter((t) => now - t < MASH_WINDOW);
  const mashCount = clickTimes.length;

  creature.classList.remove("mood-annoyed");
  clearTimeout(annoyedFadeTimer);

  if (mashCount >= DEAD_AT) {
    isDead = true;
    clearTimeout(wanderTimer);
    creature.classList.add("mood-dead");
    showToast(pickLine(creatureData.deathLines));
  } else if (mashCount >= ANNOYED_AT) {
    creature.classList.add("mood-annoyed");
    annoyedFadeTimer = setTimeout(
      () => creature.classList.remove("mood-annoyed"),
      2500,
    );
    showToast(pickLine(creatureData.annoyedLines));
  } else if (!hasIntroduced) {
    hasIntroduced = true;
    creature.classList.add("excited");
    doWink();
    showToast(pickLine(creatureData.introLines));
  } else {
    const stop = TOUR_STOPS[tourIndex % TOUR_STOPS.length];
    tourIndex++;
    creature.classList.add("excited");
    showToast(stop.line);
    goToSection(stop.target);
  }

  setTimeout(() => creature.classList.remove("excited"), 550);
});

/* ==========================================================================
   8. GLITCH TRICK BUTTON — screen jitter + falling-code overlay + toast.
   ========================================================================== */

const toastEl = document.getElementById("toast");
let toastTimer = null;
function showToast(msg) {
  toastEl.textContent = msg;
  toastEl.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2200);
}

// each run reads out real content from this CV — it's scanning THIS page's
// data, not a generic hacker-movie cliché.
function buildGlitchSequences() {
  const d = SITE_DATA;
  const projectTitles = d.projects.items
    .map((p) => p.title.toUpperCase())
    .join(", ");
  const languages = d.skills.groups.find((g) => g.label === "languages");
  const langList = languages ? languages.items.join(", ").toUpperCase() : "";
  const stat = d.hero.stats[Math.floor(Math.random() * d.hero.stats.length)];
  const latestRole = d.timeline.items[0].role.toUpperCase();
  const firstName = d.hero.nameLines[0].split(" ")[0].toUpperCase();

  return [
    [
      "SCANNING CV.DAT...",
      `PROJECTS INDEXED: ${projectTitles}`,
      "INTEGRITY: OK.",
    ],
    [
      "PARSING SKILLS.LOG...",
      `LANGUAGES FOUND: ${langList}`,
      "PROFILE VERIFIED.",
    ],
    [
      "CROSS-CHECKING STATS...",
      `${stat.value} ${stat.label.toUpperCase()} — CONFIRMED.`,
      "NO DISCREPANCIES.",
    ],
    ["ACCESSING TIMELINE...", `LATEST ENTRY: ${latestRole}`, "LOG COMPLETE."],
    ["DECRYPTING CV.DAT...", "CHECKSUM OK.", `WELCOME BACK, ${firstName}.`],
  ];
}

let toastSeqTimers = [];
function showToastSequence(lines) {
  toastSeqTimers.forEach(clearTimeout);
  toastSeqTimers = [];
  lines.forEach((line, i) => {
    toastSeqTimers.push(
      setTimeout(() => {
        toastEl.textContent = line;
        toastEl.classList.add("show");
      }, i * 620),
    );
  });
  toastSeqTimers.push(
    setTimeout(
      () => toastEl.classList.remove("show"),
      lines.length * 620 + 500,
    ),
  );
}

const rainCanvas = document.getElementById("rain-canvas");
const rainCtx = rainCanvas.getContext("2d");
const RAIN_CHARS = "アイウエオカキクケコ0123456789<>/{}[]#$%";
let rainDrops = [];
let rainAnimId = null;

function startRain() {
  rainCanvas.width = window.innerWidth;
  rainCanvas.height = window.innerHeight;
  const fontSize = 16;
  const columns = Math.floor(rainCanvas.width / fontSize);
  rainDrops = new Array(columns).fill(0).map(() => Math.random() * -40);

  rainCanvas.classList.add("on");

  function draw() {
    rainCtx.fillStyle = "rgba(5, 0, 5, 0.15)";
    rainCtx.fillRect(0, 0, rainCanvas.width, rainCanvas.height);
    rainCtx.font = fontSize + "px monospace";
    for (let i = 0; i < rainDrops.length; i++) {
      const char = RAIN_CHARS[Math.floor(Math.random() * RAIN_CHARS.length)];
      rainCtx.fillStyle = Math.random() > 0.93 ? "#f4ff3c" : "#39ff9e";
      rainCtx.fillText(char, i * fontSize, rainDrops[i] * fontSize);
      if (
        rainDrops[i] * fontSize > rainCanvas.height &&
        Math.random() > 0.975
      ) {
        rainDrops[i] = 0;
      }
      rainDrops[i]++;
    }
    rainAnimId = requestAnimationFrame(draw);
  }
  draw();

  setTimeout(() => {
    rainCanvas.classList.remove("on");
    setTimeout(() => {
      cancelAnimationFrame(rainAnimId);
      rainCtx.clearRect(0, 0, rainCanvas.width, rainCanvas.height);
    }, 650);
  }, 1600);
}

let isGlitching = false;
document.getElementById("glitch-btn").addEventListener("click", () => {
  if (isGlitching) return;
  isGlitching = true;

  document.body.classList.add("glitching");
  setTimeout(() => document.body.classList.remove("glitching"), 420);

  startRain();

  if (isDead) {
    // bring her back — the scan effectively reboots bitsy.exe, fresh start
    isDead = false;
    interacted = false;
    hasIntroduced = false;
    tourIndex = 0;
    clickTimes = [];
    creature.classList.remove("mood-dead", "mood-annoyed");
    creature.classList.add("reviving");
    setTimeout(() => creature.classList.remove("reviving"), 600);
    scheduleWander(700);
    scheduleBlink();
    scheduleWink();
    showToastSequence(creatureData.reviveLines);
  } else {
    creature.classList.add("excited");
    setTimeout(() => creature.classList.remove("excited"), 550);
    if (!interacted) {
      clearTimeout(wanderTimer);
      moveCreatureTo(pickWanderX(), { fast: true, dodge: true }); // it notices the scan and bolts
      scheduleWander();
    }
    showToastSequence(pickLine(buildGlitchSequences()));
  }

  setTimeout(() => {
    isGlitching = false;
  }, 2200);
});
