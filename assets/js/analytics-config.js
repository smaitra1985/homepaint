/* ============================================================================
   homepaintingtool.com — Google Analytics 4 & Search Console Configuration
   ----------------------------------------------------------------------------
   HOW TO ACTIVATE (takes 10 seconds once you create your Google accounts):
   1. Google Analytics 4 (https://analytics.google.com/):
      - Create a GA4 Web Data Stream for https://homepaintingtool.com
      - Paste your real Measurement ID below (format: "G-XXXXXXXXXX")
      - Set enabled: true
   2. Google Search Console (https://search.google.com/search-console):
      - Choose "HTML tag" verification method
      - Copy ONLY the content="..." code value
      - Paste it into searchConsoleToken below (or directly in <head> of index.html)
      - Submit sitemap: https://homepaintingtool.com/sitemap.xml

   IMPORTANT: Leave both blank while unconfigured. No fake IDs are used and
   zero external tracking scripts load until enabled === true with a real ID.
   ============================================================================ */

window.HP_ANALYTICS = {
  enabled: false,
  gaMeasurementId: "",      // Example: "G-XXXXXXXXXX"
  searchConsoleToken: ""    // Example: "your-google-site-verification-token"
};

(function () {
  "use strict";
  const cfg = window.HP_ANALYTICS || {};

  // Inject Google Search Console meta verification tag if provided
  if (cfg.searchConsoleToken && !document.querySelector('meta[name="google-site-verification"]')) {
    const meta = document.createElement("meta");
    meta.name = "google-site-verification";
    meta.content = String(cfg.searchConsoleToken).trim();
    document.head.appendChild(meta);
  }

  // Load Google Analytics 4 (gtag.js) only when explicitly enabled with a valid G- ID.
  // Reuse the existing gtag.js loader if Google Ads (AW-...) already loaded it in <head>.
  if (cfg.enabled && /^G-[A-Z0-9]+$/i.test(String(cfg.gaMeasurementId || "").trim())) {
    const id = String(cfg.gaMeasurementId).trim();
    const hasGtagLoader = !!document.querySelector('script[src*="googletagmanager.com/gtag/js"]');
    if (!hasGtagLoader) {
      const s = document.createElement("script");
      s.async = true;
      s.src = "https://www.googletagmanager.com/gtag/js?id=" + encodeURIComponent(id);
      document.head.appendChild(s);
    }

    window.dataLayer = window.dataLayer || [];
    if (typeof window.gtag !== "function") {
      window.gtag = function () { window.dataLayer.push(arguments); };
      window.gtag("js", new Date());
    }
    window.gtag("config", id, { anonymize_ip: true });
  }
})();
