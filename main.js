/* ============================================================
   EDIT THIS: put your real WhatsApp number (country code, no +,
   no spaces).  Example for Egypt:  "201012345678"
   ============================================================ */
const WHATSAPP_NUMBER = "966510847173"; // <-- change me
const WHATSAPP_MESSAGE = "Hi Akram! I saw your portfolio and I'd like to talk about a project.";

/* ---------- project showcase ---------- */
/* Replace `link` with the live URL once each project is hosted.
   For now they point to the local dev ports you run them on.     */
const PROJECTS = [
  {
    icon: "🩺",
    tag: "Web app · Full stack",
    title: "Kaaf Clinic",
    desc: "A telehealth platform with a real Node + Express + SQLite backend — bookings, accounts, the works.",
    link: "http://localhost:3000",
  },
  {
    icon: "🧥",
    tag: "3D · Interactive",
    title: "Varsity Jacket Studio",
    desc: "A real-time 3D jacket designer where users customise and preview their jacket live in the browser.",
    link: "http://localhost:4700",
  },
  {
    icon: "📅",
    tag: "Content site",
    title: "MOVE 2027",
    desc: "A fast content platform with 365 posts — built as a clean, searchable website instead of spreadsheets.",
    link: "http://localhost:4600",
  },
  {
    icon: "🧑‍🚀",
    tag: "3D · Portfolio",
    title: "3D Portfolio Experience",
    desc: "An interactive 3D personal site — animated, responsive, and built entirely from scratch.",
    link: "http://localhost:4900",
  },
];

/* ---------- services ---------- */
const SERVICES = [
  { icon: "🌐", title: "Business Websites", desc: "Fast, modern sites that make a business look professional and win trust." },
  { icon: "⚙️", title: "Web Apps", desc: "Full front-to-back builds — logins, databases, dashboards, bookings." },
  { icon: "🎮", title: "3D & Interactive", desc: "Real-time 3D, product configurators, and experiences that wow visitors." },
  { icon: "📱", title: "Responsive Design", desc: "Looks and works perfectly on phone, tablet, and desktop." },
  { icon: "🚀", title: "Speed & Polish", desc: "Clean, animated UI that loads fast and feels premium." },
  { icon: "🔧", title: "Fixes & Upgrades", desc: "Have a site already? I'll modernise, speed up, or add features." },
];

/* ---------- build whatsapp link ---------- */
function waLink() {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;
}
["heroWhats", "aboutWhats", "contactWhats", "floatWhats"].forEach((id) => {
  const el = document.getElementById(id);
  if (el) el.href = waLink();
});

/* ---------- inject projects ---------- */
const grid = document.getElementById("projectGrid");
grid.innerHTML = PROJECTS.map(
  (p) => `
  <article class="card reveal" tabindex="0">
    <div class="card-shine"></div>
    <div>
      <div class="card-top">
        <span class="card-ico">${p.icon}</span>
        <span class="card-tag">${p.tag}</span>
      </div>
      <h3>${p.title}</h3>
      <p>${p.desc}</p>
    </div>
    <a class="card-link" href="${p.link}" target="_blank" rel="noopener">View project <span class="arr">→</span></a>
  </article>`
).join("");

/* ---------- inject services ---------- */
const svcGrid = document.getElementById("serviceGrid");
svcGrid.innerHTML = SERVICES.map(
  (s) => `
  <div class="svc reveal">
    <div class="ico">${s.icon}</div>
    <h3>${s.title}</h3>
    <p>${s.desc}</p>
  </div>`
).join("");

/* ---------- year ---------- */
document.getElementById("year").textContent = new Date().getFullYear();

/* ---------- nav scroll + mobile menu ---------- */
const nav = document.getElementById("nav");
addEventListener("scroll", () => nav.classList.toggle("scrolled", scrollY > 30));
const menuBtn = document.getElementById("menuBtn");
const links = document.querySelector(".links");
menuBtn.addEventListener("click", () => links.classList.toggle("open"));
links.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => links.classList.remove("open")));

/* ---------- reveal on scroll ---------- */
const io = new IntersectionObserver(
  (entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }),
  { threshold: 0.15 }
);
document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

/* ---------- card shine follows cursor ---------- */
grid.querySelectorAll(".card").forEach((card) => {
  card.addEventListener("mousemove", (e) => {
    const r = card.getBoundingClientRect();
    card.style.setProperty("--mx", `${e.clientX - r.left}px`);
    card.style.setProperty("--my", `${e.clientY - r.top}px`);
    const rx = ((e.clientY - r.top) / r.height - 0.5) * -6;
    const ry = ((e.clientX - r.left) / r.width - 0.5) * 6;
    card.style.transform = `perspective(800px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-4px)`;
  });
  card.addEventListener("mouseleave", () => (card.style.transform = ""));
});

/* ---------- animated particle background ---------- */
const canvas = document.getElementById("bg");
const ctx = canvas.getContext("2d");
let w, h, dots;
function resize() {
  w = canvas.width = innerWidth;
  h = canvas.height = innerHeight;
  const count = Math.min(90, Math.floor((w * h) / 18000));
  dots = Array.from({ length: count }, () => ({
    x: Math.random() * w, y: Math.random() * h,
    vx: (Math.random() - 0.5) * 0.4, vy: (Math.random() - 0.5) * 0.4,
    r: Math.random() * 1.6 + 0.4,
  }));
}
resize();
addEventListener("resize", resize);
function tick() {
  ctx.clearRect(0, 0, w, h);
  for (let i = 0; i < dots.length; i++) {
    const d = dots[i];
    d.x += d.vx; d.y += d.vy;
    if (d.x < 0 || d.x > w) d.vx *= -1;
    if (d.y < 0 || d.y > h) d.vy *= -1;
    ctx.beginPath();
    ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(160,170,255,.5)";
    ctx.fill();
    for (let j = i + 1; j < dots.length; j++) {
      const o = dots[j];
      const dist = Math.hypot(d.x - o.x, d.y - o.y);
      if (dist < 120) {
        ctx.beginPath();
        ctx.moveTo(d.x, d.y); ctx.lineTo(o.x, o.y);
        ctx.strokeStyle = `rgba(124,92,255,${0.12 * (1 - dist / 120)})`;
        ctx.stroke();
      }
    }
  }
  requestAnimationFrame(tick);
}
tick();
