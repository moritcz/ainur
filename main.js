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
  { w: "하늘", o: "исконное слово", t: "небо", d: "Исконно корейские слова — основа повседневной речи: природа, тело, быт." },
  { w: "학교", o: "學校 · из китайских иероглифов", t: "школа", d: "Китайско-корейские слова часто связаны с учёбой, обществом и наукой; иероглиф подсказывает смысл." },
  { w: "커피", o: "coffee · из английского", t: "кофе", d: "Заимствования пришли из других языков и чаще всего связаны с едой, транспортом и техникой." },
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
