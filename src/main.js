import { profile } from "./data.js";

const escapeHTML = (value) => String(value).replace(/[&<>"']/g, (character) => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
}[character]));

const setText = (selector, value) => {
  const element = document.querySelector(selector);
  if (element) element.textContent = value;
};

const externalLink = (label, href, className = "") => `<a class="${className}" href="${escapeHTML(href)}" target="_blank" rel="noreferrer">${escapeHTML(label)} <span aria-hidden="true">↗</span></a>`;

setText(".brand-copy strong", profile.name);
setText("#availability", profile.availability);
setText("#location", profile.location);
setText("#hero-summary", profile.summary);
setText("#current-year", new Date().getFullYear());
setText("#contact-location", profile.location);
setText("#contact-email", profile.email);

document.querySelector(".brand")?.setAttribute("aria-label", `${profile.name} home`);
document.querySelector(".brand-mark").innerHTML = `${escapeHTML(profile.initials)}<span>.</span>`;
document.querySelector("#hero-links").innerHTML = [
  externalLink("LinkedIn", profile.linkedin),
  externalLink("GitHub", profile.github),
  `<a href="tel:${escapeHTML(profile.phone.replace(/\s/g, ""))}">Call <span aria-hidden="true">↗</span></a>`
].join("");

document.querySelector("#impact-grid").innerHTML = profile.impact.map((item, index) => `
  <article class="impact-card reveal">
    <span class="impact-number">${String(index + 1).padStart(2, "0")}</span>
    <strong><span class="impact-value" data-value="${escapeHTML(item.value.replace(/[^\d.]/g, ""))}" data-suffix="${escapeHTML(item.value.replace(/[\d.]/g, ""))}" aria-label="${escapeHTML(item.value)}">0</span></strong>
    <h3>${escapeHTML(item.label)}</h3>
    <p>${escapeHTML(item.note)}</p>
    <span class="impact-corner" aria-hidden="true">↗</span>
  </article>`).join("");

document.querySelector("#experience-card").innerHTML = `
  <div class="experience-heading"><span class="experience-index">PROFESSIONAL EXPERIENCE</span><span class="experience-period">${escapeHTML(profile.experience.period)}</span></div>
  <div class="experience-main"><div><p class="experience-company">${escapeHTML(profile.experience.company)}</p><h3>${escapeHTML(profile.experience.role)}</h3><p class="experience-summary">Building release automation, resilient Kubernetes platforms, and observable cloud infrastructure for engineering teams.</p></div>
    <ul>${profile.experience.highlights.map((highlight) => `<li>${escapeHTML(highlight)}</li>`).join("")}</ul>
  </div>
  <div class="experience-stack"><span>PLATFORM TOOLKIT</span><div>${profile.experience.stack.map((item) => `<span>${escapeHTML(item)}</span>`).join("")}</div></div>`;

document.querySelector("#project-grid").innerHTML = profile.projects.map((project, index) => `
  <article class="project-card reveal">
    <div class="project-card-top"><span>${escapeHTML(project.eyebrow)}</span><span class="project-number">${escapeHTML(project.number)}</span></div>
    <div class="project-art art-${index + 1}" aria-hidden="true"><span class="art-orbit"></span><span class="art-core">${escapeHTML(project.number)}</span><span class="art-label">${escapeHTML(project.mark)}</span><span class="art-cross">+</span></div>
    <h3>${escapeHTML(project.title)}</h3>
    <p>${escapeHTML(project.description)}</p>
    <div class="tag-list">${project.tags.map((tag) => `<span>${escapeHTML(tag)}</span>`).join("")}</div>
    <span class="project-index">CASE STUDY / ${escapeHTML(project.number)}</span>
  </article>`).join("");

document.querySelector("#skill-groups").innerHTML = profile.skills.map((group) => `
  <article class="skill-group reveal"><span class="skill-number">${escapeHTML(group.number)}</span><div><h3>${escapeHTML(group.title)}</h3>${group.items.map((item) => `<p>${escapeHTML(item)}</p>`).join("")}</div><span class="skill-arrow" aria-hidden="true">↗</span></article>`).join("");

const certificationCount = profile.certificationGroups.reduce((total, group) => total + group.certifications.length, 0);
setText("#cert-count", `${String(certificationCount).padStart(2, "0")} CREDENTIALS`);
document.querySelector("#cert-groups").innerHTML = profile.certificationGroups.map((group, groupIndex) => `
  <article class="cert-provider provider-${escapeHTML(group.theme)} reveal">
    <header class="provider-head">
      <span class="provider-mark" aria-hidden="true">${escapeHTML(group.code)}</span>
      <div><span class="provider-kicker">CLOUD / ${String(groupIndex + 1).padStart(2, "0")}</span><h3>${escapeHTML(group.name)}</h3></div>
      <span class="provider-count">${String(group.certifications.length).padStart(2, "0")}</span>
    </header>
    <div class="cert-provider-list">${group.certifications.map((entry, index) => {
      const certification = typeof entry === "string" ? { name: entry } : entry;
      return `<div class="cert-row"><span class="cert-index">${String(index + 1).padStart(2, "0")}</span><p>${escapeHTML(certification.name)}</p><span class="cert-mark" aria-hidden="true">↗</span></div>`;
    }).join("")}</div>
  </article>`).join("");

document.querySelector("#education-list").innerHTML = profile.education.map((item) => `
  <article class="education-item"><span class="education-dot"></span><div><h3>${escapeHTML(item.degree)}</h3><p>${escapeHTML(item.school)}</p><span>${escapeHTML(item.period)}</span></div></article>`).join("");

document.querySelector("#email-cta")?.setAttribute("href", `mailto:${profile.email}?subject=${encodeURIComponent("Hello Dhanaraj")}`);
document.querySelector("#contact-socials").innerHTML = `${externalLink("LinkedIn", profile.linkedin)}${externalLink("GitHub", profile.github)}`;

const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".main-nav");
menuButton?.addEventListener("click", () => {
  const isOpen = menuButton.getAttribute("aria-expanded") === "true";
  menuButton.setAttribute("aria-expanded", String(!isOpen));
  menuButton.setAttribute("aria-label", isOpen ? "Open navigation" : "Close navigation");
  navigation.classList.toggle("is-open", !isOpen);
});

navigation?.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => {
  menuButton?.setAttribute("aria-expanded", "false");
  menuButton?.setAttribute("aria-label", "Open navigation");
  navigation.classList.remove("is-open");
}));

function animateMetric(element) {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    element.textContent = `${element.dataset.value}${element.dataset.suffix}`;
    return;
  }
  const target = Number(element.dataset.value);
  const suffix = element.dataset.suffix || "";
  const precision = String(target).includes(".") ? String(target).split(".")[1].length : 0;
  const duration = 1350;
  const startTime = performance.now();
  const frame = (now) => {
    const progress = Math.min((now - startTime) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    element.textContent = `${(target * eased).toFixed(precision)}${suffix}`;
    if (progress < 1) requestAnimationFrame(frame);
  };
  requestAnimationFrame(frame);
}

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries, activeObserver) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        const metric = entry.target.querySelector(".impact-value");
        if (metric) animateMetric(metric);
        activeObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -30px 0px" });
  document.querySelectorAll(".reveal").forEach((element) => observer.observe(element));
} else {
  document.querySelectorAll(".reveal").forEach((element) => element.classList.add("is-visible"));
  document.querySelectorAll(".impact-value").forEach((metric) => {
    metric.textContent = `${metric.dataset.value}${metric.dataset.suffix}`;
  });
}
