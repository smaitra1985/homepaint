/* ============================================================================
   HomePaint — Shared Site Shell, Navigation, Helpers & AdSense Loader
   ============================================================================ */

(function () {
  "use strict";

  // Flat vector logo: minimal paint roller icon + clean wordmark (cream, forest green, terracotta)
  function brandLogoSvg(darkBg) {
    const wordColor = darkBg ? "#FAF7F2" : "#1E4434";
    const tldColor = darkBg ? "#E4A48A" : "#B86144";
    const rollerBg = darkBg ? "#2C5945" : "#FAF7F2";
    const rollerBorder = darkBg ? "#4E7D67" : "#D9CBB8";
    const handleColor = darkBg ? "#E4A48A" : "#B86144";
    const barColor = darkBg ? "#FAF7F2" : "#1E4434";
    return `<svg class="brand-logo-svg" viewBox="0 0 250 40" width="218" height="35" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="homepaintingtool.com">
      <rect x="1" y="3" width="34" height="34" rx="10" fill="${rollerBg}" stroke="${rollerBorder}" stroke-width="1.5"/>
      <rect x="8" y="9.5" width="16.5" height="8" rx="2.5" fill="${handleColor}"/>
      <path d="M24.5 13.5H27.2C28.3 13.5 29 14.3 29 15.3V18.3C29 19.3 28.3 20.1 27.2 20.1H19.8C18.7 20.1 18 20.9 18 21.9V24.5" stroke="${barColor}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
      <rect x="15.8" y="23.5" width="4.4" height="7.5" rx="1.8" fill="${barColor}"/>
      <text x="44" y="26.5" font-family="'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif" font-size="18.5" font-weight="700" letter-spacing="-0.03em" fill="${wordColor}">homepaintingtool<tspan fill="${tldColor}" font-weight="600">.com</tspan></text>
    </svg>`;
  }

  // Exact natural pixel dimensions map for CLS-free dynamic <img> rendering
  const IMG_DIMS = {
    "assets/images/hero-exterior-indian.jpg": [1280, 720],
    "assets/images/hero-living-room.jpg": [1280, 720],
    "assets/images/ext-single-floor.jpg": [1152, 864],
    "assets/images/ext-villa.jpg": [1152, 864],
    "assets/images/ind-ext-apartment-flat.jpg": [1152, 864],
    "assets/images/ind-ext-bungalow.jpg": [1152, 864],
    "assets/images/ind-ext-middleclass-duplex.jpg": [1152, 864],
    "assets/images/ind-ext-single-town.jpg": [1152, 864],
    "assets/images/ind-flat-balcony.jpg": [1152, 864],
    "assets/images/ind-middleclass-bedroom.jpg": [1152, 864],
    "assets/images/ind-middleclass-hall.jpg": [1152, 864],
    "assets/images/ind-modular-kitchen.jpg": [1152, 864],
    "assets/images/int-dining-room.jpg": [1152, 864],
    "assets/images/int-home-office.jpg": [1152, 864],
    "assets/images/int-kids-bedroom.jpg": [1152, 864],
    "assets/images/int-luxury-living.jpg": [1152, 864],
    "assets/images/int-master-bedroom.jpg": [1152, 864],
    "assets/images/int-small-living.jpg": [1152, 864],
    "assets/images/int-traditional-indian.jpg": [1152, 864],
    "assets/images/sample-bedroom.jpg": [1152, 864],
    "assets/images/sample-living-room.jpg": [1152, 864],
    "assets/images/ext-boundary-wall.jpg": [960, 720],
    "assets/images/ext-bungalow-corner.jpg": [960, 720],
    "assets/images/ext-contemporary-slate.jpg": [960, 720],
    "assets/images/ext-duplex-porch.jpg": [960, 720],
    "assets/images/ext-gate-entrance.jpg": [960, 720],
    "assets/images/ext-three-floor.jpg": [960, 720],
    "assets/images/ext-traditional-heritage.jpg": [960, 720],
    "assets/images/int-bathroom-spa.jpg": [960, 720],
    "assets/images/int-coastal-flat.jpg": [960, 720],
    "assets/images/int-hallway-foyer.jpg": [960, 720],
    "assets/images/int-modern-kitchen.jpg": [960, 720],
    "assets/images/int-staircase-twotone.jpg": [960, 720],
    "assets/images/int-study-nook.jpg": [960, 720],
    "assets/images/vastu-living-room.jpg": [1080, 810],
    "assets/images/vastu-master-bedroom.jpg": [1080, 810],
    "assets/images/vastu-kids-bedroom.jpg": [1080, 810],
    "assets/images/vastu-kitchen.jpg": [1080, 810],
    "assets/images/vastu-pooja-room.jpg": [1080, 810],
    "assets/images/vastu-study-room.jpg": [1080, 810],
    "assets/images/vastu-dining-room.jpg": [1080, 810],
    "assets/images/vastu-exterior-entrance.jpg": [1080, 810],
    "assets/images/vastu-wall-art-east.jpg": [960, 720],
    "assets/images/vastu-wall-art-sw.jpg": [960, 720],
    "assets/images/vastu-front-garden.jpg": [960, 720],
    "assets/images/vastu-balcony-herbs.jpg": [960, 720],
    "assets/images/guide-paint-types.jpg": [960, 720],
    "assets/images/guide-wall-putty.jpg": [960, 720],
    "assets/images/guide-brushes-rollers.jpg": [960, 720],
    "assets/images/guide-door-paints.jpg": [960, 720],
    "assets/images/guide-floor-paints.jpg": [960, 720],
    "assets/images/guide-enamel-paint.jpg": [960, 720],
    "assets/images/guide-wall-maintenance.jpg": [960, 720],
    "assets/images/guide-snow-house-care.jpg": [960, 720],
    "assets/images/guide-heat-house-care.jpg": [960, 720],
    "assets/images/guide-rainy-monsoon-care.jpg": [960, 720],
    "assets/images/guide-putty-design-trowel.jpg": [960, 720],
    "assets/images/guide-paint-design-geometric.jpg": [960, 720]
  };

  function imgDimAttrs(src) {
    const clean = String(src || "").split("?")[0];
    const pair = IMG_DIMS[clean];
    return pair ? `width="${pair[0]}" height="${pair[1]}"` : "";
  }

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
    const isStudioPage = currentPage() === "photo-painting-studio.html";

    el.innerHTML = `
      <a class="skip-link" href="#main-content">Skip to main content</a>
      <header class="site-header" role="banner">
        <div class="container header-inner">
          <a href="/" class="brand" aria-label="homepaintingtool.com Home">
            <img src="assets/images/logo-homepaintingtool-nav.png?v=20261225d" alt="homepaintingtool.com logo" class="brand-logo-img" width="420" height="145" decoding="async" fetchpriority="high" />
          </a>

          <nav class="main-nav" aria-label="Primary navigation">
            <a href="/" class="nav-link${isActive("index.html")}">Home</a>

            <!-- 1. Photo Studio (all painting activities) -->
            <div class="nav-dropdown">
              <button type="button" class="nav-dropdown-btn" aria-expanded="false">
                Photo Studio <span aria-hidden="true" style="font-size:0.7em">▾</span>
              </button>
              <div class="nav-dropdown-menu mega-2" role="menu">
                <div class="nav-mega-col">
                  <div class="nav-mega-heading">Start Painting</div>
                  <a href="photo-painting-studio.html" role="menuitem">Upload Your Own Photo<span>Free manual visualizer · no login</span></a>
                  <a href="photo-painting-studio.html?sample=living&amp;brush=roller" role="menuitem">Design Living Room<span>Try warm &amp; accent wall shades</span></a>
                  <a href="photo-painting-studio.html?sample=bedroom&amp;brush=sponge" role="menuitem">Bedroom Paint Simulator<span>Calm sage, cream &amp; soft blues</span></a>
                  <a href="photo-painting-studio.html?sample=exterior-modern&amp;brush=trim" role="menuitem">Paint House Exterior<span>2-floor modern elevation sample</span></a>
                  <a href="photo-painting-studio.html?sample=exterior-small&amp;brush=trim" role="menuitem">Small House Front Elevation<span>Single-floor facade colour check</span></a>
                </div>
                <div class="nav-mega-col">
                  <div class="nav-mega-heading">Studio Capabilities</div>
                  <a href="photo-painting-studio.html?sample=indian-flat-hall" role="menuitem">21 Ready-Made Photos<span>14 interiors &amp; 7 Indian/modern exteriors</span></a>
                  <a href="photo-painting-studio.html#wallTabsBar" role="menuitem">Multi-Wall Colouring<span>Paint each wall a different colour</span></a>
                  <a href="photo-painting-studio.html" role="menuitem">Polygon, Rect &amp; Eraser<span>Keep doors &amp; windows untouched</span></a>
                  <a href="photo-painting-studio.html" role="menuitem">Before/After &amp; JPG Export<span>Download full-res JPG + Colour Sheet</span></a>
                </div>
              </div>
            </div>

            <!-- 2. Brushes & Tools -->
            <div class="nav-dropdown">
              <button type="button" class="nav-dropdown-btn" aria-expanded="false">
                Brushes <span aria-hidden="true" style="font-size:0.7em">▾</span>
              </button>
              <div class="nav-dropdown-menu" role="menu">
                <div class="nav-mega-heading">6 Interactive Brush Types</div>
                <a href="photo-painting-studio.html?brush=roller&amp;sample=living" role="menuitem">Paint Roller<span>Wide nap-textured wall coverage</span></a>
                <a href="photo-painting-studio.html?brush=flat&amp;sample=living" role="menuitem">Flat Wall Brush<span>Smooth square-edged solid paint</span></a>
                <a href="photo-painting-studio.html?brush=trim&amp;sample=living" role="menuitem">Angled Trim Brush<span>Crisp 45° corners &amp; ceiling lines</span></a>
                <a href="photo-painting-studio.html?brush=round&amp;sample=bedroom" role="menuitem">Round Detail Brush<span>Curves, arches &amp; tight spots</span></a>
                <a href="photo-painting-studio.html?brush=sponge&amp;sample=master-bedroom" role="menuitem">Textured Sponge<span>Limewash &amp; cloud accent finish</span></a>
                <a href="photo-painting-studio.html?brush=fan&amp;sample=living" role="menuitem">Fan Blending Brush<span>Feathered decorative highlights</span></a>
                <a href="painting-brushes-and-tools.html" role="menuitem" style="border-top:1px solid var(--border);margin-top:4px;padding-top:10px;">All Brushes &amp; Painting Tools →<span>Prep checklist, tape, putty knife &amp; tray</span></a>
              </div>
            </div>

            <!-- 3. Ideas & Predefined Designs -->
            <div class="nav-dropdown">
              <button type="button" class="nav-dropdown-btn" aria-expanded="false">
                Ideas &amp; Designs <span aria-hidden="true" style="font-size:0.7em">▾</span>
              </button>
              <div class="nav-dropdown-menu mega-2" role="menu">
                <div class="nav-mega-col">
                  <div class="nav-mega-heading">Interior Paint (18 Rooms)</div>
                  <a href="interior-painting-ideas.html" role="menuitem">All Interior Painting Ideas<span>Browse all 18 room categories</span></a>
                  <a href="interior-painting-ideas.html?room=Modern+Living+Rooms" role="menuitem">Living Rooms</a>
                  <a href="interior-painting-ideas.html?room=Master+Bedrooms" role="menuitem">Master Bedrooms</a>
                  <a href="interior-painting-ideas.html?room=Children%27s+Bedrooms" role="menuitem">Children's Bedrooms</a>
                  <a href="interior-painting-ideas.html?room=Modular+Kitchens" role="menuitem">Modular Kitchens</a>
                  <a href="interior-painting-ideas.html?room=Dining+Rooms" role="menuitem">Dining Rooms &amp; Home Offices</a>
                  <a href="interior-painting-ideas.html?room=Traditional+Indian+Interiors" role="menuitem">Traditional Indian Interiors</a>
                </div>
                <div class="nav-mega-col">
                  <div class="nav-mega-heading">Exterior Paint (15 Styles)</div>
                  <a href="exterior-painting-ideas.html" role="menuitem">All Exterior Painting Ideas<span>Browse all 15 facade styles</span></a>
                  <a href="exterior-painting-ideas.html?cat=Modern+Indian+Houses" role="menuitem">Modern Indian Houses</a>
                  <a href="exterior-painting-ideas.html?cat=Small+House+Front+Elevations" role="menuitem">Small House Front Elevations</a>
                  <a href="exterior-painting-ideas.html?cat=Double-Floor+Houses" role="menuitem">Single, Double &amp; Three-Floor</a>
                  <a href="exterior-painting-ideas.html?cat=Villas" role="menuitem">Villas, Bungalows &amp; Duplexes</a>
                  <a href="exterior-painting-ideas.html?cat=Boundary+Walls" role="menuitem">Boundary Walls, Balconies &amp; Gates</a>
                  <div class="nav-mega-heading" style="margin-top:8px;">Predefined Designs</div>
                  <a href="ready-made-projects.html" role="menuitem">14 Ready-Made Projects<span>Flats, duplexes, bungalows &amp; whole homes</span></a>
                  <a href="vastu-wall-colours.html" role="menuitem">Vaastu Shastra Home Guide<span>Plot, room grid &amp; 90 wall colour combos</span></a>
                </div>
              </div>
            </div>

            <!-- Vaastu Shastra Home Guide Direct Top-Level Link -->
            <a href="vastu-wall-colours.html" class="nav-link${isActive("vastu-wall-colours.html")}">Vaastu Shastra Home Guide</a>

            <!-- 4. Brands, Shades & Colour Generator -->
            <div class="nav-dropdown">
              <button type="button" class="nav-dropdown-btn" aria-expanded="false">
                Brands &amp; Colours <span aria-hidden="true" style="font-size:0.7em">▾</span>
              </button>
              <div class="nav-dropdown-menu mega-2 align-right" role="menu">
                <div class="nav-mega-col">
                  <div class="nav-mega-heading">Colour Planning Tools</div>
                  <a href="colour-combination-generator.html" role="menuitem">Colour Combination Generator<span>11 harmony &amp; Indian style modes</span></a>
                  <a href="paint-brand-and-shade-explorer.html" role="menuitem">Explore All 23 Brands (290 Shades)<span>Verified codes + approx HEX</span></a>
                  <div class="nav-mega-heading" style="margin-top:8px;">India (8 Major Brands)</div>
                  <div class="nav-brand-chips">
                    <a href="paint-brand-and-shade-explorer.html?brand=Asian+Paints">Asian Paints</a>
                    <a href="paint-brand-and-shade-explorer.html?brand=Berger+Paints">Berger</a>
                    <a href="paint-brand-and-shade-explorer.html?brand=Nerolac">Nerolac</a>
                    <a href="paint-brand-and-shade-explorer.html?brand=Dulux">Dulux</a>
                    <a href="paint-brand-and-shade-explorer.html?brand=Indigo+Paints">Indigo</a>
                    <a href="paint-brand-and-shade-explorer.html?brand=Birla+Opus">Birla Opus</a>
                    <a href="paint-brand-and-shade-explorer.html?brand=JSW+Paints">JSW</a>
                    <a href="paint-brand-and-shade-explorer.html?brand=Shalimar+Paints">Shalimar</a>
                  </div>
                </div>
                <div class="nav-mega-col">
                  <div class="nav-mega-heading">World / International (15 Brands)</div>
                  <div class="nav-brand-chips">
                    <a href="paint-brand-and-shade-explorer.html?brand=Sherwin-Williams">Sherwin-Williams</a>
                    <a href="paint-brand-and-shade-explorer.html?brand=Benjamin+Moore">Benjamin Moore</a>
                    <a href="paint-brand-and-shade-explorer.html?brand=Behr">Behr</a>
                    <a href="paint-brand-and-shade-explorer.html?brand=Farrow+%26+Ball">Farrow &amp; Ball</a>
                    <a href="paint-brand-and-shade-explorer.html?brand=Little+Greene">Little Greene</a>
                    <a href="paint-brand-and-shade-explorer.html?brand=Jotun">Jotun</a>
                    <a href="paint-brand-and-shade-explorer.html?brand=Tikkurila">Tikkurila</a>
                    <a href="paint-brand-and-shade-explorer.html?brand=Nippon+Paint">Nippon Paint</a>
                    <a href="paint-brand-and-shade-explorer.html?brand=PPG+Paints">PPG</a>
                    <a href="paint-brand-and-shade-explorer.html?brand=Valspar">Valspar</a>
                    <a href="paint-brand-and-shade-explorer.html?brand=Caparol">Caparol</a>
                    <a href="paint-brand-and-shade-explorer.html?brand=Sikkens">Sikkens</a>
                    <a href="paint-brand-and-shade-explorer.html?brand=Dunn-Edwards">Dunn-Edwards</a>
                    <a href="paint-brand-and-shade-explorer.html?brand=Taubmans">Taubmans</a>
                    <a href="paint-brand-and-shade-explorer.html?brand=Resene">Resene</a>
                  </div>
                  <p style="font-size:0.68rem;color:var(--text-soft);padding:8px 8px 0;margin:0;">Independent reference · approx. HEX only.</p>
                </div>
              </div>
            </div>

            <!-- 5. Calculators -->
            <div class="nav-dropdown">
              <button type="button" class="nav-dropdown-btn" aria-expanded="false">
                Calculators <span aria-hidden="true" style="font-size:0.7em">▾</span>
              </button>
              <div class="nav-dropdown-menu align-right" role="menu">
                <div class="nav-mega-heading">Free Planning Calculators</div>
                <a href="paint-calculator.html" role="menuitem">Paint Quantity &amp; Coverage<span>Litres needed with wastage buffer</span></a>
                <a href="paint-calculator.html#surfaceCondition" role="menuitem">Primer &amp; Wall Putty Estimator<span>Fresh plaster vs repaint prep</span></a>
                <a href="wall-area-calculator.html" role="menuitem">Multi-Room Wall Area<span>Feet, inches, metres · deductions</span></a>
                <a href="painting-cost-calculator.html" role="menuitem">Interior Painting Cost<span>Material + labour rate estimate</span></a>
                <a href="painting-cost-calculator.html?type=exterior" role="menuitem">Exterior Painting Cost<span>Weatherproof coat &amp; labour budget</span></a>
              </div>
            </div>

            <!-- 6. Guides & Info -->
            <div class="nav-dropdown">
              <button type="button" class="nav-dropdown-btn" aria-expanded="false">
                Guides <span aria-hidden="true" style="font-size:0.7em">▾</span>
              </button>
              <div class="nav-dropdown-menu mega-2 align-right" role="menu">
                <div class="nav-mega-col">
                  <div class="nav-mega-heading">Paint Types, Surfaces &amp; Care</div>
                  <a href="paint-types-and-care-guide.html" role="menuitem">Paint Types &amp; Care Guide<span>Complete illustrated homeowner handbook</span></a>
                  <a href="paint-types-and-care-guide.html#types-of-painting" role="menuitem">Types of Painting &amp; Putty<span>Emulsion, distemper, cement &amp; acrylic putty</span></a>
                  <a href="paint-types-and-care-guide.html#putty-designs" role="menuitem">Putty &amp; Wall Painting Designs<span>Wave, brick, ombre, stripes &amp; geometric art</span></a>
                  <a href="paint-types-and-care-guide.html#types-of-brushes" role="menuitem">Brushes, Rollers &amp; Uses<span>Flat, trim, foam, round, fan &amp; sponge</span></a>
                  <a href="paint-types-and-care-guide.html#types-of-door-paints" role="menuitem">Door, Floor &amp; Enamel Paints<span>PU, wood stain, epoxy &amp; anti-rust metal</span></a>
                  <a href="paint-types-and-care-guide.html#home-maintenance" role="menuitem">House, Wall, Door &amp; Floor Care<span>Cleaning, touch-ups &amp; recoat cycles</span></a>
                  <a href="paint-types-and-care-guide.html#snow-colors-care" role="menuitem">Snow, Heat &amp; Monsoon Care<span>Climate colours &amp; seasonal protection</span></a>
                </div>
                <div class="nav-mega-col">
                  <div class="nav-mega-heading">Articles &amp; Support</div>
                  <a href="painting-guides.html" role="menuitem">All 12 Painting Guides<span>Tips, prep, finishes &amp; Indian weather</span></a>
                  <a href="painting-guides.html#primer-versus-putty" role="menuitem">Primer vs Wall Putty</a>
                  <a href="painting-guides.html#matte-satin-gloss-finishes" role="menuitem">Matte vs Satin vs Gloss</a>
                  <a href="about-us.html" role="menuitem" style="border-top:1px solid var(--border);margin-top:4px;padding-top:10px;">About Us</a>
                  <a href="contact-us.html" role="menuitem">Contact Us</a>
                  <a href="privacy-policy.html" role="menuitem">Privacy Policy &amp; Disclaimer</a>
                </div>
              </div>
            </div>
          </nav>

          <div class="header-actions">
            <div class="header-social" aria-label="Follow us on social media">
              <a href="https://www.youtube.com/@homepaintingtool" class="header-social-link yt" target="_blank" rel="noopener noreferrer" aria-label="Follow Home Painting Tool on YouTube" title="Follow us on YouTube">
                <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M23.5 6.2a3.02 3.02 0 0 0-2.12-2.14C19.5 3.55 12 3.55 12 3.55s-7.5 0-9.38.51A3.02 3.02 0 0 0 .5 6.2 31.6 31.6 0 0 0 0 12a31.6 31.6 0 0 0 .5 5.8 3.02 3.02 0 0 0 2.12 2.14c1.88.51 9.38.51 9.38.51s7.5 0 9.38-.51a3.02 3.02 0 0 0 2.12-2.14A31.6 31.6 0 0 0 24 12a31.6 31.6 0 0 0-.5-5.8ZM9.6 15.6V8.4l6.2 3.6-6.2 3.6Z"/></svg>
              </a>
              <a href="https://www.facebook.com/profile.php?id=61597867240742" class="header-social-link fb" target="_blank" rel="noopener noreferrer" aria-label="Follow Home Painting Tool on Facebook" title="Follow us on Facebook">
                <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M24 12.07C24 5.4 18.63 0 12 0S0 5.4 0 12.07c0 6.02 4.39 11.01 10.13 11.93v-8.44H7.08v-3.49h3.05V9.41c0-3.02 1.79-4.69 4.53-4.69 1.31 0 2.68.24 2.68.24v2.97h-1.51c-1.49 0-1.95.93-1.95 1.88v2.26h3.32l-.53 3.49h-2.79V24C19.61 23.08 24 18.09 24 12.07Z"/></svg>
              </a>
            </div>
            ${isStudioPage ? "" : `<a href="photo-painting-studio.html" class="btn btn-primary btn-sm header-cta">Launch Studio</a>`}
          </div>

          <button type="button" class="mobile-menu-toggle" id="mobileMenuOpen" aria-label="Open menu" aria-controls="mobileDrawer" aria-expanded="false">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg>
          </button>
        </div>
      </header>

      <div class="mobile-drawer-backdrop" id="mobileBackdrop"></div>
      <aside class="mobile-drawer" id="mobileDrawer" aria-label="Mobile navigation" aria-hidden="true">
        <div class="mobile-drawer-header">
          <a href="/" class="brand" aria-label="homepaintingtool.com Home">
            <img src="assets/images/logo-homepaintingtool-nav.png?v=20261225d" alt="homepaintingtool.com logo" class="brand-logo-img" width="420" height="145" loading="lazy" decoding="async" style="height:38px;max-width:190px;" />
          </a>
          <button type="button" class="modal-close" id="mobileMenuClose" aria-label="Close menu">&times;</button>
        </div>
        <div class="mobile-drawer-body" style="gap:2px;">
          ${isStudioPage ? "" : `<a href="photo-painting-studio.html" class="btn btn-primary btn-block mb-2" style="color:#fff;">Open Photo Painting Studio</a>`}
          <a href="/" class="${isActive("index.html").trim()}" style="padding:12px 10px;border-bottom:1px solid var(--border);min-height:44px;display:flex;align-items:center;">Home</a>
          <a href="vastu-wall-colours.html" class="${isActive("vastu-wall-colours.html").trim()}" style="padding:12px 10px;border-bottom:1px solid var(--border);min-height:44px;display:flex;align-items:center;font-weight:700;color:var(--forest-dark);">Vaastu Shastra Home Guide</a>

          <div class="mobile-acc open">
            <button type="button" class="mobile-acc-btn" aria-expanded="true">Photo Painting Studio <span class="caret">▾</span></button>
            <div class="mobile-acc-panel">
              <a href="photo-painting-studio.html">Upload Your Own Photo</a>
              <a href="photo-painting-studio.html?sample=living&amp;brush=roller">Living Room Visualizer</a>
              <a href="photo-painting-studio.html?sample=bedroom&amp;brush=sponge">Bedroom Paint Simulator</a>
              <a href="photo-painting-studio.html?sample=exterior-modern&amp;brush=trim">Exterior House Simulator</a>
              <a href="photo-painting-studio.html?sample=exterior-small&amp;brush=trim">Small House Front</a>
              <a href="photo-painting-studio.html#wallTabsBar">Multi-Wall Colouring (4+ Walls)</a>
            </div>
          </div>

          <div class="mobile-acc">
            <button type="button" class="mobile-acc-btn" aria-expanded="false">Brushes &amp; Painting Tools <span class="caret">▾</span></button>
            <div class="mobile-acc-panel">
              <a href="photo-painting-studio.html?brush=roller&amp;sample=living">Paint Roller</a>
              <a href="photo-painting-studio.html?brush=flat&amp;sample=living">Flat Wall Brush</a>
              <a href="photo-painting-studio.html?brush=trim&amp;sample=living">Angled Trim Brush</a>
              <a href="photo-painting-studio.html?brush=round&amp;sample=bedroom">Round Detail Brush</a>
              <a href="photo-painting-studio.html?brush=sponge&amp;sample=master-bedroom">Textured Sponge</a>
              <a href="photo-painting-studio.html?brush=fan&amp;sample=living">Fan Blending Brush</a>
              <a href="painting-brushes-and-tools.html">All Brushes &amp; Tools Guide →</a>
            </div>
          </div>

          <div class="mobile-acc">
            <button type="button" class="mobile-acc-btn" aria-expanded="false">Interior, Exterior &amp; Designs <span class="caret">▾</span></button>
            <div class="mobile-acc-panel">
              <div class="mobile-acc-sublabel">Interior Paint (18 Rooms)</div>
              <a href="interior-painting-ideas.html">All Interior Ideas</a>
              <a href="interior-painting-ideas.html?room=Modern+Living+Rooms">Living Rooms</a>
              <a href="interior-painting-ideas.html?room=Master+Bedrooms">Bedrooms</a>
              <a href="interior-painting-ideas.html?room=Modular+Kitchens">Modular Kitchens</a>
              <a href="interior-painting-ideas.html?room=Traditional+Indian+Interiors">Traditional Indian Interiors</a>
              <div class="mobile-acc-sublabel">Exterior Paint (15 Styles)</div>
              <a href="exterior-painting-ideas.html">All Exterior Ideas</a>
              <a href="exterior-painting-ideas.html?cat=Modern+Indian+Houses">Modern Indian Houses</a>
              <a href="exterior-painting-ideas.html?cat=Small+House+Front+Elevations">Small House Fronts</a>
              <a href="exterior-painting-ideas.html?cat=Villas">Villas &amp; Bungalows</a>
              <div class="mobile-acc-sublabel">Predefined Designs</div>
              <a href="ready-made-projects.html">14 Ready-Made Whole-Home Sets</a>
              <a href="vastu-wall-colours.html">Vaastu Shastra Home Guide</a>
            </div>
          </div>

          <div class="mobile-acc">
            <button type="button" class="mobile-acc-btn" aria-expanded="false">Brands (23) &amp; Colour Tools <span class="caret">▾</span></button>
            <div class="mobile-acc-panel">
              <a href="colour-combination-generator.html">Colour Combination Generator</a>
              <a href="paint-brand-and-shade-explorer.html">All 23 Brands (290 Shades)</a>
              <div class="mobile-acc-sublabel">Popular Indian Brands</div>
              <div class="nav-brand-chips">
                <a href="paint-brand-and-shade-explorer.html?brand=Asian+Paints">Asian Paints</a>
                <a href="paint-brand-and-shade-explorer.html?brand=Berger+Paints">Berger</a>
                <a href="paint-brand-and-shade-explorer.html?brand=Nerolac">Nerolac</a>
                <a href="paint-brand-and-shade-explorer.html?brand=Dulux">Dulux</a>
                <a href="paint-brand-and-shade-explorer.html?brand=Indigo+Paints">Indigo</a>
                <a href="paint-brand-and-shade-explorer.html?brand=Birla+Opus">Birla Opus</a>
                <a href="paint-brand-and-shade-explorer.html?brand=JSW+Paints">JSW</a>
                <a href="paint-brand-and-shade-explorer.html?brand=Shalimar+Paints">Shalimar</a>
              </div>
              <div class="mobile-acc-sublabel">Popular World Brands</div>
              <div class="nav-brand-chips">
                <a href="paint-brand-and-shade-explorer.html?brand=Sherwin-Williams">Sherwin-Williams</a>
                <a href="paint-brand-and-shade-explorer.html?brand=Benjamin+Moore">Benjamin Moore</a>
                <a href="paint-brand-and-shade-explorer.html?brand=Behr">Behr</a>
                <a href="paint-brand-and-shade-explorer.html?brand=Farrow+%26+Ball">Farrow &amp; Ball</a>
                <a href="paint-brand-and-shade-explorer.html?brand=Jotun">Jotun</a>
                <a href="paint-brand-and-shade-explorer.html?brand=Nippon+Paint">Nippon</a>
              </div>
            </div>
          </div>

          <div class="mobile-acc">
            <button type="button" class="mobile-acc-btn" aria-expanded="false">Painting Calculators <span class="caret">▾</span></button>
            <div class="mobile-acc-panel">
              <a href="paint-calculator.html">Paint Quantity, Primer &amp; Putty</a>
              <a href="wall-area-calculator.html">Multi-Room Wall Area</a>
              <a href="painting-cost-calculator.html">Interior Painting Cost</a>
              <a href="painting-cost-calculator.html?type=exterior">Exterior Painting Cost</a>
            </div>
          </div>

          <div class="mobile-acc">
            <button type="button" class="mobile-acc-btn" aria-expanded="false">Guides &amp; Policies <span class="caret">▾</span></button>
            <div class="mobile-acc-panel">
              <div class="mobile-acc-sublabel">Paint Types &amp; Weather Care</div>
              <a href="paint-types-and-care-guide.html">Paint Types &amp; Care Guide (Photos)</a>
              <a href="paint-types-and-care-guide.html#types-of-putty">Types of Putty &amp; Brushes</a>
              <a href="paint-types-and-care-guide.html#types-of-door-paints">Door, Floor &amp; Enamel Paints</a>
              <a href="paint-types-and-care-guide.html#home-maintenance">Wall, Door &amp; Floor Maintenance</a>
              <a href="paint-types-and-care-guide.html#snow-colors-care">Snow, Heat &amp; Monsoon Care</a>
              <div class="mobile-acc-sublabel">Articles &amp; Info</div>
              <a href="painting-guides.html">All 12 Painting Guides</a>
              <a href="about-us.html">About Us</a>
              <a href="contact-us.html">Contact Us</a>
              <a href="privacy-policy.html">Privacy Policy</a>
              <a href="terms-and-conditions.html">Terms &amp; Conditions</a>
              <a href="disclaimer.html">Disclaimer</a>
            </div>
          </div>

          <div class="mobile-social-section">
            <span class="mobile-social-label">Follow Us</span>
            <div class="contact-social-row">
              <a href="https://www.youtube.com/@homepaintingtool" class="contact-social-btn yt" target="_blank" rel="noopener noreferrer" aria-label="Follow Home Painting Tool on YouTube">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M23.5 6.2a3.02 3.02 0 0 0-2.12-2.14C19.5 3.55 12 3.55 12 3.55s-7.5 0-9.38.51A3.02 3.02 0 0 0 .5 6.2 31.6 31.6 0 0 0 0 12a31.6 31.6 0 0 0 .5 5.8 3.02 3.02 0 0 0 2.12 2.14c1.88.51 9.38.51 9.38.51s7.5 0 9.38-.51a3.02 3.02 0 0 0 2.12-2.14A31.6 31.6 0 0 0 24 12a31.6 31.6 0 0 0-.5-5.8ZM9.6 15.6V8.4l6.2 3.6-6.2 3.6Z"/></svg>
                <span>YouTube</span>
              </a>
              <a href="https://www.facebook.com/profile.php?id=61597867240742" class="contact-social-btn fb" target="_blank" rel="noopener noreferrer" aria-label="Follow Home Painting Tool on Facebook">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M24 12.07C24 5.4 18.63 0 12 0S0 5.4 0 12.07c0 6.02 4.39 11.01 10.13 11.93v-8.44H7.08v-3.49h3.05V9.41c0-3.02 1.79-4.69 4.53-4.69 1.31 0 2.68.24 2.68.24v2.97h-1.51c-1.49 0-1.95.93-1.95 1.88v2.26h3.32l-.53 3.49h-2.79V24C19.61 23.08 24 18.09 24 12.07Z"/></svg>
                <span>Facebook</span>
              </a>
            </div>
          </div>
        </div>
      </aside>
    `;

    // Bind mobile drawer accordions
    el.querySelectorAll(".mobile-acc-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const acc = btn.closest(".mobile-acc");
        const willOpen = !acc.classList.contains("open");
        acc.classList.toggle("open", willOpen);
        btn.setAttribute("aria-expanded", String(willOpen));
      });
    });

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
              <a href="/" class="footer-logo-wrap" aria-label="homepaintingtool.com Home">
                <img src="assets/images/logo-homepaintingtool-nav.png?v=20261225d" alt="homepaintingtool.com logo" class="footer-logo-img" width="420" height="145" loading="lazy" decoding="async" />
              </a>
              <p class="footer-tagline">Imagine It. Paint It. Make It Home.</p>
              <p style="font-size:0.9rem;max-width:34ch;color:rgba(255,255,255,0.75);">
                A free, browser-based manual wall paint visualizer, colour combination planner, painting calculator suite and practical home painting guide. No login required. 100% Free · Works Privately in Your Browser.
              </p>
              <div class="footer-social" aria-label="Official social media links">
                <a href="https://www.youtube.com/@homepaintingtool" class="footer-social-link yt" target="_blank" rel="noopener noreferrer" aria-label="Follow Home Painting Tool on YouTube">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M23.5 6.2a3.02 3.02 0 0 0-2.12-2.14C19.5 3.55 12 3.55 12 3.55s-7.5 0-9.38.51A3.02 3.02 0 0 0 .5 6.2 31.6 31.6 0 0 0 0 12a31.6 31.6 0 0 0 .5 5.8 3.02 3.02 0 0 0 2.12 2.14c1.88.51 9.38.51 9.38.51s7.5 0 9.38-.51a3.02 3.02 0 0 0 2.12-2.14A31.6 31.6 0 0 0 24 12a31.6 31.6 0 0 0-.5-5.8ZM9.6 15.6V8.4l6.2 3.6-6.2 3.6Z"/></svg>
                  <span>YouTube</span>
                </a>
                <a href="https://www.facebook.com/profile.php?id=61597867240742" class="footer-social-link fb" target="_blank" rel="noopener noreferrer" aria-label="Follow Home Painting Tool on Facebook">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M24 12.07C24 5.4 18.63 0 12 0S0 5.4 0 12.07c0 6.02 4.39 11.01 10.13 11.93v-8.44H7.08v-3.49h3.05V9.41c0-3.02 1.79-4.69 4.53-4.69 1.31 0 2.68.24 2.68.24v2.97h-1.51c-1.49 0-1.95.93-1.95 1.88v2.26h3.32l-.53 3.49h-2.79V24C19.61 23.08 24 18.09 24 12.07Z"/></svg>
                  <span>Facebook</span>
                </a>
              </div>
            </div>

            <div>
              <p class="footer-heading">Visualizers &amp; Ideas</p>
              <ul class="footer-links">
                <li><a href="photo-painting-studio.html">Photo Painting Studio</a></li>
                <li><a href="interior-painting-ideas.html">Interior Painting Ideas</a></li>
                <li><a href="exterior-painting-ideas.html">Exterior Painting Ideas</a></li>
                <li><a href="ready-made-projects.html">Ready-Made Projects</a></li>
                <li><a href="vastu-wall-colours.html">Vaastu Shastra Home Guide</a></li>
                <li><a href="painting-brushes-and-tools.html">Brushes &amp; Rollers Guide</a></li>
                <li><a href="colour-combination-generator.html">Colour Combination Generator</a></li>
                <li><a href="paint-brand-and-shade-explorer.html">Brand &amp; Shade Explorer</a></li>
              </ul>
            </div>

            <div>
              <p class="footer-heading">Tools &amp; Guides</p>
              <ul class="footer-links">
                <li><a href="paint-calculator.html">Paint Calculator</a></li>
                <li><a href="wall-area-calculator.html">Wall Area Calculator</a></li>
                <li><a href="painting-cost-calculator.html">Painting Cost Calculator</a></li>
                <li><a href="paint-types-and-care-guide.html">Paint Types &amp; Care Guide</a></li>
                <li><a href="painting-guides.html">Painting Guides &amp; Tips</a></li>
              </ul>
            </div>

            <div>
              <p class="footer-heading">About &amp; Policies</p>
              <ul class="footer-links">
                <li><a href="about-us.html">About Us</a></li>
                <li><a href="contact-us.html">Contact Us</a></li>
                <li><a href="mailto:homepaintingtool.com@gmail.com">homepaintingtool.com@gmail.com</a></li>
                <li><a href="privacy-policy.html">Privacy Policy</a></li>
                <li><a href="terms-and-conditions.html">Terms and Conditions</a></li>
                <li><a href="disclaimer.html">Disclaimer &amp; Affiliate Disclosure</a></li>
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

  function renderHouseCollections(containerId) {
    const host = document.getElementById(containerId);
    const cols = window.HP_DATA && window.HP_DATA.HOUSE_COLLECTIONS;
    if (!host || !Array.isArray(cols) || !cols.length) return;

    function build(activeTypes) {
      host.innerHTML =
        `<div class="chip-scroll" style="margin-bottom:20px;">` +
          cols.map((c) => `<a href="#col-${c.id}" class="filter-chip" style="text-decoration:none;">${escapeHtml(c.heading)} (${c.models.length})</a>`).join("") +
        `</div>` +
        cols.map((c) => {
          const mode = activeTypes[c.id] || "All";
          const list = mode === "All" ? c.models : c.models.filter((m) => m.type === mode);
          return `
            <div id="col-${c.id}" class="mb-4" style="scroll-margin-top:90px;">
              <div class="flex-wrap mb-2" style="justify-content:space-between;align-items:flex-end;gap:10px;border-bottom:1.5px solid var(--border);padding-bottom:10px;">
                <div>
                  <h2 style="font-size:clamp(1.35rem,2.4vw,1.8rem);margin:0 0 4px;">${escapeHtml(c.heading)}</h2>
                  <p class="help-text mb-0" style="font-size:0.9rem;">${escapeHtml(c.subtitle)}</p>
                </div>
                <div class="flex-wrap" style="gap:6px;" role="group" aria-label="Filter ${escapeHtml(c.heading)} models">
                  ${["All", "Exterior", "Interior"].map((t) => {
                    const cnt = t === "All" ? c.models.length : c.models.filter((m) => m.type === t).length;
                    return `<button type="button" class="filter-chip${mode === t ? " active" : ""}" data-col="${c.id}" data-type="${t}">${t} (${cnt})</button>`;
                  }).join("")}
                </div>
              </div>
              <div class="grid grid-3">
                ${list.map((m, mIdx) => {
                  const link = studioLink({ main: m.main, secondary: m.secondary, accent: m.accent, label: m.title, sample: m.sample });
                  const badgeBg = m.type === "Exterior" ? "var(--terracotta)" : "var(--forest)";
                  const isEager = c.id === cols[0].id && mIdx < 3;
                  const loadAttr = isEager ? (mIdx === 0 ? `fetchpriority="high" decoding="sync"` : `decoding="async"`) : `loading="lazy" decoding="async"`;
                  return `
                    <article class="card">
                      <div class="card-media">
                        <img src="${m.img}" alt="${escapeHtml(m.alt)}" ${imgDimAttrs(m.img)} ${loadAttr} />
                        <span class="card-badge" style="background:${badgeBg};color:#fff;">${m.type}</span>
                      </div>
                      <div class="card-body">
                        <h3 class="card-title" style="font-size:1.1rem;margin-bottom:6px;">${escapeHtml(m.title)}</h3>
                        <div class="swatch-row">
                          <button type="button" class="swatch-chip" onclick="HomePaint.copyText('${m.main}')">
                            <div class="swatch-color" style="background:${m.main};"></div>
                            <span class="swatch-role">Main</span>
                            <span class="swatch-hex">${m.main}</span>
                          </button>
                          <button type="button" class="swatch-chip" onclick="HomePaint.copyText('${m.secondary}')">
                            <div class="swatch-color" style="background:${m.secondary};"></div>
                            <span class="swatch-role">Secondary</span>
                            <span class="swatch-hex">${m.secondary}</span>
                          </button>
                          <button type="button" class="swatch-chip" onclick="HomePaint.copyText('${m.accent}')">
                            <div class="swatch-color" style="background:${m.accent};"></div>
                            <span class="swatch-role">Accent</span>
                            <span class="swatch-hex">${m.accent}</span>
                          </button>
                        </div>
                        <p style="font-size:0.78rem;color:var(--text-soft);margin-bottom:8px;"><strong>Finish:</strong> ${escapeHtml(m.finish)}</p>
                        <div class="card-footer">
                          <button type="button" class="btn btn-outline btn-sm" onclick="HomePaint.copyText('${m.main}, ${m.secondary}, ${m.accent}', 'Copied palette HEX codes')">Copy Palette</button>
                          <a href="${link}" class="btn btn-primary btn-sm">Apply Colours To My Photo</a>
                        </div>
                      </div>
                    </article>
                  `;
                }).join("")}
              </div>
            </div>
          `;
        }).join("");

      host.querySelectorAll("[data-col]").forEach((btn) => {
        btn.addEventListener("click", () => {
          activeTypes[btn.getAttribute("data-col")] = btn.getAttribute("data-type");
          build(activeTypes);
        });
      });
    }

    build({});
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
    renderHouseCollections,
    imgDimAttrs,
    escapeHtml
  };

  document.addEventListener("DOMContentLoaded", () => {
    renderHeader();
    renderFooter();
    initReveal();
    initAdSense();
  });
})();
