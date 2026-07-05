/* =========================================================================
   siteData — همه محتوای سایت این‌جاست. فقط همین بخش رو ویرایش کن،
   بقیه کد رو لازم نیست دست بزنی.
   ========================================================================= */
const siteData = {

  name: "نام و نام خانوادگی",

  hero: {
    roles: [
      "توسعه‌دهنده فرانت‌اند",
      "توسعه‌دهنده فول‌استک",
      "علاقه‌مند به React و Node.js",
      "می‌سازم چیزهایی که خوب کار می‌کنن"
    ]
  },

  socials: [
    { label: "GitHub",   icon: "🐙", url: "https://github.com/USERNAME" },
    { label: "LinkedIn", icon: "in", url: "https://linkedin.com/in/USERNAME" },
    { label: "Telegram", icon: "✈", url: "https://t.me/USERNAME" },
    { label: "Email",    icon: "✉", url: "mailto:you@example.com" }
  ],

  about: {
    text: `چند خط درباره خودت بنویس: از کجا شروع کردی، به چی علاقه داری، روی چه نوع
      پروژه‌هایی کار می‌کنی و چی تو رو از بقیه متمایز می‌کنه. سعی کن مشخص و واقعی
      بنویسی، نه کلی‌گویی.`,
    stats: [
      { num: "+3", label: "سال تجربه" },
      { num: "+20", label: "پروژه انجام‌شده" },
      { num: "+10", label: "تکنولوژی" }
    ]
  },

  skills: [
    "JavaScript", "TypeScript", "React", "Node.js", "Next.js",
    "Python", "PostgreSQL", "Docker", "Git", "Tailwind CSS", "REST API", "GraphQL"
  ],

  /* ---------------------------------------------------------------------
     پروژه‌ها
     برای هر پروژه:
       media: مسیر فایل عکس یا ویدیو در پوشه assets/projects/
       type:  "image" یا "video"
       links: هر کدوم اختیاریه (demo یا github رو می‌تونی حذف کنی)
     --------------------------------------------------------------------- */
  projects: [
    {
      title: "نام پروژه اول",
      description: "توضیح کوتاه درباره این‌که این پروژه چیه، چه مشکلی رو حل می‌کنه و با چه ابزارهایی ساخته شده.",
      // این خط رو به مسیر عکس واقعی‌ت تغییر بده، مثلاً: "./assets/projects/project-1.jpg"
      media: "./assets/projects/project-1-placeholder.svg",
      type: "image",
      tags: ["React", "Node.js", "MongoDB"],
      links: { demo: "https://example.com", github: "https://github.com/USERNAME/repo" }
    },
    {
      title: "نام پروژه دوم",
      description: "برای ویدیو کافیه type رو video بذاری و مسیر فایل mp4 رو در پوشه assets/projects معرفی کنی.",
      // مثال ویدیو: media: "./assets/projects/project-2.mp4", type: "video"
      media: "./assets/projects/project-2-placeholder.svg",
      type: "image",
      tags: ["Next.js", "Tailwind", "PostgreSQL"],
      links: { github: "https://github.com/USERNAME/repo" }
    },
    {
      title: "نام پروژه سوم",
      description: "توضیح کوتاه دیگری درباره این پروژه و نقشی که در ساخت آن داشتی.",
      media: "./assets/projects/project-3-placeholder.svg",
      type: "image",
      tags: ["Python", "FastAPI", "Docker"],
      links: { demo: "https://example.com" }
    }
  ],

  contact: {
    text: "اگه پروژه‌ای داری، دنبال همکاری هستی یا فقط می‌خوای سلام کنی، خوشحال میشم بشنوم.",
    email: "you@example.com"
  }
};


/* =========================================================================
   Render
   ========================================================================= */
document.getElementById("year").textContent = new Date().getFullYear();
document.getElementById("heroName").textContent = siteData.name;
document.getElementById("navName").textContent = siteData.name.split(" ")[0] || siteData.name;
document.getElementById("footerName").textContent = siteData.name;
document.getElementById("aboutText").textContent = siteData.about.text;
document.getElementById("contactText").textContent = siteData.contact.text;

// Socials (hero)
const socialsEl = document.getElementById("heroSocials");
siteData.socials.forEach(s => {
  const a = document.createElement("a");
  a.href = s.url; a.target = "_blank"; a.rel = "noopener";
  a.setAttribute("aria-label", s.label);
  a.textContent = s.icon;
  socialsEl.appendChild(a);
});

// Contact actions
const contactActionsEl = document.getElementById("contactActions");
const mail = document.createElement("a");
mail.href = `mailto:${siteData.contact.email}`;
mail.className = "btn btn-primary";
mail.textContent = "ارسال ایمیل";
contactActionsEl.appendChild(mail);
siteData.socials.filter(s => s.label !== "Email").forEach(s => {
  const a = document.createElement("a");
  a.href = s.url; a.target = "_blank"; a.rel = "noopener";
  a.className = "btn btn-ghost";
  a.textContent = s.label;
  contactActionsEl.appendChild(a);
});

// About stats
const statsEl = document.getElementById("aboutStats");
siteData.about.stats.forEach(s => {
  const div = document.createElement("div");
  div.innerHTML = `<div class="stat-num">${s.num}</div><div class="stat-label">${s.label}</div>`;
  statsEl.appendChild(div);
});

// Skills
const skillsGrid = document.getElementById("skillsGrid");
siteData.skills.forEach(s => {
  const span = document.createElement("span");
  span.className = "skill-chip";
  span.textContent = s;
  skillsGrid.appendChild(span);
});

// Projects
const projectsGrid = document.getElementById("projectsGrid");
siteData.projects.forEach((p, i) => {
  const card = document.createElement("article");
  card.className = "project-card glass reveal";

  const mediaTag = p.type === "video"
    ? `<video src="${p.media}" muted loop playsinline preload="metadata"></video><div class="project-play"><span>▶</span></div>`
    : `<img src="${p.media}" alt="${p.title}" loading="lazy" onerror="this.closest('.project-thumb').style.background='linear-gradient(135deg, rgba(94,234,212,.2), rgba(167,139,250,.2))'; this.remove();">`;

  card.innerHTML = `
    <div class="project-thumb">${mediaTag}</div>
    <div class="project-body">
      <h3>${p.title}</h3>
      <p>${p.description}</p>
      <div class="project-tags">${p.tags.map(t => `<span class="tag">${t}</span>`).join("")}</div>
    </div>
  `;

  card.addEventListener("mouseenter", () => { const v = card.querySelector("video"); if (v) v.play().catch(()=>{}); });
  card.addEventListener("mouseleave", () => { const v = card.querySelector("video"); if (v) v.pause(); });
  card.addEventListener("click", () => openModal(p));

  projectsGrid.appendChild(card);
});

/* =========================================================================
   Modal
   ========================================================================= */
const modal = document.getElementById("projectModal");
const modalMedia = document.getElementById("modalMedia");
const modalTitle = document.getElementById("modalTitle");
const modalDesc = document.getElementById("modalDesc");
const modalTags = document.getElementById("modalTags");
const modalLinks = document.getElementById("modalLinks");

function openModal(p){
  modalMedia.innerHTML = p.type === "video"
    ? `<video src="${p.media}" controls autoplay></video>`
    : `<img src="${p.media}" alt="${p.title}">`;
  modalTitle.textContent = p.title;
  modalDesc.textContent = p.description;
  modalTags.innerHTML = p.tags.map(t => `<span class="tag">${t}</span>`).join("");
  modalLinks.innerHTML = "";
  if (p.links?.demo){
    modalLinks.innerHTML += `<a class="btn btn-primary" href="${p.links.demo}" target="_blank" rel="noopener">دیدن دمو</a>`;
  }
  if (p.links?.github){
    modalLinks.innerHTML += `<a class="btn btn-ghost" href="${p.links.github}" target="_blank" rel="noopener">کد در گیت‌هاب</a>`;
  }
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}
function closeModal(){
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
  modalMedia.innerHTML = "";
}
document.getElementById("modalClose").addEventListener("click", closeModal);
document.getElementById("modalBackdrop").addEventListener("click", closeModal);
document.addEventListener("keydown", e => { if (e.key === "Escape") closeModal(); });

/* =========================================================================
   Typing effect در ترمینال هیرو
   ========================================================================= */
const typedEl = document.getElementById("typedRole");
const roles = siteData.hero.roles;
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

let roleIndex = 0, charIndex = 0, deleting = false;
function typeLoop(){
  if (reduceMotion){ typedEl.textContent = roles[0]; return; }
  const current = roles[roleIndex];
  if (!deleting){
    charIndex++;
    typedEl.textContent = current.slice(0, charIndex);
    if (charIndex === current.length){ deleting = true; setTimeout(typeLoop, 1400); return; }
  } else {
    charIndex--;
    typedEl.textContent = current.slice(0, charIndex);
    if (charIndex === 0){ deleting = false; roleIndex = (roleIndex + 1) % roles.length; }
  }
  setTimeout(typeLoop, deleting ? 35 : 65);
}
typeLoop();

/* =========================================================================
   Reveal on scroll
   ========================================================================= */
const revealEls = document.querySelectorAll(".reveal");
const io = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting){
      entry.target.classList.add("in");
      io.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });
revealEls.forEach((el, i) => { el.style.transitionDelay = `${Math.min(i * 60, 300)}ms`; io.observe(el); });

/* =========================================================================
   Mobile nav toggle
   ========================================================================= */
const navToggle = document.getElementById("navToggle");
const navLinks = document.getElementById("navLinks");
navToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  navToggle.setAttribute("aria-expanded", String(isOpen));
});
navLinks.querySelectorAll("a").forEach(a => a.addEventListener("click", () => navLinks.classList.remove("open")));

/* =========================================================================
   دکمه رزومه: اگه فایل resume.pdf وجود نداشته باشه، بی‌سروصدا مخفی میشه
   ========================================================================= */
const resumeBtn = document.getElementById("resumeBtn");
fetch(resumeBtn.href, { method: "HEAD" }).then(res => {
  if (!res.ok) resumeBtn.style.display = "none";
}).catch(() => { resumeBtn.style.display = "none"; });
