/* ============================================================================
   HomePaint — Google AdSense Configuration
   Status: NOT ACTIVE until the site owner connects an approved AdSense account.
   Official site: https://adsense.google.com/

   HOW TO ENABLE AFTER APPROVAL:
   1. Set `enabled: true`.
   2. Paste your real AdSense publisher ID (e.g. "ca-pub-1234567890123456").
   3. Paste the real data-ad-slot IDs generated in your AdSense dashboard.
   4. Do NOT place ad slots inside the Photo Painting Studio controls area.
   ============================================================================ */

window.HOMEPAINT_ADS_CONFIG = {
  enabled: false,
  publisherId: "", // Replace with your approved ca-pub-XXXXXXXXXXXXXXXX after approval
  slots: {
    topBanner: "",      // Responsive horizontal unit below hero / page header
    inContent: "",      // Responsive in-article / between-section unit
    sidebar: "",        // Responsive display unit on guide/calculator pages (never inside editor)
    footerBanner: ""    // Responsive unit above footer
  },
  // Set to true only on pages eligible for ads; Photo Painting Studio keeps ads strictly away from editor UI
  showOnStudio: false
};
