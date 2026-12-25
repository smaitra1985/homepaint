# homepaintingtool.com

*Imagine It. Paint It. Make It Home.*

A free, browser-based **manual wall paint visualizer**, home painting ideas gallery, colour combination generator, verified paint brand & shade explorer, painting calculator suite, and homeowner painting guides — built with pure HTML5, CSS3, Vanilla JavaScript, and HTML5 Canvas.

- **No login required** for core features
- **100% Free · Works Privately in Your Browser** — no automatic AI wall detection, 100% transparent manual control
- **Local-only photo processing** — uploaded photos never leave your browser
- **Real JPG exports** via native `canvas.toBlob("image/jpeg", quality)`
- **Mobile-first** — works smoothly on Android Chrome, iPhone Safari, iPad & desktop browsers

## Key Features

- **Photo Painting Studio (`photo-painting-studio.html`)**: Upload JPG/JPEG/PNG/WEBP (or test 4 built-in samples), rotate, zoom/pinch/pan, select walls with **6 brush types** (Flat, Roller, Angled Trim, Round Detail, Textured Sponge, Fan Blending) plus Polygon, Rectangle, and Eraser tools, multi-wall colour layers, Undo/Redo, texture- and shadow-preserving blending, Before/After slider, Side-by-Side view, Fullscreen preview, real JPG download, and downloadable Colour Information Sheet.
- **Brushes & Rollers Guide (`painting-brushes-and-tools.html`)**: Interactive overview of all 6 studio brushes plus essential painting accessories.
- **Interior Painting Ideas (`interior-painting-ideas.html`)**: Searchable gallery of 18 room categories with HEX codes, finishes, and one-click Studio preview links.
- **Exterior Painting Ideas (`exterior-painting-ideas.html`)**: Searchable gallery of 15 house exterior categories tailored for modern Indian and contemporary facades.
- **Ready-Made Projects (`ready-made-projects.html`)**: Coordinated whole-home room-by-room colour schedules.
- **Colour Combination Generator (`colour-combination-generator.html`)**: 11 harmony & style modes, lock/edit swatches, copy HEX, save locally, and download palette cards.
- **Paint Brand & Shade Explorer (`paint-brand-and-shade-explorer.html`)**: 290 verified shades across **23 major Indian & world paint brands** (Asian Paints, Berger, Nerolac, Indigo, Dulux, Shalimar, Birla Opus, JSW, Sherwin-Williams, Benjamin Moore, Behr, PPG, Valspar, Dunn-Edwards, Farrow & Ball, Little Greene, Jotun, Tikkurila, Caparol, Sikkens, Nippon Paint, Taubmans, Resene). Curated reference sample covering all 13 colour families; digital HEX values are approximate sRGB previews; not affiliated with any brand.
- **Painting Calculators**: Paint Quantity & Coverage (`paint-calculator.html`), Multi-Room Wall Area (`wall-area-calculator.html`), and Interior/Exterior Cost (`painting-cost-calculator.html`).
- **Painting Guides (`painting-guides.html`)**: 12 original homeowner guides.
- **AdSense Ready (`assets/js/ads-config.js`)**: Ships disabled (`enabled: false`, empty `publisherId`) with no fake ads.

## Hosting / Deployment

This is a zero-build static website. You can deploy directly to **GitHub Pages**, **Netlify**, **Cloudflare Pages**, or **Vercel**:

### GitHub Pages
1. Open repository **Settings → Pages**.
2. Under **Build and deployment**, set **Source** to *Deploy from a branch*.
3. Select branch `main` and folder `/ (root)`, then click **Save**.
4. Before going live on a custom domain, connect `homepaintingtool.com` DNS in GitHub Pages Settings and verify `contact-us.html` enquiries (`homepaintingtool.com@gmail.com`).

## License & Disclaimer

Digital paint colour previews are approximate. Always verify with a physical paint shade card and test patch before purchasing paint.
