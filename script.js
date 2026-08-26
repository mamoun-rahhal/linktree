// Renders the page from the data in config.js (PROFILE, SOCIAL_LINKS, PORTFOLIO).
// No external icon library — a small inline SVG set with a generic fallback.

const ICONS = {
  instagram:
    '<rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="17.5" cy="6.5" r="1.2" fill="currentColor"/>',
  whatsapp:
    '<path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15L2 22l5.2-1.4A10 10 0 1 0 12 2zm0 18a8 8 0 0 1-4.1-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8 8 0 1 1 12 20zm4.4-5.9c-.2-.1-1.4-.7-1.6-.8-.2-.1-.4-.1-.5.1s-.6.8-.7.9-.3.2-.5.1a6.6 6.6 0 0 1-3.3-2.9c-.2-.4.2-.4.6-1.2.1-.2 0-.4 0-.5s-.5-1.3-.7-1.7-.4-.4-.5-.4h-.5a1 1 0 0 0-.7.3 2.9 2.9 0 0 0-.9 2.1c0 1.3.9 2.5 1 2.7.1.2 1.8 2.8 4.4 3.8a5 5 0 0 0 3 .2 2.6 2.6 0 0 0 1.7-1.2c.2-.3.2-.6.1-.7z"/>',
  github:
    '<path fill="currentColor" d="M12 2a10 10 0 0 0-3.2 19.5c.5.1.7-.2.7-.5v-1.7c-2.8.6-3.4-1.3-3.4-1.3-.4-1.1-1-1.4-1-1.4-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.5 2.3 1.1 2.9.8.1-.7.4-1.1.6-1.4-2.2-.2-4.6-1.1-4.6-5a3.9 3.9 0 0 1 1-2.7 3.6 3.6 0 0 1 .1-2.7s.9-.3 2.9 1a10 10 0 0 1 5.2 0c2-1.3 2.9-1 2.9-1a3.6 3.6 0 0 1 .1 2.7 3.9 3.9 0 0 1 1 2.7c0 3.9-2.4 4.8-4.6 5 .3.3.6.9.6 1.8v2.7c0 .3.2.6.7.5A10 10 0 0 0 12 2z"/>',
  linkedin:
    '<rect x="3" y="3" width="18" height="18" rx="3" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="7.5" cy="8" r="1.3" fill="currentColor"/><path d="M6.5 11h2v7h-2zM11 11h2v1.3c.5-.8 1.3-1.5 2.6-1.5 2 0 3 1.3 3 3.7V18h-2v-3.1c0-1.2-.4-2-1.5-2s-1.6.7-1.6 2V18h-2z" fill="currentColor"/>',
  x: '<path fill="currentColor" d="M4 4l7 8.4L4.3 20H6l5.8-6.6L16.5 20H20l-7.3-8.8L19.4 4H17.8l-5.4 6.1L8 4z"/>',
  youtube:
    '<rect x="2.5" y="5.5" width="19" height="13" rx="3.5" fill="none" stroke="currentColor" stroke-width="2"/><path d="M10.5 9.5v5l4.5-2.5z" fill="currentColor"/>',
  tiktok:
    '<path fill="currentColor" d="M14 3h2.2a5 5 0 0 0 4 4.2v2.2a7.2 7.2 0 0 1-4-1.2v6.4a5.4 5.4 0 1 1-5.4-5.4c.2 0 .5 0 .7.1v2.3a3 3 0 1 0 2.5 3V3z"/>',
  facebook:
    '<circle cx="12" cy="12" r="10" fill="none" stroke="currentColor" stroke-width="2"/><path d="M13.5 21v-6.5H15l.4-2.5h-1.9V10c0-.7.2-1.2 1.2-1.2H15V6.5c-.2 0-1-.1-1.9-.1-1.9 0-3.1 1.1-3.1 3.2v2.4H8v2.5h2v6.5z" fill="currentColor"/>',
  telegram:
    '<circle cx="12" cy="12" r="10" fill="none" stroke="currentColor" stroke-width="2"/><path d="M6.5 12.3l10-4.1c.5-.2.9.2.7.8l-1.7 8c-.1.5-.4.6-.8.4l-2.6-1.9-1.3 1.2c-.1.1-.3.2-.5.2l.2-2.7 5-4.5-6.1 3.9-2.6-.8c-.5-.2-.5-.5.1-.5z" fill="currentColor"/>',
  email:
    '<rect x="3" y="5" width="18" height="14" rx="2" fill="none" stroke="currentColor" stroke-width="2"/><path d="M4 6.5l8 6 8-6" fill="none" stroke="currentColor" stroke-width="2"/>',
  website:
    '<circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="2"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" fill="none" stroke="currentColor" stroke-width="1.5"/>',
};

const FALLBACK_ICON =
  '<path fill="none" stroke="currentColor" stroke-width="2" d="M10 14a4 4 0 0 0 6 0l3-3a4 4 0 0 0-6-6l-1.5 1.5M14 10a4 4 0 0 0-6 0l-3 3a4 4 0 0 0 6 6l1.5-1.5"/>';

function iconSvg(name) {
  const inner = ICONS[name] || FALLBACK_ICON;
  return `<svg viewBox="0 0 24 24" aria-hidden="true">${inner}</svg>`;
}

function renderProfile() {
  const { name, tagline, avatar } = PROFILE;
  document.getElementById("name").textContent = name || "";
  document.getElementById("tagline").textContent = tagline || "";
  if (avatar) {
    const img = document.getElementById("avatar");
    img.src = avatar;
    img.alt = name || "";
    img.hidden = false;
  }
  document.title = name ? `${name} — Links & Portfolio` : "Links & Portfolio";
}

function renderLinks() {
  const container = document.getElementById("links");
  for (const link of SOCIAL_LINKS) {
    const a = document.createElement("a");
    a.className = "link-btn";
    a.href = link.url;
    a.target = "_blank";
    a.rel = "noopener noreferrer";
    a.innerHTML = iconSvg(link.icon);
    const label = document.createElement("span");
    label.textContent = link.label;
    a.appendChild(label);
    container.appendChild(a);
  }
}

function renderPortfolio() {
  const grid = document.getElementById("portfolio-grid");
  const section = grid.closest(".portfolio");
  if (!PORTFOLIO || PORTFOLIO.length === 0) {
    section.hidden = true;
    return;
  }
  for (const item of PORTFOLIO) {
    const a = document.createElement("a");
    a.className = "portfolio-card";
    a.href = item.url;
    a.target = "_blank";
    a.rel = "noopener noreferrer";

    if (item.image) {
      const img = document.createElement("img");
      img.src = item.image;
      img.alt = "";
      a.appendChild(img);
    }
    const h3 = document.createElement("h3");
    h3.textContent = item.title;
    const p = document.createElement("p");
    p.textContent = item.description;
    a.append(h3, p);
    grid.appendChild(a);
  }
}

renderProfile();
renderLinks();
renderPortfolio();
