export interface CollectionItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  alt: string;
  pieceCount: string;
  materials: string[];
  featuredSlug: string;
}

export interface FinishOption {
  name: string;
  hex: string;
  secondaryHex: string;
}

export interface ProductItem {
  id: string;
  slug: string;
  name: string;
  category: string;
  collectionId: string;
  shortDescription: string;
  fullDescription: string;
  price: number;
  dimensions: string;
  materials: string;
  leadTime: string;
  illustrationType: 'lounge-chair' | 'modular-sofa' | 'coffee-table' | 'dining-chair';
  finishes: FinishOption[];
}

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  summary: string;
  deliverables: string[];
  timeline: string;
  iconName: 'compass' | 'layers' | 'sparkles';
}

export interface GalleryFrame {
  id: string;
  title: string;
  room: string;
  caption: string;
  image: string;
  alt: string;
  objectPosition: string;
  layoutClass: string;
  aspectClass: string;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  location: string;
  projectType: string;
  rating: number;
}

export interface JournalArticle {
  id: string;
  plateNumber: string;
  category: string;
  readTime: string;
  date: string;
  title: string;
  excerpt: string;
  body: string[];
  platePalette: {
    bg: string;
    accent: string;
    ink: string;
  };
  plateType: 'materials' | 'minimalism' | 'styling';
}

export const GENERATED_IMAGES = {
  heroLiving: '/src/assets/images/hero_living_atelier_1797483592733.jpg',
  collectionLiving: '/src/assets/images/collection_living_lounge_1797483592542.jpg',
  collectionBedroom: '/src/assets/images/collection_bedroom_serene_1797483592799.jpg',
  collectionDining: '/src/assets/images/collection_dining_oak_1797483593547.jpg',
  editorialPhilosophy: '/src/assets/images/editorial_philosophy_atelier_1797483594306.jpg',
  lifestyleBanner: '/src/assets/images/banner_lifestyle_residence_1797483594836.jpg',
} as const;

export const TRUST_VALUES = [
  {
    id: 'curated',
    title: 'Thoughtfully Curated',
    detail: 'Every piece selected for proportion and calm presence',
  },
  {
    id: 'timeless',
    title: 'Timeless Design',
    detail: 'Architectural silhouettes that endure beyond seasonal trends',
  },
  {
    id: 'craftsmanship',
    title: 'Quality Craftsmanship',
    detail: 'Kiln-dried European oak, Belgian linen, and honed stone',
  },
  {
    id: 'personalized',
    title: 'Personalized Spaces',
    detail: 'Tailored palettes and floorplans shaped to how you live',
  },
] as const;

export const COLLECTIONS: CollectionItem[] = [
  {
    id: 'living-room',
    title: 'Living Room',
    subtitle: 'Comfort meets considered design.',
    description:
      'Low-profile modular seating, sculpted oak lounge chairs, and honed travertine tables proportioned for unhurried conversation and quiet daylight.',
    image: GENERATED_IMAGES.collectionLiving,
    alt: 'Sculpted oak lounge chair in oatmeal linen beside a cylindrical travertine side table in natural daylight',
    pieceCount: '18 Curated Pieces',
    materials: ['White Oak', 'Oatmeal Bouclé', 'Honed Travertine'],
    featuredSlug: 'sculpted-lounge-chair',
  },
  {
    id: 'bedroom',
    title: 'Bedroom',
    subtitle: 'Restful spaces with timeless character.',
    description:
      'Upholstered Belgian linen bedframes, architectural bedside joinery, and warm alabaster lighting designed to soften evening routines.',
    image: GENERATED_IMAGES.collectionBedroom,
    alt: 'Minimalist bedroom featuring an upholstered stone linen bed, solid oak nightstand, and warm alabaster lamp',
    pieceCount: '14 Curated Pieces',
    materials: ['Belgian Linen', 'Brushed Ash', 'Alabaster'],
    featuredSlug: 'contemporary-modular-sofa',
  },
  {
    id: 'dining-living',
    title: 'Dining & Living',
    subtitle: 'Gather around thoughtfully designed spaces.',
    description:
      'Heirloom solid timber dining tables, steam-bent seating with woven paper cord, and tactile ceramic vessels for everyday rituals and hosting.',
    image: GENERATED_IMAGES.collectionDining,
    alt: 'Solid white oak dining table surrounded by minimalist curved ash and woven cord chairs under soft light',
    pieceCount: '16 Curated Pieces',
    materials: ['Solid Oak', 'Woven Paper Cord', 'Stoneware'],
    featuredSlug: 'minimalist-dining-chair',
  },
];

export const PRODUCTS: ProductItem[] = [
  {
    id: 'prod-1',
    slug: 'sculpted-lounge-chair',
    name: 'Sculpted Lounge Chair',
    category: 'Seating',
    collectionId: 'living-room',
    shortDescription: 'Hand-shaped solid white oak frame paired with deep Belgian bouclé cushioning.',
    fullDescription:
      'A study in tactile restraint, the Sculpted Lounge Chair balances an organically tapered solid oak frame with a generous reclined seat. Mortise-and-tenon joinery ensures structural longevity while removable linen-blend cushions soften the architectural silhouette.',
    price: 2450,
    dimensions: 'W 78 × D 82 × H 74 cm · Seat H 40 cm',
    materials: 'Kiln-dried European white oak, Belgian bouclé upholstery',
    leadTime: 'Made to order · 4–6 weeks',
    illustrationType: 'lounge-chair',
    finishes: [
      { name: 'Oatmeal Bouclé / Natural Oak', hex: '#E6DFD3', secondaryHex: '#C5AA88' },
      { name: 'Warm Sand / Smoked Oak', hex: '#D9CBB9', secondaryHex: '#6E5A47' },
      { name: 'Olive Wool / White Oak', hex: '#777968', secondaryHex: '#C5AA88' },
    ],
  },
  {
    id: 'prod-2',
    slug: 'contemporary-modular-sofa',
    name: 'Contemporary Modular Sofa',
    category: 'Living Room',
    collectionId: 'living-room',
    shortDescription: 'Low-slung configurable seating upholstered in breathable ivory wool-linen.',
    fullDescription:
      'Engineered with a layered feather-down wrap over a sustainably sourced hardwood chassis, the Contemporary Modular Sofa adapts effortlessly to expansive open-plan rooms or intimate apartment corners.',
    price: 5890,
    dimensions: 'W 290 × D 104 × H 72 cm · Seat H 41 cm',
    materials: 'FSC-certified beechwood frame, heavyweight Belgian linen-wool',
    leadTime: 'Made to order · 6–8 weeks',
    illustrationType: 'modular-sofa',
    finishes: [
      { name: 'Warm Ivory Bouclé', hex: '#EFECE6', secondaryHex: '#C8BFB2' },
      { name: 'Stone Linen', hex: '#D5D0C8', secondaryHex: '#9F978B' },
      { name: 'Deep Taupe Weave', hex: '#B5A797', secondaryHex: '#7A6E61' },
    ],
  },
  {
    id: 'prod-3',
    slug: 'organic-oak-coffee-table',
    name: 'Organic Oak Coffee Table',
    category: 'Tables',
    collectionId: 'living-room',
    shortDescription: 'Sculptural low table with softly chamfered edges and twin curved plinth legs.',
    fullDescription:
      'Crafted from wide-plank European white oak finished in matte natural oil, this centerpiece anchors seating arrangements without visual heaviness. The sweeping bevel catches ambient window light throughout the day.',
    price: 1820,
    dimensions: 'L 140 × W 82 × H 34 cm',
    materials: 'Solid quarter-sawn white oak, matte plant-based oil finish',
    leadTime: 'In atelier stock · Ships in 7–10 days',
    illustrationType: 'coffee-table',
    finishes: [
      { name: 'Natural Matte Oak', hex: '#CBB190', secondaryHex: '#9E8262' },
      { name: 'Chalked Ash', hex: '#DED6C8', secondaryHex: '#B6AC9C' },
      { name: 'Smoked Walnut', hex: '#6F5845', secondaryHex: '#4A392B' },
    ],
  },
  {
    id: 'prod-4',
    slug: 'minimalist-dining-chair',
    name: 'Minimalist Dining Chair',
    category: 'Dining',
    collectionId: 'dining-living',
    shortDescription: 'Steam-bent backrest and hand-woven natural paper cord seat for lasting posture.',
    fullDescription:
      'Lightweight yet poised around solid timber dining tables, our Minimalist Dining Chair pairs a continuous curved crest rail with 120 meters of tightly tensioned Danish paper cord woven by hand.',
    price: 840,
    dimensions: 'W 54 × D 51 × H 77 cm · Seat H 45 cm',
    materials: 'Steam-bent European ash, waxed natural paper cord',
    leadTime: 'In atelier stock · Ships in 5–7 days',
    illustrationType: 'dining-chair',
    finishes: [
      { name: 'Soap-Treated Ash / Natural Cord', hex: '#D8C7AF', secondaryHex: '#BA9F7B' },
      { name: 'Warm Oak / Sand Cord', hex: '#C5AA88', secondaryHex: '#9C8263' },
      { name: 'Charcoal Stain / Black Cord', hex: '#383631', secondaryHex: '#23221E' },
    ],
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'consultation',
    number: '01',
    title: 'Interior Consultation',
    summary:
      'Personalized design guidance, spatial layout review, and material direction for homeowners seeking clarity before investing.',
    deliverables: [
      '90-minute studio or virtual architectural walk-through',
      'Curated finish, textile, and limewash palette board',
      'Prioritized furniture scale and placement recommendations',
    ],
    timeline: 'Single session + 5-day follow-up dossier',
    iconName: 'compass',
  },
  {
    id: 'complete-design',
    number: '02',
    title: 'Complete Interior Design',
    summary:
      'Full-room and whole-residence design concepts encompassing spatial planning, bespoke millwork, lighting, materials, and styling.',
    deliverables: [
      'Architectural elevation drawings and 3D lighting studies',
      'Custom joinery, stone specification, and fixture sourcing',
      'End-to-end procurement and on-site installation coordination',
    ],
    timeline: '8–16 weeks depending on architectural scope',
    iconName: 'layers',
  },
  {
    id: 'furniture-styling',
    number: '03',
    title: 'Furniture & Styling',
    summary:
      'Carefully curated furniture packages, natural textiles, sculptural ceramics, and finishing touches tailored to completed architecture.',
    deliverables: [
      'Room-by-room furniture curation from Atelier Living & artisans',
      'Custom drapery, rug sizing, and upholstery specification',
      'White-glove placement and final editorial room dressing',
    ],
    timeline: '4–8 weeks from concept sign-off',
    iconName: 'sparkles',
  },
];

export const GALLERY_FRAMES: GalleryFrame[] = [
  {
    id: 'gal-1',
    title: 'Morning Light & Limestone',
    room: 'Foyer Composition',
    caption: 'Vertical white oak paneling paired with a hand-chiseled limestone plinth and raw Belgian linen.',
    image: GENERATED_IMAGES.editorialPhilosophy,
    alt: 'Quiet architectural foyer with carved limestone bench, oak paneling, and sculptural ceramic vase',
    objectPosition: 'center center',
    layoutClass: 'md:col-span-5 md:row-span-2',
    aspectClass: 'aspect-[3/4] md:h-full',
  },
  {
    id: 'gal-2',
    title: 'The Gathering Table',
    room: 'Dining Architecture',
    caption: 'Eight-seat solid white oak dining room anchored by steel-framed garden doors and limewash walls.',
    image: GENERATED_IMAGES.collectionDining,
    alt: 'Minimalist European dining room with solid oak table and woven cord chairs',
    objectPosition: 'center center',
    layoutClass: 'md:col-span-7',
    aspectClass: 'aspect-[16/10]',
  },
  {
    id: 'gal-3',
    title: 'Quiet Sanctuary',
    room: 'Primary Suite',
    caption: 'Soft stone linen upholstery, brushed white oak joinery, and diffused alabaster light.',
    image: GENERATED_IMAGES.collectionBedroom,
    alt: 'Serene neutral bedroom with upholstered linen bed and alabaster lamp',
    objectPosition: 'center center',
    layoutClass: 'md:col-span-4',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'gal-4',
    title: 'Sculpted Joinery Detail',
    room: 'Reading Corner',
    caption: 'Oatmeal linen seating paired with a turned solid oak drum and honed travertine side table.',
    image: GENERATED_IMAGES.collectionLiving,
    alt: 'Close view of sculpted oak lounge chair and travertine pedestal table',
    objectPosition: 'center 60%',
    layoutClass: 'md:col-span-3',
    aspectClass: 'aspect-[4/3]',
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'test-1',
    quote:
      'Every detail feels intentional. Our home finally reflects the calm, warmth, and quiet elegance we had hoped to live with every day.',
    author: 'Claire M.',
    location: 'Copenhagen',
    projectType: 'Complete Residence Design',
    rating: 5,
  },
  {
    id: 'test-2',
    quote:
      'Atelier Living transformed an echoing open-plan loft into balanced, tactile rooms. The oak joinery and linen upholstery feel effortless.',
    author: 'Henrik & Sofia',
    location: 'Zurich',
    projectType: 'Living & Dining Curation',
    rating: 5,
  },
  {
    id: 'test-3',
    quote:
      'From the initial material board to placing the final ceramic vessels, the studio brought remarkable restraint and clarity to every decision.',
    author: 'Nadia K.',
    location: 'Melbourne',
    projectType: 'Interior Consultation & Styling',
    rating: 5,
  },
];

export const JOURNAL_ARTICLES: JournalArticle[] = [
  {
    id: 'art-1',
    plateNumber: 'Plate I',
    category: 'Materials',
    readTime: '4 min read',
    date: 'Autumn Issue',
    title: 'The Beauty of Natural Materials.',
    excerpt:
      'Why unfinished oak, honed travertine, and mineral limewash age with quiet grace and bring warmth to contemporary architecture.',
    body: [
      'A room feels truly welcoming when its surfaces invite touch. Unlike synthetic coatings that seal away texture, natural materials—quarter-sawn white oak, porous travertine, and mineral limewash—absorb and diffuse daylight softly across the hours.',
      'In our studio, every material palette begins with three tactile anchors: one warm timber, one matte stone, and one unbleached textile. Keeping this trio disciplined prevents visual fatigue while allowing subtle grain and mineral variations to carry the space.',
      'Over years of everyday use, oiled wood deepens in tone and stone develops a gentle patina. Rather than striving for a sterile showroom finish, embracing honest materials lets a home mature alongside the people living inside it.',
    ],
    platePalette: { bg: '#EEEAE2', accent: '#B5A797', ink: '#292824' },
    plateType: 'materials',
  },
  {
    id: 'art-2',
    plateNumber: 'Plate II',
    category: 'Architecture',
    readTime: '5 min read',
    date: 'Autumn Issue',
    title: 'Creating Calm Through Minimalist Design.',
    excerpt:
      'How generous negative space, disciplined sightlines, and low-profile proportions quiet visual noise without feeling austere.',
    body: [
      'Minimalism is frequently misunderstood as emptiness. True architectural calm comes not from removing comfort, but from editing away everything that competes for attention.',
      'When furniture silhouettes sit low and sightlines toward windows remain unobstructed, rooms feel larger and daylight travels deeper into the floorplan. We leave at least thirty percent of every wall plane unencumbered so shadows and plaster textures can breathe.',
      'Warmth is introduced through softness of weave and curve: rounded oak armrests, bouclé upholstery, and hand-loomed wool underfoot ensure quiet rooms always feel restorative rather than cold.',
    ],
    platePalette: { bg: '#E6DFD3', accent: '#777968', ink: '#292824' },
    plateType: 'minimalism',
  },
  {
    id: 'art-3',
    plateNumber: 'Plate III',
    category: 'Styling Guide',
    readTime: '6 min read',
    date: 'Winter Monograph',
    title: 'A Guide to Timeless Interior Styling.',
    excerpt:
      'Composing balanced vignettes using sculptural ceramics, layered linen, and deliberate restraint across shelves and tables.',
    body: [
      'The final layer of an interior should feel collected over time rather than installed in an afternoon. Instead of filling every shelf with small ornaments, gather fewer pieces of greater scale and varied silhouette.',
      'Try pairing a tall stoneware vessel holding seasonal olive branches with two stacked architectural monographs and a shallow carved wood bowl. Varying height, matte finish, and organic curvature creates natural poise.',
      'Before adding anything new to a table or mantel, step back across the room and observe how daylight lands on the composition. Often, removing one piece reveals the harmony of the remaining two.',
    ],
    platePalette: { bg: '#D9CBB9', accent: '#292824', ink: '#1D1D1B' },
    plateType: 'styling',
  },
];
