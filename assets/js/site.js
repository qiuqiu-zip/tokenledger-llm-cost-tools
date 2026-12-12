(function () {
  async function loadMonetization() {
    try {
      const res = await fetch("/config/monetization.json", { cache: "no-store" });
      if (!res.ok) return;
      const cfg = await res.json();

      // Top sponsor bar
      const bar = document.getElementById("sponsor-bar");
      if (bar && cfg.topBanner && cfg.topBanner.enabled) {
        const rel = cfg.topBanner.url.startsWith("http") ? ' target="_blank" rel="noopener sponsored"' : "";
        bar.innerHTML = `<span class="badge">${cfg.topBanner.badge}</span><span>${cfg.topBanner.text}</span><a class="cta" href="${cfg.topBanner.url}"${rel}>${cfg.topBanner.ctaText}</a>`;
      }

      // Featured cards container
      const slot = document.getElementById("featured-partners");
      if (slot && Array.isArray(cfg.featuredCards) && cfg.featuredCards.length) {
        slot.innerHTML = `
          <div class="grid-2">
            ${cfg.featuredCards
              .map((c) => {
                const rel = c.url.startsWith("http") ? ' target="_blank" rel="noopener sponsored"' : "";
                return `<div class="featured-card">
                  <div class="f-badge">${c.badge}</div>
                  <h3>${c.name}</h3>
                  <p>${c.desc}</p>
                  <a class="btn btn-sm" href="${c.url}"${rel}>${c.cta}</a>
                </div>`;
              })
              .join("")}
          </div>`;
      }

      // Optional GA4
      if (cfg.analytics && cfg.analytics.ga4Id) {
        const s = document.createElement("script");
        s.async = true;
        s.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(cfg.analytics.ga4Id)}`;
        document.head.appendChild(s);
        window.dataLayer = window.dataLayer || [];
        function gtag() { window.dataLayer.push(arguments); }
        gtag("js", new Date());
        gtag("config", cfg.analytics.ga4Id);
      }
    } catch (_) {}
  }

  function highlightNav() {
    const path = location.pathname;
    document.querySelectorAll("nav.main-nav a").forEach((a) => {
      const href = a.getAttribute("href");
      if (href === path || (href !== "/" && path.startsWith(href.replace(/index\.html$/, "")))) {
        a.classList.add("active");
      }
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    highlightNav();
    loadMonetization();
  });
})();
