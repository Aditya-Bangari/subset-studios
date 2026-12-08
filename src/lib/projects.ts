export type ProjectTypology = 'Hospitality' | 'Residence' | 'Retail' | 'Workspace';

export type Project = {
  slug: string;
  number: string; // e.g. "001"
  name: string;
  subtitle: string; // italic descriptor
  typology: ProjectTypology;
  location: string;
  year: number;
  area?: string;
  status?: string;
  folio: number; // page number in the monograph
  cover: string; // hero image url
  gallery?: { src: string; caption?: string; plate?: string }[];
  intro?: string;
  body?: string[];
  pullQuote?: string;
};

// Note: Replace placeholder images with real project photos from Subset Studios
export const PROJECTS: Project[] = [
  {
    slug: 'akus-burgers-hq27',
    number: '001',
    name: "Aku's Burgers, HQ27",
    subtitle: 'A flagship in Gurugram',
    typology: 'Hospitality',
    location: 'Gurugram',
    year: 2025,
    area: '— sq.ft.', // TODO: confirm
    status: 'Completed',
    folio: 12,
    // TODO: Jagdish to replace these 6 placeholder URLs with the HQ27 photoshoot images
    // (Image 18 → cover/hero, then Image 7, 12, 20, 1, 13 per the photo brief)
    cover: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1600&auto=format&q=80',
    intro:
      "A burger joint that wasn't supposed to look like one. Two oversized Saturn pendants, a yellow ceiling that doesn't apologise for itself, and a concrete seating block doing most of the structural talking.",
    body: [
      "The brief was almost too simple: a burger joint that didn't look like a burger joint. We took it literally.",
      "We started with the ceiling. A continuous yellow plane overhead, with two oversized Saturn pendants placed far enough apart to feel like punctuation, not decoration. Yellow is a hard colour to commit to. We committed.",
      "Then the walls — sharp graphic posters, concrete seating that has the weight of street furniture. The staircase sits diagonally to the room, softened by an origami sconce and a geometric pendant. Both catch light differently through the day.",
      "We kept the palette narrow on purpose. Concrete, painted steel, the one yellow. The rest is proportion. A wall sconce framed by a square cutout, hung at the height a person actually looks. The kind of thing we sweat over for a week that maybe one in ten people will notice consciously. The other nine will feel it anyway.",
    ],
    pullQuote:
      "A room you remember by its colour first. Its details second.",
    gallery: [
      {
        src: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1600&auto=format&q=80',
        plate: 'Plate I',
        caption:
          'Wide dining room — two Saturn pendants, full yellow ceiling. (Replace with Image 18 from the HQ27 shoot.)',
      },
      {
        src: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=1400&auto=format&q=80',
        plate: 'Plate II',
        caption: 'Full interior establishing shot — scale and spatial concept. (Replace with Image 7.)',
      },
      {
        src: 'https://images.unsplash.com/photo-1554995207-c18c203602cb?w=1400&auto=format&q=80',
        plate: 'Plate III',
        caption: 'Poster wall with concrete seating — strong daytime mood. (Replace with Image 12.)',
      },
      {
        src: 'https://images.unsplash.com/photo-1631679706909-1844bbd07221?w=1400&auto=format&q=80',
        plate: 'Plate IV',
        caption:
          'Diagonal staircase with geometric pendant and origami sconce. (Replace with Image 20.)',
      },
      {
        src: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1400&auto=format&q=80',
        plate: 'Plate V',
        caption: 'Saturn pendant detail — ceiling, warm gold tones. (Replace with Image 1.)',
      },
      {
        src: 'https://images.unsplash.com/photo-1559925393-8be0ec4767c8?w=1400&auto=format&q=80',
        plate: 'Plate VI',
        caption:
          'Square aperture framing wall sconce — craft and intention. (Replace with Image 13.)',
      },
    ],
  },
  {
    slug: 'office-in-between',
    number: '002',
    name: 'Office In:Between',
    subtitle: 'A coworking spectacle',
    typology: 'Workspace',
    location: 'New Delhi',
    year: 2024,
    area: '6,400 sq.ft.',
    status: 'Completed',
    folio: 18,
    cover: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=1600&auto=format&q=80',
    intro:
      "A coworking floor that sits somewhere between an office and a lounge. Set in an old commercial block in central Delhi, with all the bones that come with that.",
    body: [
      "The brief was simple. A coworking floor that didn't feel like a coworking floor. Easier said than done.",
      "We started by deleting the obvious. Open ceilings. Glass meeting rooms. Beige carpet. In their place we wanted surfaces with memory — aged brass, raw plaster, brushed stone, oiled timber. Materials that look better after five years than two.",
      "Light came next. Not a flat field of LEDs but a few layers: low pendants over each desk cluster, wash-light on the back walls, a single big skylight cut into the slab. The skylight is what makes a Tuesday afternoon feel like a Sunday morning.",
      "The plan resists the typical coworking grid. Instead of one open hall, a series of rooms within rooms, each with a slightly different ceiling height and palette. People migrate through the day. Quiet alcove in the morning, library by lunch, loud kitchen-side bar in the late afternoon. Most of the furniture came from within India — cane chairs from Tamil Nadu, marble side tables from Makrana, brass lamps from old workshops in Moradabad. The room reads as Indian without being a theme about it.",
    ],
    pullQuote:
      "The best workspaces don't look like workspaces. They look like rooms you happen to work in.",
    gallery: [
      {
        src: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=1600&auto=format&q=80',
        plate: 'Plate I',
        caption:
          'The main hall looking south at dusk — the timber ceiling is reclaimed sal, the floor a poured terrazzo tinted with iron oxide.',
      },
      {
        src: 'https://images.unsplash.com/photo-1564540583246-934409427776?w=1400&auto=format&q=80',
        plate: 'Plate II',
        caption: 'The reading nook off the north corridor — sal wood panelling, hand-blown glass pendant.',
      },
      {
        src: 'https://images.unsplash.com/photo-1568992687947-868a62a9f521?w=900&auto=format&q=80',
        plate: 'Plate III',
        caption: 'Material study — aged brass against raw lime plaster, late afternoon.',
      },
    ],
  },
  {
    slug: 'aggarwal-residence',
    number: '003',
    name: 'Aggarwal Residence',
    subtitle: 'A Japandi abode',
    typology: 'Residence',
    location: 'New Delhi',
    year: 2024,
    folio: 28,
    cover: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=1400&auto=format&q=80',
  },
  {
    slug: 'pune-residence',
    number: '004',
    name: 'Pune Residence',
    subtitle: 'A quintessential Indian home',
    typology: 'Residence',
    location: 'Pune',
    year: 2024,
    folio: 36,
    cover: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=1400&auto=format&q=80',
  },
  {
    slug: 'qbf',
    number: '005',
    name: 'QBF',
    subtitle: 'A sensory journey in Hauz Khas',
    typology: 'Hospitality',
    location: 'New Delhi',
    year: 2024,
    folio: 44,
    cover: 'https://images.unsplash.com/photo-1559329007-40df8a9345d8?w=1400&auto=format&q=80',
  },
  {
    slug: 'turger-burger',
    number: '006',
    name: 'Turger Burger',
    subtitle: 'A green sanctuary',
    typology: 'Hospitality',
    location: 'Chandigarh',
    year: 2024,
    folio: 52,
    cover: 'https://images.unsplash.com/photo-1554995207-c18c203602cb?w=1400&auto=format&q=80',
  },
  {
    slug: 'kohler-kiosk',
    number: '007',
    name: 'Kohler Kiosk',
    subtitle: 'An experiential plateau',
    typology: 'Retail',
    location: 'New Delhi',
    year: 2023,
    folio: 60,
    cover: 'https://images.unsplash.com/photo-1631679706909-1844bbd07221?w=1400&auto=format&q=80',
  },
  {
    slug: 'akus-burger-co',
    number: '008',
    name: "Aku's Burger Co.",
    subtitle: 'Bold flavor & design',
    typology: 'Hospitality',
    location: 'New Delhi',
    year: 2023,
    folio: 66,
    cover: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1400&auto=format&q=80',
  },
  {
    slug: 'cdc',
    number: '009',
    name: 'CDC',
    subtitle: 'Fashion, sneakers & style',
    typology: 'Retail',
    location: 'New Delhi',
    year: 2022,
    folio: 74,
    cover: 'https://images.unsplash.com/photo-1567401893414-76b7b1e5a7a5?w=1400&auto=format&q=80',
  },
  {
    slug: 'elgin-cafe',
    number: '010',
    name: 'Elgin Cafe',
    subtitle: 'Daytime meets nightlife',
    typology: 'Hospitality',
    location: 'New Delhi',
    year: 2020,
    folio: 82,
    cover: 'https://images.unsplash.com/photo-1559925393-8be0ec4767c8?w=1400&auto=format&q=80',
  },
  {
    slug: 'lair',
    number: '011',
    name: 'LAIR',
    subtitle: 'Speakeasy, oriental twist',
    typology: 'Hospitality',
    location: 'New Delhi',
    year: 2020,
    folio: 90,
    cover: 'https://images.unsplash.com/photo-1572116469696-31de0f17cc34?w=1400&auto=format&q=80',
  },
  {
    slug: 'together-at-12th',
    number: '012',
    name: 'Together at 12th',
    subtitle: 'Redefining elegance',
    typology: 'Residence',
    location: 'New Delhi',
    year: 2019,
    folio: 98,
    cover: 'https://images.unsplash.com/photo-1600210492493-0946911123ea?w=1400&auto=format&q=80',
  },
];

export const getProject = (slug: string) => PROJECTS.find((p) => p.slug === slug);
