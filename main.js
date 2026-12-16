document.documentElement.classList.add("js");

// Reveal on scroll
const io = new IntersectionObserver((entries) => {
  for (const e of entries) {
    if (!e.isIntersecting) continue;
    e.target.classList.add("in");
    io.unobserve(e.target);
  }
}, { threshold: 0.15, rootMargin: "0px 0px -40px 0px" });
document.querySelectorAll(".reveal, .meter").forEach((el) => io.observe(el));

// Header border and active nav link
const header = document.querySelector(".header");
const links = [...document.querySelectorAll(".nav-links a")];
const onScroll = () => header.classList.toggle("scrolled", window.scrollY > 8);
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();
const sectionIo = new IntersectionObserver((entries) => {
  for (const e of entries) {
    if (!e.isIntersecting) continue;
    links.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === "#" + e.target.id));
  }
}, { rootMargin: "-45% 0px -50% 0px" });
links.forEach((a) => { const s = document.querySelector(a.getAttribute("href")); if (s) sectionIo.observe(s); });

// Word origin card
const words = [
  { w: "하늘", o: "төл сөз", t: "аспан", d: "Төл корей сөздері күнделікті сөйлеудің негізі: табиғат, дене, тұрмыс." },
  { w: "학교", o: "學校 · қытай иероглифтерінен", t: "мектеп", d: "Қытай тілінен енген сөздер көбіне оқумен, қоғаммен және ғылыммен байланысты; иероглиф мағынасын аңғартады." },
  { w: "커피", o: "coffee · ағылшын тілінен", t: "кофе", d: "Кірме сөздер басқа тілдерден енген және көбіне тамақ, көлік және техникамен байланысты." },
];
const card = document.querySelector(".wordcard");
if (card) {
  const body = card.querySelector(".wc-body");
  const tabs = [...card.querySelectorAll("[role=tab]")];
  tabs.forEach((tab) => tab.addEventListener("click", () => {
    const item = words[Number(tab.dataset.i)];
    tabs.forEach((t) => t.setAttribute("aria-selected", String(t === tab)));
    body.querySelector(".wc-word").textContent = item.w;
    body.querySelector(".wc-orig").textContent = item.o;
    body.querySelector(".wc-tr").textContent = item.t;
    card.querySelector(".wc-desc").textContent = item.d;
    body.classList.remove("swap"); void body.offsetWidth; body.classList.add("swap");
  }));
}

// Scroll progress
const prog = document.querySelector(".progress i");
if (prog) {
  const upd = () => { const h = document.documentElement.scrollHeight - innerHeight; prog.style.setProperty("--p", h > 0 ? Math.min(1, scrollY / h).toFixed(4) : 0); };
  addEventListener("scroll", upd, { passive: true }); addEventListener("resize", upd); upd();
}
// Oversized section numbers (decorative)
document.querySelectorAll(".section-head .kicker").forEach((k) => {
  const m = k.textContent.trim().match(/^(\d{2})\s*\/|^(\d)-/);
  if (!m) return;
  const g = document.createElement("span");
  g.className = "ghost"; g.setAttribute("aria-hidden", "true");
  g.textContent = m[1] || "0" + m[2];
  k.parentElement.appendChild(g);
});
// Stagger reveals among siblings
document.querySelectorAll(".reveal").forEach((el) => {
  const sibs = [...el.parentElement.children].filter((c) => c.classList.contains("reveal"));
  const i = sibs.indexOf(el);
  if (i > 0) el.style.setProperty("--d", Math.min(i, 5) * 0.08 + "s");
});
// Keep the active nav pill in view on the mobile pill row
const navRow = document.querySelector(".nav-links");
new MutationObserver(() => {
  const a = navRow && navRow.querySelector("a.active");
  if (a && navRow.scrollWidth > navRow.clientWidth) navRow.scrollTo({ left: a.offsetLeft - navRow.clientWidth / 2 + a.offsetWidth / 2, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
}).observe(navRow || document.body, { subtree: true, attributes: true, attributeFilter: ["class"] });
