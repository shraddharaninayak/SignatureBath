import heroSanctuary from '../assets/studio/hero-sanctuary.jpg'
import signatureBathtub from '../assets/studio/signature-bathtub.jpg'
import waterImmersion from '../assets/studio/water-immersion.jpg'
import showerExperience from '../assets/studio/shower-experience.jpg'
import experiencePanorama from '../assets/studio/experience-panorama.jpg'
import tubOrganic from '../assets/studio/tub-organic.jpg'
import tubClassic from '../assets/studio/tub-classic.jpg'
import materialsBrass from '../assets/studio/materials-brass.jpg'
import materialsStoneTub from '../assets/studio/materials-stone-tub.jpg'

import showroomWhirlpool from '../assets/showroom/showroom-whirlpool.jpg'
import showroomArchedTubs from '../assets/showroom/showroom-arched-tubs.jpg'
import showroomBasinsSanitaryware from '../assets/showroom/showroom-basins-sanitaryware.jpg'
import showroomLounge from '../assets/showroom/showroom-lounge.jpg'
import showroomVista from '../assets/showroom/showroom-vista.jpg'
import showroomFaucetsGallery from '../assets/showroom/showroom-faucets-gallery.jpg'
import showroomTubBaySquare from '../assets/showroom/showroom-tub-bay-square.jpg'
import collectionOrganic from '../assets/showroom/collection-organic.jpg'
import collectionClassic from '../assets/showroom/collection-classic.jpg'
import collectionContemporary from '../assets/showroom/collection-contemporary.jpg'

export const HERO_IMAGE = heroSanctuary

export const COLLECTION_SLIDES = [
  {
    id: 'hydrotherapy',
    title: 'THE HYDROTHERAPY',
    subtitle: 'Showroom Whirlpool Spa',
    category: 'Wellness & Jacuzzi',
    image: showroomWhirlpool,
    dimensions: '1850 × 950 × 640 mm',
    material: 'Acrylic Reinforced & Chromotherapy LED',
    description:
      'Live-tested in our studio showroom with multi-zone hydro-massage jets, underwater ambient lighting, and whisper-quiet circulation.',
    finishes: ['Espresso Slate Skirt', 'Obsidian Panel', 'Pearl Interior'],
  },
  {
    id: 'sanctuary-bay',
    title: 'THE HALO SUITE',
    subtitle: 'Showroom Bath Gallery',
    category: 'Illuminated Displays',
    image: showroomTubBaySquare,
    dimensions: '1680 × 790 × 560 mm',
    material: 'Matte Sand & Travertine Composite',
    description:
      'Curated freestanding vessels displayed inside backlit architectural arches at The Signature Bath Studio showroom.',
    finishes: ['Sandstone Matte', 'Warm Taupe', 'Alabaster'],
  },
  {
    id: 'artisan-basins',
    title: 'THE ARTISAN BASIN',
    subtitle: 'Countertop & Sanitaryware',
    category: 'Basins & Toilets',
    image: showroomBasinsSanitaryware,
    dimensions: '600 × 400 × 145 mm',
    material: 'Fine Fireclay & Vitreous Ceramic',
    description:
      'Thin-edge tabletop basins in warm earth tones alongside rimless smart wall-hung sanitaryware and brushed bronze flush plates.',
    finishes: ['Terracotta Sand', 'Matte Slate', 'Gloss Ceramic'],
  },
  {
    id: 'organic',
    title: 'THE ORGANIC',
    subtitle: 'Stone Resin Vessel',
    category: 'Freestanding Bathtubs',
    image: collectionOrganic,
    dimensions: '1700 × 820 × 580 mm',
    material: 'Velvet Matte Cast Stone Resin',
    description:
      'Fluid, asymmetrical contours engineered to cradle the body in thermal stillness with seamless, non-porous stone resin.',
    finishes: ['Alabaster Matte', 'Warm Limestone', 'Satin Ivory'],
  },
  {
    id: 'classic',
    title: 'THE CLASSIC',
    subtitle: 'Sculpted Deep Soaker',
    category: 'Freestanding Bathtubs',
    image: collectionClassic,
    dimensions: '1650 × 800 × 600 mm',
    material: 'Double-Walled Solid Surface',
    description:
      'Timeless oval geometry with thin architectural rims and generous soaking depth that retains water warmth longer.',
    finishes: ['Pure Alabaster', 'Honed Chalk', 'Brushed Nickel Trim'],
  },
  {
    id: 'contemporary',
    title: 'THE CONTEMPORARY',
    subtitle: 'Architectural Tapered',
    category: 'Freestanding Bathtubs',
    image: collectionContemporary,
    dimensions: '1750 × 840 × 570 mm',
    material: 'Mineral Composite Slate-Grade',
    description:
      'Precision-beveled lines designed for modern minimalist suites, paired effortlessly with gunmetal or matte black fillers.',
    finishes: ['Glacier Matte', 'Charcoal Exterior', 'Graphite Trim'],
  },
]

export const SIGNATURE_FEATURES = [
  {
    id: 'signature-bathtub',
    eyebrow: 'ARCHITECTURAL SANCTUARY',
    title: 'THE SIGNATURE BATHTUB',
    image: signatureBathtub,
    specs: 'Hand-finished cast stone resin • Concealed slot overflow • 380L capacity',
    description:
      'Our flagship freestanding silhouette — proportioned for quiet architectural symmetry and effortless immersion.',
  },
  {
    id: 'signature-whirlpool',
    eyebrow: 'LIVE STUDIO HYDROTHERAPY',
    title: 'THE SIGNATURE WHIRLPOOL',
    image: showroomWhirlpool,
    specs: 'Micro-air hydro jets • Chromotherapy ambient glow • Heated circulation',
    description:
      'Experience active hydro-massage performance firsthand at The Signature Bath Studio showroom.',
  },
  {
    id: 'signature-showroom',
    eyebrow: 'THE SIGNATURE GALLERY',
    title: 'ILLUMINATED BATH BAYS',
    image: showroomVista,
    specs: '40+ curated bath suites • Natural daylight viewing • Private consultation',
    description:
      'Walk through sculpted stone platforms, backlit travertine arches, and working wellness displays.',
  },
]

export const IMMERSION_MODES = [
  {
    id: 'laminar',
    label: 'LAMINAR FLOW',
    caption: 'Precision-aerated gooseneck spouts deliver a silent, ribbon-smooth cascade.',
  },
  {
    id: 'thermal',
    label: 'THERMAL STILLNESS',
    caption: 'Insulated stone-resin walls preserve bathing temperature far beyond standard acrylic.',
  },
  {
    id: 'acoustic',
    label: 'ACOUSTIC CALM',
    caption: 'Deep-cast composite density dampens water fill resonance for quiet sanctuary.',
  },
  {
    id: 'sensory',
    label: 'SENSORY WATER',
    caption: 'Curated chromotherapy and micro-jet hydrotherapy tuned for restorative evenings.',
  },
]

export const WATER_IMMERSION_IMAGE = waterImmersion
export const SHOWER_EXPERIENCE_IMAGE = showerExperience

export const SHOWER_MODES = [
  {
    id: 'art-of-showering',
    label: 'SHOWER EXPERIENCE',
    heading: 'THE ART OF SHOWERING',
    description:
      'Discover the beauty of immersive rainfall, precision water flow, and exceptional shower experiences.',
    rainWeight: 1.0,
    jetWeight: 1.0,
    mistWeight: 0.75,
  },
  {
    id: 'immersive-rainfall',
    label: 'SHOWER EXPERIENCE',
    heading: 'IMMERSIVE RAINFALL',
    description:
      'Precision ceiling nozzles release a tranquil, balanced downpour illuminated by warm architectural cove light.',
    rainWeight: 1.15,
    jetWeight: 0.35,
    mistWeight: 0.85,
  },
  {
    id: 'precision-jets',
    label: 'SHOWER EXPERIENCE',
    heading: 'CONTOURED BODY JETS',
    description:
      'Six recessed wall outlets channel smooth, aerated side streams across natural veined marble.',
    rainWeight: 0.65,
    jetWeight: 1.25,
    mistWeight: 0.6,
  },
  {
    id: 'thermal-mist',
    label: 'SHOWER EXPERIENCE',
    heading: 'THERMAL WATER FLOW',
    description:
      'Gentle mist, quiet linear drainage, and reflective marble surfaces turn daily rituals into sanctuary.',
    rainWeight: 0.85,
    jetWeight: 0.75,
    mistWeight: 1.1,
  },
]

export const MATERIALS_DATA = {
  eyebrow: 'ARCHITECTURAL DETAILS',
  titleLine1: 'MATERIALS AND',
  titleLine2: 'CRAFTSMANSHIP',
  leftImage: materialsBrass,
  leftTitle: 'PVD Brushed Champagne Brass',
  leftDetail: 'Solid brass tapware finished with multi-layer PVD resilience and ceramic disc valves.',
  rightImage: materialsStoneTub,
  rightTitle: 'Honed Travertine & Satin Metallic Resin',
  rightDetail: 'Hand-rubbed metallic exteriors paired with warm limestone surrounds and velvet-touch basins.',
  showroomDetailImage: showroomFaucetsGallery,
  swatches: [
    { name: 'Brushed Brass', hex: '#B89B72', note: 'PVD Satin Gold' },
    { name: 'Honed Limestone', hex: '#DED6C8', note: 'Natural Travertine' },
    { name: 'Alabaster Resin', hex: '#F4F1EA', note: 'Velvet Matte Stone' },
    { name: 'Gunmetal Bronze', hex: '#4B4640', note: 'Architectural Dark' },
  ],
}

export const PRODUCT_CARDS = [
  {
    id: 'aqua-oval',
    title: 'AQUA OVAL',
    category: 'Freestanding Tubs',
    image: tubOrganic,
    description: 'Sculpted ergonomic interior with ultra-slim 14mm mineral rim.',
  },
  {
    id: 'pure-form',
    title: 'PURE FORM',
    category: 'Deep Soakers',
    image: tubClassic,
    description: 'Generous symmetrical soaking basin engineered for full-body immersion.',
  },
  {
    id: 'signature-spa',
    title: 'SIGNATURE SPA',
    category: 'Whirlpool Systems',
    image: showroomWhirlpool,
    description: 'Multi-jet showroom hydrotherapy tub with ambient underwater chromotherapy.',
  },
  {
    id: 'artisan-vessels',
    title: 'ARTISAN BASINS',
    category: 'Sanitaryware & Vessels',
    image: showroomBasinsSanitaryware,
    description: 'Matte terracotta, charcoal, and white countertop basins with smart WCs.',
  },
  {
    id: 'architectural-tapware',
    title: 'ARCHITECTURAL TAPWARE',
    category: 'Faucets & Mixers',
    image: showroomFaucetsGallery,
    description: 'Precision gooseneck pull-out mixers and floor-standing bath fillers.',
  },
  {
    id: 'halo-bays',
    title: 'SANCTUARY BAYS',
    category: 'Showroom Suites',
    image: showroomArchedTubs,
    description: 'Illuminated freestanding displays crafted for residential & boutique hospitality.',
  },
]

export const EXPERIENCE_CHAPTERS = [
  {
    id: 'beauty-curve',
    titleLine1: 'BEAUTY IN',
    titleLine2: 'EVERY CURVE',
    body: 'Thoughtfully proportioned silhouettes meet warm natural stone, tactile brushed metals, and calm water geometry — creating private sanctuaries built to endure.',
    cta: 'EXPLORE PHILOSOPHY',
    image: experiencePanorama,
  },
  {
    id: 'showroom-gallery',
    titleLine1: 'CURATED',
    titleLine2: 'SHOWROOM',
    body: 'Experience over forty architectural bath displays in natural daylight — from glowing halo tub alcoves to active chromotherapy spas.',
    cta: 'BOOK STUDIO TOUR',
    image: showroomArchedTubs,
  },
  {
    id: 'sanitaryware-suite',
    titleLine1: 'REFINED',
    titleLine2: 'SANITARYWARE',
    body: 'Explore sculpted countertop vessels, rimless smart toilets, and flush-mounted bronze control plates designed for cohesive bath architecture.',
    cta: 'VIEW SANITARYWARE',
    image: showroomBasinsSanitaryware,
  },
  {
    id: 'private-lounge',
    titleLine1: 'PRIVATE',
    titleLine2: 'CONSULTATION',
    body: 'Meet with our architectural bath specialists in our studio hospitality lounge to pair stone finishes, tapware, and custom layouts.',
    cta: 'SCHEDULE VISIT',
    image: showroomLounge,
  },
]
