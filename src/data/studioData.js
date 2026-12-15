import heroSanctuary from '../assets/studio/hero-sanctuary.jpg'
import signatureBathtub from '../assets/studio/signature-bathtub.jpg'
import experiencePanorama from '../assets/studio/experience-panorama.jpg'
import tubOrganic from '../assets/studio/tub-organic.jpg'
import tubClassic from '../assets/studio/tub-classic.jpg'
import tubContemporary from '../assets/studio/tub-contemporary.jpg'
import materialsBrass from '../assets/studio/materials-brass.jpg'
import materialsStoneTub from '../assets/studio/materials-stone-tub.jpg'
import showerExperience from '../assets/studio/shower-experience.jpg'
import craftWashbasinVanity from '../assets/studio/craft-washbasin-vanity.jpg'
import craftBrassFaucet from '../assets/studio/craft-brass-faucet.jpg'
import craftMirrorLighting from '../assets/studio/craft-mirror-lighting.jpg'
import craftTowelHardware from '../assets/studio/craft-towel-hardware.jpg'
import craftSoapAccessories from '../assets/studio/craft-soap-accessories.jpg'
import craftStoneSamples from '../assets/studio/craft-stone-samples.jpg'
import craftVanityStorage from '../assets/studio/craft-vanity-storage.jpg'
import craftCeramicSanitaryware from '../assets/studio/craft-ceramic-sanitaryware.jpg'
import reelVanity from '../assets/reels/reel-vanity.webm'
import reelShower from '../assets/reels/reel-shower.webm'
import reelShowroom from '../assets/reels/reel-showroom.webm'
import reelLighting from '../assets/reels/reel-lighting.webm'
import reelMaterials from '../assets/reels/reel-materials.webm'

export const HERO_FEATURE_IMAGE = heroSanctuary
export const DESIGN_EDIT_IMAGE = experiencePanorama

export const HEADER_NAV_ITEMS = [
  { id: 'new-in', label: 'NEW IN', target: '#lookbook' },
  {
    id: 'baths',
    label: 'BATHS',
    target: '#categories',
    featuredTitle: 'CAST STONE FREESTANDING BATHS',
    featuredDesc: 'Velvet-matte mineral resin baths sculpted for lasting thermal retention.',
    featuredImage: tubClassic,
    links: ['Freestanding Stone Baths', 'Deep Soaking Vessels', 'Architectural Plinth Baths', 'Whirlpool Spas'],
  },
  {
    id: 'basins',
    label: 'BASINS',
    target: '#categories',
    featuredTitle: 'TRAVERTINE & STONE BASINS',
    featuredDesc: 'Carved countertop vessels and monolithic stone basins honed by hand.',
    featuredImage: craftWashbasinVanity,
    links: ['Countertop Vessel Basins', 'Travertine Pedestals', 'Double Vanity Sinks', 'Fine Fireclay Basins'],
  },
  {
    id: 'vanity-units',
    label: 'VANITY UNITS',
    target: '#materials',
    featuredTitle: 'FLUTED TIMBER & STONE VANITIES',
    featuredDesc: 'Moisture-resistant American walnut and oak cabinetry topped with natural marble.',
    featuredImage: craftVanityStorage,
    links: ['Floating Walnut Vanities', 'Double Stone Console', 'Recessed Wall Storage', 'Bespoke Joinery'],
  },
  {
    id: 'showers',
    label: 'SHOWERS',
    target: '#categories',
    featuredTitle: 'RAINFALL & MULTI-JET SHOWERS',
    featuredDesc: 'Ceiling-recessed rainfall plates, body jets, and thermostatic concealed valves.',
    featuredImage: showerExperience,
    links: ['Ceiling Rainfall Heads', 'Wall Body Jets', 'Thermostatic Concealed Mixers', 'Hand Shower Sets'],
  },
  {
    id: 'brassware',
    label: 'BRASSWARE',
    target: '#materials',
    featuredTitle: 'PVD ARCHITECTURAL BRASSWARE',
    featuredDesc: 'Solid brass taps in Champagne Gold, Gunmetal Bronze, and Brushed Nickel.',
    featuredImage: craftBrassFaucet,
    links: ['Floor-Standing Bath Mixers', 'Wall-Mounted Basin Taps', 'Knurled Progressive Controls', 'Flush Plates'],
  },
  {
    id: 'stone-marble',
    label: 'MARBLE & STONE',
    target: '#materials',
    featuredTitle: 'NATURAL STONE & SURFACES',
    featuredDesc: 'Roman travertine, Calacatta gold marble, and cleft charcoal slate pairings.',
    featuredImage: craftStoneSamples,
    links: ['Roman Travertine', 'Calacatta Gold Marble', 'Cleft Dark Slate', 'Cast Stone Resin'],
  },
  {
    id: 'lighting',
    label: 'LIGHTING',
    target: '#lookbook',
    featuredTitle: 'MIRRORS & ALABASTER LIGHTING',
    featuredDesc: 'Backlit arched mirrors and fluted alabaster glass sconces for warm glow.',
    featuredImage: craftMirrorLighting,
    links: ['Backlit Arch Mirrors', 'Alabaster Wall Sconces', 'Ambient Cove Lighting', 'Vanity Pendants'],
  },
  {
    id: 'accessories',
    label: 'ACCESSORIES',
    target: '#lookbook',
    featuredTitle: 'TOWEL RAILS & VANITY OBJECTS',
    featuredDesc: 'Heated brass rails, carved travertine trays, and apothecary dispensers.',
    featuredImage: craftSoapAccessories,
    links: ['Heated Towel Warmers', 'Travertine Vanity Trays', 'Amber Soap Dispensers', 'Robe Hooks'],
  },
  {
    id: 'showroom',
    label: 'SHOWROOM',
    target: '#design-edit',
    featuredTitle: 'PRIVATE STUDIO WALKTHROUGH',
    featuredDesc: 'Experience forty curated bath suites and live material pairings in person.',
    featuredImage: experiencePanorama,
    links: ['Book Private Viewing', 'Trade & Architects', 'Material Swatch Box', 'Contact Concierge'],
  },
]

export const HERO_HOTSPOTS = [
  {
    id: 'hotspot-mixer',
    posClass: 'left-[60%] top-[51%] lg:left-[63.5%] lg:top-[50%]',
    title: 'SIGNATURE CHAMPAGNE BRASS FLOOR MIXER',
    category: 'Architectural Brassware',
    price: 84500,
    priceFormatted: '₹84,500',
    rating: 4.9,
    reviews: 142,
    image: materialsBrass,
    dimensions: '960 mm Height • 240 mm Spout',
    material: 'Solid Architectural Brass • Multi-Layer PVD Finish',
    description:
      'Floor-standing gooseneck bath mixer engineered with progressive ceramic disc precision and matching micro-perforated hand shower.',
    swatches: [
      { name: 'Champagne Brass', hex: '#B89B72' },
      { name: 'Brushed Nickel', hex: '#C7C5C0' },
      { name: 'Gunmetal Bronze', hex: '#413D39' },
    ],
    finishes: ['Champagne Brass', 'Brushed Nickel', 'Gunmetal Bronze'],
  },
  {
    id: 'hotspot-bath',
    posClass: 'left-[25%] top-[60%] lg:left-[78%] lg:top-[61%]',
    title: 'AURELIA CAST STONE FREESTANDING BATH',
    category: 'Cast Stone Baths',
    price: 185000,
    priceFormatted: '₹1,85,000',
    rating: 4.9,
    reviews: 218,
    image: tubOrganic,
    dimensions: '1700 × 820 × 580 mm • 380L',
    material: 'Velvet-Matte Double-Walled Cast Stone Resin',
    description:
      'Sculpted organic freestanding soaking bath engineered to retain water warmth with a seamless non-porous velvet-matte finish.',
    swatches: [
      { name: 'Alabaster Matte', hex: '#F3EFE7' },
      { name: 'Warm Limestone', hex: '#DED6C8' },
      { name: 'Satin Ivory', hex: '#EAE4D7' },
    ],
    finishes: ['Alabaster Matte', 'Warm Limestone', 'Satin Ivory'],
  },
  {
    id: 'hotspot-table',
    posClass: 'hidden lg:flex lg:left-[93.5%] lg:top-[67%]',
    title: 'ROMAN TRAVERTINE PLINTH SIDE TABLE',
    category: 'Marble & Stone Objects',
    price: 42000,
    priceFormatted: '₹42,000',
    rating: 4.8,
    reviews: 64,
    image: craftStoneSamples,
    dimensions: '380 × 380 × 460 mm',
    material: 'Solid Honed Vein-Cut Roman Travertine',
    description:
      'Architectural monolithic stone side table carved from vein-cut travertine, finished with natural pore texture for wet-room durability.',
    swatches: [
      { name: 'Roman Travertine', hex: '#D6CBB8' },
      { name: 'Calacatta Gold', hex: '#ECE7DF' },
      { name: 'Cleft Slate', hex: '#474644' },
    ],
    finishes: ['Roman Travertine', 'Calacatta Gold', 'Cleft Slate'],
  },
]

export const SHOP_CATEGORIES = [
  {
    id: 'cat-baths',
    label: 'BATHS',
    image: tubClassic,
    product: {
      id: 'classic-soaker',
      title: 'THE CLASSIC DEEP SOAKER',
      category: 'Cast Stone Baths',
      price: 174000,
      priceFormatted: '₹1,74,000',
      image: tubClassic,
      dimensions: '1650 × 800 × 600 mm',
      material: 'Double-Walled Solid Surface Stone Resin',
      description:
        'Timeless oval geometry with ultra-slim 14mm architectural rims and generous soaking depth that retains heat effortlessly.',
      finishes: ['Pure Alabaster', 'Honed Chalk', 'Brushed Nickel Trim'],
    },
  },
  {
    id: 'cat-basins',
    label: 'BASINS',
    image: craftWashbasinVanity,
    product: {
      id: 'travertine-basin',
      title: 'CARVED TRAVERTINE COUNTERTOP BASIN',
      category: 'Designer Washbasins',
      price: 68500,
      priceFormatted: '₹68,500',
      image: craftWashbasinVanity,
      dimensions: '620 × 410 × 150 mm',
      material: 'Solid Honed Roman Travertine',
      description:
        'Hand-turned oval countertop vessel revealing warm organic stone veining, sealed for effortless everyday care.',
      finishes: ['Roman Travertine', 'Calacatta Gold', 'Alabaster Matte'],
    },
  },
  {
    id: 'cat-vanities',
    label: 'VANITY UNITS',
    image: craftVanityStorage,
    product: {
      id: 'fluted-vanity',
      title: 'FLUTED TIMBER & STONE VANITY UNIT',
      category: 'Vanity Units & Storage',
      price: 148000,
      priceFormatted: '₹1,48,000',
      image: craftVanityStorage,
      dimensions: '1200 × 520 × 480 mm',
      material: 'Marine-Grade Fluted Oak & Honed Travertine Top',
      description:
        'Moisture-resistant fluted timber cabinetry paired with backlit stone shelving and concealed soft-close runners.',
      finishes: ['Fluted American Walnut', 'Natural Fluted Oak', 'Roman Travertine'],
    },
  },
  {
    id: 'cat-showers',
    label: 'SHOWERS',
    image: showerExperience,
    product: {
      id: 'rainfall-shower-suite',
      title: 'CEILING RAINFALL & BODY JET SYSTEM',
      category: 'Luxury Shower Systems',
      price: 112000,
      priceFormatted: '₹1,12,000',
      image: showerExperience,
      dimensions: '500 × 500 mm Ceiling Plate • 6 Wall Jets',
      material: 'Powder-Coated Architectural Brass & Silicone Nozzles',
      description:
        'Ceiling-recessed laminar rainfall head paired with six directional body jets and concealed thermostatic brass valve.',
      finishes: ['Matte Black', 'Champagne Brass', 'Gunmetal Bronze'],
    },
  },
  {
    id: 'cat-taps',
    label: 'TAPS & BRASS',
    image: craftBrassFaucet,
    product: {
      id: 'knurled-basin-tap',
      title: 'KNURLED WALL-MOUNTED BASIN MIXER',
      category: 'Faucets & Brassware',
      price: 46500,
      priceFormatted: '₹46,500',
      image: craftBrassFaucet,
      dimensions: '210 mm Projection • Concealed Body',
      material: 'Solid Brass with Diamond-Knurled PVD Dial',
      description:
        'Precision-milled wall spout and rotary progressive mixer crafted with durable multi-layer PVD champagne gold plating.',
      finishes: ['Champagne Brass', 'Brushed Nickel', 'Gunmetal'],
    },
  },
  {
    id: 'cat-lighting',
    label: 'LIGHTING',
    image: craftMirrorLighting,
    product: {
      id: 'alabaster-mirror-sconce',
      title: 'ARCHED HALO MIRROR & ALABASTER SCONCE',
      category: 'Mirrors & Lighting',
      price: 54000,
      priceFormatted: '₹54,000',
      image: craftMirrorLighting,
      dimensions: '1100 × 650 mm Mirror • 420 mm Sconce',
      material: 'Brushed Brass Frame & Carved Fluted Alabaster',
      description:
        'Warm 2700K backlit low-iron mirror paired with hand-turned fluted alabaster wall lighting rated IP44 for bathrooms.',
      finishes: ['Champagne Brass', 'Aged Bronze', 'Alabaster Stone'],
    },
  },
  {
    id: 'cat-toilets',
    label: 'TOILETS',
    image: craftCeramicSanitaryware,
    product: {
      id: 'rimless-wc',
      title: 'RIMLESS WALL-HUNG WC & BRASS PLATE',
      category: 'Ceramic Sanitaryware',
      price: 62000,
      priceFormatted: '₹62,000',
      image: craftCeramicSanitaryware,
      dimensions: '540 × 365 × 350 mm',
      material: 'High-Density Vitreous Ceramic & Solid Brass Plate',
      description:
        'Hygienic rimless wall-hung bowl featuring soft-close slim seat and matching brushed brass dual-flush actuator plate.',
      finishes: ['Alabaster Matte', 'Gloss Ceramic', 'Champagne Brass Plate'],
    },
  },
  {
    id: 'cat-accessories',
    label: 'ACCESSORIES',
    image: craftSoapAccessories,
    product: {
      id: 'travertine-vanity-set',
      title: 'TRAVERTINE TRAY & APOTHECARY SET',
      category: 'Bathroom Accessories',
      price: 16500,
      priceFormatted: '₹16,500',
      image: craftSoapAccessories,
      dimensions: '320 × 180 × 28 mm Tray',
      material: 'Hand-Milled Travertine & Amber Glass',
      description:
        'Carved natural stone vanity tray paired with refillable amber glass dispenser, solid brass pump, and stone tumbler.',
      finishes: ['Cream Travertine', 'Amber Glass', 'Brushed Brass'],
    },
  },
  {
    id: 'cat-hardware',
    label: 'HARDWARE',
    image: craftTowelHardware,
    product: {
      id: 'heated-towel-rail',
      title: 'HEATED BRASS TOWEL RAIL & ROBE HOOK',
      category: 'Architectural Hardware',
      price: 38500,
      priceFormatted: '₹38,500',
      image: craftTowelHardware,
      dimensions: '780 × 540 × 95 mm',
      material: 'Solid Brushed Champagne Brass',
      description:
        'Architectural ladder towel warmer with concealed wall fixings and matching solid brass robe hook.',
      finishes: ['Champagne Brass', 'Brushed Steel', 'Matte Black'],
    },
  },
  {
    id: 'cat-materials',
    label: 'MATERIALS',
    image: craftStoneSamples,
    product: {
      id: 'material-library',
      title: 'ARCHITECTURAL STONE & METAL SWATCHES',
      category: 'Curated Materials',
      price: 4500,
      priceFormatted: '₹4,500 (Refundable)',
      image: craftStoneSamples,
      dimensions: 'Studio Material Sample Box',
      material: 'Roman Travertine, Calacatta Gold, Slate & PVD Brass',
      description:
        'Order our curated architectural sample box for residential specifications and hospitality design boards.',
      finishes: ['Calacatta Gold', 'Roman Travertine', 'Cleft Slate'],
    },
  },
]

export const MATERIAL_TRIO_ROWS = [
  [
    {
      id: 'mat-stone',
      eyebrow: 'SIGNATURE',
      title: 'CAST STONE',
      description:
        'BACKED BY A STUDIO WARRANTY, OUR CAST STONE RESIN IS RENOWNED FOR THERMAL RETENTION AND A VELVET-MATTE FINISH.',
      cta: 'SHOP STONE',
      image: tubOrganic,
      product: {
        id: 'mat-stone-item',
        title: 'THE ORGANIC CAST STONE BATH',
        category: 'Cast Stone Collection',
        price: 185000,
        priceFormatted: '₹1,85,000',
        image: tubOrganic,
        dimensions: '1700 × 820 × 580 mm',
        material: 'Non-Porous Cast Mineral Stone Resin',
        description:
          'Seamless sculpted contours engineered to cradle the body in thermal stillness.',
        finishes: ['Alabaster Matte', 'Warm Limestone', 'Satin Ivory'],
      },
    },
    {
      id: 'mat-brassware',
      eyebrow: '',
      title: 'BRASSWARE',
      description:
        'AVAILABLE IN AN EXQUISITE PALETTE FROM BRUSHED CHAMPAGNE GOLD TO GUNMETAL BRONZE, OUR BRASSWARE DEFINES EVERY DETAIL.',
      cta: 'SHOP BRASSWARE',
      image: materialsBrass,
      product: {
        id: 'mat-brass-item',
        title: 'PVD ARCHITECTURAL BRASSWARE',
        category: 'Architectural Tapware',
        price: 84500,
        priceFormatted: '₹84,500',
        image: materialsBrass,
        dimensions: '960 mm Floor Mixer • Ceramic Disc Valve',
        material: 'Solid Brass with Multi-Layer PVD Finish',
        description:
          'Corrosion-resistant PVD architectural tapware engineered for enduring satin lustre.',
        finishes: ['Champagne Brass', 'Brushed Nickel', 'Gunmetal Bronze'],
      },
    },
    {
      id: 'mat-marble',
      eyebrow: '',
      title: 'MARBLE',
      description:
        'OUR EXPANSIVE RANGE OF NATURAL MARBLES FROM CALACATTA GOLD TO VEINED IVORY BRINGS ARCHITECTURAL PERMANENCE TO WET ROOMS.',
      cta: 'SHOP MARBLE',
      image: showerExperience,
      product: {
        id: 'mat-marble-item',
        title: 'CALACATTA MARBLE SHOWER SUITE',
        category: 'Marble & Wet Rooms',
        price: 225000,
        priceFormatted: '₹2,25,000',
        image: showerExperience,
        dimensions: 'Bookmatched Architectural Panels + Rainfall Suite',
        material: 'Honed Calacatta Marble & Matte Black Brass',
        description:
          'Floor-to-ceiling bookmatched marble paired with recessed rainfall and body-jet hydrotherapy.',
        finishes: ['Calacatta Gold', 'Roman Travertine', 'Matte Black'],
      },
    },
  ],
  [
    {
      id: 'mat-wood',
      eyebrow: '',
      title: 'WOOD',
      description:
        'COMBINING ORGANIC WARMTH AND PRACTICALITY, OUR FLUTED VANITIES ARE CRAFTED IN MOISTURE-RESISTANT WALNUT AND OAK.',
      cta: 'SHOP WOOD',
      image: craftWashbasinVanity,
      product: {
        id: 'mat-wood-item',
        title: 'FLUTED WALNUT & TRAVERTINE VANITY',
        category: 'Timber Vanity Units',
        price: 148000,
        priceFormatted: '₹1,48,000',
        image: craftWashbasinVanity,
        dimensions: '1200 × 520 × 480 mm',
        material: 'Fluted American Walnut & Vein-Cut Travertine',
        description:
          'Architectural floating vanity unit combining tactile vertical fluting with carved stone.',
        finishes: ['American Walnut', 'Natural Oak', 'Roman Travertine'],
      },
    },
    {
      id: 'mat-travertine',
      eyebrow: '',
      title: 'TRAVERTINE',
      description:
        'BRING WARMTH AND TEXTURE TO YOUR SANCTUARY. NATURAL PORES, VEINS, AND TONAL SHIFTS ADD ORGANIC BEAUTY TO EVERY SPACE.',
      cta: 'SHOP TRAVERTINE',
      image: materialsStoneTub,
      product: {
        id: 'mat-travertine-item',
        title: 'HONED TRAVERTINE & SATIN METALLIC SUITE',
        category: 'Travertine Architecture',
        price: 210000,
        priceFormatted: '₹2,10,000',
        image: materialsStoneTub,
        dimensions: '1720 × 830 × 575 mm',
        material: 'Honed Travertine Wall Slabs & Satin Metallic Resin',
        description:
          'Hand-rubbed metallic exterior balanced against warm Roman travertine masonry.',
        finishes: ['Honed Travertine', 'Satin Champagne', 'Alabaster Interior'],
      },
    },
    {
      id: 'mat-slate',
      eyebrow: 'THE MONOLITH SERIES',
      title: 'SLATE',
      description:
        'HAND-SELECTED CLEFT CHARCOAL SLATE PAIRED WITH RAZOR-BEVELED MINERAL VESSELS FOR DRAMATIC CONTEMPORARY INTERIORS.',
      cta: 'SHOP SLATE',
      image: tubContemporary,
      product: {
        id: 'mat-slate-item',
        title: 'THE CONTEMPORARY SLATE SUITE',
        category: 'Architectural Slate',
        price: 192000,
        priceFormatted: '₹1,92,000',
        image: tubContemporary,
        dimensions: '1750 × 840 × 570 mm',
        material: 'Cleft Natural Slate & Slate-Grade Mineral Composite',
        description:
          'Crisp tapered silhouette framed by dark cleft slate walls and gunmetal floor mixers.',
        finishes: ['Cleft Slate', 'Graphite Matte', 'Glacier White'],
      },
    },
  ],
]

export const WHY_CHOOSE_ITEMS = [
  {
    id: 'why-showroom',
    icon: 'star',
    title: 'RATED 4.9 STARS',
    description:
      'Trusted by homeowners and interior architects for bespoke showroom guidance, tactile finishes, and lasting quality.',
  },
  {
    id: 'why-delivery',
    icon: 'truck',
    title: 'WHITE-GLOVE DELIVERY',
    description:
      'Carefully crated architectural fixtures delivered nationwide with coordinated site scheduling for seamless installation.',
  },
  {
    id: 'why-quality',
    icon: 'shield',
    title: 'GUARANTEED QUALITY',
    description:
      'Crafted in solid PVD brass, cast stone resin, and natural stone backed by comprehensive studio guarantees.',
  },
  {
    id: 'why-architects',
    icon: 'home',
    title: 'TRUSTED BY THE INDUSTRY',
    description:
      'Specified by leading interior designers, architectural practices, and boutique hospitality developments.',
  },
]

export const STUDIO_VIDEO_REELS = [
  {
    id: 'reel-vanity',
    tag: 'BASINS & BRASSWARE',
    title: 'Carved Travertine & Knurled Brass',
    video: reelVanity,
    poster: craftWashbasinVanity,
  },
  {
    id: 'reel-shower',
    tag: 'SHOWER ARCHITECTURE',
    title: 'Calacatta Rainfall & Body Jets',
    video: reelShower,
    poster: showerExperience,
  },
  {
    id: 'reel-showroom',
    tag: 'FLAGSHIP SHOWROOM',
    title: 'Illuminated Sanctuary Bays',
    video: reelShowroom,
    poster: signatureBathtub,
  },
  {
    id: 'reel-lighting',
    tag: 'MIRRORS & HARDWARE',
    title: 'Alabaster Glow & Heated Brass',
    video: reelLighting,
    poster: craftMirrorLighting,
  },
  {
    id: 'reel-materials',
    tag: 'FINISHES & ACCESSORIES',
    title: 'Stone Niches & Material Palette',
    video: reelMaterials,
    poster: craftVanityStorage,
  },
]

export const STUDIO_LOOKBOOK_ITEMS = [
  {
    id: 'look-vanity',
    tag: 'VANITY SUITE',
    title: 'Carved Travertine Basin & Fluted Walnut Vanity',
    price: 148000,
    priceFormatted: '₹1,48,000',
    ctaType: 'add',
    image: craftWashbasinVanity,
    category: 'Vanity Units',
    dimensions: '1200 × 520 × 480 mm',
    material: 'Honed Roman Travertine & Fluted Walnut',
    description:
      'Floating architectural vanity pairing fluted American walnut drawers with a monolithic carved travertine washbasin.',
    finishes: ['Roman Travertine', 'Fluted Walnut', 'Champagne Brass'],
  },
  {
    id: 'look-bath',
    tag: 'PLINTH SUITE',
    title: 'Signature Plinth Freestanding Stone Bath',
    price: 196000,
    priceFormatted: '₹1,96,000',
    ctaType: 'options',
    image: signatureBathtub,
    category: 'Freestanding Baths',
    dimensions: '1700 × 820 × 580 mm',
    material: 'Velvet-Matte Cast Stone Resin',
    description:
      'Flagship symmetrical bath silhouette elevated on a honed travertine plinth with concealed slot overflow.',
    finishes: ['Alabaster Matte', 'Warm Limestone', 'Satin Ivory'],
  },
  {
    id: 'look-lighting',
    tag: 'LIGHTING',
    title: 'Arched Halo Mirror & Alabaster Wall Sconce',
    price: 54000,
    priceFormatted: '₹54,000',
    ctaType: 'add',
    image: craftMirrorLighting,
    category: 'Mirrors & Lighting',
    dimensions: '1100 × 650 mm Mirror • 420 mm Sconce',
    material: 'Brushed Brass & Carved Alabaster',
    description:
      'Warm 2700K halo illumination behind an arched brass mirror paired with a fluted alabaster sconce.',
    finishes: ['Champagne Brass', 'Aged Bronze'],
  },
  {
    id: 'look-towel',
    tag: 'HARDWARE',
    title: 'Champagne Brass Heated Towel Rail & Hook',
    price: 38500,
    priceFormatted: '₹38,500',
    ctaType: 'add',
    image: craftTowelHardware,
    category: 'Accessories & Hardware',
    dimensions: '780 × 540 × 95 mm',
    material: 'Solid Brushed Champagne Brass',
    description:
      'Minimalist heated ladder towel rail and solid brass robe hook engineered for serene stone bathrooms.',
    finishes: ['Champagne Brass', 'Brushed Steel', 'Matte Black'],
  },
  {
    id: 'look-wc',
    tag: 'SANITARYWARE',
    title: 'Rimless Wall-Hung WC & Brass Flush Plate',
    price: 62000,
    priceFormatted: '₹62,000',
    ctaType: 'options',
    image: craftCeramicSanitaryware,
    category: 'Ceramic Sanitaryware',
    dimensions: '540 × 365 × 350 mm',
    material: 'Vitreous Ceramic & Brushed Brass Actuator',
    description:
      'Wall-hung rimless matte alabaster ceramic WC matched with a precision-milled champagne brass dual-flush plate.',
    finishes: ['Alabaster Matte', 'Gloss Ceramic'],
  },
]

export const PARTNER_STUDIOS = [
  { name: 'ATELIER ARCADIA', style: 'tracking-[0.18em] font-medium' },
  { name: 'MONOLITH', style: 'tracking-[0.26em] font-semibold' },
  { name: 'VERANDA RESIDENCES', style: 'tracking-[0.14em] font-normal' },
  { name: 'STUDIO TRAVERTINE', style: 'tracking-[0.16em] font-medium' },
  { name: 'THE COASTAL PAVILION', style: 'tracking-[0.12em] font-normal' },
  { name: 'HAVEN ARCHITECTURE', style: 'tracking-[0.18em] font-semibold' },
]

// Searchable flat product index for the header search bar
export const SEARCHABLE_PRODUCTS = [
  ...HERO_HOTSPOTS,
  ...SHOP_CATEGORIES.map((c) => c.product),
  ...MATERIAL_TRIO_ROWS.flat().map((m) => m.product),
  ...STUDIO_LOOKBOOK_ITEMS,
].filter(
  (item, idx, arr) =>
    item && arr.findIndex((other) => other.title === item.title) === idx
)
