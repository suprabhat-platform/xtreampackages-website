/* ================================================================
   EDIT YOUR BUSINESS DETAILS HERE — they fill in across every page.
   ================================================================ */
const SITE = {
  name: "Xtream Packages",
  phoneDisplay: "+91 00000 00000",      // shown on the site
  phoneLink: "+910000000000",           // digits only, with country code
  whatsapp: "910000000000",             // digits only, no + (used for enquiries)
  email: "hello@xtreampackages.com",
  address: "Your street, City, State, PIN",
  hours: "Mon – Sat, 10:00 – 19:00"
};
/* ================================================================ */

document.addEventListener("DOMContentLoaded", () => {
  // Fill contact placeholders
  document.querySelectorAll("[data-site]").forEach(el => {
    const key = el.dataset.site;
    if (SITE[key]) el.textContent = SITE[key];
  });
  document.querySelectorAll("[data-tel]").forEach(a => a.href = "tel:" + SITE.phoneLink);
  document.querySelectorAll("[data-mail]").forEach(a => a.href = "mailto:" + SITE.email);
  document.querySelectorAll("[data-wa]").forEach(a => {
    a.href = "https://wa.me/" + SITE.whatsapp + "?text=" +
      encodeURIComponent("Hi " + SITE.name + ", I'd like a quote for perfume packaging.");
    a.target = "_blank"; a.rel = "noopener";
  });
  document.querySelectorAll("[data-year]").forEach(el => el.textContent = new Date().getFullYear());

  // Mobile nav
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.querySelector(".nav");
  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open);
    });
  }

  // Quote form -> WhatsApp or email
  const form = document.querySelector("#quote-form");
  if (form) {
    const build = () => {
      const d = new FormData(form);
      const services = d.getAll("services").join(", ") || "Not specified";
      return [
        "New enquiry — " + SITE.name,
        "Name: " + (d.get("name") || ""),
        "Company: " + (d.get("company") || "-"),
        "Phone: " + (d.get("phone") || ""),
        "Email: " + (d.get("email") || "-"),
        "Services: " + services,
        "Bottle size: " + (d.get("size") || "-"),
        "Quantity: " + (d.get("qty") || "-"),
        "Details: " + (d.get("message") || "-")
      ].join("\n");
    };
    form.addEventListener("submit", e => {
      e.preventDefault();
      if (!form.reportValidity()) return;
      const via = e.submitter && e.submitter.value === "email" ? "email" : "whatsapp";
      const text = build();
      if (via === "email") {
        location.href = "mailto:" + SITE.email + "?subject=" +
          encodeURIComponent("Quote request — " + SITE.name) + "&body=" + encodeURIComponent(text);
      } else {
        window.open("https://wa.me/" + SITE.whatsapp + "?text=" + encodeURIComponent(text), "_blank", "noopener");
      }
    });
  }

  // FAQ: close others when one opens
  const items = document.querySelectorAll(".faq details");
  items.forEach(d => d.addEventListener("toggle", () => {
    if (d.open) items.forEach(o => { if (o !== d) o.open = false; });
  }));
});
