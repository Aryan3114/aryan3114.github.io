"use strict";
const config = window.PORTFOLIO;
const $ = (s, root = document) => root.querySelector(s);
const $$ = (s, root = document) => [...root.querySelectorAll(s)];
const element = (tag, cls, text) => {
  const node = document.createElement(tag);
  if (cls) node.className = cls;
  if (text !== undefined) node.textContent = text;
  return node;
};
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
function tagList(items) {
  const tags = element("div", "tags");
  items.forEach(item => tags.append(element("span", "tag", item)));
  return tags;
}
function link(label, href, cls = "button secondary") {
  const a = element("a", cls, label + " ↗");
  a.href = href;
  if (/^https?:/i.test(href)) { a.target = "_blank"; a.rel = "noopener noreferrer"; }
  return a;
}
function safeExternal(url) {
  try { return new URL(url).protocol === "https:" || new URL(url).protocol === "http:"; } catch { return false; }
}
config.skills.forEach(skill => {
  const card = element("article", "skill-card");
  const heading = element("h3");
  const icon = element("span", "skill-icon", skill.icon);
  icon.setAttribute("aria-hidden", "true");
  heading.append(icon, document.createTextNode(skill.title));
  card.append(heading, tagList(skill.items));
  $("#skill-grid").append(card);
});
function makeArt(type) {
  const art = element("div", "project-art");
  art.dataset.art = type;
  art.setAttribute("aria-hidden", "true");
  if (type === "resume") {
    art.innerHTML = '<div class="mini-window"><div class="mini-top"><i></i><i></i><i></i></div><div class="mini-content"><div class="mini-sidebar"><i></i><i></i><i></i><i></i><i></i></div><div class="mini-doc"><i></i><i></i><i></i><i></i><i></i><i></i></div></div></div>';
  } else if (type === "diarization") {
    const lanes = element("div", "wave-art");
    for (let row = 0; row < 3; row++) {
      const lane = element("div", "wave-row");
      for (let j = 0; j < 43; j++) {
        const bar = element("i");
        const height = 10 + Math.abs(Math.sin(j * 1.37 + row * 1.6) * Math.cos(j * .36 + row)) * 80;
        bar.style.setProperty("--h", height + "%");
        lane.append(bar);
      }
      lanes.append(lane);
    }
    art.append(lanes);
  } else if (type === "employee") {
    art.innerHTML = '<div class="mini-window"><div class="mini-top"><i></i><i></i><i></i></div><div class="mini-dash">'+ '<div><i></i><i></i><i></i></div>'.repeat(6) +'</div></div>';
  } else if (type === "pdf") {
    art.innerHTML = '<div class="pdf-art"><div class="pdf-sheet">PDF</div><div class="pdf-sheet pdf-stack">PDF</div><span class="pdf-arrow">→</span><div class="pdf-sheet pdf-result">PDF</div></div>';
  } else if (type === "interview") {
    art.innerHTML = '<div class="chat-art">'+ '<div><i></i></div>'.repeat(4) +'</div>';
  } else {
    const qr = element("div", "qr-art");
    for (let y = 0; y < 11; y++) for (let x = 0; x < 11; x++) {
      const edge = (x < 4 && y < 4) || (x > 6 && y < 4) || (x < 4 && y > 6);
      qr.append(element("i", edge ? ((x === 0 || x === 3 || x === 7 || x === 10 || y === 0 || y === 3 || y === 7 || y === 10) ? "on" : "") : ((x * 13 + y * 7 + x * y) % 5 < 2 ? "on" : "")));
    }
    art.append(qr);
  }
  return art;
}
const dialog = $("#project-dialog");
let lastProjectButton = null;
function showProject(project, trigger) {
  lastProjectButton = trigger;
  const body = $("#dialog-body");
  body.replaceChildren();
  const status = element("p", "project-status", project.status);
  const heading = element("h2", "", project.title);
  heading.id = "dialog-title";
  const detail = element("p", "", project.detail);
  const h3 = element("h3", "", "Project highlights");
  const ul = element("ul");
  project.highlights.forEach(item => ul.append(element("li", "", item)));
  body.append(status, heading, detail, h3, ul, tagList(project.tech));
  if (safeExternal(project.live)) body.append(link("Live demo", project.live, "button primary"));
  if (safeExternal(project.source)) body.append(link("Source code", project.source));
  dialog.showModal();
  document.body.style.overflow = "hidden";
}
$(".dialog-close").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", e => { if (e.target === dialog) dialog.close(); });
dialog.addEventListener("close", () => { document.body.style.overflow = ""; lastProjectButton?.focus(); });
function renderProjects(filter = "all") {
  const grid = $("#projects-grid");
  grid.replaceChildren();
  const projects = config.projects.filter(project => filter === "all" || project.category.includes(filter));
  projects.forEach(project => {
    const card = element("article", "project-card");
    const info = element("div", "project-info");
    const status = element("span", "project-status", project.status);
    const title = element("h3", "", project.title);
    const desc = element("p", "", project.summary);
    const more = element("button", "text-button", "Project details");
    more.append(element("span", "", "↗"));
    more.setAttribute("aria-label", "View details: " + project.title);
    more.addEventListener("click", () => showProject(project, more));
    info.append(status, title, desc, tagList(project.tech), more);
    card.append(makeArt(project.id), info);
    grid.append(card);
  });
  $("#project-count").textContent = projects.length + (projects.length === 1 ? " PROJECT" : " PROJECTS");
}
renderProjects();
$$(".filter").forEach(button => button.addEventListener("click", () => {
  $$(".filter").forEach(b => { b.classList.toggle("active", b === button); b.setAttribute("aria-pressed", String(b === button)); });
  renderProjects(button.dataset.filter);
}));
let theme = "dark";
try { theme = localStorage.getItem("aryan-portfolio-theme") || "dark"; } catch {}
function applyTheme() {
  document.documentElement.dataset.theme = theme;
  const toggle = $(".theme-toggle");
  toggle.firstElementChild.textContent = theme === "dark" ? "☼" : "☾";
  toggle.setAttribute("aria-label", theme === "dark" ? "Switch to light theme" : "Switch to dark theme");
  document.querySelector('meta[name="theme-color"]').setAttribute("content", theme === "dark" ? "#0c1016" : "#f4f6ef");
}
applyTheme();
$(".theme-toggle").addEventListener("click", () => {
  theme = theme === "dark" ? "light" : "dark";
  applyTheme();
  try { localStorage.setItem("aryan-portfolio-theme", theme); } catch {}
});
const menu = $(".menu-toggle"), nav = $("#navigation");
function closeMenu() { nav.classList.remove("open"); menu.setAttribute("aria-expanded", "false"); menu.setAttribute("aria-label", "Open menu"); }
menu.addEventListener("click", () => {
  if (nav.classList.contains("open")) closeMenu();
  else { nav.classList.add("open"); menu.setAttribute("aria-expanded", "true"); menu.setAttribute("aria-label", "Close menu"); }
});
$$(".nav a").forEach(a => a.addEventListener("click", closeMenu));
document.addEventListener("keydown", e => { if (e.key === "Escape" && nav.classList.contains("open")) { closeMenu(); menu.focus(); } });
window.addEventListener("resize", () => { if (window.innerWidth > 850) closeMenu(); });
const sections = $$("main section[id]");
let scrollQueued = false;
function updateScroll() {
  const scrollMax = document.documentElement.scrollHeight - innerHeight;
  $(".scroll-progress").style.transform = "scaleX(" + (scrollMax > 0 ? scrollY / scrollMax : 0) + ")";
  let current = sections[0].id;
  sections.forEach(section => { if (section.getBoundingClientRect().top <= innerHeight * .28) current = section.id; });
  if (scrollY + innerHeight >= document.documentElement.scrollHeight - 5) current = "contact";
  $$(".nav a").forEach(a => {
    const active = a.hash === "#" + current;
    a.classList.toggle("active", active);
    if (active) a.setAttribute("aria-current", "location"); else a.removeAttribute("aria-current");
  });
  scrollQueued = false;
}
window.addEventListener("scroll", () => { if (!scrollQueued) { scrollQueued = true; requestAnimationFrame(updateScroll); } }, { passive: true });
updateScroll();
$("#year").textContent = new Date().getFullYear();
const contact = $("#contact-actions");
let toastTimer;
function notify(message) {
  const toast = $("#toast"); toast.textContent = message; toast.hidden = false;
  clearTimeout(toastTimer); toastTimer = setTimeout(() => toast.hidden = true, 3000);
}
if (config.email && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(config.email)) {
  contact.prepend(link("Email me", "mailto:" + config.email, "button primary"));
  const copy = element("button", "button secondary", "Copy email");
  copy.addEventListener("click", async () => {
    try { await navigator.clipboard.writeText(config.email); notify("Email copied."); }
    catch { notify("Email: " + config.email); }
  });
  contact.append(copy);
}
if (safeExternal(config.linkedin)) contact.append(link("LinkedIn", config.linkedin));
if (safeExternal(config.github)) contact.append(link("GitHub", config.github));
if (config.resumePdf) {
  const pdf = link("Download résumé", config.resumePdf);
  pdf.setAttribute("download", "");
  contact.append(pdf);
}
if (!config.email && !config.linkedin && !config.github) $("#contact-note").textContent = "Contact links will be added soon.";
const roles = ["AI & Data Science Developer", "Frontend Developer", "Java & React Enthusiast"];
let roleIndex = 0;
if (!reducedMotion.matches) setInterval(() => {
  roleIndex = (roleIndex + 1) % roles.length;
  $("#role-text").textContent = roles[roleIndex];
}, 3800);
// Original procedural visual: an orbital network, not an external image or library.
const canvas = $("#orbital-canvas");
const ctx = canvas.getContext("2d");
if (ctx) {
  let w = 0, h = 0, dpr = 1, running = true, frame = 0, time = 0, last = 0;
  function resizeCanvas() {
    const rect = canvas.getBoundingClientRect();
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = rect.width; h = rect.height;
    canvas.width = Math.max(1, Math.round(w * dpr)); canvas.height = Math.max(1, Math.round(h * dpr));
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    draw(time);
  }
  const count = 49;
  function draw(t) {
    if (!w || !h) return;
    ctx.clearRect(0, 0, w, h);
    ctx.save(); ctx.translate(w / 2, h / 2);
    const r = Math.min(w, h) * .37;
    const colors = ["#d3fb68", "#a9c9ff", "#8cadb1"];
    // Subtle rings and crosshairs.
    ctx.lineWidth = 1;
    [0.62, 0.84, 1.03, 1.23].forEach((factor,i) => {
      ctx.beginPath(); ctx.arc(0,0,r*factor,0,Math.PI*2);
      ctx.strokeStyle = i === 1 ? "#b9ee9436" : "#90aeb121";
      ctx.setLineDash(i === 3 ? [2,7] : []); ctx.stroke();
    });
    ctx.setLineDash([3,7]); ctx.strokeStyle="#b1d0b528";
    ctx.beginPath(); ctx.moveTo(-r*1.2,0);ctx.lineTo(r*1.2,0);ctx.moveTo(0,-r*1.2);ctx.lineTo(0,r*1.2);ctx.stroke();ctx.setLineDash([]);
    for (let j = 0; j < 3; j++) {
      ctx.save();ctx.rotate(j*Math.PI/3+t*.04);
      ctx.beginPath();ctx.ellipse(0,0,r*1.06,r*.54,0,0,Math.PI*2);ctx.strokeStyle=colors[j]+"48";ctx.stroke();ctx.restore();
    }
    const points = [];
    for (let i=0;i<count;i++) {
      const orbit = i % 3, angle = (i/count)*Math.PI*2+t*(orbit===1?-.13:.11)+(orbit*2);
      const radius = r*(.78+orbit*.18);
      const x0 = Math.cos(angle)*radius, y0 = Math.sin(angle)*radius*.70;
      const tilt = orbit*Math.PI/3 + .28;
      points.push({x:x0*Math.cos(tilt)-y0*Math.sin(tilt),y:x0*Math.sin(tilt)+y0*Math.cos(tilt),c:colors[orbit]});
    }
    for(let i=0;i<points.length;i++) for(let j=i+1;j<points.length;j++){
      const a=points[i], b=points[j], distance=Math.hypot(a.x-b.x,a.y-b.y);
      if(distance<r*.31){ctx.strokeStyle="rgba(174,216,180,"+(1-distance/(r*.31))*.22+")";ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.stroke();}
    }
    points.forEach((p,i)=>{
      ctx.beginPath();ctx.fillStyle=p.c;ctx.globalAlpha=i%5===0?1:.6;
      ctx.arc(p.x,p.y,i%7===0?3.1:1.7,0,Math.PI*2);ctx.fill();
      if(i%7===0){ctx.beginPath();ctx.strokeStyle=p.c+"66";ctx.arc(p.x,p.y,7,0,Math.PI*2);ctx.stroke();}
    });
    ctx.restore();ctx.globalAlpha=1;
  }
  function loop(now) {
    if (!running || reducedMotion.matches || document.hidden) { frame=0; return; }
    if (last) time += Math.min((now-last)/1000,.05);
    last=now;draw(time);frame=requestAnimationFrame(loop);
  }
  function start() { if (!frame && running && !reducedMotion.matches && !document.hidden) { last=0;frame=requestAnimationFrame(loop); } }
  new ResizeObserver(resizeCanvas).observe(canvas);
  new IntersectionObserver(entries => { running=entries[0].isIntersecting; if(running)start(); },{ threshold:0 }).observe(canvas);
  document.addEventListener("visibilitychange", start);
  reducedMotion.addEventListener("change", () => { draw(time); start(); });
  resizeCanvas();start();
}
