/* Business details: edit here and every page updates. */
const SITE = {
  phoneDisplay: "+971 52 749 9121",
  phoneLink: "+971527499121",
  whatsapp: "971527499121",
  email: "info@xtreampackages.com",
  address: "PO Box 5566, Humaidiya 1, Ajman, United Arab Emirates",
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

  // Header turns solid once the page scrolls
  const header = document.querySelector(".header");
  const onScroll = () => header.classList.toggle("solid", window.scrollY > 30 || document.querySelector(".nav.open"));
  onScroll(); window.addEventListener("scroll", onScroll, { passive: true });

  // Mobile menu
  const toggle = document.querySelector(".nav-toggle"), nav = document.querySelector(".nav");
  toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", open);
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    onScroll();
  });

  // Gallery filters
  const tabs = document.querySelectorAll(".tabs button");
  tabs.forEach(b => b.addEventListener("click", () => {
    tabs.forEach(x => x.setAttribute("aria-pressed", x === b));
    document.querySelectorAll(".work figure[data-cat]").forEach(f =>
      f.hidden = !(b.dataset.f === "all" || f.dataset.cat.split(" ").includes(b.dataset.f)));
  }));

  // Photo viewer
  document.querySelectorAll(".work button").forEach(btn => btn.addEventListener("click", () => {
    const im = btn.querySelector("img"), cap = btn.closest("figure").querySelector("figcaption b");
    const lb = document.createElement("div");
    lb.className = "lb"; lb.setAttribute("role", "dialog"); lb.setAttribute("aria-modal", "true"); lb.setAttribute("aria-label", "Photo");
    lb.innerHTML = '<button aria-label="Close photo">&times;</button><img alt=""><p></p>';
    lb.querySelector("img").src = im.currentSrc || im.src;
    lb.querySelector("img").alt = im.alt;
    lb.querySelector("p").textContent = cap ? cap.textContent : "";
    const close = () => { lb.remove(); document.removeEventListener("keydown", esc); btn.focus(); };
    const esc = e => { if (e.key === "Escape") close(); };
    lb.addEventListener("click", close); document.addEventListener("keydown", esc);
    document.body.appendChild(lb); lb.querySelector("button").focus();
  }));

  // FAQ: one answer open at a time
  const items = document.querySelectorAll(".faq details");
  items.forEach(d => d.addEventListener("toggle", () => { if (d.open) items.forEach(o => { if (o !== d) o.open = false; }); }));

  // Quote form: opens WhatsApp or email with the details filled in
  const form = document.querySelector("#quote-form");
  if (form) form.addEventListener("submit", e => {
    e.preventDefault();
    if (!form.reportValidity()) return;
    const d = new FormData(form);
    const text = [
      "Quote request",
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
