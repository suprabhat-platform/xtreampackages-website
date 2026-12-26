/* Business details — edit here and every page updates. */
const SITE = {
  name: "Xtream Boxes and Packages Manufacturing LLC",
  short: "Xtream",
  phoneDisplay: "+971 52 749 9121",
  phoneLink: "+971527499121",
  whatsapp: "971527499121",
  email: "info@xtreampackages.com",
  address: "PO Box 5566, Humaidiya 1, Ajman, UAE",
  contactPerson: "Shivu B.J, Sales Manager"
};

document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll("[data-site]").forEach(el => { const v = SITE[el.dataset.site]; if (v) el.textContent = v; });
  document.querySelectorAll("[data-tel]").forEach(a => a.href = "tel:" + SITE.phoneLink);
  document.querySelectorAll("[data-mail]").forEach(a => a.href = "mailto:" + SITE.email);
  document.querySelectorAll("[data-wa]").forEach(a => {
    a.href = "https://wa.me/" + SITE.whatsapp + "?text=" + encodeURIComponent("Hello Xtream, I'd like a quote for packaging.");
    a.target = "_blank"; a.rel = "noopener";
  });
  document.querySelectorAll("[data-year]").forEach(el => el.textContent = new Date().getFullYear());

  const header = document.querySelector(".header");
  const onScroll = () => header && header.classList.toggle("solid", window.scrollY > 40);
  onScroll(); window.addEventListener("scroll", onScroll, { passive: true });

  const toggle = document.querySelector(".nav-toggle"), nav = document.querySelector(".nav");
  if (toggle && nav) toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("open"); toggle.setAttribute("aria-expanded", open);
    header.classList.add("solid");
  });

  // Reveal on scroll
  const io = "IntersectionObserver" in window ? new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
  }), { threshold: .12 }) : null;
  document.querySelectorAll(".reveal").forEach(el => io ? io.observe(el) : el.classList.add("in"));
  setTimeout(() => document.querySelectorAll(".reveal").forEach(el => el.classList.add("in")), 2500);

  // Gallery filters
  document.querySelectorAll(".filters button").forEach(b => b.addEventListener("click", () => {
    document.querySelectorAll(".filters button").forEach(x => x.classList.remove("on"));
    b.classList.add("on");
    document.querySelectorAll(".work [data-cat]").forEach(t =>
      t.hidden = !(b.dataset.f === "all" || t.dataset.cat.split(" ").includes(b.dataset.f)));
  }));

  // Tap a gallery photo to view it large
  document.querySelectorAll(".work .tile").forEach(t => t.addEventListener("click", () => {
    const im = t.querySelector("img"), cap = t.querySelector(".cap b");
    const lb = document.createElement("div");
    lb.className = "lb"; lb.setAttribute("role", "dialog"); lb.setAttribute("aria-label", "Photo viewer");
    lb.innerHTML = '<button aria-label="Close">&times;</button><img alt=""><p></p>';
    lb.querySelector("img").src = im.currentSrc || im.src; lb.querySelector("img").alt = im.alt;
    lb.querySelector("p").textContent = cap ? cap.textContent : "";
    const close = () => { lb.remove(); document.removeEventListener("keydown", esc); };
    const esc = e => { if (e.key === "Escape") close(); };
    lb.addEventListener("click", close); document.addEventListener("keydown", esc);
    document.body.appendChild(lb);
  }));

  // FAQ: one open at a time
  const items = document.querySelectorAll(".faq details");
  items.forEach(d => d.addEventListener("toggle", () => { if (d.open) items.forEach(o => { if (o !== d) o.open = false; }); }));

  // Quote form -> WhatsApp or email
  const form = document.querySelector("#quote-form");
  if (form) form.addEventListener("submit", e => {
    e.preventDefault();
    if (!form.reportValidity()) return;
    const d = new FormData(form);
    const text = [
      "Quote request — Xtream",
      "Name: " + d.get("name"),
      "Company: " + (d.get("company") || "-"),
      "Phone: " + d.get("phone"),
      "Email: " + (d.get("email") || "-"),
      "Products: " + (d.getAll("products").join(", ") || "-"),
      "Quantity: " + (d.get("qty") || "-"),
      "Details: " + (d.get("message") || "-")
    ].join("\n");
    if (e.submitter && e.submitter.value === "email") {
      location.href = "mailto:" + SITE.email + "?subject=" + encodeURIComponent("Quote request") + "&body=" + encodeURIComponent(text);
    } else {
      window.open("https://wa.me/" + SITE.whatsapp + "?text=" + encodeURIComponent(text), "_blank", "noopener");
    }
  });
});
