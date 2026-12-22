/* ============================================================================
   HomePaint — Curated Data Catalogues
   - Interior Ideas (all 18 required room categories)
   - Exterior Ideas (all 15 required exterior categories)
   - Ready-Made Projects
   - Verified Paint Brands & Official Shade Codes (23 brands: 8 Indian, 15 global)
     Note: Digital HEX values are approximate sRGB representations.
     HomePaint is independent and not affiliated with any listed manufacturer.
   - Painting Guides (12 complete original articles)
   ============================================================================ */

window.HP_DATA = (function () {
  "use strict";

  const COLOUR_FAMILIES = [
    "All", "White", "Cream", "Beige", "Grey", "Brown",
    "Blue", "Green", "Yellow", "Pink", "Purple", "Red", "Orange", "Neutral"
  ];

  // ALL 13 original local photos available immediately inside the Photo Painting Studio
  // (CORS-free same-origin files so JPG download always works cleanly)
  const STUDIO_SAMPLES = [
    // ---- Interior Ready-Made Photos (10) ----
    {
      id: "living",
      label: "Minimal Living Room",
      group: "Interior",
      src: "assets/images/sample-living-room.jpg",
      alt: "Bright modern living room with clean flat off-white back and side walls ready to paint"
    },
    {
      id: "hero-living",
      label: "Warm Cream Living",
      group: "Interior",
      src: "assets/images/hero-living-room.jpg",
      alt: "Sunlit warm minimalist living room with cream walls, forest green sofa, and terracotta cushions"
    },
    {
      id: "luxury-living",
      label: "Luxury Fluted Lounge",
      group: "Interior",
      src: "assets/images/int-luxury-living.jpg",
      alt: "Luxury contemporary Indian living room with warm cream walls and deep forest green accent"
    },
    {
      id: "small-living",
      label: "Small Apartment Living",
      group: "Interior",
      src: "assets/images/int-small-living.jpg",
      alt: "Compact urban living room painted in airy beige and soft sage green two-tone walls"
    },
    {
      id: "traditional-indian",
      label: "Traditional Indian Room",
      group: "Interior",
      src: "assets/images/int-traditional-indian.jpg",
      alt: "Traditional Indian living room with ivory walls, terracotta alcove, and carved teak table"
    },
    {
      id: "bedroom",
      label: "Modern Bedroom",
      group: "Interior",
      src: "assets/images/sample-bedroom.jpg",
      alt: "Minimalist master bedroom with clear flat cream accent wall behind upholstered bed"
    },
    {
      id: "master-bedroom",
      label: "Sage Master Bedroom",
      group: "Interior",
      src: "assets/images/int-master-bedroom.jpg",
      alt: "Serene master bedroom with muted sage-green accent wall and warm off-white side walls"
    },
    {
      id: "kids-bedroom",
      label: "Kids Bedroom",
      group: "Interior",
      src: "assets/images/int-kids-bedroom.jpg",
      alt: "Cheerful children bedroom with soft sky blue and warm cream two-tone walls"
    },
    {
      id: "dining-room",
      label: "Terracotta Dining Room",
      group: "Interior",
      src: "assets/images/int-dining-room.jpg",
      alt: "Warm modern dining room with muted terracotta accent wall, ivory ceiling, and walnut table"
    },
    {
      id: "home-office",
      label: "Home Office / Study",
      group: "Interior",
      src: "assets/images/int-home-office.jpg",
      alt: "Calm modern home office with matte slate-green walls, oak desk, and cream bookshelves"
    },
    {
      id: "indian-flat-hall",
      label: "Indian 2BHK Flat Hall",
      group: "Interior",
      src: "assets/images/ind-middleclass-hall.jpg",
      alt: "Typical Indian middle-class 2BHK flat living room with cream and sage-blue walls, teak sofa, TV unit, and ceiling fan"
    },
    {
      id: "indian-bedroom",
      label: "Indian Middle-Class Bedroom",
      group: "Interior",
      src: "assets/images/ind-middleclass-bedroom.jpg",
      alt: "Everyday Indian middle-class bedroom with pale ivory and muted terracotta walls, wood bed, wardrobe loft, and grilled window"
    },
    {
      id: "indian-kitchen",
      label: "Indian Modular Kitchen",
      group: "Interior",
      src: "assets/images/ind-modular-kitchen.jpg",
      alt: "Practical Indian middle-class modular kitchen with matte off-white walls, sage green cabinets, black granite counter, and chimney"
    },
    {
      id: "indian-balcony",
      label: "Indian Flat Balcony",
      group: "Interior",
      src: "assets/images/ind-flat-balcony.jpg",
      alt: "Cozy Indian apartment balcony with warm cream and terracotta accent walls, metal railing, cane chairs, and tulsi pots"
    },
    // ---- Exterior Ready-Made Photos (7) ----
    {
      id: "exterior-modern",
      label: "2-Floor Modern Exterior",
      group: "Exterior",
      src: "assets/images/hero-exterior-indian.jpg",
      alt: "Contemporary two-storey Indian house front elevation with smooth plastered walls"
    },
    {
      id: "exterior-duplex",
      label: "Middle-Class Duplex House",
      group: "Exterior",
      src: "assets/images/ind-ext-middleclass-duplex.jpg",
      alt: "Typical Indian middle-class two-storey duplex house exterior with cream, stone grey, and terracotta paint, car porch, and gate"
    },
    {
      id: "exterior-bungalow",
      label: "Classic Indian Bungalow",
      group: "Exterior",
      src: "assets/images/ind-ext-bungalow.jpg",
      alt: "Classic Indian independent bungalow (kothi) with sandstone cream walls, olive shutters, terracotta tiled roof porch, and pillars"
    },
    {
      id: "exterior-small",
      label: "Single-Floor House Front",
      group: "Exterior",
      src: "assets/images/ext-single-floor.jpg",
      alt: "Single-floor small Indian house front elevation with veranda and smooth painted facade"
    },
    {
      id: "exterior-town",
      label: "Small-Town Indian House",
      group: "Exterior",
      src: "assets/images/ind-ext-single-town.jpg",
      alt: "Typical Indian small-town single-floor house painted in buttercream and brick terracotta with veranda sit-out and window grills"
    },
    {
      id: "exterior-apartment",
      label: "Apartment Flat Building",
      group: "Exterior",
      src: "assets/images/ind-ext-apartment-flat.jpg",
      alt: "Modern Indian 5-floor mid-rise apartment flat building painted in pebble beige, taupe, and terracotta balcony bands"
    },
    {
      id: "exterior-villa",
      label: "Luxury Garden Villa",
      group: "Exterior",
      src: "assets/images/ext-villa.jpg",
      alt: "Luxury modern villa exterior with ivory stucco walls, olive stone accent, and terracotta eaves"
    }
  ];

  // All 18 required Interior Painting Idea categories
  const INTERIOR_IDEAS = [
    {
      id: "int-modern-living",
      title: "Warm Cream & Olive Living",
      roomType: "Modern Living Rooms",
      img: "assets/images/hero-living-room.jpg",
      alt: "Modern living room with warm cream walls, forest green sofa, and terracotta cushions",
      main: { name: "Warm Cream", hex: "#F2ECE1" },
      secondary: { name: "Forest Green", hex: "#2A4B3C" },
      accent: { name: "Muted Terracotta", hex: "#B86B4E" },
      finish: "Matte Emulsion",
      matching: ["Soft Oak & Linen", "Brass & Warm White"],
      sample: "living",
      desc: "Balances airy sunlight with grounded botanical depth for open contemporary lounges."
    },
    {
      id: "int-luxury-living",
      title: "Forest Fluted Luxe Lounge",
      roomType: "Luxury Living Rooms",
      img: "assets/images/int-luxury-living.jpg",
      alt: "Luxury contemporary Indian living room with cream walls and deep forest green fluted panel",
      main: { name: "Alabaster Ivory", hex: "#EDE8DD" },
      secondary: { name: "Deep Pine", hex: "#1F3B30" },
      accent: { name: "Brushed Gold", hex: "#B89352" },
      finish: "Royal Silk / Soft Sheen",
      matching: ["Veined Marble & Teak", "Charcoal & Champagne"],
      sample: "luxury-living",
      desc: "Pairs creamy perimeter walls with a dramatic dark green feature wall for effortless luxury."
    },
    {
      id: "int-small-living",
      title: "Airy Two-Tone Compact Lounge",
      roomType: "Small Living Rooms",
      img: "assets/images/int-small-living.jpg",
      alt: "Compact apartment living room with warm beige and soft sage green two-tone walls",
      main: { name: "Airy Beige", hex: "#E6DDD0" },
      secondary: { name: "Soft Sage", hex: "#B8C4B6" },
      accent: { name: "Natural Oak", hex: "#B08968" },
      finish: "Eggshell Matte",
      matching: ["Crisp White Ceiling", "Light Grey Rug"],
      sample: "small-living",
      desc: "Soft low-contrast two-colour wall paint combination makes small living rooms feel taller and brighter."
    },
    {
      id: "int-master-bedroom",
      title: "Serene Sage Master Suite",
      roomType: "Master Bedrooms",
      img: "assets/images/int-master-bedroom.jpg",
      alt: "Master bedroom with deep muted sage-green accent wall and warm off-white side walls",
      main: { name: "Soft Off-White", hex: "#F4F0E8" },
      secondary: { name: "Muted Sage", hex: "#6F8374" },
      accent: { name: "Clay Linen", hex: "#C28B72" },
      finish: "Washable Matte",
      matching: ["Warm Walnut Furniture", "Cream Curtains"],
      sample: "master-bedroom",
      desc: "A restful botanical accent wall behind the headboard encourages calm mornings and cozy evenings."
    },
    {
      id: "int-small-bedroom",
      title: "Pale Ivory Light-Maximizer",
      roomType: "Small Bedrooms",
      img: "assets/images/sample-bedroom.jpg",
      alt: "Small modern bedroom with flat light cream walls maximizing window daylight",
      main: { name: "Pale Ivory", hex: "#F3E8D1" },
      secondary: { name: "Linen Mist", hex: "#DDD6C9" },
      accent: { name: "Eucalyptus", hex: "#8FA395" },
      finish: "Low-Sheen Emulsion",
      matching: ["Bright White Ceiling", "Sheer Cotton Drapes"],
      sample: "bedroom",
      desc: "High light-reflectance cream walls open up tight bedrooms while avoiding a sterile stark-white feel."
    },
    {
      id: "int-kids-bedroom",
      title: "Sky Blue & Cream Play Room",
      roomType: "Children's Bedrooms",
      img: "assets/images/int-kids-bedroom.jpg",
      alt: "Children bedroom with soft sky blue and warm cream two-tone painted walls",
      main: { name: "Soft Cream", hex: "#F5F0E3" },
      secondary: { name: "Calm Sky Blue", hex: "#A8C9DF" },
      accent: { name: "Honey Birch", hex: "#D6A76C" },
      finish: "Stain-Resistant Washable Emulsion",
      matching: ["Mustard Toy Bins", "Cloud White Trim"],
      sample: "kids-bedroom",
      desc: "Cheerful without overstimulating — durable washable paint keeps scuffs easy to wipe away."
    },
    {
      id: "int-guest-bedroom",
      title: "Welcoming Indian Middle-Class Bedroom",
      roomType: "Guest Bedrooms",
      img: "assets/images/ind-middleclass-bedroom.jpg",
      alt: "Everyday Indian middle-class bedroom with pale ivory and muted terracotta walls, wood bed, and built-in wardrobe",
      main: { name: "Pale Ivory", hex: "#EFEBE2" },
      secondary: { name: "Warm Terracotta", hex: "#B66A52" },
      accent: { name: "Light Wood", hex: "#9E7654" },
      finish: "Washable Matte",
      matching: ["Cotton Bedsheet", "Laminate Wardrobe"],
      sample: "indian-bedroom",
      desc: "Warm ivory walls paired with a gentle clay accent behind the wooden bed suit everyday Indian bedrooms beautifully."
    },
    {
      id: "int-modern-kitchen",
      title: "Crisp White & Slate Kitchen",
      roomType: "Modern Kitchens",
      img: "assets/images/int-modern-kitchen.jpg",
      alt: "Modern contemporary kitchen with chalk white painted walls, matte slate-grey lower cabinets, and warm wood countertop",
      main: { name: "Chalk White", hex: "#F3F2EC" },
      secondary: { name: "Slate Grey", hex: "#606B6E" },
      accent: { name: "Warm Terracotta", hex: "#B86B4E" },
      finish: "Scrubbable Satin / Semi-Gloss",
      matching: ["Matte Black Hardware", "Black Granite"],
      sample: "indian-kitchen",
      desc: "Moisture- and grease-resistant satin paint keeps upper kitchen walls bright and effortless to clean."
    },
    {
      id: "int-modular-kitchen",
      title: "Sage & Cream Modular Kitchen",
      roomType: "Modular Kitchens",
      img: "assets/images/ind-modular-kitchen.jpg",
      alt: "Indian middle-class modular kitchen pairing matte off-white walls with sage green and wood laminate cabinets",
      main: { name: "Cream Pie", hex: "#F6F3E8" },
      secondary: { name: "Sage Cabinet", hex: "#8FA08E" },
      accent: { name: "Walnut Brown", hex: "#6B4E3D" },
      finish: "Satin Enamel (Cabinets) + Semi-Gloss (Walls)",
      matching: ["Brushed Steel Chimney", "Neutral Backsplash"],
      sample: "indian-kitchen",
      desc: "Coordinate cabinet fronts with light neutral upper walls for a cohesive modular kitchen look."
    },
    {
      id: "int-dining-room",
      title: "Terracotta Warm Dining",
      roomType: "Dining Rooms",
      img: "assets/images/int-dining-room.jpg",
      alt: "Modern dining room with muted terracotta accent wall, ivory ceiling, and walnut table",
      main: { name: "Soft Ivory", hex: "#F2ECE0" },
      secondary: { name: "Muted Terracotta", hex: "#B66A52" },
      accent: { name: "Dark Walnut", hex: "#5C4033" },
      finish: "Washable Soft Matte",
      matching: ["Rattan Pendant", "Cream Table Linen"],
      sample: "dining-room",
      desc: "Warm clay tones stimulate conversation and glow beautifully beneath evening dining pendants."
    },
    {
      id: "int-bathroom",
      title: "Spa Sea-Salt Sanctuary",
      roomType: "Bathrooms",
      img: "assets/images/int-bathroom-spa.jpg",
      alt: "Spa-inspired modern bathroom with soft sea-salt green-grey matte upper walls, porcelain white tiles, and teak vanity",
      main: { name: "Sea Salt Mist", hex: "#CDD2CA" },
      secondary: { name: "Porcelain White", hex: "#F4F4F0" },
      accent: { name: "Warm Teak", hex: "#9E7654" },
      finish: "Anti-Fungal Satin / Bathroom Emulsion",
      matching: ["Brass Mirror Frame", "Stone Floor Tiles"],
      sample: "bedroom",
      desc: "Choose anti-fungal satin paint in humid bathrooms paired with crisp white ceilings."
    },
    {
      id: "int-study-room",
      title: "Focus Taupe Study Nook",
      roomType: "Study Rooms",
      img: "assets/images/int-study-nook.jpg",
      alt: "Quiet modern study nook with muted olive-green matte walls, warm parchment bookshelves, and honey oak desk",
      main: { name: "Muted Olive", hex: "#5C6B5E" },
      secondary: { name: "Warm Parchment", hex: "#ECE6D9" },
      accent: { name: "Honey Oak", hex: "#B38A5C" },
      finish: "Dead-Flat Matte",
      matching: ["Warm Desk Lamp", "Leather Desk Mat"],
      sample: "living",
      desc: "Zero-glare matte paint prevents eye fatigue during long reading and screen sessions."
    },
    {
      id: "int-home-office",
      title: "Slate-Green Executive Office",
      roomType: "Home Offices",
      img: "assets/images/int-home-office.jpg",
      alt: "Modern home office with matte slate-green walls, warm oak desk, and brass lamp",
      main: { name: "Slate Green", hex: "#50615A" },
      secondary: { name: "Cream Bookshelf", hex: "#EFEAE0" },
      accent: { name: "Aged Brass", hex: "#AE894B" },
      finish: "Matte / Eggshell",
      matching: ["Charcoal Chair", "Indoor Greenery"],
      sample: "home-office",
      desc: "Makes video-call backgrounds look composed and architectural while staying soothing all day."
    },
    {
      id: "int-hallway",
      title: "Gallery Sandstone Hallway",
      roomType: "Hallways",
      img: "assets/images/int-hallway-foyer.jpg",
      alt: "Bright welcoming residential hallway and foyer with soft sandstone beige walls, ivory trim, and woven runner",
      main: { name: "Soft Sandstone", hex: "#DFD5C5" },
      secondary: { name: "Pure Ivory", hex: "#F3EEDD" },
      accent: { name: "Charcoal Frame", hex: "#383D3B" },
      finish: "Scuff-Resistant Eggshell",
      matching: ["Black Photo Frames", "Woven Runner"],
      sample: "living",
      desc: "Warm, durable eggshell resists bag scuffs and brightens windowless passageways."
    },
    {
      id: "int-staircase",
      title: "Two-Tone Modern Stairwell",
      roomType: "Staircases",
      img: "assets/images/int-staircase-twotone.jpg",
      alt: "Two-tone modern staircase painted linen cream on upper walls and heritage forest green on the lower wainscot with teak handrail",
      main: { name: "Linen Cream", hex: "#EFE9DC" },
      secondary: { name: "Heritage Green", hex: "#2E473B" },
      accent: { name: "Teak Handrail", hex: "#7A5236" },
      finish: "Washable Satin (Lower) + Matte (Upper)",
      matching: ["Brass Sconces", "Clean White Risers"],
      sample: "living",
      desc: "Painting the lower half slightly darker hides fingerprints while keeping the stairwell bright."
    },
    {
      id: "int-minimalist",
      title: "Warm Minimalist Monochrome",
      roomType: "Minimalist Interiors",
      img: "assets/images/sample-living-room.jpg",
      alt: "Minimalist room with flat crisp off-white wall and calm uncluttered proportions",
      main: { name: "Alabaster White", hex: "#EDEAE0" },
      secondary: { name: "Shoji Stone", hex: "#DCD5C8" },
      accent: { name: "Taupe Linen", hex: "#9E9487" },
      finish: "Velvet Matte",
      matching: ["Bouclé Sofa", "Light Ash Flooring"],
      sample: "living",
      desc: "Subtle tonal shifts between wall, trim, and ceiling create serene minimalism without coldness."
    },
    {
      id: "int-traditional-indian",
      title: "Ivory & Terracotta Heritage",
      roomType: "Traditional Indian Interiors",
      img: "assets/images/int-traditional-indian.jpg",
      alt: "Traditional Indian living room with ivory walls, terracotta alcove, carved teak table, and brass urli",
      main: { name: "Warm Ivory", hex: "#F2EBDD" },
      secondary: { name: "Sindoor Clay", hex: "#AE5A43" },
      accent: { name: "Antique Brass", hex: "#B58E47" },
      finish: "Rich Matte / Silk Emulsion",
      matching: ["Carved Teakwood", "Handloom Cushions"],
      sample: "traditional-indian",
      desc: "Honours classic Indian craftsmanship by pairing luminous ivory walls with earthy terracotta arches."
    },
    {
      id: "int-rental",
      title: "Classic Indian 2BHK Flat Hall",
      roomType: "Rental Homes",
      img: "assets/images/ind-middleclass-hall.jpg",
      alt: "Typical Indian 2BHK middle-class flat hall with warm cream and sage-blue painted walls, teak sofa, and ceiling fan",
      main: { name: "Warm Cream", hex: "#F3F0E6" },
      secondary: { name: "Muted Sage Blue", hex: "#8FA8AD" },
      accent: { name: "Teak Wood", hex: "#8D5E3C" },
      finish: "Budget Washable Matte",
      matching: ["Vitrified Beige Tiles", "Sheer Curtains"],
      sample: "indian-flat-hall",
      desc: "Bright, timeless cream and soft sage-blue tones made for everyday Indian 2BHK/3BHK flats and rental apartments."
    }
  ];

  // All 15 required Exterior Painting Idea categories
  const EXTERIOR_IDEAS = [
    {
      id: "ext-modern-indian",
      title: "Cream, Stone & Terracotta Band",
      category: "Modern Indian Houses",
      img: "assets/images/hero-exterior-indian.jpg",
      alt: "Modern Indian two-storey house exterior with cream walls, stone grey, and terracotta accent band",
      main: { name: "Warm Cream", hex: "#EFE8DA" },
      secondary: { name: "Stone Grey", hex: "#7D7B75" },
      accent: { name: "Terracotta Tile", hex: "#B25E44" },
      finish: "Weatherproof Exterior Matte",
      sample: "exterior-modern",
      desc: "One of the most timeless modern Indian house exterior colour combinations — reflects harsh summer sun and hides dust."
    },
    {
      id: "ext-small-front",
      title: "Compact Cream & Clay Facade",
      category: "Small House Front Elevations",
      img: "assets/images/ext-single-floor.jpg",
      alt: "Small modern Indian house front elevation painted ivory cream with crisp terracotta recessed window box and charcoal frames",
      main: { name: "Ivory Cream", hex: "#F3ECDF" },
      secondary: { name: "Muted Terracotta", hex: "#BC6D50" },
      accent: { name: "Charcoal Trim", hex: "#3A3F3D" },
      finish: "Anti-Algal Exterior Emulsion",
      sample: "exterior-small",
      desc: "Bright cream stretches a narrow front elevation visually while clay accent panels add instant curb appeal."
    },
    {
      id: "ext-single-floor",
      title: "Single-Storey Veranda Retreat",
      category: "Single-Floor Houses",
      img: "assets/images/ext-bungalow-eyelevel.jpg",
      alt: "Symmetric single-floor Indian house with sandstone cream walls, sloped terracotta tiled veranda roof, and olive green shutters",
      main: { name: "Soft Sandstone", hex: "#EBE0CE" },
      secondary: { name: "Rust Clay", hex: "#A85E45" },
      accent: { name: "Teak Door", hex: "#6B4226" },
      finish: "Dust-Resistant Exterior Matte",
      sample: "exterior-small",
      desc: "Warm earthy hues anchor single-floor homes gently into front gardens and tiled verandas."
    },
    {
      id: "ext-double-floor",
      title: "Middle-Class 2-Floor Duplex Facade",
      category: "Double-Floor Houses",
      img: "assets/images/ind-ext-middleclass-duplex.jpg",
      alt: "Typical Indian middle-class two-storey duplex house exterior in cream, stone grey, and terracotta with car porch and gate",
      main: { name: "Warm Cream", hex: "#EEE8DC" },
      secondary: { name: "Stone Grey", hex: "#84827C" },
      accent: { name: "Terracotta Band", hex: "#B06046" },
      finish: "Weatherproof Exterior Matte",
      sample: "exterior-duplex",
      desc: "Practical, dust-forgiving two-storey Indian duplex colour combination with covered car porch and matching boundary wall."
    },
    {
      id: "ext-three-floor",
      title: "Vertical Greige & Charcoal",
      category: "Three-Floor Houses",
      img: "assets/images/ext-three-floor.jpg",
      alt: "Three-floor modern house elevation painted light greige with vertical charcoal accent fins and warm cedar balcony soffits",
      main: { name: "Light Greige", hex: "#DBD4C7" },
      secondary: { name: "Deep Charcoal", hex: "#3D4245" },
      accent: { name: "Warm Cedar", hex: "#9D6642" },
      finish: "Elastomeric Crack-Bridging Paint",
      sample: "exterior-modern",
      desc: "Vertical charcoal bands balance the height of three-floor residences and keep balconies sleek."
    },
    {
      id: "ext-villa",
      title: "Ivory & Olive Stone Villa",
      category: "Villas",
      img: "assets/images/ext-villa.jpg",
      alt: "Luxury modern villa exterior with ivory stucco walls, olive stone accent wall, and terracotta roof eaves",
      main: { name: "Crisp Ivory", hex: "#F2EFE6" },
      secondary: { name: "Olive Stone", hex: "#5C684F" },
      accent: { name: "Terracotta Eaves", hex: "#A86144" },
      finish: "Premium Weather-Shield Matte",
      sample: "exterior-villa",
      desc: "Mediterranean-inspired villa palette that harmonizes effortlessly with lawns and tropical palms."
    },
    {
      id: "ext-bungalow",
      title: "Classic Indian Bungalow (Kothi)",
      category: "Bungalows",
      img: "assets/images/ind-ext-bungalow.jpg",
      alt: "Classic Indian independent bungalow (kothi) with sandstone cream walls, olive shutters, and terracotta tiled roof porch",
      main: { name: "Sandstone Cream", hex: "#EDE3D0" },
      secondary: { name: "Olive Shutters", hex: "#54634C" },
      accent: { name: "Terracotta Trim", hex: "#9C543A" },
      finish: "UV-Protected Exterior Satin",
      sample: "exterior-bungalow",
      desc: "Graceful heritage warmth suited to independent Indian bungalows, sloped tiled verandas, and front lawns."
    },
    {
      id: "ext-traditional",
      title: "Heritage Cream & Brick Trim",
      category: "Traditional Houses",
      img: "assets/images/ext-traditional-heritage.jpg",
      alt: "Traditional Indian heritage courtyard house with off-white lime walls, brick red pillar trims, and carved rosewood door",
      main: { name: "Off-White Lime", hex: "#F1E9D8" },
      secondary: { name: "Brick Red", hex: "#9D4E3B" },
      accent: { name: "Dark Rosewood", hex: "#4D2E22" },
      finish: "Breathable Exterior Matte",
      sample: "exterior-small",
      desc: "Celebrates traditional Indian courtyard architecture with warm clay borders around pillars and eaves."
    },
    {
      id: "ext-contemporary",
      title: "Minimalist Putty & Slate",
      category: "Contemporary Houses",
      img: "assets/images/ext-contemporary-slate.jpg",
      alt: "Contemporary minimalist house exterior with smooth warm putty walls, slate graphite upper band, and soft terracotta entry",
      main: { name: "Warm Putty", hex: "#DDD7CC" },
      secondary: { name: "Slate Graphite", hex: "#4C5356" },
      accent: { name: "Soft Terracotta", hex: "#BA6F52" },
      finish: "Low-Sheen Dust-Guard",
      sample: "exterior-modern",
      desc: "Clean geometric planes shine brightest with restrained low-chroma neutrals and warm timber."
    },
    {
      id: "ext-village",
      title: "Small-Town Single-Floor Indian House",
      category: "Village Houses",
      img: "assets/images/ind-ext-single-town.jpg",
      alt: "Typical Indian small-town single-floor house painted in buttercream and brick terracotta with veranda sit-out",
      main: { name: "Warm Buttercream", hex: "#F2E6C8" },
      secondary: { name: "Brick Terracotta", hex: "#A85940" },
      accent: { name: "Dark Grill", hex: "#383D3B" },
      finish: "Heat-Reflective Exterior Emulsion",
      sample: "exterior-town",
      desc: "Practical, cheerful colour palette made for Indian small-town houses handling intense sun, monsoon splashes, and dust."
    },
    {
      id: "ext-duplex",
      title: "Family Duplex & Porch Contrast",
      category: "Duplexes",
      img: "assets/images/ext-duplex-porch.jpg",
      alt: "Modern family duplex house with covered car porch in warm ivory, slate grey balcony parapets, and terracotta highlight strips",
      main: { name: "Warm Ivory", hex: "#F0EBE0" },
      secondary: { name: "Slate Grey", hex: "#5A5E5B" },
      accent: { name: "Warm Terracotta", hex: "#B06046" },
      finish: "Weatherproof Exterior Matte",
      sample: "exterior-duplex",
      desc: "Cohesive duplex facade styling with balanced contrast across balcony parapets and entrance pillars."
    },
    {
      id: "ext-apartments",
      title: "Mid-Rise Indian Flat Building",
      category: "Apartments",
      img: "assets/images/ind-ext-apartment-flat.jpg",
      alt: "Modern Indian 5-floor mid-rise residential apartment flat building in pebble beige, taupe, and terracotta",
      main: { name: "Pebble Beige", hex: "#DCD4C5" },
      secondary: { name: "Taupe Band", hex: "#8D8478" },
      accent: { name: "Terracotta Strip", hex: "#B06348" },
      finish: "High-Build Anti-Carbonation Exterior",
      sample: "exterior-apartment",
      desc: "Low-maintenance society-friendly neutrals engineered to mask urban dust and extend repaint cycles."
    },
    {
      id: "ext-boundary-walls",
      title: "Layered Stone & Charcoal Wall",
      category: "Boundary Walls",
      img: "assets/images/ext-boundary-wall.jpg",
      alt: "Residential house compound boundary wall in limestone cream with charcoal painted plinth base and clay terracotta cap",
      main: { name: "Limestone Cream", hex: "#E6DFD2" },
      secondary: { name: "Charcoal Plinth", hex: "#424644" },
      accent: { name: "Clay Cap", hex: "#B06348" },
      finish: "Anti-Damp Textured Exterior",
      sample: "exterior-small",
      desc: "A darker plinth zone hides rain mud splashes cleanly while light pillars brighten the street frontage."
    },
    {
      id: "ext-balconies",
      title: "Cozy Indian Flat Balcony Sit-Out",
      category: "Balconies and Terraces",
      img: "assets/images/ind-flat-balcony.jpg",
      alt: "Indian apartment flat balcony with cream and terracotta walls, metal railing, cane chairs, and tulsi pots",
      main: { name: "Warm Cream", hex: "#F2EFE9" },
      secondary: { name: "Muted Terracotta", hex: "#B86144" },
      accent: { name: "Charcoal Railing", hex: "#3B3F3D" },
      finish: "UV-Resistant Exterior Matte",
      sample: "indian-balcony",
      desc: "Turns compact apartment balconies into warm afternoon tea corners beside tulsi and bougainvillea pots."
    },
    {
      id: "ext-gates",
      title: "Grand Entrance & Gate Contrast",
      category: "Gates and Entrances",
      img: "assets/images/ext-gate-entrance.jpg",
      alt: "Modern house entrance with warm cream plastered pillars, matte charcoal steel gate, and warm cedar wood horizontal slats",
      main: { name: "Pillar Cream", hex: "#EFE8DC" },
      secondary: { name: "Matte Charcoal Gate", hex: "#2E3230" },
      accent: { name: "Cedar Inlay", hex: "#9E683E" },
      finish: "PU Metal Enamel (Gate) + Exterior Matte (Pillars)",
      sample: "exterior-modern",
      desc: "High-contrast matte black/charcoal gates pop sharply against warm cream gate piers and timber slats."
    }
  ];

  // Ready-Made Whole-Home Projects
  const READY_MADE_PROJECTS = [
    {
      id: "proj-earth-botanical",
      title: "Earth & Botanical 3BHK",
      style: "Warm Modern Indian",
      img: "assets/images/hero-living-room.jpg",
      alt: "Warm cream, forest green, and terracotta coordinated home colour project",
      summary: "Flow seamlessly from a welcoming cream living room to a serene sage master suite and warm terracotta dining wall.",
      rooms: [
        { room: "Living Room", color: "Warm Cream", hex: "#F2ECE1", finish: "Matte" },
        { room: "Dining Feature", color: "Muted Terracotta", hex: "#B86144", finish: "Soft Matte" },
        { room: "Master Bedroom", color: "Forest Sage", hex: "#5C7362", finish: "Washable Matte" },
        { room: "Study / Office", color: "Deep Pine", hex: "#2A4B3C", finish: "Dead-Flat" }
      ],
      main: "#F2ECE1", secondary: "#2A4B3C", accent: "#B86144", sample: "living"
    },
    {
      id: "proj-coastal-calm",
      title: "Monsoon Mist Minimalist Flat",
      style: "Calm Contemporary",
      img: "assets/images/int-coastal-flat.jpg",
      alt: "Airy coastal-calm apartment living room with alabaster off-white walls, soft sky blue accent wall, and linen sofa",
      summary: "Bright, heat-cooling light blues and crisp whites ideal for sunlit urban apartments and compact rooms.",
      rooms: [
        { room: "Living Room", color: "Alabaster White", hex: "#EDEAE0", finish: "Eggshell" },
        { room: "Kids / Guest Room", color: "Soft Sky Blue", hex: "#ABDAE9", finish: "Washable" },
        { room: "Bathroom", color: "Sea Salt", hex: "#CDD2CA", finish: "Anti-Fungal Satin" },
        { room: "Ceiling & Trim", color: "Chantilly White", hex: "#F4F6F1", finish: "Ceiling Matte" }
      ],
      main: "#EDEAE0", secondary: "#ABDAE9", accent: "#6F8374", sample: "bedroom"
    },
    {
      id: "proj-modern-indian-ext",
      title: "Sun-Smart Exterior & Compound",
      style: "Modern Indian Elevation",
      img: "assets/images/hero-exterior-indian.jpg",
      alt: "Modern Indian house exterior coordinated palette with cream body, grey blocks, and terracotta band",
      summary: "Coordinated front facade, boundary wall, balcony soffit, and metal gate palette built for Indian summers and monsoons.",
      rooms: [
        { room: "Main Exterior Walls", color: "Warm Ivory", hex: "#EFE8DA", finish: "Exterior Matte" },
        { room: "Upper Projection", color: "Stone Grey", hex: "#7D7B75", finish: "Weatherproof" },
        { room: "Accent Band", color: "Terracotta", hex: "#B25E44", finish: "Textured Matte" },
        { room: "Gate & Grills", color: "Matte Charcoal", hex: "#2E3230", finish: "PU Enamel" }
      ],
      main: "#EFE8DA", secondary: "#7D7B75", accent: "#B25E44", sample: "exterior-modern"
    },
    {
      id: "proj-warm-heritage",
      title: "Heritage Courtyard Home",
      style: "Traditional Indian",
      img: "assets/images/int-traditional-indian.jpg",
      alt: "Traditional Indian home project featuring warm ivory, sindoor terracotta, and brass-friendly neutrals",
      summary: "Pairs timeless ivory walls with rich terracotta alcoves and deep teak-friendly warmth.",
      rooms: [
        { room: "Drawing Room", color: "Pure Ivory", hex: "#F3EEDD", finish: "Rich Matte" },
        { room: "Arch / Alcove", color: "Natural Pigment", hex: "#AE644D", finish: "Soft Matte" },
        { room: "Bedroom", color: "Old Lace", hex: "#EFDFCB", finish: "Washable Matte" },
        { room: "Exterior Trim", color: "Brick Clay", hex: "#9D4E3B", finish: "Exterior Matte" }
      ],
      main: "#F3EEDD", secondary: "#AE644D", accent: "#EFDFCB", sample: "living"
    },
    {
      id: "proj-greige-classic",
      title: "Timeless Greige Family Home",
      style: "Soft Luxury Neutral",
      img: "assets/images/int-small-living.jpg",
      alt: "Timeless warm greige and sage home colour scheme",
      summary: "Flexible greige walls that shift gracefully from morning daylight to warm evening lamps.",
      rooms: [
        { room: "Living & Hall", color: "Agreeable Gray", hex: "#D1CBC1", finish: "Eggshell" },
        { room: "Accent Wall", color: "Hale Navy", hex: "#434B56", finish: "Matte" },
        { room: "Master Suite", color: "Accessible Beige", hex: "#D1C7B8", finish: "Soft Sheen" },
        { room: "Trim & Doors", color: "White Dove", hex: "#EFEEE5", finish: "Satin Enamel" }
      ],
      main: "#D1CBC1", secondary: "#434B56", accent: "#EFEEE5", sample: "living"
    },
    {
      id: "proj-villa-med",
      title: "Garden Villa Exterior Suite",
      style: "Luxury Villa",
      img: "assets/images/ext-villa.jpg",
      alt: "Luxury garden villa coordinated ivory stucco, olive stone, and terracotta palette",
      summary: "A calm Mediterranean-meets-India villa scheme that frames lush gardens effortlessly.",
      rooms: [
        { room: "Primary Stucco", color: "Crisp Ivory", hex: "#F2EFE6", finish: "Elastomeric Matte" },
        { room: "Feature Wall", color: "Olive Stone", hex: "#5C684F", finish: "Textured Matte" },
        { room: "Roof Eaves", color: "Terracotta", hex: "#A86144", finish: "Exterior Matte" },
        { room: "Window Frames", color: "Espresso Brown", hex: "#4B3B31", finish: "Satin Enamel" }
      ],
      main: "#F2EFE6", secondary: "#5C684F", accent: "#A86144", sample: "exterior-modern"
    },
    {
      id: "proj-dining-terracotta",
      title: "Warm Terracotta Dining & Study",
      style: "Earthy Modern",
      img: "assets/images/int-dining-room.jpg",
      alt: "Warm dining room with muted terracotta accent wall, soft ivory ceiling, and walnut furniture",
      summary: "Inviting clay dining walls paired with focused slate-green study walls for balanced open-plan living.",
      rooms: [
        { room: "Dining Feature Wall", color: "Terracotta-N", hex: "#924B3F", finish: "Soft Matte" },
        { room: "Adjacent Walls", color: "Soft Ivory", hex: "#F2ECE0", finish: "Eggshell" },
        { room: "Home Office", color: "Slate Green", hex: "#50615A", finish: "Dead-Flat" },
        { room: "Ceiling", color: "Pure Ivory", hex: "#F3EEDD", finish: "Ceiling Matte" }
      ],
      main: "#F2ECE0", secondary: "#924B3F", accent: "#50615A", sample: "dining-room"
    },
    {
      id: "proj-kids-family",
      title: "Bright Family & Kids Bedroom Suite",
      style: "Fresh & Washable",
      img: "assets/images/int-kids-bedroom.jpg",
      alt: "Cheerful modern children bedroom painted in soft sky blue and warm cream two-tone walls",
      summary: "Stain-resistant joyful blues and serene sage bedrooms balanced with soft off-white ceilings.",
      rooms: [
        { room: "Kids Upper Wall", color: "Soft Cream", hex: "#F5F0E3", finish: "Washable Matte" },
        { room: "Kids Lower Wall", color: "Light Sky", hex: "#C4DEE8", finish: "Satin Washable" },
        { room: "Master Bedroom", color: "Muted Sage", hex: "#6F8374", finish: "Washable Matte" },
        { room: "Guest Wall", color: "Foam White", hex: "#F5EADB", finish: "Eggshell" }
      ],
      main: "#F5F0E3", secondary: "#C4DEE8", accent: "#6F8374", sample: "kids-bedroom"
    },
    {
      id: "proj-executive-home",
      title: "Executive Home Office & Lounge",
      style: "Contemporary Luxury",
      img: "assets/images/int-home-office.jpg",
      alt: "Calm modern home office with matte slate-green walls, oak desk, and cream bookshelves",
      summary: "Video-call-ready slate green study linked seamlessly with a dramatic forest green lounge panel.",
      rooms: [
        { room: "Study Walls", color: "Slate Green", hex: "#50615A", finish: "Matte" },
        { room: "Lounge Feature", color: "Deep Pine", hex: "#1F3B30", finish: "Royal Silk" },
        { room: "Hall & Shelves", color: "Alabaster", hex: "#EDEAE0", finish: "Eggshell" },
        { room: "Trim Accent", color: "Aged Brass Tone", hex: "#AE894B", finish: "Satin" }
      ],
      main: "#EDEAE0", secondary: "#50615A", accent: "#1F3B30", sample: "home-office"
    },
    {
      id: "proj-compact-front",
      title: "Single-Floor Small House Exterior",
      style: "Budget Indian Elevation",
      img: "assets/images/ext-single-floor.jpg",
      alt: "Small single-floor Indian house front elevation with cream walls, terracotta accent, and charcoal trim",
      summary: "Stretches a compact frontage visually with sun-smart cream walls, earthy clay bands, and dark window trim.",
      rooms: [
        { room: "Main Facade", color: "Ivory Cream", hex: "#F3ECDF", finish: "Exterior Matte" },
        { room: "Veranda Accent", color: "Muted Terracotta", hex: "#BC6D50", finish: "Weatherproof" },
        { room: "Window Frames", color: "Charcoal Trim", hex: "#3A3F3D", finish: "Satin Enamel" },
        { room: "Plinth Base", color: "Stone Grey", hex: "#7D7B75", finish: "Anti-Damp Matte" }
      ],
      main: "#F3ECDF", secondary: "#BC6D50", accent: "#3A3F3D", sample: "exterior-small"
    },
    {
      id: "proj-indian-2bhk",
      title: "Typical Indian Middle-Class 2BHK Flat",
      style: "Practical Indian Flat",
      img: "assets/images/ind-middleclass-hall.jpg",
      alt: "Typical Indian middle-class 2BHK flat hall in warm cream and sage-blue with teak sofa and vitrified floor",
      summary: "Budget-friendly washable shades built around real Indian 2BHK/3BHK flat lighting, teak furniture, ceiling fans, and laminate wardrobes.",
      rooms: [
        { room: "Hall / Living Room", color: "Warm Cream", hex: "#F3F0E6", finish: "Washable Matte" },
        { room: "Hall Accent Wall", color: "Muted Sage Blue", hex: "#8FA8AD", finish: "Eggshell" },
        { room: "Bedroom Wall", color: "Warm Terracotta", hex: "#B66A52", finish: "Washable Matte" },
        { room: "Balcony Wall", color: "Cream Exterior", hex: "#F2EFE9", finish: "Weatherproof Matte" }
      ],
      main: "#F3F0E6", secondary: "#8FA8AD", accent: "#B66A52", sample: "indian-flat-hall"
    },
    {
      id: "proj-indian-duplex",
      title: "Middle-Class 2-Floor Duplex Exterior",
      style: "Independent Indian House",
      img: "assets/images/ind-ext-middleclass-duplex.jpg",
      alt: "Indian middle-class two-storey duplex house painted in cream, stone grey, and terracotta with covered car porch",
      summary: "Sun-reflective, dust-hiding facade scheme for typical two-storey independent homes with porch, balcony rail, and compound wall.",
      rooms: [
        { room: "Main Facade", color: "Warm Cream", hex: "#EEE8DC", finish: "Exterior Matte" },
        { room: "Balcony / Upper Band", color: "Stone Grey", hex: "#84827C", finish: "Weatherproof" },
        { room: "Highlight Strip", color: "Terracotta", hex: "#B06046", finish: "Anti-Algal Matte" },
        { room: "Compound Gate", color: "Charcoal Steel", hex: "#303433", finish: "Metal Enamel" }
      ],
      main: "#EEE8DC", secondary: "#84827C", accent: "#B06046", sample: "exterior-duplex"
    },
    {
      id: "proj-indian-bungalow",
      title: "Classic Indian Bungalow (Kothi)",
      style: "Heritage Independent Bungalow",
      img: "assets/images/ind-ext-bungalow.jpg",
      alt: "Classic Indian independent bungalow (kothi) with sandstone cream walls, olive shutters, and terracotta tiled veranda roof",
      summary: "Timeless sandstone cream paired with olive-green window shutters and earthy clay trims that age gracefully through Indian summers and monsoons.",
      rooms: [
        { room: "Exterior Stucco", color: "Sandstone Cream", hex: "#EDE3D0", finish: "Elastomeric Matte" },
        { room: "Window Shutters", color: "Olive Green", hex: "#54634C", finish: "Satin Enamel" },
        { room: "Pillar & Roof Trim", color: "Terracotta Clay", hex: "#9C543A", finish: "Exterior Matte" },
        { room: "Veranda Ceiling", color: "Soft Ivory", hex: "#F4EFE4", finish: "Breathable Matte" }
      ],
      main: "#EDE3D0", secondary: "#54634C", accent: "#9C543A", sample: "exterior-bungalow"
    },
    {
      id: "proj-indian-kitchen-balcony",
      title: "Indian Modular Kitchen & Balcony Refresh",
      style: "Apartment Upgrade",
      img: "assets/images/ind-modular-kitchen.jpg",
      alt: "Practical Indian modular kitchen painted matte off-white with sage green cabinets and black granite countertop",
      summary: "High-washability kitchen walls matched to sage laminate cabinets, flowing out to a warm terracotta-and-cream apartment balcony.",
      rooms: [
        { room: "Kitchen Upper Walls", color: "Off-White Satin", hex: "#F6F3E8", finish: "Semi-Gloss Washable" },
        { room: "Cabinet Accent", color: "Soft Sage", hex: "#8FA08E", finish: "Satin Enamel" },
        { room: "Balcony Feature", color: "Muted Terracotta", hex: "#B86144", finish: "UV Exterior Matte" },
        { room: "Balcony Ceiling", color: "Warm Cream", hex: "#F2EFE9", finish: "Exterior Matte" }
      ],
      main: "#F6F3E8", secondary: "#8FA08E", accent: "#B86144", sample: "indian-kitchen"
    }
  ];

  // VERIFIED major Indian & Global paint companies (23 brands — zero invented codes!)
  // Digital HEX values are approximate sRGB representations.
  const PAINT_BRANDS = [
    // India (8)
    { name: "Asian Paints", region: "India", origin: "India" },
    { name: "Berger Paints", region: "India", origin: "India" },
    { name: "Nerolac", region: "India", origin: "India / Japan" },
    { name: "Indigo Paints", region: "India", origin: "India" },
    { name: "Dulux", region: "India", origin: "India / UK (AkzoNobel)" },
    { name: "Shalimar Paints", region: "India", origin: "India" },
    { name: "Birla Opus", region: "India", origin: "India" },
    { name: "JSW Paints", region: "India", origin: "India" },
    // International (15)
    { name: "Sherwin-Williams", region: "International", origin: "USA / Global" },
    { name: "Benjamin Moore", region: "International", origin: "USA / Canada" },
    { name: "Behr", region: "International", origin: "USA / Canada" },
    { name: "PPG Paints", region: "International", origin: "USA / Global" },
    { name: "Valspar", region: "International", origin: "USA / UK / Global" },
    { name: "Dunn-Edwards", region: "International", origin: "USA" },
    { name: "Farrow & Ball", region: "International", origin: "UK / Global" },
    { name: "Little Greene", region: "International", origin: "UK / Europe" },
    { name: "Jotun", region: "International", origin: "Norway / Middle East / Global" },
    { name: "Tikkurila", region: "International", origin: "Finland / Europe" },
    { name: "Caparol", region: "International", origin: "Germany / Europe" },
    { name: "Sikkens", region: "International", origin: "Netherlands / Global" },
    { name: "Nippon Paint", region: "International", origin: "Japan / Asia / India" },
    { name: "Taubmans", region: "International", origin: "Australia" },
    { name: "Resene", region: "International", origin: "New Zealand / Australia" }
  ];

  const BRAND_SHADES = [
    // ================= INDIA =================
    // Asian Paints (India) — verified codes & approximate sRGB HEX
    { brand: "Asian Paints", region: "India", name: "White Marsh", code: "7812", hex: "#EDE7CB", family: "White" },
    { brand: "Asian Paints", region: "India", name: "Crescent", code: "7948", hex: "#F6F1DF", family: "White" },
    { brand: "Asian Paints", region: "India", name: "Pure Ivory", code: "L124", hex: "#F3EEDD", family: "Cream" },
    { brand: "Asian Paints", region: "India", name: "Cream Pie", code: "L152", hex: "#F6F3E8", family: "Cream" },
    { brand: "Asian Paints", region: "India", name: "Pale Ivory", code: "7892", hex: "#F3E8D1", family: "Cream" },
    { brand: "Asian Paints", region: "India", name: "Old Lace", code: "0950", hex: "#EFDFCB", family: "Beige" },
    { brand: "Asian Paints", region: "India", name: "Corn Field", code: "7841", hex: "#EBE1B4", family: "Yellow" },
    { brand: "Asian Paints", region: "India", name: "Terracotta-N", code: "0427", hex: "#924B3F", family: "Orange" },
    { brand: "Asian Paints", region: "India", name: "Marooned Brown", code: "8669", hex: "#8E4A45", family: "Red" },
    { brand: "Asian Paints", region: "India", name: "Magnetic", code: "9440", hex: "#C39FB0", family: "Pink" },
    { brand: "Asian Paints", region: "India", name: "Pink Reserve", code: "9120", hex: "#B792BE", family: "Purple" },
    { brand: "Asian Paints", region: "India", name: "Burnt Violet", code: "X134", hex: "#634750", family: "Purple" },
    { brand: "Asian Paints", region: "India", name: "Light Sky", code: "7331", hex: "#C4DEE8", family: "Blue" },
    { brand: "Asian Paints", region: "India", name: "Soft Blue", code: "9210", hex: "#ABDAE9", family: "Blue" },
    { brand: "Asian Paints", region: "India", name: "Oceans Whisper", code: "7436", hex: "#CFE6E5", family: "Blue" },
    { brand: "Asian Paints", region: "India", name: "Mint Essence", code: "L117", hex: "#E8EEE1", family: "Green" },
    { brand: "Asian Paints", region: "India", name: "Celadon Mist", code: "9761", hex: "#D1F0CE", family: "Green" },
    { brand: "Asian Paints", region: "India", name: "Forest Hike", code: "7625", hex: "#B4D0B7", family: "Green" },
    { brand: "Asian Paints", region: "India", name: "Terrace Garden", code: "7607", hex: "#77B98B", family: "Green" },
    { brand: "Asian Paints", region: "India", name: "Snappy Green", code: "7712", hex: "#C5DB9C", family: "Green" },
    { brand: "Asian Paints", region: "India", name: "Grey Cloud", code: "8423", hex: "#8F9082", family: "Grey" },
    { brand: "Asian Paints", region: "India", name: "Silver Skies", code: "M0740", hex: "#D6E1F4", family: "Grey" },
    { brand: "Asian Paints", region: "India", name: "Chassis Red", code: "0522", hex: "#552222", family: "Red" },
    { brand: "Asian Paints", region: "India", name: "Mellow Orange", code: "8004", hex: "#F7F1E5", family: "Orange" },
    { brand: "Asian Paints", region: "India", name: "Quartz Illusion", code: "7162", hex: "#DCCEE4", family: "Purple" },
    { brand: "Asian Paints", region: "India", name: "Mild Rose", code: "9449", hex: "#BFA6B6", family: "Purple" },

    // Berger Paints (India)
    { brand: "Berger Paints", region: "India", name: "Angora White", code: "3P0074", hex: "#F4F4F0", family: "White" },
    { brand: "Berger Paints", region: "India", name: "Wedding Gown", code: "8P0201", hex: "#ECEEE9", family: "White" },
    { brand: "Berger Paints", region: "India", name: "French Lace", code: "1P0025", hex: "#E8ECE6", family: "White" },
    { brand: "Berger Paints", region: "India", name: "Bonbons", code: "3P1936", hex: "#EFECE1", family: "Beige" },
    { brand: "Berger Paints", region: "India", name: "Sparkling Wine", code: "2P1874", hex: "#EBE5D3", family: "Beige" },
    { brand: "Berger Paints", region: "India", name: "Angelic", code: "8P2536", hex: "#E2D5C3", family: "Beige" },
    { brand: "Berger Paints", region: "India", name: "Grey Ghost", code: "8474", hex: "#D3CBBF", family: "Neutral" },
    { brand: "Berger Paints", region: "India", name: "Titanic Grey", code: "8305", hex: "#A1A4A3", family: "Grey" },
    { brand: "Berger Paints", region: "India", name: "Greywood", code: "8471", hex: "#847B6D", family: "Grey" },
    { brand: "Berger Paints", region: "India", name: "Open Road", code: "8656", hex: "#AC9992", family: "Brown" },
    { brand: "Berger Paints", region: "India", name: "Bistro Brown", code: "8645", hex: "#654737", family: "Brown" },
    { brand: "Berger Paints", region: "India", name: "Truffle Trouble", code: "8605", hex: "#9F4D38", family: "Orange" },
    { brand: "Berger Paints", region: "India", name: "Patient Pink", code: "8064", hex: "#FFAAAA", family: "Pink" },
    { brand: "Berger Paints", region: "India", name: "Pink Ice", code: "8140", hex: "#F9EEEE", family: "Pink" },
    { brand: "Berger Paints", region: "India", name: "Prettiest Pale", code: "8148", hex: "#F7E8EC", family: "Pink" },
    { brand: "Berger Paints", region: "India", name: "Rosy View", code: "8172", hex: "#F4E3EC", family: "Purple" },
    { brand: "Berger Paints", region: "India", name: "Blissful Blue", code: "7297", hex: "#A4BFD9", family: "Blue" },
    { brand: "Berger Paints", region: "India", name: "Wakey Beach", code: "7342", hex: "#3E7DA8", family: "Blue" },
    { brand: "Berger Paints", region: "India", name: "Quiet Kiwi", code: "7680", hex: "#B8CFAC", family: "Green" },
    { brand: "Berger Paints", region: "India", name: "Fraser Lake", code: "8419", hex: "#D0DAC2", family: "Green" },
    { brand: "Berger Paints", region: "India", name: "Joy of Nature", code: "7747", hex: "#F0F4D4", family: "Yellow" },
    { brand: "Berger Paints", region: "India", name: "Spring Garden Walk", code: "7768", hex: "#D5DD96", family: "Yellow" },
    { brand: "Berger Paints", region: "India", name: "Purple Pass", code: "6T2348", hex: "#C9B8CD", family: "Purple" },
    { brand: "Berger Paints", region: "India", name: "Rise and Shine", code: "2T0708", hex: "#FDD39C", family: "Orange" },
    { brand: "Berger Paints", region: "India", name: "Chiffon Souffle", code: "2T0226", hex: "#FAC388", family: "Orange" },

    // Kansai Nerolac (India)
    { brand: "Nerolac", region: "India", name: "Foam White", code: "W-161", hex: "#F5EADB", family: "Cream" },
    { brand: "Nerolac", region: "India", name: "Nouveau", code: "2800", hex: "#EDD8C7", family: "Beige" },
    { brand: "Nerolac", region: "India", name: "Soft Yellow", code: "2667", hex: "#EFE9BD", family: "Yellow" },
    { brand: "Nerolac", region: "India", name: "Daffodil", code: "2031", hex: "#FDE3A8", family: "Yellow" },
    { brand: "Nerolac", region: "India", name: "Fragrant Pear", code: "4386", hex: "#C6E6B1", family: "Green" },
    { brand: "Nerolac", region: "India", name: "Uniform Green", code: "4568", hex: "#959B8B", family: "Green" },
    { brand: "Nerolac", region: "India", name: "Allepey Green", code: "4324", hex: "#4E7475", family: "Green" },
    { brand: "Nerolac", region: "India", name: "Green Glory", code: "2504", hex: "#007E64", family: "Green" },
    { brand: "Nerolac", region: "India", name: "Zaffran", code: "4117", hex: "#AE504F", family: "Red" },
    { brand: "Nerolac", region: "India", name: "Desiree", code: "4070", hex: "#F8A68A", family: "Red" },
    { brand: "Nerolac", region: "India", name: "Pink Toes", code: "4092", hex: "#FBC5B6", family: "Orange" },
    { brand: "Nerolac", region: "India", name: "Carousel", code: "2059", hex: "#F6D3A9", family: "Orange" },
    { brand: "Nerolac", region: "India", name: "Purple Tulips", code: "4209", hex: "#9D95C2", family: "Purple" },
    { brand: "Nerolac", region: "India", name: "Purple Saga", code: "4204", hex: "#78739E", family: "Purple" },
    { brand: "Nerolac", region: "India", name: "Signorita", code: "4203", hex: "#9B95C1", family: "Purple" },
    { brand: "Nerolac", region: "India", name: "Pink Secrets", code: "4130", hex: "#E98DB2", family: "Pink" },
    { brand: "Nerolac", region: "India", name: "Sachet", code: "2219", hex: "#F7D5DC", family: "Pink" },
    { brand: "Nerolac", region: "India", name: "Brick", code: "2132", hex: "#B46853", family: "Brown" },
    { brand: "Nerolac", region: "India", name: "Armenian Blue", code: "2410", hex: "#5FB1E2", family: "Blue" },

    // Indigo Paints (India)
    { brand: "Indigo Paints", region: "India", name: "Evening Breeze", code: "20-51-4", hex: "#EEF8FE", family: "White" },
    { brand: "Indigo Paints", region: "India", name: "Bumble Bee", code: "1-10-4", hex: "#FFD77D", family: "Yellow" },
    { brand: "Indigo Paints", region: "India", name: "Flicker", code: "1-11-4", hex: "#FFD966", family: "Yellow" },
    { brand: "Indigo Paints", region: "India", name: "Organza", code: "3-8-4", hex: "#C99770", family: "Brown" },
    { brand: "Indigo Paints", region: "India", name: "Mango", code: "2-2-5", hex: "#E38A83", family: "Pink" },
    { brand: "Indigo Paints", region: "India", name: "Pink Chill", code: "2-44-1", hex: "#FAF2FB", family: "Pink" },
    { brand: "Indigo Paints", region: "India", name: "Blue Heaven", code: "1-32-4", hex: "#7FD5F0", family: "Blue" },
    { brand: "Indigo Paints", region: "India", name: "Green Acre", code: "2-25-3", hex: "#BFEBCC", family: "Green" },
    { brand: "Indigo Paints", region: "India", name: "Brandy Flame", code: "2-2-7", hex: "#B95A56", family: "Red" },
    { brand: "Indigo Paints", region: "India", name: "Violet Harmony", code: "2-41-5", hex: "#877AAF", family: "Purple" },

    // Dulux (AkzoNobel — India / Global)
    { brand: "Dulux", region: "India", name: "Timeless", code: "56YY 87/037", hex: "#F0EDE4", family: "White" },
    { brand: "Dulux", region: "India", name: "Natural Hessian", code: "14YY 69/082", hex: "#E1D5C6", family: "Beige" },
    { brand: "Dulux", region: "India", name: "Egyptian Cotton", code: "40YY 65/061", hex: "#D8D1C5", family: "Neutral" },
    { brand: "Dulux", region: "India", name: "Tranquil Dawn", code: "45GY 55/052", hex: "#BDC3B9", family: "Green" },
    { brand: "Dulux", region: "India", name: "Bright Skies", code: "14BB 55/113", hex: "#B0C4D3", family: "Blue" },
    { brand: "Dulux", region: "India", name: "Sweet Embrace", code: "70RR 64/034", hex: "#D6CCCA", family: "Pink" },
    { brand: "Dulux", region: "India", name: "Tuscan Terracotta", code: "60YR 40/297", hex: "#D8967B", family: "Orange" },
    { brand: "Dulux", region: "India", name: "Heart Wood", code: "10YR 28/072", hex: "#9B8987", family: "Red" },
    { brand: "Dulux", region: "India", name: "Spiced Honey", code: "00YY 26/220", hex: "#A38061", family: "Brown" },
    { brand: "Dulux", region: "India", name: "Brave Ground", code: "10YY 30/106", hex: "#9D8E7E", family: "Neutral" },
    { brand: "Dulux", region: "India", name: "Wild Wonder", code: "50YY 49/191", hex: "#C4B591", family: "Yellow" },

    // Shalimar Paints (India)
    { brand: "Shalimar Paints", region: "India", name: "Versatile Neutral", code: "AP24-1", hex: "#E0DCC7", family: "Neutral" },
    { brand: "Shalimar Paints", region: "India", name: "Nutmeats", code: "AP108-2", hex: "#EDE3B6", family: "Cream" },
    { brand: "Shalimar Paints", region: "India", name: "Spicy Mustard", code: "AP168-3", hex: "#987346", family: "Brown" },
    { brand: "Shalimar Paints", region: "India", name: "Terrestrial Green", code: "AP116-4", hex: "#689370", family: "Green" },
    { brand: "Shalimar Paints", region: "India", name: "Fantasy Blue", code: "AP161-1", hex: "#007390", family: "Blue" },
    { brand: "Shalimar Paints", region: "India", name: "Fascination", code: "AP157-1", hex: "#BF456D", family: "Pink" },

    // Birla Opus (Aditya Birla — India)
    { brand: "Birla Opus", region: "India", name: "Chandni", code: "WW 0142", hex: "#F4F1E9", family: "White" },
    { brand: "Birla Opus", region: "India", name: "Blanched White", code: "WW 0082", hex: "#F6ECD7", family: "White" },
    { brand: "Birla Opus", region: "India", name: "Swan Feather", code: "WW 0096", hex: "#F2EACD", family: "Cream" },
    { brand: "Birla Opus", region: "India", name: "Corn Yellow", code: "YY 1082", hex: "#FEE5A5", family: "Yellow" },
    { brand: "Birla Opus", region: "India", name: "Filed For Reference", code: "NN 9109", hex: "#917352", family: "Brown" },
    { brand: "Birla Opus", region: "India", name: "Friends With Benefits", code: "NN 9556", hex: "#8F8B91", family: "Grey" },
    { brand: "Birla Opus", region: "India", name: "Rajputana Palace", code: "BB 5173", hex: "#208BB5", family: "Blue" },
    { brand: "Birla Opus", region: "India", name: "Sunset Orange", code: "RR 3005", hex: "#D9634F", family: "Orange" },
    { brand: "Birla Opus", region: "India", name: "Packed with Flavour", code: "PP 4063", hex: "#863A60", family: "Purple" },

    // JSW Paints (India)
    { brand: "JSW Paints", region: "India", name: "Cream Damask", code: "1081", hex: "#FFFFF1", family: "Cream" },
    { brand: "JSW Paints", region: "India", name: "Calm Breeze", code: "1114", hex: "#FBF7F0", family: "White" },
    { brand: "JSW Paints", region: "India", name: "Acoustic", code: "4181", hex: "#E7EBF0", family: "Grey" },
    { brand: "JSW Paints", region: "India", name: "Clear Skies", code: "2342", hex: "#DBE1E9", family: "Blue" },
    { brand: "JSW Paints", region: "India", name: "Best Friends", code: "2246", hex: "#F8CAD3", family: "Pink" },
    { brand: "JSW Paints", region: "India", name: "Excuse Me", code: "2217", hex: "#DA958C", family: "Pink" },
    { brand: "JSW Paints", region: "India", name: "Samrat Sundial", code: "5031", hex: "#FFBA52", family: "Yellow" },
    { brand: "JSW Paints", region: "India", name: "Natural Pigment", code: "3158", hex: "#AE644D", family: "Orange" },
    { brand: "JSW Paints", region: "India", name: "Country Spice", code: "5058", hex: "#765238", family: "Brown" },
    { brand: "JSW Paints", region: "India", name: "Deep Orange", code: "5095", hex: "#D24A2D", family: "Orange" },
    { brand: "JSW Paints", region: "India", name: "Corbusier Crush", code: "5111", hex: "#C76B4F", family: "Red" },

    // ================= INTERNATIONAL =================
    // Sherwin-Williams (USA / Global)
    { brand: "Sherwin-Williams", region: "International", name: "Alabaster", code: "SW 7008", hex: "#EDEAE0", family: "White" },
    { brand: "Sherwin-Williams", region: "International", name: "Shoji White", code: "SW 7042", hex: "#E6DFD3", family: "Cream" },
    { brand: "Sherwin-Williams", region: "International", name: "Agreeable Gray", code: "SW 7029", hex: "#D1CBC1", family: "Neutral" },
    { brand: "Sherwin-Williams", region: "International", name: "Accessible Beige", code: "SW 7036", hex: "#D1C7B8", family: "Beige" },
    { brand: "Sherwin-Williams", region: "International", name: "Sea Salt", code: "SW 6204", hex: "#CDD2CA", family: "Green" },
    { brand: "Sherwin-Williams", region: "International", name: "Clary Sage", code: "SW 6178", hex: "#ACAD97", family: "Green" },
    { brand: "Sherwin-Williams", region: "International", name: "Evergreen Fog", code: "SW 9130", hex: "#95978A", family: "Green" },
    { brand: "Sherwin-Williams", region: "International", name: "Cavern Clay", code: "SW 7701", hex: "#AC6B53", family: "Orange" },
    { brand: "Sherwin-Williams", region: "International", name: "Urbane Bronze", code: "SW 7048", hex: "#54504A", family: "Brown" },
    { brand: "Sherwin-Williams", region: "International", name: "Iron Ore", code: "SW 7069", hex: "#434341", family: "Grey" },
    { brand: "Sherwin-Williams", region: "International", name: "Naval", code: "SW 6244", hex: "#2F3D4C", family: "Blue" },
    { brand: "Sherwin-Williams", region: "International", name: "Redend Point", code: "SW 9081", hex: "#AE8E7E", family: "Neutral" },
    { brand: "Sherwin-Williams", region: "International", name: "Show Stopper", code: "SW 7588", hex: "#A42E37", family: "Red" },
    { brand: "Sherwin-Williams", region: "International", name: "Persimmon", code: "SW 6339", hex: "#D9987C", family: "Orange" },
    { brand: "Sherwin-Williams", region: "International", name: "Concord Grape", code: "SW 6559", hex: "#443757", family: "Purple" },

    // Benjamin Moore (USA / Canada)
    { brand: "Benjamin Moore", region: "International", name: "Chantilly Lace", code: "OC-65", hex: "#F1F0E7", family: "White" },
    { brand: "Benjamin Moore", region: "International", name: "White Dove", code: "OC-17", hex: "#EFEEE5", family: "White" },
    { brand: "Benjamin Moore", region: "International", name: "Swiss Coffee", code: "OC-45", hex: "#EEEAE0", family: "Cream" },
    { brand: "Benjamin Moore", region: "International", name: "Pale Oak", code: "OC-20", hex: "#DDD9CE", family: "Neutral" },
    { brand: "Benjamin Moore", region: "International", name: "Edgecomb Gray", code: "HC-173", hex: "#D9D0C1", family: "Beige" },
    { brand: "Benjamin Moore", region: "International", name: "Revere Pewter", code: "HC-172", hex: "#CBC6B8", family: "Grey" },
    { brand: "Benjamin Moore", region: "International", name: "Chelsea Gray", code: "HC-168", hex: "#86847C", family: "Grey" },
    { brand: "Benjamin Moore", region: "International", name: "Wrought Iron", code: "2124-10", hex: "#494A4B", family: "Grey" },
    { brand: "Benjamin Moore", region: "International", name: "October Mist", code: "1495", hex: "#B4B4A4", family: "Green" },
    { brand: "Benjamin Moore", region: "International", name: "Aegean Teal", code: "2136-40", hex: "#6F898B", family: "Blue" },
    { brand: "Benjamin Moore", region: "International", name: "Hale Navy", code: "HC-154", hex: "#434B56", family: "Blue" },
    { brand: "Benjamin Moore", region: "International", name: "Caliente", code: "AF-290", hex: "#8A2728", family: "Red" },
    { brand: "Benjamin Moore", region: "International", name: "Heritage Red", code: "HC-181", hex: "#990A14", family: "Red" },
    { brand: "Benjamin Moore", region: "International", name: "Raspberry Blush", code: "2008-30", hex: "#D75F56", family: "Red" },
    { brand: "Benjamin Moore", region: "International", name: "Shadow", code: "2117-30", hex: "#514A58", family: "Purple" },

    // Behr (USA / Canada)
    { brand: "Behr", region: "International", name: "Ultra Pure White", code: "PPU18-06", hex: "#F8F9F3", family: "White" },
    { brand: "Behr", region: "International", name: "Swiss Coffee", code: "12", hex: "#F1EDE0", family: "Cream" },
    { brand: "Behr", region: "International", name: "Classic Silver", code: "PPU18-11", hex: "#B9B9B4", family: "Grey" },
    { brand: "Behr", region: "International", name: "Cracked Pepper", code: "PPU18-01", hex: "#4F5152", family: "Grey" },
    { brand: "Behr", region: "International", name: "Back to Nature", code: "S340-4", hex: "#BDB98F", family: "Green" },
    { brand: "Behr", region: "International", name: "Blueprint", code: "S470-5", hex: "#60818E", family: "Blue" },
    { brand: "Behr", region: "International", name: "Canyon Dusk", code: "S210-4", hex: "#C39C83", family: "Orange" },
    { brand: "Behr", region: "International", name: "Rumors", code: "MQ1-15", hex: "#744245", family: "Red" },
    { brand: "Behr", region: "International", name: "Blank Canvas", code: "DC-003", hex: "#F1EDE1", family: "White" },
    { brand: "Behr", region: "International", name: "Hidden Gem", code: "N430-6A", hex: "#596D69", family: "Green" },

    // PPG Paints (USA / Global)
    { brand: "PPG Paints", region: "International", name: "Delicate White", code: "PPG1001-1", hex: "#F2F1E9", family: "White" },
    { brand: "PPG Paints", region: "International", name: "Whiskers", code: "PPG1025-3", hex: "#D0CAC0", family: "Grey" },
    { brand: "PPG Paints", region: "International", name: "Mecca Gold", code: "PPG1209-7", hex: "#C88935", family: "Yellow" },
    { brand: "PPG Paints", region: "International", name: "Pacific Pearl", code: "PPG1011-1", hex: "#E8EAE6", family: "Grey" },
    { brand: "PPG Paints", region: "International", name: "Elemental", code: "PPG1011-2", hex: "#D0D3D3", family: "Grey" },
    { brand: "PPG Paints", region: "International", name: "Glazed Granite", code: "PPG1011-6", hex: "#5B5E61", family: "Grey" },
    { brand: "PPG Paints", region: "International", name: "Onyx", code: "PPG1011-7", hex: "#464544", family: "Grey" },
    { brand: "PPG Paints", region: "International", name: "Ethereal", code: "PPG1088-2", hex: "#EFDCC6", family: "Beige" },
    { brand: "PPG Paints", region: "International", name: "Outback", code: "PPG1088-5", hex: "#C9A375", family: "Brown" },
    { brand: "PPG Paints", region: "International", name: "Blue Odyssey", code: "PPG1166-6", hex: "#4F6997", family: "Blue" },
    { brand: "PPG Paints", region: "International", name: "Daring Indigo", code: "PPG1166-7", hex: "#374874", family: "Blue" },
    { brand: "PPG Paints", region: "International", name: "Morning Fog", code: "PPG1144-1", hex: "#D0DBD7", family: "Grey" },
    { brand: "PPG Paints", region: "International", name: "Green Granite", code: "PPG1144-5", hex: "#7C9793", family: "Green" },
    { brand: "PPG Paints", region: "International", name: "Evening Emerald", code: "PPG1144-6", hex: "#56736F", family: "Green" },
    { brand: "PPG Paints", region: "International", name: "Crystal Ball", code: "PPG1144-7", hex: "#365955", family: "Green" },
    { brand: "PPG Paints", region: "International", name: "Yukon Gold", code: "PPG1209-4", hex: "#F3C775", family: "Yellow" },
    { brand: "PPG Paints", region: "International", name: "Brass Mesh", code: "PPG1209-6", hex: "#E1A84B", family: "Yellow" },
    { brand: "PPG Paints", region: "International", name: "Isle Royale", code: "PPG1232-4", hex: "#80D7CF", family: "Blue" },
    { brand: "PPG Paints", region: "International", name: "Grecian Isle", code: "PPG1232-6", hex: "#00A49B", family: "Green" },

    // Valspar (USA / UK / Global)
    { brand: "Valspar", region: "International", name: "White Hot", code: "L17AW33E", hex: "#F2F2EB", family: "White" },
    { brand: "Valspar", region: "International", name: "Wonderful White", code: "W39A", hex: "#F3F4E1", family: "Cream" },
    { brand: "Valspar", region: "International", name: "Anything Goes", code: "W19A", hex: "#F5F0DF", family: "Cream" },
    { brand: "Valspar", region: "International", name: "At The Barre", code: "L6AW12A", hex: "#F7EDE2", family: "Beige" },
    { brand: "Valspar", region: "International", name: "Palace Walls", code: "8004-48D", hex: "#9D9BA7", family: "Purple" },
    { brand: "Valspar", region: "International", name: "Oh So Red", code: "1009-1", hex: "#BF3934", family: "Red" },
    { brand: "Valspar", region: "International", name: "Classic Red", code: "1009-2", hex: "#B0212A", family: "Red" },
    { brand: "Valspar", region: "International", name: "Purple Potential", code: "I90-3C", hex: "#918DB4", family: "Purple" },
    { brand: "Valspar", region: "International", name: "Orange Zest", code: "V010-2", hex: "#FFAE68", family: "Orange" },
    { brand: "Valspar", region: "International", name: "Sweet Orange", code: "V009-2", hex: "#FEAA73", family: "Orange" },
    { brand: "Valspar", region: "International", name: "Vivace Orange", code: "95-6A", hex: "#D2502F", family: "Orange" },

    // Dunn-Edwards (USA)
    { brand: "Dunn-Edwards", region: "International", name: "Whisper", code: "DEW340", hex: "#FDFAF1", family: "White" },
    { brand: "Dunn-Edwards", region: "International", name: "Warm White", code: "DEW380", hex: "#F1F0EA", family: "White" },
    { brand: "Dunn-Edwards", region: "International", name: "Charcoal Sketch", code: "DET628", hex: "#5D5B56", family: "Grey" },
    { brand: "Dunn-Edwards", region: "International", name: "Roses are Red", code: "DET428", hex: "#AA3646", family: "Red" },
    { brand: "Dunn-Edwards", region: "International", name: "City of Pink Angels", code: "DET434", hex: "#E6B4A6", family: "Orange" },
    { brand: "Dunn-Edwards", region: "International", name: "Amber Tide", code: "DE5130", hex: "#FFAFA3", family: "Orange" },
    { brand: "Dunn-Edwards", region: "International", name: "Sweetly", code: "DE5056", hex: "#FFE5EF", family: "Pink" },
    { brand: "Dunn-Edwards", region: "International", name: "Shimmering Sky", code: "DE5960", hex: "#DBD1E8", family: "Purple" },

    // Farrow & Ball (UK / Global)
    { brand: "Farrow & Ball", region: "International", name: "Wimborne White", code: "No. 239", hex: "#F7F3E8", family: "White" },
    { brand: "Farrow & Ball", region: "International", name: "Setting Plaster", code: "No. 231", hex: "#D9C0AE", family: "Pink" },
    { brand: "Farrow & Ball", region: "International", name: "Elephant's Breath", code: "No. 229", hex: "#CCBFB3", family: "Neutral" },
    { brand: "Farrow & Ball", region: "International", name: "Green Smoke", code: "No. 47", hex: "#636F65", family: "Green" },
    { brand: "Farrow & Ball", region: "International", name: "Down Pipe", code: "No. 26", hex: "#606565", family: "Grey" },
    { brand: "Farrow & Ball", region: "International", name: "Hague Blue", code: "No. 30", hex: "#2B343F", family: "Blue" },
    { brand: "Farrow & Ball", region: "International", name: "Eating Room Red", code: "No. 43", hex: "#8F4E4D", family: "Red" },
    { brand: "Farrow & Ball", region: "International", name: "Charlotte's Locks", code: "No. 268", hex: "#D65F3D", family: "Orange" },
    { brand: "Farrow & Ball", region: "International", name: "Brassica", code: "No. 271", hex: "#8D838C", family: "Purple" },
    { brand: "Farrow & Ball", region: "International", name: "Brinjal", code: "No. 222", hex: "#5E4449", family: "Purple" },
    { brand: "Farrow & Ball", region: "International", name: "Pelt", code: "No. 254", hex: "#53454F", family: "Purple" },

    // Little Greene (UK / Europe)
    { brand: "Little Greene", region: "International", name: "Slaked Lime", code: "No. 105", hex: "#F7F3EA", family: "White" },
    { brand: "Little Greene", region: "International", name: "Portland Stone", code: "No. 77", hex: "#C9C5A8", family: "Beige" },
    { brand: "Little Greene", region: "International", name: "French Grey", code: "No. 113", hex: "#D6D6CA", family: "Grey" },
    { brand: "Little Greene", region: "International", name: "Sage Green", code: "No. 80", hex: "#77815C", family: "Green" },
    { brand: "Little Greene", region: "International", name: "Hicks' Blue", code: "No. 208", hex: "#082C37", family: "Blue" },
    { brand: "Little Greene", region: "International", name: "Tuscan Red", code: "No. 140", hex: "#874535", family: "Red" },
    { brand: "Little Greene", region: "International", name: "Orange Aurora", code: "No. 21", hex: "#E3634B", family: "Orange" },
    { brand: "Little Greene", region: "International", name: "Adventurer", code: "No. 7", hex: "#5D3A40", family: "Purple" },

    // Jotun (Norway / Middle East / India / Global)
    { brand: "Jotun", region: "International", name: "Cotton Ball", code: "1453", hex: "#F0EFE2", family: "White" },
    { brand: "Jotun", region: "International", name: "Timeless", code: "1024", hex: "#E0DDD2", family: "Cream" },
    { brand: "Jotun", region: "International", name: "Space", code: "10678", hex: "#EAE4D9", family: "Beige" },
    { brand: "Jotun", region: "International", name: "Sand", code: "1140", hex: "#CFC5B4", family: "Beige" },
    { brand: "Jotun", region: "International", name: "Soothing Beige", code: "12075", hex: "#CAC0AF", family: "Neutral" },
    { brand: "Jotun", region: "International", name: "Laurel", code: "8302", hex: "#B0AE96", family: "Green" },
    { brand: "Jotun", region: "International", name: "Daydream", code: "20142", hex: "#806A62", family: "Brown" },
    { brand: "Jotun", region: "International", name: "Amber Red", code: "20118", hex: "#CC310E", family: "Red" },
    { brand: "Jotun", region: "International", name: "Adventure", code: "11175", hex: "#A38269", family: "Brown" },
    { brand: "Jotun", region: "International", name: "Blushing Peach", code: "20047", hex: "#C4A591", family: "Pink" },

    // Tikkurila (Finland / Europe)
    { brand: "Tikkurila", region: "International", name: "Paper", code: "F497", hex: "#F1F0EB", family: "White" },
    { brand: "Tikkurila", region: "International", name: "Piazza", code: "Y487", hex: "#F3EFEA", family: "Neutral" },
    { brand: "Tikkurila", region: "International", name: "Driftwood", code: "V484", hex: "#C1B6A7", family: "Beige" },
    { brand: "Tikkurila", region: "International", name: "Dolomite", code: "J487", hex: "#B6B3AB", family: "Grey" },
    { brand: "Tikkurila", region: "International", name: "Fjord", code: "M442", hex: "#2F453F", family: "Green" },
    { brand: "Tikkurila", region: "International", name: "Abyss", code: "N439", hex: "#2E3A38", family: "Green" },
    { brand: "Tikkurila", region: "International", name: "Terracotta", code: "N405", hex: "#9B5740", family: "Orange" },
    { brand: "Tikkurila", region: "International", name: "Kestrel", code: "L478", hex: "#795A55", family: "Brown" },
    { brand: "Tikkurila", region: "International", name: "Magnolia", code: "H320", hex: "#EEC1B7", family: "Pink" },
    { brand: "Tikkurila", region: "International", name: "Denim", code: "N429", hex: "#45515F", family: "Blue" },

    // Caparol (Germany / Europe)
    { brand: "Caparol", region: "International", name: "Caparol 2425", code: "2425", hex: "#E8F4F0", family: "White" },
    { brand: "Caparol", region: "International", name: "Caparol 1204", code: "1204", hex: "#E4D4AC", family: "Yellow" },
    { brand: "Caparol", region: "International", name: "Caparol 1422", code: "1422", hex: "#C8B49C", family: "Beige" },
    { brand: "Caparol", region: "International", name: "Caparol 1622", code: "1622", hex: "#B8A090", family: "Neutral" },
    { brand: "Caparol", region: "International", name: "Caparol 1712", code: "1712", hex: "#C87450", family: "Orange" },
    { brand: "Caparol", region: "International", name: "Oxidrot Dunkel 40", code: "Oxidrot Dunkel 40", hex: "#C08888", family: "Red" },
    { brand: "Caparol", region: "International", name: "Caparol 3220", code: "3220", hex: "#849C78", family: "Green" },
    { brand: "Caparol", region: "International", name: "Caparol 435", code: "435", hex: "#C8E8D0", family: "Green" },
    { brand: "Caparol", region: "International", name: "Caparol 2362", code: "2362", hex: "#5064C4", family: "Blue" },
    { brand: "Caparol", region: "International", name: "Iris 5", code: "Iris 5", hex: "#5490C4", family: "Blue" },

    // Sikkens (AkzoNobel — Netherlands / Global)
    { brand: "Sikkens", region: "International", name: "Sikkens N0.20.40", code: "N0.20.40", hex: "#49766B", family: "Green" },
    { brand: "Sikkens", region: "International", name: "Sikkens E8.10.50", code: "E8.10.50", hex: "#938372", family: "Neutral" },
    { brand: "Sikkens", region: "International", name: "Sikkens E8.15.45", code: "E8.15.45", hex: "#88745F", family: "Brown" },
    { brand: "Sikkens", region: "International", name: "Sikkens W0.20.30", code: "W0.20.30", hex: "#575074", family: "Purple" },
    { brand: "Sikkens", region: "International", name: "Sikkens ON.00.02", code: "ON.00.02", hex: "#1C1E1F", family: "Grey" },
    { brand: "Sikkens", region: "International", name: "Sikkens C4.55.30", code: "C4.55.30", hex: "#922B20", family: "Red" },
    { brand: "Sikkens", region: "International", name: "Sikkens C3.41.53", code: "C3.41.53", hex: "#E37262", family: "Orange" },
    { brand: "Sikkens", region: "International", name: "Sikkens S1.41.44", code: "S1.41.44", hex: "#2C87AA", family: "Blue" },
    { brand: "Sikkens", region: "International", name: "Sikkens V3.35.14", code: "V3.35.14", hex: "#273260", family: "Blue" },
    { brand: "Sikkens", region: "International", name: "Sikkens G0.50.70", code: "G0.50.70", hex: "#DAB73B", family: "Yellow" },

    // Nippon Paint (Japan / Asia / India)
    { brand: "Nippon Paint", region: "International", name: "Cotton Bud", code: "NP OW 1018 P", hex: "#FBF3DE", family: "Cream" },
    { brand: "Nippon Paint", region: "International", name: "Pastry Puff", code: "NP N 1843 T", hex: "#D3B486", family: "Brown" },
    { brand: "Nippon Paint", region: "International", name: "Beige Gray", code: "NP N 1914 P", hex: "#C5B6AF", family: "Beige" },
    { brand: "Nippon Paint", region: "International", name: "Gray Prose", code: "NP N 1984 P", hex: "#C6CED1", family: "Grey" },
    { brand: "Nippon Paint", region: "International", name: "Gray Suit", code: "NP N 2027 P", hex: "#C1C3B8", family: "Grey" },
    { brand: "Nippon Paint", region: "International", name: "Blue Carpet", code: "NP N 1976 P", hex: "#9BA0A6", family: "Grey" },
    { brand: "Nippon Paint", region: "International", name: "Tweedia Blue", code: "NP PB 1564 P", hex: "#B1CFDA", family: "Blue" },
    { brand: "Nippon Paint", region: "International", name: "Founder Blue", code: "NP PB 1527 D", hex: "#387DB8", family: "Blue" },
    { brand: "Nippon Paint", region: "International", name: "Fountain Blue", code: "NP N 1968 D", hex: "#676E81", family: "Blue" },
    { brand: "Nippon Paint", region: "International", name: "Green Peers", code: "NP BGG 1760 P", hex: "#D3D6C3", family: "Green" },
    { brand: "Nippon Paint", region: "International", name: "Little Lullaby", code: "NP BGG 1761 P", hex: "#D2DACF", family: "Green" },
    { brand: "Nippon Paint", region: "International", name: "Green Pod", code: "NP BGG 1793 D", hex: "#769C61", family: "Green" },
    { brand: "Nippon Paint", region: "International", name: "Terrestrial Green", code: "NP BGG 1800 D", hex: "#668F6F", family: "Green" },
    { brand: "Nippon Paint", region: "International", name: "Fashion Red", code: "NP R 1274 A", hex: "#BB3442", family: "Red" },
    { brand: "Nippon Paint", region: "International", name: "Celebrity", code: "NP R 1316 A", hex: "#8C4974", family: "Purple" },
    { brand: "Nippon Paint", region: "International", name: "Red Earth", code: "NP R 1379 A", hex: "#795149", family: "Red" },
    { brand: "Nippon Paint", region: "International", name: "Party Time", code: "NP YO 1225 A", hex: "#EB613D", family: "Orange" },
    { brand: "Nippon Paint", region: "International", name: "Tigerstripe", code: "NP YO 1232 A", hex: "#CF7044", family: "Orange" },
    { brand: "Nippon Paint", region: "International", name: "All Gold", code: "NP YO 1148 A", hex: "#FBAF1E", family: "Yellow" },
    { brand: "Nippon Paint", region: "International", name: "Artpiece", code: "NP PB 1410 P", hex: "#E3D2E2", family: "Purple" },

    // Taubmans (Australia)
    { brand: "Taubmans", region: "International", name: "Eddystone", code: "T108-1", hex: "#F4E7CB", family: "Cream" },
    { brand: "Taubmans", region: "International", name: "Still White", code: "DW 30", hex: "#E6DCC1", family: "Beige" },
    { brand: "Taubmans", region: "International", name: "Prairie Winds", code: "T10 4G-1", hex: "#ECE4CA", family: "Neutral" },
    { brand: "Taubmans", region: "International", name: "Old School", code: "T12 19.D12", hex: "#BBA48E", family: "Brown" },
    { brand: "Taubmans", region: "International", name: "Ice Breeze", code: "T6-6", hex: "#E2EDE5", family: "Green" },

    // Resene (New Zealand / Australia)
    { brand: "Resene", region: "International", name: "Alabaster", code: "Alabaster", hex: "#F5F4F1", family: "White" },
    { brand: "Resene", region: "International", name: "Black White", code: "Black White", hex: "#EBE9E5", family: "White" },
    { brand: "Resene", region: "International", name: "Sea Fog", code: "Sea Fog", hex: "#E9E7E3", family: "Grey" },
    { brand: "Resene", region: "International", name: "Half Pearl Lusta", code: "Half Pearl Lusta", hex: "#F1EAD7", family: "Cream" },
    { brand: "Resene", region: "International", name: "Double Merino", code: "Double Merino", hex: "#EDE4D8", family: "Beige" },
    { brand: "Resene", region: "International", name: "Red Hot", code: "Red Hot", hex: "#952B32", family: "Red" },
    { brand: "Resene", region: "International", name: "Code Red", code: "Code Red", hex: "#9B3A43", family: "Red" },
    { brand: "Resene", region: "International", name: "Hot Purple", code: "Hot Purple", hex: "#4E2E53", family: "Purple" },
    { brand: "Resene", region: "International", name: "Cold Purple", code: "Cold Purple", hex: "#9D8ABF", family: "Purple" },
    { brand: "Resene", region: "International", name: "Clockwork Orange", code: "Clockwork Orange", hex: "#D27335", family: "Orange" },
    { brand: "Resene", region: "International", name: "Weathered Orange", code: "Weathered Orange", hex: "#C16C20", family: "Orange" }
  ];

  // Studio quick swatch palette curated by colour family
  const STUDIO_SWATCHES = [
    { name: "Pure Ivory", hex: "#F3EEDD", family: "White" },
    { name: "Alabaster", hex: "#EDEAE0", family: "White" },
    { name: "Chantilly Lace", hex: "#F1F0E7", family: "White" },
    { name: "Warm Cream", hex: "#F2ECE1", family: "Cream" },
    { name: "Pale Ivory", hex: "#F3E8D1", family: "Cream" },
    { name: "Foam White", hex: "#F5EADB", family: "Cream" },
    { name: "Old Lace", hex: "#EFDFCB", family: "Beige" },
    { name: "Accessible Beige", hex: "#D1C7B8", family: "Beige" },
    { name: "Natural Hessian", hex: "#E1D5C6", family: "Beige" },
    { name: "Agreeable Gray", hex: "#D1CBC1", family: "Neutral" },
    { name: "Egyptian Cotton", hex: "#D8D1C5", family: "Neutral" },
    { name: "Pale Oak", hex: "#DDD9CE", family: "Neutral" },
    { name: "Revere Pewter", hex: "#CBC6B8", family: "Grey" },
    { name: "Grey Cloud", hex: "#8F9082", family: "Grey" },
    { name: "Slate Charcoal", hex: "#434A48", family: "Grey" },
    { name: "Warm Walnut", hex: "#7A5B47", family: "Brown" },
    { name: "Espresso", hex: "#4F3B31", family: "Brown" },
    { name: "Pastry Puff", hex: "#D3B486", family: "Brown" },
    { name: "Light Sky", hex: "#C4DEE8", family: "Blue" },
    { name: "Bright Skies", hex: "#B0C4D3", family: "Blue" },
    { name: "Hale Navy", hex: "#434B56", family: "Blue" },
    { name: "Naval Blue", hex: "#2F3D4C", family: "Blue" },
    { name: "Sea Salt", hex: "#CDD2CA", family: "Green" },
    { name: "Tranquil Dawn", hex: "#BDC3B9", family: "Green" },
    { name: "Muted Sage", hex: "#7C9182", family: "Green" },
    { name: "Forest Green", hex: "#2A4B3C", family: "Green" },
    { name: "Terrace Garden", hex: "#77B98B", family: "Green" },
    { name: "Buttercream", hex: "#F2E6C8", family: "Yellow" },
    { name: "Mecca Gold", hex: "#C88935", family: "Yellow" },
    { name: "Mustard Ochre", hex: "#D4A455", family: "Yellow" },
    { name: "Sweet Embrace", hex: "#D6CCCA", family: "Pink" },
    { name: "Blush Clay", hex: "#DFB8AE", family: "Pink" },
    { name: "Dusty Rose", hex: "#C9968F", family: "Pink" },
    { name: "Soft Lavender", hex: "#C9C0D4", family: "Purple" },
    { name: "Muted Plum", hex: "#6F5869", family: "Purple" },
    { name: "Heather Grey", hex: "#9E95A4", family: "Purple" },
    { name: "Brick Terracotta", hex: "#9D4E3B", family: "Red" },
    { name: "Sindoor Clay", hex: "#A85443", family: "Red" },
    { name: "Muted Terracotta", hex: "#B86144", family: "Orange" },
    { name: "Apricot Clay", hex: "#D18D6B", family: "Orange" },
    { name: "Natural Pigment", hex: "#AE644D", family: "Orange" }
  ];

  // Ready-made quick palettes for Studio & Homepage
  const READY_PALETTES = [
    { name: "homepaintingtool.com Signature", main: "#F2ECE1", secondary: "#2A4B3C", accent: "#B86144" },
    { name: "Soft Sage Retreat", main: "#F3EEDD", secondary: "#6F8374", accent: "#C28B72" },
    { name: "Indian Heritage", main: "#EFE8DA", secondary: "#AE644D", accent: "#4B3B31" },
    { name: "Airy Greige", main: "#EDEAE0", secondary: "#D1CBC1", accent: "#2F3D4C" },
    { name: "Coastal Mist", main: "#F1F0E7", secondary: "#B0C4D3", accent: "#5C684F" },
    { name: "Modern Facade", main: "#EFE8DA", secondary: "#7D7B75", accent: "#B25E44" }
  ];

  // All 12 complete, original, in-depth Painting Guides & Articles
  const PAINTING_GUIDES = [
    {
      id: "best-bedroom-wall-colours",
      title: "Best Bedroom Wall Colours for Calm, Restful Sleep",
      category: "Interior Colour",
      readTime: "6 min read",
      img: "assets/images/int-master-bedroom.jpg",
      excerpt: "From muted sage green and pale ivory to warm greige — choose bedroom paint colours that match your daylight direction.",
      body: `
        <p>Your bedroom should lower visual noise the moment you walk in. Bright, heavily saturated primaries feel energizing under morning light, which makes winding down harder at night. Designers consistently favour softer, slightly muted hues that stay soothing under both daylight and warm 2700K–3000K bedside lamps.</p>
        <h3>Match Colour Undertones to Window Light</h3>
        <ul>
          <li><strong>East- or South-facing bedrooms (bright, warm sun):</strong> Cooler neutrals, soft sage greens, eucalyptus, and misty sky blues keep hot afternoons feeling noticeably calmer and fresher.</li>
          <li><strong>North- or West-facing bedrooms (dimmer or late-day light):</strong> Warm creams, pale ivory, dusty beige, and soft clay prevent walls from looking flat or chilly.</li>
        </ul>
        <h3>Three Proven Bedroom Colour Pairings</h3>
        <ul>
          <li><strong>Soft Sage + Warm Off-White:</strong> Paint the headboard accent wall muted sage (<em>#6F8374</em>) and keep the remaining three walls warm off-white (<em>#F4F0E8</em>). Pair with walnut furniture and linen drapes.</li>
          <li><strong>Pale Ivory + Linen Taupe:</strong> Ideal for compact bedrooms needing extra brightness without sterile stark white. Try <em>#F3E8D1</em> on main walls with taupe textiles.</li>
          <li><strong>Muted Sky Blue + Birch Cream:</strong> Cool, airy tones work wonderfully through warm Indian summers and growing children's bedrooms.</li>
        </ul>
        <h3>Which Finish Works Best?</h3>
        <p>Choose a <strong>washable matte or low-sheen eggshell</strong> for bedroom walls. Flat finishes absorb bedside glare and disguise minor plaster ripples while still letting you wipe away occasional marks near light switches.</p>
        <h3>Preview Before You Buy</h3>
        <p>Take a daylight photo of your own bedroom and try shades manually in the free <a href="photo-painting-studio.html?sample=master-bedroom">Photo Painting Studio</a>. Then paint small sample patches on two walls — morning and night lighting can shift how a colour looks dramatically.</p>
      `
    },
    {
      id: "living-room-colour-combinations",
      title: "Living Room Colour Combinations That Never Go Out of Style",
      category: "Interior Colour",
      readTime: "7 min read",
      img: "assets/images/hero-living-room.jpg",
      excerpt: "Follow the 60-30-10 rule to balance main walls, accent colours, furniture, and natural wood effortlessly.",
      body: `
        <p>Living rooms work harder than any other space in the house: they welcome morning guests, frame family TV evenings, and connect hallways to dining zones. Rather than relying on a single colour everywhere, interior designers rely on the simple <strong>60-30-10 rule</strong>:</p>
        <ul>
          <li><strong>60% Dominant colour:</strong> Main perimeter walls, usually a versatile warm cream, ivory, soft beige, or greige.</li>
          <li><strong>30% Secondary colour:</strong> An accent wall, sofa upholstery, curtains, or wooden media unit that anchors the seating zone.</li>
          <li><strong>10% Accent colour:</strong> Cushions, ceramic vases, rugs, artwork, and brass or matte-black lamps.</li>
        </ul>
        <h3>Four Reliable Two-Colour Wall Combos</h3>
        <ul>
          <li><strong>Warm Cream (#F2ECE1) + Forest Green (#2A4B3C):</strong> Crisp, architectural, and effortlessly rich alongside oak or Indian teakwood furniture.</li>
          <li><strong>Alabaster (#EDEAE0) + Muted Terracotta (#B86144):</strong> Inviting earthy warmth that flows naturally into open dining-living layouts.</li>
          <li><strong>Agreeable Gray (#D1CBC1) + Deep Navy (#2F3D4C):</strong> Balanced contemporary elegance that pairs sharply with brass sconces and pale marble flooring.</li>
          <li><strong>Warm Ivory (#F3F0E6) + Muted Sage Blue (#8FA8AD):</strong> Bright, dust-forgiving, and welcoming for typical 2BHK and 3BHK apartment halls.</li>
        </ul>
        <h3>Don't Forget Adjacent Rooms</h3>
        <p>Before locking a shade, check how it meets your ceiling, doors, and corridor. You can experiment with separate wall colours directly on your room photograph in our <a href="photo-painting-studio.html?sample=living">Photo Painting Studio</a> or explore paired harmonies in the <a href="colour-combination-generator.html">Colour Combination Generator</a>.</p>
      `
    },
    {
      id: "small-room-painting-ideas",
      title: "Small Room Painting Ideas: Make Compact Spaces Look Larger",
      category: "Room Design",
      readTime: "5 min read",
      img: "assets/images/int-small-living.jpg",
      excerpt: "Practical light-reflectance tricks, ceiling colour choices, and trim secrets for compact urban apartments.",
      body: `
        <p>A clever paint plan can make a compact bedroom, study, or urban living room feel noticeably taller, wider, and brighter — without moving a single piece of furniture. The key is <strong>Light Reflectance Value (LRV)</strong>: how much light a shade bounces back rather than absorbing.</p>
        <h3>Five Smart Tricks for Compact Rooms</h3>
        <ul>
          <li><strong>Choose soft, high-LRV neutrals:</strong> Off-whites, warm creams, pale sage, and airy greige reflect natural window light into dark corners.</li>
          <li><strong>Reduce contrast at wall corners and trim:</strong> Sharp colour jumps draw a visual box around the room. Keeping doors, skirting, and frames within one or two shades of the wall lets the eye glide uninterrupted.</li>
          <li><strong>Keep the ceiling bright:</strong> A crisp off-white ceiling slightly lighter than your walls creates an upward lift that makes low ceilings feel higher.</li>
          <li><strong>Try low-contrast two-tone walls:</strong> A slightly darker lower third hides chair scuffs and makes narrow rooms feel grounded and structured.</li>
          <li><strong>Keep deep accents focused:</strong> If you love a moody green, terracotta, or navy wall, reserve it for one short wall (such as behind the headboard or desk) rather than wrapping all four walls.</li>
        </ul>
        <h3>Avoid Harsh Pure Hospital White</h3>
        <p>Surprisingly, stark brilliant white can look grey and flat inside a dim small room. A cream with a whisper of warmth feels much more spacious and inviting. Browse real compact layouts in our <a href="interior-painting-ideas.html">Interior Painting Ideas</a> gallery and test shades side by side on your own wall photo.</p>
      `
    },
    {
      id: "modern-indian-house-exterior-colours",
      title: "Modern Indian House Exterior Colour Combinations",
      category: "Exterior Design",
      readTime: "7 min read",
      img: "assets/images/hero-exterior-indian.jpg",
      excerpt: "Choose dust-forgiving, UV-resistant facade colours suited to Indian sunlight, monsoons, and architectural styles.",
      body: `
        <p>Exterior house paint endures much tougher conditions than indoor walls — harsh summer UV rays, airborne road dust, monsoon humidity, and green algae growth. The smartest modern Indian exterior palettes combine clean architectural contrast with practical long-term maintenance.</p>
        <h3>Timeless Facade Combinations</h3>
        <ul>
          <li><strong>Warm Cream + Stone Grey + Terracotta Band:</strong> The classic two-storey balance. Light cream body walls reflect summer heat while grey and clay bands hide dust streaks near windows and balconies.</li>
          <li><strong>Ivory Stucco + Olive Stone:</strong> Lush and grounded for bungalows and villas framed by lawns, compound trees, or terracotta roof tiles.</li>
          <li><strong>Sandstone Beige + Matte Charcoal Trim:</strong> Sharp and modern on duplex elevations, especially paired with wooden entrance doors or black steel balcony railings.</li>
          <li><strong>Pebble Beige + Taupe Bands:</strong> A low-maintenance favourite for mid-rise apartment buildings that stays crisp across multiple repaint cycles.</li>
        </ul>
        <h3>Practical Facade Tips</h3>
        <p>Bright pure whites look dazzling on day one but show rain streaks quickly along parapet ledges. Using a slightly darker shade for the <strong>lower plinth and boundary wall base</strong> hides mud splashes cleanly during monsoon months. Remember that direct outdoor sunlight makes colours appear roughly <strong>one to two shades lighter</strong> than they look on a small indoor shade card.</p>
        <p>Browse 15 house styles in <a href="exterior-painting-ideas.html">Exterior Painting Ideas</a>, preview colours on your facade photo, and budget materials accurately with our <a href="painting-cost-calculator.html?type=exterior">Exterior Cost Calculator</a>.</p>
      `
    },
    {
      id: "how-to-calculate-paint-quantity",
      title: "How to Calculate Paint Quantity Accurately (With Formula)",
      category: "Planning & Math",
      readTime: "6 min read",
      img: "assets/images/sample-living-room.jpg",
      excerpt: "Stop overbuying or running short mid-wall. Learn the simple wall area, deduction, coat, and wastage formula.",
      body: `
        <p>Guessing paint quantity leads to two frustrating problems: buying extra buckets that expire in storage, or running short mid-wall and ending up with a slightly mismatched batch. Fortunately, calculating paint takes just four simple steps:</p>
        <h3>Step-by-Step Formula</h3>
        <ol>
          <li><strong>Calculate Gross Wall Area:</strong> For a rectangular room, use <code>2 × (Length + Width) × Wall Height</code>. For example, a 14 × 12 ft room with a 10 ft ceiling equals <code>2 × (14 + 12) × 10 = 520 sq ft</code>.</li>
          <li><strong>Subtract Doors &amp; Windows:</strong> Deduct roughly <strong>21 sq ft per standard door</strong> (7 × 3 ft) and <strong>15 sq ft per standard window</strong> (5 × 3 ft). One door and two windows subtract 51 sq ft, leaving <strong>469 sq ft net area</strong>.</li>
          <li><strong>Apply Coverage &amp; Number of Coats:</strong> Standard interior emulsion covers about <strong>220 sq ft/L per coat</strong> (roughly 110 sq ft/L for 2 coats). Exterior weatherproof emulsion covers around <strong>130 sq ft/L per coat</strong>. Formula: <code>(Net Area × Coats) ÷ Coverage per Coat</code>.</li>
          <li><strong>Add a 10% Wastage Buffer:</strong> Rolling losses, brush cutting-in, and minor touch-ups add ~10%.</li>
        </ol>
        <h3>What About Primer and Wall Putty?</h3>
        <ul>
          <li><strong>Primer (1 coat):</strong> Water-thinnable wall primer typically covers <strong>100–130 sq ft per litre</strong>.</li>
          <li><strong>White Cement Wall Putty (2 coats combined):</strong> Official manufacturer specs cover <strong>15–20 sq ft per kg for both coats together</strong> — meaning one 40 kg bag covers roughly 600–800 sq ft finished.</li>
        </ul>
        <p>Skip manual arithmetic with our free <a href="wall-area-calculator.html">Wall Area Calculator</a> and <a href="paint-calculator.html">Paint, Primer &amp; Putty Calculator</a> — supporting feet, inches, and metres.</p>
      `
    },
    {
      id: "wall-preparation-guide",
      title: "Wall Preparation Checklist Before You Open a Paint Can",
      category: "How-To",
      readTime: "6 min read",
      img: "assets/images/sample-bedroom.jpg",
      excerpt: "Most of a smooth, long-lasting paint finish happens before the first coat goes on. Follow this exact prep sequence.",
      body: `
        <p>Professional painters spend nearly as much time preparing a wall as actually rolling paint onto it. Skipping prep is the number-one reason fresh paint peels, bubbles, shows roller lines, or looks patchy after only a few months.</p>
        <h3>Complete Wall Prep Sequence</h3>
        <ol>
          <li><strong>Protect the Room:</strong> Shift furniture to the centre, cover it with plastic sheets, lay canvas drop cloths on the floor, and unscrew switchboard cover plates rather than painting around them.</li>
          <li><strong>Fix Moisture &amp; Dampness First:</strong> No decorative paint can stop active water seepage. Repair roof leaks, cracked exterior plaster, or leaking plumbing pipes and allow the masonry to dry fully before priming.</li>
          <li><strong>Scrape &amp; Sand:</strong> Remove flaking or chalky old paint with a putty knife. Lightly sand glossy areas and raised ridges with 150–180 grit sandpaper so the new coat grips evenly.</li>
          <li><strong>Fill Cracks &amp; Nail Holes:</strong> Press acrylic crack filler or wall putty smoothly into hairline cracks and fastener holes. Once fully dry, sand flush to the surrounding wall.</li>
          <li><strong>Clean Dust &amp; Oil:</strong> Wipe away every trace of sanding dust with a barely damp microfibre cloth. In kitchens, wipe grease smudges with mild soapy water and rinse clean.</li>
          <li><strong>Apply Painter's Tape:</strong> Mask ceiling corners, wooden frames, and marble skirting cleanly, pressing edges firmly to prevent bleed-through.</li>
        </ol>
        <p>Allow newly plastered cement walls at least <strong>28 days to cure</strong> before applying primer and paint. For roller and brush recommendations, visit our <a href="painting-brushes-and-tools.html">Brushes &amp; Painting Tools Guide</a>.</p>
      `
    },
    {
      id: "primer-versus-putty",
      title: "Primer vs Wall Putty: What Is the Difference & Do You Need Both?",
      category: "Materials",
      readTime: "5 min read",
      img: "assets/images/int-home-office.jpg",
      excerpt: "Understand when putty levels the wall, when primer seals and bonds the paint, and how to save money safely.",
      body: `
        <p>Homeowners frequently mix up primer and wall putty because both are white base layers applied before colour. Yet they perform completely different jobs — and understanding the difference prevents overspending on work your walls may not need.</p>
        <h3>Wall Putty = Smooth Surface Levelling</h3>
        <p>Wall putty is a thick paste (white cement-based for bare plaster or acrylic-based for interiors) applied with a putty blade in <strong>two thin coats</strong> up to ~1.5 mm total thickness. It fills micro-pits, trowel marks, and minor unevenness so the wall feels glass-smooth to the touch.</p>
        <h3>Primer = Bonding, Sealing &amp; True Colour</h3>
        <p>Primer is a liquid undercoat that penetrates slightly into the plaster or putty. It seals uneven porosity so your expensive topcoat doesn't soak in patchily, blocks alkali salts on fresh cement, and boosts true pigment brightness and long-term adhesion.</p>
        <h3>Which Sequence Does Your Wall Need?</h3>
        <ul>
          <li><strong>Brand-new / rough plastered walls:</strong> 1 coat Primer → 2 coats Putty → Fine Sanding → 1 coat Primer → 2 coats Topcoat Emulsion.</li>
          <li><strong>Repainting smooth, healthy walls:</strong> Skip full putty — spot-fill small nail holes, sand lightly, apply <strong>1 coat Primer + 2 coats Topcoat</strong>.</li>
        </ul>
        <p>Switching between fresh walls and smooth repaints in our <a href="paint-calculator.html">Paint Calculator</a> adjusts putty quantities automatically.</p>
      `
    },
    {
      id: "interior-versus-exterior-paint",
      title: "Interior vs Exterior Paint: Can You Use One Instead of the Other?",
      category: "Materials",
      readTime: "5 min read",
      img: "assets/images/ext-single-floor.jpg",
      excerpt: "Why exterior paint resists sun and rain while interior paint prioritizes scrubbability and low VOC indoor air quality.",
      body: `
        <p>At first glance, interior and exterior water-based emulsions look identical inside the bucket — both mix with water, roll on smoothly, and come in matching colour decks. However, their underlying binder chemistry is engineered for completely different environments.</p>
        <h3>Interior Emulsion</h3>
        <ul>
          <li>Built with harder, tighter resins designed to resist fingerprints, crayon marks, food stains, and repeated damp wiping.</li>
          <li>Formulated for <strong>low odour and low VOC</strong> (Volatile Organic Compounds) so bedrooms and living areas stay safe for indoor air quality.</li>
          <li><em>What happens outdoors?</em> Direct UV rays and monsoon rain break down interior binders rapidly, leading to fading, chalking, peeling, and algae growth within a season or two.</li>
        </ul>
        <h3>Exterior Emulsion</h3>
        <ul>
          <li>Uses <strong>flexible elastomeric or UV-stable acrylic resins</strong> that expand and contract slightly as walls heat up in afternoon sun and cool down overnight.</li>
          <li>Includes anti-algal, anti-fungal, and water-repellent additives tailored for outdoor humidity and heavy rain.</li>
          <li><em>What happens indoors?</em> Because exterior paints carry stronger biocide additives and higher odour, they are not recommended for enclosed bedrooms, kitchens, or nurseries.</li>
        </ul>
        <p>The one smart exception is a heavily damp, semi-open balcony ceiling or shaded porch — check manufacturer specs or ask your paint dealer for breathable semi-exterior products.</p>
      `
    },
    {
      id: "matte-satin-gloss-finishes",
      title: "Matte vs Eggshell vs Satin vs Gloss: Choosing the Right Paint Finish",
      category: "Finishes",
      readTime: "6 min read",
      img: "assets/images/int-dining-room.jpg",
      excerpt: "Match sheen level to room traffic, natural light, and wall imperfections so every room wears gracefully.",
      body: `
        <p>Two buckets mixed to the exact same shade code can look noticeably different once dried depending on their sheen level. Higher sheen reflects more light, intensifying colour depth and washability — while lower sheen softens glare and hides plaster imperfections.</p>
        <div class="table-wrap mt-2 mb-2">
          <table>
            <thead><tr><th>Finish / Sheen</th><th>Best Rooms</th><th>Cleanability</th><th>Key Strength</th></tr></thead>
            <tbody>
              <tr><td><strong>Matte / Flat</strong></td><td>Ceilings, bedrooms, study rooms</td><td>Low–Moderate</td><td>Zero glare, disguises bumps &amp; patch repairs</td></tr>
              <tr><td><strong>Eggshell</strong></td><td>Living rooms, dining rooms, hallways</td><td>Moderate</td><td>Soft velvety glow, gently wipeable</td></tr>
              <tr><td><strong>Satin / Silk</strong></td><td>Kitchens, bathrooms, kids' rooms</td><td>High</td><td>Moisture-resistant, wipes clean of splashes</td></tr>
              <tr><td><strong>Semi-Gloss / Gloss</strong></td><td>Doors, window trims, grills, gates</td><td>Very High</td><td>Hard protective shell, highlights crisp edges</td></tr>
            </tbody>
          </table>
        </div>
        <h3>Rule of Thumb for Everyday Homes</h3>
        <p>Use <strong>flat matte</strong> on ceilings so overhead tube lights or fans don't cast distracting shiny circles. Choose <strong>washable matte or eggshell</strong> for living and sleeping areas, <strong>satin/silk</strong> in grease- or steam-prone zones, and durable <strong>enamel semi-gloss</strong> on wood doors and steel gates.</p>
        <p>You can compare Matte, Eggshell, Satin, and Semi-Gloss lighting simulation directly on your room photo inside the <a href="photo-painting-studio.html">Photo Painting Studio</a>.</p>
      `
    },
    {
      id: "best-exterior-paint-indian-weather",
      title: "Best Exterior Paint Types for Indian Weather (Heat, Dust & Monsoon)",
      category: "Exterior Design",
      readTime: "6 min read",
      img: "assets/images/ext-villa.jpg",
      excerpt: "Compare acrylic, elastomeric, silicone-enhanced, and anti-algal exterior paints for coastal vs dry climates.",
      body: `
        <p>India spans intensely varied climates — from 45°C dry summers and dusty winds in northern plains to relentless coastal monsoons in Kerala, Mumbai, and Assam. Rather than shopping by brand name alone, match the paint <strong>technology</strong> on the bucket to your local weather:</p>
        <h3>Match Coating Type to Your Region</h3>
        <ul>
          <li><strong>Dry, dusty cities (Delhi, Jaipur, Ahmedabad):</strong> Look for <em>dust-pickup-resistant</em> smooth acrylic exterior emulsions. Avoid heavy rough textures on horizontal ledges where fine dust settles permanently.</li>
          <li><strong>Heavy monsoon &amp; coastal humidity (Mumbai, Kochi, Goa, Kolkata):</strong> Prioritize <em>silicone-modified or elastomeric waterproof emulsions</em> with strong anti-algal/anti-fungal protection and high crack-bridging elasticity.</li>
          <li><strong>Hot west-facing walls &amp; terraces:</strong> Lighter warm shades paired with <em>heat-reflective exterior coatings</em> help reduce surface wall temperatures by several degrees during peak summer afternoons.</li>
        </ul>
        <h3>Schedule Timing Wisely</h3>
        <p>Never paint exterior walls during active monsoon rain, heavy morning dew, or scorching midday direct sun (which dries paint too quickly before it bonds). Late autumn through early spring — when walls are dry and temperatures sit comfortably between 15°C and 35°C — delivers the longest-lasting exterior finish.</p>
      `
    },
    {
      id: "common-painting-mistakes",
      title: "10 Common House Painting Mistakes (And How to Avoid Them)",
      category: "How-To",
      readTime: "6 min read",
      img: "assets/images/int-traditional-indian.jpg",
      excerpt: "From choosing colours under fluorescent shop lights to skipping painter's tape and ignoring drying times.",
      body: `
        <p>A handful of easily avoidable mistakes cause almost every disappointing paint job. Keep this quick checklist handy before painting day:</p>
        <ol>
          <li><strong>Choosing purely from a glowing screen:</strong> Digital swatches are great starting points, not final pigment matches. Always test a small physical sample patch on your actual wall.</li>
          <li><strong>Checking colours under bright shop lights:</strong> Paint store tube lights distort undertones sharply. View shade cards beside a daylight window and again under your home's warm evening bulbs.</li>
          <li><strong>Over-diluting paint with water:</strong> Thinning beyond the manufacturer's label ratio weakens hiding power, ruins washability, and often forces a costly third coat.</li>
          <li><strong>Painting over damp or uncured plaster:</strong> New cement plaster needs 28 days to cure; trapping moisture guarantees bubbling and peeling.</li>
          <li><strong>Rushing the second coat:</strong> Rolling over tacky paint lifts the first layer and leaves uneven roller marks. Respect the label's recoat interval (typically 4–6 hours).</li>
          <li><strong>Skipping primer on patched spots:</strong> Bare putty patches absorb paint differently than surrounding painted areas, creating dull "flashing" spots. Spot-prime repairs first.</li>
          <li><strong>Using flat matte in humid rooms:</strong> Steam and oil splatters stain porous flat paint quickly inside kitchens and bathrooms — choose washable satin instead.</li>
          <li><strong>Forgetting painter's tape:</strong> Mask ceiling edges, switch plates, and door frames before rolling for crisp architectural lines.</li>
          <li><strong>Not stirring paint from the bottom:</strong> Pigments settle during storage; stir thoroughly with a clean paddle before pouring into the tray.</li>
          <li><strong>Throwing away shade codes:</strong> Always save your exact brand name and shade code for easy future touch-ups — download a free Colour Information Sheet from the <a href="photo-painting-studio.html">Photo Painting Studio</a>.</li>
        </ol>
      `
    },
    {
      id: "step-by-step-house-painting-guide",
      title: "Complete Step-by-Step House Painting Guide for Homeowners",
      category: "How-To",
      readTime: "8 min read",
      img: "assets/images/int-luxury-living.jpg",
      excerpt: "A practical room-by-room schedule from colour selection and budgeting to final cleanup and touch-ups.",
      body: `
        <p>Whether you are refreshing a single bedroom or repainting an entire family home, following a clear sequence saves days of disruption and eliminates surprise costs.</p>
        <h3>Phase 1: Plan &amp; Shortlist (Days 1–2)</h3>
        <ol>
          <li>Take daylight photos of each room and experiment with colour combinations inside our free <a href="photo-painting-studio.html">Photo Painting Studio</a>.</li>
          <li>Shortlist 2–3 shades per room using our <a href="paint-brand-and-shade-explorer.html">290-Shade Brand Explorer</a>.</li>
          <li>Paint small sample patches (around 1 × 1 ft) on both the brightest and shadiest wall; check morning, afternoon, and night.</li>
        </ol>
        <h3>Phase 2: Measure &amp; Budget (Day 3)</h3>
        <ol>
          <li>Measure room lengths, widths, heights, doors, and windows using the <a href="wall-area-calculator.html">Wall Area Calculator</a>.</li>
          <li>Calculate paint litres, primer litres, putty kg, and realistic contractor pricing in the <a href="painting-cost-calculator.html">Painting Cost Calculator</a>.</li>
        </ol>
        <h3>Phase 3: Prep &amp; Prime (Days 4–5)</h3>
        <p>Repair seepage or cracks, scrape flaking layers, apply putty on rough walls, sand smooth, wipe away all dust, mask trims cleanly, and roll one even coat of primer.</p>
        <h3>Phase 4: Paint Top-Down (Days 6–7)</h3>
        <p>Work in logical order so drips never ruin finished surfaces: <strong>Ceilings first → Upper walls &amp; cutting-in → Doors, windows &amp; woodwork → Skirting boards last.</strong> Keep cross-ventilation open while coats dry.</p>
        <h3>Phase 5: Inspect &amp; Save Records</h3>
        <p>Remove painter's tape gently while the final coat is slightly dry (or score edges lightly with a utility blade once cured). Inspect walls under angled daylight for missed patches, touch up cleanly, and store every shade code and leftover sealed tin upside down in a cool, dry cabinet for effortless future repairs.</p>
      `
    }
  ];

  // Curated Grouped House Collections (BOTH Exterior & Interior models under each heading — 18 unique photos!)
  const HOUSE_COLLECTIONS = [
    {
      id: "modern-indian-house",
      heading: "Modern Indian House",
      subtitle: "Contemporary Indian elevations paired with warm, sunlit modern interior rooms.",
      models: [
        { type: "Exterior", title: "Cream, Stone & Terracotta Elevation", img: "assets/images/hero-exterior-indian.jpg", alt: "Modern Indian two-storey house exterior with cream walls, stone grey blocks, and terracotta band", main: "#EFE8DA", secondary: "#7D7B75", accent: "#B25E44", finish: "Weatherproof Exterior Matte", sample: "exterior-modern" },
        { type: "Exterior", title: "Minimalist Putty & Slate Facade", img: "assets/images/ext-contemporary-slate.jpg", alt: "Contemporary house exterior with smooth warm putty walls, slate graphite upper band, and terracotta entry", main: "#DDD7CC", secondary: "#4C5356", accent: "#BA6F52", finish: "Low-Sheen Dust-Guard", sample: "exterior-modern" },
        { type: "Exterior", title: "Vertical Greige & Charcoal 3-Floor", img: "assets/images/ext-three-floor.jpg", alt: "Three-floor modern Indian house elevation in light greige with vertical charcoal fins and cedar soffits", main: "#DBD4C7", secondary: "#3D4245", accent: "#9D6642", finish: "Elastomeric Crack-Bridging", sample: "exterior-modern" },
        { type: "Interior", title: "Forest Fluted Luxe Lounge", img: "assets/images/int-luxury-living.jpg", alt: "Modern luxury Indian living room with alabaster ivory walls and deep forest green fluted panel", main: "#EDE8DD", secondary: "#1F3B30", accent: "#B89352", finish: "Royal Silk / Soft Sheen", sample: "luxury-living" },
        { type: "Interior", title: "Warm Cream & Olive Living", img: "assets/images/hero-living-room.jpg", alt: "Sunlit modern living room with warm cream walls, forest green sofa, and terracotta cushions", main: "#F2ECE1", secondary: "#2A4B3C", accent: "#B86B4E", finish: "Matte Emulsion", sample: "living" },
        { type: "Interior", title: "Terracotta Warm Dining Room", img: "assets/images/int-dining-room.jpg", alt: "Modern dining room featuring muted terracotta accent wall, soft ivory ceiling, and walnut table", main: "#F2ECE0", secondary: "#B66A52", accent: "#5C4033", finish: "Washable Soft Matte", sample: "dining-room" }
      ]
    },
    {
      id: "small-house-front-elevation",
      heading: "Small House Front Elevation",
      subtitle: "Smart colour schemes for compact narrow-plot frontages, gates, boundary walls, and bright small interiors.",
      models: [
        { type: "Exterior", title: "Compact Cream & Clay Box Front", img: "assets/images/ext-single-floor.jpg", alt: "Small modern Indian house front elevation painted ivory cream with terracotta recessed window box", main: "#F3ECDF", secondary: "#BC6D50", accent: "#3A3F3D", finish: "Anti-Algal Exterior Matte", sample: "exterior-small" },
        { type: "Exterior", title: "Grand Entrance & Charcoal Gate", img: "assets/images/ext-gate-entrance.jpg", alt: "Modern small house entrance with cream gate pillars, matte charcoal steel gate, and cedar wood slats", main: "#EFE8DC", secondary: "#2E3230", accent: "#9E683E", finish: "PU Metal Enamel + Matte", sample: "exterior-modern" },
        { type: "Exterior", title: "Stone & Charcoal Boundary Wall", img: "assets/images/ext-boundary-wall.jpg", alt: "House compound boundary wall in limestone cream with dark charcoal plinth base and clay cap", main: "#E6DFD2", secondary: "#424644", accent: "#B06348", finish: "Anti-Damp Textured Matte", sample: "exterior-small" },
        { type: "Interior", title: "Airy Two-Tone Compact Lounge", img: "assets/images/int-small-living.jpg", alt: "Compact apartment living room painted in airy beige and soft sage green two-tone walls", main: "#E6DDD0", secondary: "#B8C4B6", accent: "#B08968", finish: "Eggshell Matte", sample: "small-living" },
        { type: "Interior", title: "Pale Ivory Light-Maximizer Room", img: "assets/images/sample-bedroom.jpg", alt: "Compact bedroom with flat pale ivory walls that bounce natural window daylight", main: "#F3E8D1", secondary: "#DDD6C9", accent: "#8FA395", finish: "Low-Sheen Emulsion", sample: "bedroom" },
        { type: "Interior", title: "Bright Sandstone Entry Hallway", img: "assets/images/int-hallway-foyer.jpg", alt: "Welcoming narrow hallway painted soft sandstone beige with pure ivory trim and jute runner", main: "#DFD5C5", secondary: "#F3EEDD", accent: "#383D3B", finish: "Scuff-Resistant Eggshell", sample: "living" }
      ]
    },
    {
      id: "single-floor-houses",
      heading: "Single Floor Houses",
      subtitle: "Graceful ground-floor bungalows, veranda homes, and everyday Indian single-floor rooms inside.",
      models: [
        { type: "Exterior", title: "Tiled-Roof Olive & Cream Bungalow", img: "assets/images/ext-bungalow-eyelevel.jpg", alt: "Symmetric single-floor Indian house with sandstone cream walls, terracotta tiled porch, and olive shutters", main: "#EDE3D0", secondary: "#54634C", accent: "#9C543A", finish: "UV-Protected Exterior Satin", sample: "exterior-bungalow" },
        { type: "Exterior", title: "Small-Town Buttercream House", img: "assets/images/ind-ext-single-town.jpg", alt: "Single-floor Indian small-town house in buttercream and brick terracotta with veranda sit-out and pots", main: "#F2E6C8", secondary: "#A85940", accent: "#383D3B", finish: "Heat-Reflective Exterior", sample: "exterior-town" },
        { type: "Exterior", title: "Heritage Courtyard & Rosewood", img: "assets/images/ext-traditional-heritage.jpg", alt: "Traditional single-floor Indian courtyard house with lime off-white walls, brick trims, and rosewood door", main: "#F1E9D8", secondary: "#9D4E3B", accent: "#4D2E22", finish: "Breathable Exterior Matte", sample: "exterior-small" },
        { type: "Interior", title: "Traditional Indian Living Room", img: "assets/images/int-traditional-indian.jpg", alt: "Traditional Indian living room with warm ivory walls, terracotta alcove, and teak furniture", main: "#F2EBDD", secondary: "#AE5A43", accent: "#B58E47", finish: "Rich Matte / Silk", sample: "traditional-indian" },
        { type: "Interior", title: "Everyday Indian Bedroom", img: "assets/images/ind-middleclass-bedroom.jpg", alt: "Single-floor Indian middle-class bedroom in pale ivory and muted terracotta with wooden bed", main: "#EFEBE2", secondary: "#B66A52", accent: "#9E7654", finish: "Washable Matte", sample: "indian-bedroom" },
        { type: "Interior", title: "Sage & Cream Modular Kitchen", img: "assets/images/ind-modular-kitchen.jpg", alt: "Practical Indian modular kitchen with matte off-white walls, sage green cabinets, and black granite counter", main: "#F6F3E8", secondary: "#8FA08E", accent: "#6B4E3D", finish: "Scrubbable Satin", sample: "indian-kitchen" }
      ]
    }
  ];

  // Visible Honest FAQs (used on Homepage & Studio for eligible FAQ schema)
  const HOMEPAGE_FAQS = [
    {
      q: "Is homepaintingtool.com really free with no login required?",
      a: "Yes. Every core tool — uploading your own photo, manual wall painting, comparing before and after, downloading actual JPG images, generating colour palettes, exploring brand shade codes, and using all three calculators — is 100% free with no account or app download required."
    },
    {
      q: "Does homepaintingtool.com use AI wall detection?",
      a: "No. homepaintingtool.com does not use AI wall detection, paid AI APIs, or AI image credits. Instead, it gives you a fast, honest manual wall painting studio right in your browser. Using the freehand brush, polygon tool, rectangle tool, and eraser, you manually choose the exact walls to paint while keeping windows, doors, and furniture untouched."
    },
    {
      q: "Are my personal room and house photographs uploaded to any server?",
      a: "No. Your photographs are processed directly inside your web browser using HTML5 Canvas. We do not upload, store, or share your personal photos on external servers."
    },
    {
      q: "Does homepaintingtool.com work on mobile browsers like Android Chrome and iPhone Safari?",
      a: "Yes. The entire site and Photo Painting Studio are built mobile-first with touch-friendly selection tools, collapsible toolbars, responsive colour pickers, zoom/pan controls, and native JPG downloads that work on Android, iPhone, iPad, and desktop browsers with no app installation."
    },
    {
      q: "How accurate are the digital paint colours and calculator estimates?",
      a: "Digital HEX values are approximate representations because screens differ in brightness and paint changes with natural light, sheen, and plaster texture. Calculator figures provide helpful planning estimates based on your entered dimensions and coverage rates; always verify physical shade cards and confirm final quantities with your painter."
    }
  ];

  return {
    COLOUR_FAMILIES,
    STUDIO_SAMPLES,
    INTERIOR_IDEAS,
    EXTERIOR_IDEAS,
    READY_MADE_PROJECTS,
    PAINT_BRANDS,
    BRAND_SHADES,
    STUDIO_SWATCHES,
    READY_PALETTES,
    PAINTING_GUIDES,
    HOUSE_COLLECTIONS,
    HOMEPAGE_FAQS
  };
})();
