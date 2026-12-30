(() => {
  "use strict";
  const cfg = window.EVERGLADES_CONFIG || {};
  const discord = cfg.discordUrl || "https://discord.gg/YOUR_INVITE_HERE";
  const host = cfg.fivemConnect || "everglades.vyrixhosting.tech";
  document.querySelectorAll(".discord-link").forEach(a => {
    a.href = discord;
    if (discord.includes("YOUR_INVITE_HERE")) {
      a.addEventListener("click", e => { e.preventDefault(); alert("Add your Discord invite in config.js first."); });
    }
  });
  document.querySelectorAll(".fivem-link").forEach(a => {
    a.href = "fivem://connect/" + host;
    a.setAttribute("aria-label", "Connect to Everglades Roleplay in FiveM");
    a.addEventListener("click", e => {
      if (!host) { e.preventDefault(); alert("Set the FiveM connection address in config.js."); }
    });
  });
  document.querySelectorAll("[data-year]").forEach(el => el.textContent = new Date().getFullYear());
  const header = document.querySelector(".site-header");
  const onScroll = () => header?.classList.toggle("scrolled", window.scrollY > 12);
  onScroll(); window.addEventListener("scroll", onScroll, {passive:true});
  const toggle = document.querySelector(".nav-toggle"), nav = document.querySelector(".main-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const open = toggle.getAttribute("aria-expanded") !== "true";
      toggle.setAttribute("aria-expanded", String(open)); nav.classList.toggle("open", open);
    });
    nav.addEventListener("click", e => {
      if (e.target.closest("a")) { nav.classList.remove("open"); toggle.setAttribute("aria-expanded","false"); }
    });
    document.addEventListener("keydown", e => {
      if (e.key === "Escape") { nav.classList.remove("open"); toggle.setAttribute("aria-expanded","false"); toggle.focus(); }
    });
  }
  const targets = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add("visible"); observer.unobserve(entry.target); }
    }), {threshold:.08, rootMargin:"0px 0px -30px 0px"});
    targets.forEach(el => observer.observe(el));
  } else targets.forEach(el => el.classList.add("visible"));
})();