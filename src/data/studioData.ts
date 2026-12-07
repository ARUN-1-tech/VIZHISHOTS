export interface PhotoItem {
  id: string;
  src: string;
  alt: string;
  title: string;
  location: string;
  aspect: "portrait" | "landscape" | "square";
}

export interface PortfolioAlbum {
  id: string;
  slug: string;
  title: string;
  category: string;
  subtitle: string;
  coverImage: string;
  photoCount: number;
  photos: PhotoItem[];
}

export interface ServiceItem {
  id: string;
  title: string;
  tagline: string;
  description: string;
  image: string;
  categoryKey: string;
}

export type FilmCategory = "Feature Films" | "Teaser Reels" | "Ceremony Stories";

export interface FilmItem {
  id: string;
  title: string;
  couple: string;
  category: FilmCategory;
  location: string;
  duration: string;
  videoUrl: string;
  posterUrl: string;
  synopsis: string;
}

export interface TestimonialItem {
  id: string;
  name: string;
  event: string;
  rating: number;
  avatar: string;
  quote: string;
  isDemo: true;
}

export interface PackageItem {
  id: string;
  name: string;
  subtitle: string;
  samplePrice: string;
  highlighted?: boolean;
  inclusions: string[];
  services: string[];
}

export const STUDIO_INFO = {
  brandName: "VIZHISHOTS",
  brandSubtitle: "Photography",
  tagline: "Timeless stories framed in emerald light & quiet emotion.",
  demoNotice:
    "Demonstration Mode: Sample photography, videos, reviews, and studio details are placeholders until final assets are provided.",
  contact: {
    email: "studio@vizhishots-demo.example",
    phone: "+91 00000 00000 (Demo)",
    whatsappNumber: "910000000000",
    whatsappDisplay: "+91 00000 00000 (Demo WhatsApp)",
    address: "Studio 14, Emerald Arcade, Demo City (Sample Address)",
    hours: "Tue – Sun · 10:00 AM – 7:30 PM",
  },
  socials: [
    { label: "Instagram", href: "#contact", handle: "@vizhishots.demo" },
    { label: "YouTube", href: "#films", handle: "Vizhishots Films" },
    { label: "Pinterest", href: "#portfolio", handle: "Vizhishots Curations" },
  ],
};

export const HERO_MEDIA = {
  videoUrl: "https://assets.mixkit.co/videos/5218/5218-1080.mp4",
  posterUrl:
    "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1600&q=80",
  floatingPhotos: [
    {
      id: "hero-1",
      src: "https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=700&q=80",
      alt: "Bride and groom walking together at golden hour",
      label: "Wedding Stills",
      depth: 1.15,
    },
    {
      id: "hero-2",
      src: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=700&q=80",
      alt: "Candid wedding celebration moment",
      label: "Candid Stories",
      depth: 0.85,
    },
    {
      id: "hero-3",
      src: "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=700&q=80",
      alt: "Romantic couple portrait outdoors",
      label: "Pre-Wedding",
      depth: 1.3,
    },
    {
      id: "hero-4",
      src: "https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&w=700&q=80",
      alt: "Intimate bridal portrait",
      label: "Bridal Portraits",
      depth: 0.95,
    },
    {
      id: "hero-5",
      src: "https://images.unsplash.com/photo-1537633552985-df8429e8048b?auto=format&fit=crop&w=700&q=80",
      alt: "Couple holding hands during ceremony",
      label: "Ceremony",
      depth: 1.1,
    },
  ],
};

export const ABOUT_DATA = {
  eyebrow: "The Studio · Demo Story",
  heading: "Crafting Visual Heirlooms",
  leadPhotographer: "Aarav Menon (Demo Profile)",
  role: "Founder & Principal Photographer",
  storyParagraphs: [
    "VIZHISHOTS PHOTOGRAPHY was born from a simple conviction: the most unforgettable photographs are never forced—they unfold in the quiet breath between laughter, glances, and sacred rituals.",
    "Blending editorial composition with documentary sensitivity, our studio crafts intimate wedding chronicles, soulful couple portraits, and cinema-grade films designed to age like fine art. (Placeholder studio narrative for demonstration.)",
  ],
  primaryImage:
    "https://images.unsplash.com/photo-1554048612-b6a482bc67e5?auto=format&fit=crop&w=1000&q=80",
  secondaryImage:
    "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=900&q=80",
  highlights: [
    { value: "250+", label: "Sample Weddings Covered" },
    { value: "8+ Yrs", label: "Demo Studio Legacy" },
    { value: "14", label: "Sample Destination Cities" },
    { value: "4K", label: "Cinema Film Delivery" },
  ],
};

export const SERVICES: ServiceItem[] = [
  {
    id: "svc-wedding",
    title: "Wedding Photography",
    tagline: "Editorial & Documentary",
    description:
      "Full-day coverage capturing sacred rituals, fleeting glances, and architectural grandeur with a calm, unobtrusive presence.",
    image:
      "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=900&q=80",
    categoryKey: "Wedding Photography",
  },
  {
    id: "svc-prewedding",
    title: "Pre-Wedding Stories",
    tagline: "Destination & Conceptual",
    description:
      "Tailored editorial couple sessions in scenic landscapes, heritage spaces, or minimalist studios before the big day.",
    image:
      "https://images.unsplash.com/photo-1529636798458-92182e662485?auto=format&fit=crop&w=900&q=80",
    categoryKey: "Pre-Wedding",
  },
  {
    id: "svc-candid",
    title: "Candid & Films",
    tagline: "Unscripted Emotion",
    description:
      "Raw, honest storytelling paired with atmospheric 4K wedding films scored to preserve the rhythm of your celebration.",
    image:
      "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=900&q=80",
    categoryKey: "Candid & Films",
  },
  {
    id: "svc-traditional",
    title: "Traditional Ceremonies",
    tagline: "Cultural Heritage",
    description:
      "Respectful, detail-rich documentation of customs, attire, family blessings, and timeless heirloom portraits.",
    image:
      "https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=900&q=80",
    categoryKey: "Traditional Wedding",
  },
  {
    id: "svc-events",
    title: "Events & Celebrations",
    tagline: "Milestones & Galas",
    description:
      "Engagements, receptions, milestone anniversaries, and intimate private gatherings captured with crisp editorial polish.",
    image:
      "https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=900&q=80",
    categoryKey: "Events",
  },
  {
    id: "svc-maternity",
    title: "Maternity, Baby & Studio",
    tagline: "Intimate Portraits",
    description:
      "Gentle, light-sculpted maternity, newborn, and fine-art studio portraits celebrating life's earliest chapters.",
    image:
      "https://images.unsplash.com/photo-1494564930640-264a970b5241?auto=format&fit=crop&w=900&q=80",
    categoryKey: "Maternity & Baby",
  },
];

export const PORTFOLIO_ALBUMS: PortfolioAlbum[] = [
  {
    id: "alb-wedding",
    slug: "weddings",
    title: "Weddings",
    category: "Wedding Photography",
    subtitle: "Vows, rituals, and timeless celebrations",
    coverImage:
      "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1000&q=80",
    photoCount: 6,
    photos: [
      {
        id: "w-1",
        src: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=80",
        alt: "Wedding couple in soft evening light",
        title: "Golden Hour Vows",
        location: "Sample Venue · Udaipur",
        aspect: "landscape",
      },
      {
        id: "w-2",
        src: "https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&w=1000&q=80",
        alt: "Bridal portrait in natural light",
        title: "Quiet Grace",
        location: "Sample Estate · Kochi",
        aspect: "portrait",
      },
      {
        id: "w-3",
        src: "https://images.unsplash.com/photo-1537633552985-df8429e8048b?auto=format&fit=crop&w=1200&q=80",
        alt: "Couple holding hands after ceremony",
        title: "First Walk Together",
        location: "Sample Courtyard · Jaipur",
        aspect: "square",
      },
      {
        id: "w-4",
        src: "https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?auto=format&fit=crop&w=1200&q=80",
        alt: "Bride and groom outdoor portrait",
        title: "Emerald Lawn",
        location: "Sample Gardens · Coorg",
        aspect: "landscape",
      },
      {
        id: "w-5",
        src: "https://images.unsplash.com/photo-1591604466107-ec97de577aff?auto=format&fit=crop&w=1000&q=80",
        alt: "Wedding veil detail portrait",
        title: "Veil & Silhouette",
        location: "Sample Pavilion · Chennai",
        aspect: "portrait",
      },
      {
        id: "w-6",
        src: "https://images.unsplash.com/photo-1532712938310-34cb3982ef74?auto=format&fit=crop&w=1200&q=80",
        alt: "Romantic wedding embrace",
        title: "After the Rain",
        location: "Sample Hills · Munnar",
        aspect: "landscape",
      },
    ],
  },
  {
    id: "alb-prewedding",
    slug: "pre-wedding",
    title: "Pre-Wedding",
    category: "Couple Portraits",
    subtitle: "Intimate journeys before the aisle",
    coverImage:
      "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=1000&q=80",
    photoCount: 5,
    photos: [
      {
        id: "pw-1",
        src: "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=1200&q=80",
        alt: "Couple walking in warm sunlight",
        title: "Dusk Horizon",
        location: "Sample Coast · Goa",
        aspect: "portrait",
      },
      {
        id: "pw-2",
        src: "https://images.unsplash.com/photo-1529636798458-92182e662485?auto=format&fit=crop&w=1200&q=80",
        alt: "Couple laughing outdoors",
        title: "Unscripted Laughter",
        location: "Sample Meadow · Ooty",
        aspect: "landscape",
      },
      {
        id: "pw-3",
        src: "https://images.unsplash.com/photo-1518049362265-d5b2a6467637?auto=format&fit=crop&w=1200&q=80",
        alt: "Couple close-up portrait",
        title: "Stillness",
        location: "Sample Heritage Fort",
        aspect: "square",
      },
      {
        id: "pw-4",
        src: "https://images.unsplash.com/photo-1544078751-58fee2d8a03b?auto=format&fit=crop&w=1200&q=80",
        alt: "Couple silhouette at sunset",
        title: "Horizon Line",
        location: "Sample Lakefront",
        aspect: "landscape",
      },
      {
        id: "pw-5",
        src: "https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?auto=format&fit=crop&w=1200&q=80",
        alt: "Engagement rings and hands",
        title: "The Promise",
        location: "Studio Session",
        aspect: "portrait",
      },
    ],
  },
  {
    id: "alb-candid",
    slug: "candid-traditional",
    title: "Candid & Heritage",
    category: "Traditional & Candid",
    subtitle: "Raw emotion and sacred traditions",
    coverImage:
      "https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=1000&q=80",
    photoCount: 5,
    photos: [
      {
        id: "ch-1",
        src: "https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=1200&q=80",
        alt: "Couple in festive wedding celebration",
        title: "Sacred Steps",
        location: "Sample Mandapam",
        aspect: "landscape",
      },
      {
        id: "ch-2",
        src: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1200&q=80",
        alt: "Joyful guests celebrating",
        title: "Confetti & Cheer",
        location: "Sample Courtyard",
        aspect: "portrait",
      },
      {
        id: "ch-3",
        src: "https://images.unsplash.com/photo-1606800052052-a08af7148866?auto=format&fit=crop&w=1200&q=80",
        alt: "Ceremony exchange moment",
        title: "Sacred Exchange",
        location: "Sample Temple Hall",
        aspect: "square",
      },
      {
        id: "ch-4",
        src: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1200&q=80",
        alt: "Floral decor and reception table",
        title: "Evening Glow",
        location: "Sample Banquet",
        aspect: "landscape",
      },
      {
        id: "ch-5",
        src: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1200&q=80",
        alt: "Evening celebration lights",
        title: "Sangeet Lights",
        location: "Sample Amphitheatre",
        aspect: "portrait",
      },
    ],
  },
  {
    id: "alb-maternity",
    slug: "maternity-baby",
    title: "Maternity & Baby",
    category: "Family & Newborn",
    subtitle: "Gentle beginnings in soft natural light",
    coverImage:
      "https://images.unsplash.com/photo-1494564930640-264a970b5241?auto=format&fit=crop&w=1000&q=80",
    photoCount: 4,
    photos: [
      {
        id: "mb-1",
        src: "https://images.unsplash.com/photo-1494564930640-264a970b5241?auto=format&fit=crop&w=1200&q=80",
        alt: "Maternity portrait in soft window light",
        title: "Quiet Anticipation",
        location: "Sample Daylight Studio",
        aspect: "portrait",
      },
      {
        id: "mb-2",
        src: "https://images.unsplash.com/photo-1519689680058-324335c77eba?auto=format&fit=crop&w=1200&q=80",
        alt: "Newborn baby sleeping peacefully",
        title: "First Slumber",
        location: "Home Session",
        aspect: "landscape",
      },
      {
        id: "mb-3",
        src: "https://images.unsplash.com/photo-1555252333-9f8e92e65df9?auto=format&fit=crop&w=1200&q=80",
        alt: "Baby portrait with warm tones",
        title: "Little Wonder",
        location: "Sample Studio",
        aspect: "square",
      },
      {
        id: "mb-4",
        src: "https://images.unsplash.com/photo-1511895426328-dc8714191300?auto=format&fit=crop&w=1200&q=80",
        alt: "Family walking together",
        title: "Together Always",
        location: "Sample Park",
        aspect: "landscape",
      },
    ],
  },
  {
    id: "alb-portraits",
    slug: "studio-portraits",
    title: "Studio Portraits",
    category: "Editorial & Fine Art",
    subtitle: "Sculpted light and timeless character",
    coverImage:
      "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&w=1000&q=80",
    photoCount: 4,
    photos: [
      {
        id: "sp-1",
        src: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&w=1200&q=80",
        alt: "Editorial studio portrait",
        title: "Chiaroscuro",
        location: "Vizhishots Studio",
        aspect: "portrait",
      },
      {
        id: "sp-2",
        src: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1200&q=80",
        alt: "Close-up expressive portrait",
        title: "Soft Gaze",
        location: "Vizhishots Studio",
        aspect: "portrait",
      },
      {
        id: "sp-3",
        src: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=1200&q=80",
        alt: "Men's editorial portrait",
        title: "Character Study",
        location: "Vizhishots Studio",
        aspect: "square",
      },
      {
        id: "sp-4",
        src: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=1200&q=80",
        alt: "Natural light portrait",
        title: "Warmth",
        location: "Outdoor Daylight",
        aspect: "portrait",
      },
    ],
  },
  {
    id: "alb-events",
    slug: "events-galas",
    title: "Events & Galas",
    category: "Celebrations",
    subtitle: "Receptions, sangeets, and private soirees",
    coverImage:
      "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1000&q=80",
    photoCount: 4,
    photos: [
      {
        id: "ev-1",
        src: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1200&q=80",
        alt: "Evening event lighting",
        title: "Midnight Reception",
        location: "Sample Ballroom",
        aspect: "landscape",
      },
      {
        id: "ev-2",
        src: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1200&q=80",
        alt: "Candlelit event table",
        title: "Table Details",
        location: "Sample Conservatory",
        aspect: "square",
      },
      {
        id: "ev-3",
        src: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1200&q=80",
        alt: "Celebration toast",
        title: "The Toast",
        location: "Sample Terrace",
        aspect: "portrait",
      },
      {
        id: "ev-4",
        src: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=1200&q=80",
        alt: "Behind the lens at an event",
        title: "Behind the Frame",
        location: "Sample Venue",
        aspect: "landscape",
      },
    ],
  },
];

export const FILMS_DATA: { featured: FilmItem; reels: FilmItem[] } = {
  featured: {
    id: "film-featured",
    title: "Whispers of Forever",
    couple: "Ananya & Vikram (Sample Film)",
    category: "Feature Films",
    location: "Sample Heritage Palace · 4K Cinema",
    duration: "03:45",
    videoUrl: "https://assets.mixkit.co/videos/40601/40601-1080.mp4",
    posterUrl:
      "https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=1600&q=80",
    synopsis:
      "A cinematic sample wedding film blending ambient vows, natural soundscapes, and slow-motion twilight portraits.",
  },
  reels: [
    {
      id: "film-reel-1",
      title: "Golden Hour Vows",
      couple: "Meera & Arjun (Sample Reel)",
      category: "Teaser Reels",
      location: "Sample Coastal Resort",
      duration: "02:18",
      videoUrl: "https://assets.mixkit.co/videos/5224/5224-1080.mp4",
      posterUrl:
        "https://images.unsplash.com/photo-1532712938310-34cb3982ef74?auto=format&fit=crop&w=1000&q=80",
      synopsis: "Intimate seaside vows captured at dusk in warm ambient light.",
    },
    {
      id: "film-reel-2",
      title: "The First Dance",
      couple: "Diya & Rohan (Sample Reel)",
      category: "Teaser Reels",
      location: "Sample Glasshouse",
      duration: "01:52",
      videoUrl: "https://assets.mixkit.co/videos/5223/5223-1080.mp4",
      posterUrl:
        "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1000&q=80",
      synopsis: "Warm evening celebration under fairy lights and soft haze.",
    },
    {
      id: "film-reel-3",
      title: "Sacred Promises",
      couple: "Kavya & Siddharth (Sample Film)",
      category: "Ceremony Stories",
      location: "Sample Temple Courtyard",
      duration: "04:10",
      videoUrl: "https://assets.mixkit.co/videos/5218/5218-1080.mp4",
      posterUrl:
        "https://images.unsplash.com/photo-1606800052052-a08af7148866?auto=format&fit=crop&w=1000&q=80",
      synopsis: "Traditional morning rituals and family blessings in 4K detail.",
    },
    {
      id: "film-reel-4",
      title: "Emerald Courtyard",
      couple: "Nisha & Dev (Sample Feature)",
      category: "Feature Films",
      location: "Sample Botanical Estate",
      duration: "05:05",
      videoUrl: "https://assets.mixkit.co/videos/40601/40601-1080.mp4",
      posterUrl:
        "https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?auto=format&fit=crop&w=1000&q=80",
      synopsis: "Editorial portrait film set amidst lush emerald gardens.",
    },
    {
      id: "film-reel-5",
      title: "Midnight Reception",
      couple: "Tara & Kabir (Sample Cut)",
      category: "Ceremony Stories",
      location: "Sample Grand Ballroom",
      duration: "03:12",
      videoUrl: "https://assets.mixkit.co/videos/5224/5224-1080.mp4",
      posterUrl:
        "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1000&q=80",
      synopsis: "Candlelit toasts, laughter, and late-night celebration.",
    },
    {
      id: "film-reel-6",
      title: "Veil & Silhouette",
      couple: "Rhea & Aditya (Sample Reel)",
      category: "Teaser Reels",
      location: "Sample Lakeside Pavilion",
      duration: "01:40",
      videoUrl: "https://assets.mixkit.co/videos/5223/5223-1080.mp4",
      posterUrl:
        "https://images.unsplash.com/photo-1591604466107-ec97de577aff?auto=format&fit=crop&w=1000&q=80",
      synopsis: "Poetic bridal slow-motion study before the aisle walk.",
    },
  ],
};

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: "test-1",
    name: "Nandini & Karthik (Demo)",
    event: "Wedding & Pre-Wedding",
    rating: 5,
    avatar:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80",
    quote:
      "Sample review: Every frame feels like a still from a cinema film. We felt completely at ease throughout our three-day celebration.",
    isDemo: true,
  },
  {
    id: "test-2",
    name: "Rhea & Siddharth (Demo)",
    event: "Candid Wedding",
    rating: 5,
    avatar:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80",
    quote:
      "Sample review: They captured quiet moments with our grandparents that we didn't even realize were happening. Truly priceless.",
    isDemo: true,
  },
  {
    id: "test-3",
    name: "Priya Menon (Demo)",
    event: "Maternity & Newborn",
    rating: 5,
    avatar:
      "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&w=300&q=80",
    quote:
      "Sample review: Calm, patient, and deeply artistic. The natural-light maternity portraits are our most treasured keepsakes.",
    isDemo: true,
  },
  {
    id: "test-4",
    name: "Dev & Tara (Demo)",
    event: "Destination Wedding Film",
    rating: 5,
    avatar:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&q=80",
    quote:
      "Sample review: Our wedding film still gives us goosebumps. The colour grading, pacing, and sound design are extraordinary.",
    isDemo: true,
  },
];

export const PACKAGES: PackageItem[] = [
  {
    id: "pkg-essential",
    name: "Essential Story",
    subtitle: "Intimate Ceremonies · Sample Tier",
    samplePrice: "₹75,000 (Sample)",
    inclusions: [
      "1 Day Coverage (Up to 8 Hours)",
      "1 Lead Candid + 1 Traditional Photographer",
      "350+ Color-Graded High-Res Images",
      "Online Curated Showcase Gallery",
    ],
    services: ["Candid Photography", "Traditional Photography"],
  },
  {
    id: "pkg-signature",
    name: "Signature Wedding",
    subtitle: "Most Popular · Sample Tier",
    samplePrice: "₹1,45,000 (Sample)",
    highlighted: true,
    inclusions: [
      "2 Days Coverage (Haldi, Sangeet & Wedding)",
      "2 Candid + 1 Traditional + 1 Cinematographer",
      "700+ Hand-Retouched Photographs",
      "4–5 Min Cinematic Highlight Film (4K)",
      "1 Handcrafted Fine-Art Photobook",
    ],
    services: [
      "Candid Photography",
      "Traditional Photography",
      "Cinematic Wedding Film",
      "Fine-Art Album",
    ],
  },
  {
    id: "pkg-royal",
    name: "Royal Cinema & Stills",
    subtitle: "Complete Multi-Day · Sample Tier",
    samplePrice: "₹2,35,000 (Sample)",
    inclusions: [
      "3 Days Full Celebration + Pre-Wedding Session",
      "Full Editorial Photo & 4K Cinema Crew",
      "1,200+ Signature Edited Photographs",
      "Full Documentary + 6-Min Teaser Film",
      "2 Heirloom Linen Photobooks + Drone Coverage",
    ],
    services: [
      "Pre-Wedding Session",
      "Candid & Traditional Crew",
      "4K Cinema & Drone",
      "Heirloom Photobooks",
    ],
  },
];

export const EVENT_TYPES = [
  "Wedding Celebration",
  "Pre-Wedding Session",
  "Engagement / Reception",
  "Maternity / Newborn",
  "Studio Portrait",
  "Private Event",
];
