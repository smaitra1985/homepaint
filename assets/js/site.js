/* ============================================================================
   HomePaint — Shared Site Shell, Navigation, Helpers & AdSense Loader
   ============================================================================ */

(function () {
  "use strict";

  const BRAND_SVG = `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 11V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v5h16Z"/><path d="M19 8h2a1 1 0 0 1 1 1v3a2 2 0 0 1-2 2h-6a2 2 0 0 0-2 2v1"/><rect x="10" y="17" width="4" height="5" rx="1"/></svg>`;

  function currentPage() {
    const path = (window.location.pathname || "").split("/").pop();
    return path === "" ? "index.html" : path.toLowerCase();
  }

  function isActive(href) {
    return currentPage() === href.toLowerCase() ? " active" : "";
  }

  function renderHeader() {
    const el = document.getElementById("site-header");
    if (!el) return;

    el.innerHTML = `
      <a class="skip-link" href="#main-content">Skip to main content</a>
      <header class="site-header" role="banner">
        <div class="container header-inner">
          <a href="index.html" class="brand" aria-label="homepaintingtool.com Home">
            <img src="assets/images/logo-homepaintingtool.png" alt="homepaintingtool.com logo" class="brand-logo-img" />
          </a>

          <nav class="main-nav" aria-label="Primary navigation">
            <a href="index.html" class="nav-link${isActive("index.html")}">Home</a>
            <a href="photo-painting-studio.html" class="nav-link${isActive("photo-painting-studio.html")}">Photo Studio</a>

            <div class="nav-dropdown">
              <button type="button" class="nav-dropdown-btn" aria-expanded="false">
                Ideas <span aria-hidden="true" style="font-size:0.7em">▾</span>
              </button>
              <div class="nav-dropdown-menu" role="menu">
                <a href="interior-painting-ideas.html" role="menuitem">Interior Painting Ideas<span>18 room styles &amp; HEX palettes</span></a>
                <a href="exterior-painting-ideas.html" role="menuitem">Exterior Painting Ideas<span>15 house elevations &amp; facades</span></a>
                <a href="ready-made-projects.html" role="menuitem">Ready-Made Projects<span>Complete whole-home colour sets</span></a>
                <a href="painting-brushes-and-tools.html" role="menuitem">Brushes &amp; Rollers Guide<span>Roller, trim, flat, sponge &amp; fan tools</span></a>
              </div>
            </div>

            <div class="nav-dropdown">
              <button type="button" class="nav-dropdown-btn" aria-expanded="false">
                Colours <span aria-hidden="true" style="font-size:0.7em">▾</span>
              </button>
              <div class="nav-dropdown-menu" role="menu">
                <a href="colour-combination-generator.html" role="menuitem">Colour Combination Generator<span>11 harmony &amp; Indian palette modes</span></a>
                <a href="paint-brand-and-shade-explorer.html" role="menuitem">Brand &amp; Shade Explorer<span>23 Indian &amp; world paint brands</span></a>
              </div>
            </div>

            <div class="nav-dropdown">
              <button type="button" class="nav-dropdown-btn" aria-expanded="false">
                Calculators <span aria-hidden="true" style="font-size:0.7em">▾</span>
              </button>
              <div class="nav-dropdown-menu" role="menu">
                <a href="paint-calculator.html" role="menuitem">Paint Calculator<span>Paint, primer, putty &amp; coverage</span></a>
                <a href="wall-area-calculator.html" role="menuitem">Wall Area Calculator<span>Multi-room sq ft / sq m area</span></a>
                <a href="painting-cost-calculator.html" role="menuitem">Painting Cost Calculator<span>Interior &amp; exterior budget estimate</span></a>
              </div>
            </div>

            <a href="painting-guides.html" class="nav-link${isActive("painting-guides.html")}">Guides</a>
          </nav>

          <a href="photo-painting-studio.html" class="btn btn-primary btn-sm header-cta">Design My Room</a>

          <button type="button" class="mobile-menu-toggle" id="mobileMenuOpen" aria-label="Open menu" aria-controls="mobileDrawer" aria-expanded="false">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg>
          </button>
        </div>
      </header>

      <div class="mobile-drawer-backdrop" id="mobileBackdrop"></div>
      <aside class="mobile-drawer" id="mobileDrawer" aria-label="Mobile navigation" aria-hidden="true">
        <div class="mobile-drawer-header">
          <a href="index.html" class="brand" aria-label="homepaintingtool.com Home">
            <img src="assets/images/logo-homepaintingtool.png" alt="homepaintingtool.com logo" class="brand-logo-img" style="height:36px;max-width:190px;" />
          </a>
          <button type="button" class="modal-close" id="mobileMenuClose" aria-label="Close menu">&times;</button>
        </div>
        <div class="mobile-drawer-body">
          <a href="index.html" class="${isActive("index.html").trim()}">Home</a>
          <a href="photo-painting-studio.html" class="${isActive("photo-painting-studio.html").trim()}">Photo Painting Studio</a>

          <div class="mobile-nav-group">Painting Ideas &amp; Brushes</div>
          <a href="interior-painting-ideas.html" class="${isActive("interior-painting-ideas.html").trim()}">Interior Painting Ideas</a>
          <a href="exterior-painting-ideas.html" class="${isActive("exterior-painting-ideas.html").trim()}">Exterior Painting Ideas</a>
          <a href="ready-made-projects.html" class="${isActive("ready-made-projects.html").trim()}">Ready-Made Projects</a>
          <a href="painting-brushes-and-tools.html" class="${isActive("painting-brushes-and-tools.html").trim()}">Brushes &amp; Rollers Guide</a>

          <div class="mobile-nav-group">Colours &amp; Brands</div>
          <a href="colour-combination-generator.html" class="${isActive("colour-combination-generator.html").trim()}">Colour Combination Generator</a>
          <a href="paint-brand-and-shade-explorer.html" class="${isActive("paint-brand-and-shade-explorer.html").trim()}">Paint Brand &amp; Shade Explorer</a>

          <div class="mobile-nav-group">Calculators</div>
          <a href="paint-calculator.html" class="${isActive("paint-calculator.html").trim()}">Paint Calculator</a>
          <a href="wall-area-calculator.html" class="${isActive("wall-area-calculator.html").trim()}">Wall Area Calculator</a>
          <a href="painting-cost-calculator.html" class="${isActive("painting-cost-calculator.html").trim()}">Painting Cost Calculator</a>

          <div class="mobile-nav-group">Learn &amp; Info</div>
          <a href="painting-guides.html" class="${isActive("painting-guides.html").trim()}">Painting Guides</a>
          <a href="about-us.html" class="${isActive("about-us.html").trim()}">About Us</a>
          <a href="contact-us.html" class="${isActive("contact-us.html").trim()}">Contact Us</a>
          <a href="privacy-policy.html" class="${isActive("privacy-policy.html").trim()}">Privacy Policy</a>
          <a href="terms-and-conditions.html" class="${isActive("terms-and-conditions.html").trim()}">Terms &amp; Conditions</a>
          <a href="disclaimer.html" class="${isActive("disclaimer.html").trim()}">Disclaimer</a>
        </div>
      </aside>
    `;

    const openBtn = document.getElementById("mobileMenuOpen");
    const closeBtn = document.getElementById("mobileMenuClose");
    const drawer = document.getElementById("mobileDrawer");
    const backdrop = document.getElementById("mobileBackdrop");

    function setDrawer(open) {
      drawer.classList.toggle("open", open);
      backdrop.classList.toggle("open", open);
      drawer.setAttribute("aria-hidden", String(!open));
      openBtn.setAttribute("aria-expanded", String(open));
      document.body.style.overflow = open ? "hidden" : "";
    }

    if (openBtn) openBtn.addEventListener("click", () => setDrawer(true));
    if (closeBtn) closeBtn.addEventListener("click", () => setDrawer(false));
    if (backdrop) backdrop.addEventListener("click", () => setDrawer(false));
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && drawer.classList.contains("open")) setDrawer(false);
    });

    // Click-friendly dropdowns on touch tablets
    el.querySelectorAll(".nav-dropdown-btn").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const dd = btn.closest(".nav-dropdown");
        const willOpen = !dd.classList.contains("open");
        el.querySelectorAll(".nav-dropdown.open").forEach((o) => {
          o.classList.remove("open");
          o.querySelector(".nav-dropdown-btn").setAttribute("aria-expanded", "false");
        });
        dd.classList.toggle("open", willOpen);
        btn.setAttribute("aria-expanded", String(willOpen));
      });
    });
    document.addEventListener("click", () => {
      el.querySelectorAll(".nav-dropdown.open").forEach((o) => {
        o.classList.remove("open");
        o.querySelector(".nav-dropdown-btn").setAttribute("aria-expanded", "false");
      });
    });
  }

  function renderFooter() {
    const el = document.getElementById("site-footer");
    if (!el) return;
    const year = new Date().getFullYear();

    el.innerHTML = `
      <footer class="site-footer" role="contentinfo">
        <div class="container">
          <div class="footer-grid">
            <div>
              <a href="index.html" class="footer-logo-wrap" aria-label="homepaintingtool.com Home">
                <img src="assets/images/logo-homepaintingtool.png" alt="homepaintingtool.com logo" class="footer-logo-img" loading="lazy" />
              </a>
              <p class="footer-tagline">Imagine It. Paint It. Make It Home.</p>
              <p style="font-size:0.9rem;max-width:34ch;color:rgba(255,255,255,0.75);">
                A free, browser-based manual wall paint visualizer, colour combination planner, painting calculator suite and practical home painting guide. No login required. No paid AI APIs. Your photos stay on your device.
              </p>
            </div>

            <div>
              <h4>Visualizers &amp; Ideas</h4>
              <ul class="footer-links">
                <li><a href="photo-painting-studio.html">Photo Painting Studio</a></li>
                <li><a href="interior-painting-ideas.html">Interior Painting Ideas</a></li>
                <li><a href="exterior-painting-ideas.html">Exterior Painting Ideas</a></li>
                <li><a href="ready-made-projects.html">Ready-Made Projects</a></li>
                <li><a href="painting-brushes-and-tools.html">Brushes &amp; Rollers Guide</a></li>
                <li><a href="colour-combination-generator.html">Colour Combination Generator</a></li>
                <li><a href="paint-brand-and-shade-explorer.html">Brand &amp; Shade Explorer</a></li>
              </ul>
            </div>

            <div>
              <h4>Tools &amp; Guides</h4>
              <ul class="footer-links">
                <li><a href="paint-calculator.html">Paint Calculator</a></li>
                <li><a href="wall-area-calculator.html">Wall Area Calculator</a></li>
                <li><a href="painting-cost-calculator.html">Painting Cost Calculator</a></li>
                <li><a href="painting-guides.html">Painting Guides &amp; Tips</a></li>
              </ul>
            </div>

            <div>
              <h4>About &amp; Policies</h4>
              <ul class="footer-links">
                <li><a href="about-us.html">About Us</a></li>
                <li><a href="contact-us.html">Contact Us</a></li>
                <li><a href="privacy-policy.html">Privacy Policy</a></li>
                <li><a href="terms-and-conditions.html">Terms and Conditions</a></li>
                <li><a href="disclaimer.html">Disclaimer</a></li>
              </ul>
            </div>
          </div>

          <div class="footer-bottom">
            <span>&copy; ${year} homepaintingtool.com. All rights reserved. Free core tools — processed locally in your browser.</span>
            <span>Digital HEX swatches are approximate; test physical paint samples before painting. Not affiliated with any paint brand.</span>
          </div>
        </div>
      </footer>
    `;
  }

  function showToast(msg) {
    let t = document.getElementById("hp-toast");
    if (!t) {
      t = document.createElement("div");
      t.id = "hp-toast";
      t.className = "toast";
      t.setAttribute("role", "status");
      t.setAttribute("aria-live", "polite");
      document.body.appendChild(t);
    }
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => t.classList.remove("show"), 2600);
  }

  function copyText(text, label) {
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(
        () => showToast(label || `Copied ${text}`),
        () => fallbackCopy(text, label)
      );
    } else {
      fallbackCopy(text, label);
    }
  }

  function fallbackCopy(text, label) {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand("copy");
      showToast(label || `Copied ${text}`);
    } catch (_) {
      showToast(`Copy: ${text}`);
    }
    document.body.removeChild(ta);
  }

  // Colour math utilities
  function normalizeHex(hex) {
    if (!hex) return "#FFFFFF";
    let h = String(hex).trim().replace(/^#/, "");
    if (h.length === 3) h = h.split("").map((c) => c + c).join("");
    if (!/^[0-9a-fA-F]{6}$/.test(h)) return null;
    return "#" + h.toUpperCase();
  }

  function hexToRgb(hex) {
    const n = normalizeHex(hex) || "#FFFFFF";
    const num = parseInt(n.slice(1), 16);
    return { r: (num >> 16) & 255, g: (num >> 8) & 255, b: num & 255 };
  }

  function rgbToHex(r, g, b) {
    const clamp = (v) => Math.max(0, Math.min(255, Math.round(v)));
    return (
      "#" +
      [clamp(r), clamp(g), clamp(b)]
        .map((v) => v.toString(16).padStart(2, "0"))
        .join("")
        .toUpperCase()
    );
  }

  function rgbToHsl(r, g, b) {
    r /= 255; g /= 255; b /= 255;
    const max = Math.max(r, g, b), min = Math.min(r, g, b);
    let h = 0, s = 0;
    const l = (max + min) / 2;
    if (max !== min) {
      const d = max - min;
      s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
      switch (max) {
        case r: h = (g - b) / d + (g < b ? 6 : 0); break;
        case g: h = (b - r) / d + 2; break;
        case b: h = (r - g) / d + 4; break;
      }
      h /= 6;
    }
    return { h: Math.round(h * 360), s: Math.round(s * 100), l: Math.round(l * 100) };
  }

  function hslToRgb(h, s, l) {
    h = ((h % 360) + 360) % 360;
    s = Math.max(0, Math.min(100, s)) / 100;
    l = Math.max(0, Math.min(100, l)) / 100;
    const c = (1 - Math.abs(2 * l - 1)) * s;
    const x = c * (1 - Math.abs(((h / 60) % 2) - 1));
    const m = l - c / 2;
    let r = 0, g = 0, b = 0;
    if (h < 60) { r = c; g = x; }
    else if (h < 120) { r = x; g = c; }
    else if (h < 180) { g = c; b = x; }
    else if (h < 240) { g = x; b = c; }
    else if (h < 300) { r = x; b = c; }
    else { r = c; b = x; }
    return { r: Math.round((r + m) * 255), g: Math.round((g + m) * 255), b: Math.round((b + m) * 255) };
  }

  function hslToHex(h, s, l) {
    const { r, g, b } = hslToRgb(h, s, l);
    return rgbToHex(r, g, b);
  }

  function colourDistance(hexA, hexB) {
    const a = hexToRgb(hexA), b = hexToRgb(hexB);
    return Math.hypot(a.r - b.r, a.g - b.g, a.b - b.b);
  }

  function contrastText(hex) {
    const { r, g, b } = hexToRgb(hex);
    const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
    return lum > 0.62 ? "#1F2421" : "#FFFFFF";
  }

  function studioLink({ main, secondary, accent, label, sample }) {
    const params = new URLSearchParams();
    if (main) params.set("main", main);
    if (secondary) params.set("secondary", secondary);
    if (accent) params.set("accent", accent);
    if (label) params.set("label", label);
    if (sample) params.set("sample", sample);
    return `photo-painting-studio.html?${params.toString()}`;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  // AdSense initialization — strictly dormant until owner sets enabled: true and valid publisherId
  function initAdSense() {
    const cfg = window.HomePaint_ADS_CONFIG;
    if (!cfg || !cfg.enabled || !/^ca-pub-\d{10,20}$/.test(cfg.publisherId || "")) {
      return;
    }
    const isStudio = currentPage() === "photo-painting-studio.html";
    if (isStudio && !cfg.showOnStudio) return;

    const slots = document.querySelectorAll("[data-ad-slot]");
    if (!slots.length) return;

    // Load official AdSense script once
    if (!document.getElementById("hp-adsense-script")) {
      const s = document.createElement("script");
      s.id = "hp-adsense-script";
      s.async = true;
      s.crossOrigin = "anonymous";
      s.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${encodeURIComponent(cfg.publisherId)}`;
      document.head.appendChild(s);
    }

    slots.forEach((wrapper) => {
      const key = wrapper.getAttribute("data-ad-slot");
      const slotId = cfg.slots && cfg.slots[key];
      if (!slotId) return;
      wrapper.classList.add("ad-enabled");
      wrapper.innerHTML = `
        <div class="ad-slot-label">Advertisement</div>
        <ins class="adsbygoogle"
             style="display:block"
             data-ad-client="${escapeHtml(cfg.publisherId)}"
             data-ad-slot="${escapeHtml(slotId)}"
             data-ad-format="auto"
             data-full-width-responsive="true"></ins>
      `;
      try {
        (window.adsbygoogle = window.adsbygoogle || []).push({});
      } catch (_) {}
    });
  }

  // Reveal animations & scroll progress bar
  function initScrollProgress() {
    if (document.getElementById("hp-scroll-progress")) return;
    const bar = document.createElement("div");
    bar.id = "hp-scroll-progress";
    bar.className = "scroll-progress";
    bar.setAttribute("aria-hidden", "true");
    document.body.appendChild(bar);

    let ticking = false;
    window.addEventListener("scroll", () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const doc = document.documentElement;
        const max = Math.max(1, doc.scrollHeight - doc.clientHeight);
        bar.style.width = Math.min(100, (window.scrollY / max) * 100) + "%";
        ticking = false;
      });
    }, { passive: true });
  }

  function initReveal() {
    initScrollProgress();
    const els = document.querySelectorAll(".fade-up, .scale-in");
    if (!els.length) return;
    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("visible"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("visible");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -24px 0px" }
    );
    els.forEach((el) => io.observe(el));
  }

  window.HomePaint = {
    showToast,
    copyText,
    normalizeHex,
    hexToRgb,
    rgbToHex,
    rgbToHsl,
    hslToRgb,
    hslToHex,
    colourDistance,
    contrastText,
    studioLink,
    escapeHtml
  };

  document.addEventListener("DOMContentLoaded", () => {
    renderHeader();
    renderFooter();
    initReveal();
    initAdSense();
  });
})();
