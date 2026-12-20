export const img = (id: string, w = 1600) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

export const navLinks = [
  { label: "The Villa", href: "#villa" },
  { label: "Suites", href: "#suites" },
  { label: "Experiences", href: "#experiences" },
  { label: "Gallery", href: "#gallery" },
  { label: "Location", href: "#location" },
];

export const contact = {
  name: "White Bridge Villa and Resort",
  phone: "+94 77 132 8518",
  phoneHref: "tel:+94771328518",
  whatsappNumber: "94771328518", // international format, digits only
  whatsapp: "https://wa.me/94771328518?text=Hello%20White%20Bridge%20Villa%20and%20Resort%2C%20I%27d%20like%20to%20enquire%20about%20a%20stay.",
  email: "kavinfernando82@gmail.com",
  address: "White Bridge House & Resort, Siripathi Road, Kaluwamodara, Sri Lanka",
};

export type Suite = {
  id: string;
  name: string;
  tagline: string;
  description: string;
  image: string;
  gallery: string[];
  size: number;
  guests: number;
  bed: string;
  view: string;
  rate: number;
  highlights: string[];
  amenities: string[];
};

export const suites: Suite[] = [
  {
    id: "ocean-master",
    name: "Ocean View Master Suite",
    tagline: "Facing the Indian Ocean",
    description:
      "Our signature suite looks west across the river mouth to the sea. Floor-to-ceiling glass dissolves into a private terrace where the horizon becomes part of the room, and a sunken stone bath faces west for the evening light.",
    image: img("photo-1631049307264-da0ec9d70304", 1400),
    gallery: [img("photo-1582719508461-905c673771fd", 1200)],
    size: 1350,
    guests: 2,
    bed: "Emperor bed",
    view: "Panoramic ocean",
    rate: 980,
    highlights: ["Private plunge pool", "Stone soaking tub", "Sunset terrace"],
    amenities: ["Private plunge pool", "Stone soaking tub", "Sunset terrace", "Walk-in dressing room", "Nespresso & tea ritual", "Bose sound system", "Rain shower", "Daily turndown"],
  },
  {
    id: "garden-pool",
    name: "Garden Pool Villa",
    tagline: "A hidden world of frangipani and stone",
    description:
      "Enclosed by tropical gardens and a coral-stone wall, this standalone villa unfolds around its own pool. An open-air pavilion invites long afternoons; inside, teak, linen and woven rattan keep everything cool and quiet.",
    image: img("photo-1584132967334-10e028bd69f7", 1400),
    gallery: [img("photo-1618773928121-c32242e63f39", 1200)],
    size: 1800,
    guests: 3,
    bed: "King bed + daybed",
    view: "Tropical garden",
    rate: 1150,
    highlights: ["10m private pool", "Open-air pavilion", "Outdoor shower"],
    amenities: ["10m private pool", "Open-air pavilion", "Outdoor garden shower", "Kitchenette", "Yoga mats & props", "Smart TV", "Wine fridge", "Daily turndown"],
  },
  {
    id: "family-pavilion",
    name: "Family Pavilion",
    tagline: "Space to gather, room to wander",
    description:
      "Two bedroom wings connected by a breezy living pavilion, a dining table for eight and a shallow-entry pool safe for little ones. Designed for families and friends who travel together.",
    image: img("photo-1600596542815-ffad4c1539a9", 1400),
    gallery: [img("photo-1600210492486-724fe5c67fb0", 1200)],
    size: 2900,
    guests: 6,
    bed: "2 King + 2 Twin",
    view: "Garden & ocean",
    rate: 1650,
    highlights: ["Two bedroom wings", "Shallow-entry pool", "Dining for eight"],
    amenities: ["Two bedroom wings", "Shallow-entry pool", "Dining pavilion for eight", "Full kitchen", "Kids' welcome kit", "Games library", "Babysitting on request", "Daily turndown"],
  },
  {
    id: "riverside-residence",
    name: "Riverside Residence",
    tagline: "The whole riverbank, yours alone",
    description:
      "Our most private address: a three-bedroom residence with a 20-metre infinity pool, dedicated butler and chef's kitchen. Ideal for celebrations, retreats or simply disappearing for a while.",
    image: img("photo-1613490493576-7fde63acd811", 1400),
    gallery: [img("photo-1600607687939-ce8a6c25118c", 1200)],
    size: 4200,
    guests: 8,
    bed: "3 King bedrooms",
    view: "River & gardens",
    rate: 2900,
    highlights: ["20m infinity pool", "Dedicated butler", "Chef's kitchen"],
    amenities: ["20m infinity pool", "Dedicated butler", "Chef's kitchen", "Private spa room", "Home cinema", "Gym pavilion", "Airport transfer included", "Daily turndown"],
  },
];

export const amenities = [
  { icon: "Waves", title: "Infinity Pool", text: "A 25-metre edge pool that pours into the ocean horizon." },
  { icon: "ChefHat", title: "Private Chef", text: "Menus composed daily from the coast's fish markets and our garden." },
  { icon: "Flower2", title: "Spa & Wellness", text: "Ayurvedic rituals, sunrise yoga and a quiet stone hammam." },
  { icon: "Wifi", title: "High-Speed Wi-Fi", text: "Seamless fibre throughout, for when the world must wait less." },
  { icon: "Plane", title: "Airport Transfer", text: "Private, chilled-towel arrivals from Bandaranaike International." },
  { icon: "UtensilsCrossed", title: "Outdoor Dining", text: "Candlelit tables on the lawn, by the river or beside your pool." },
] as const;

export const experiences = [
  {
    title: "Sunset Boat Tours",
    text: "Glide down the Bentota River past mangroves and fishing villages as the sky turns amber, champagne in hand.",
    duration: "3 hours",
    image: img("photo-1507525428034-b723cf961d3e", 1200),
  },
  {
    title: "Private Cooking Classes",
    text: "Visit the morning market with our chef, then learn the layered spice pastes at the heart of Sri Lankan rice and curry.",
    duration: "Half day",
    image: img("photo-1556910103-1c02745aae4d", 1200),
  },
  {
    title: "Guided Nature Excursions",
    text: "Explore mangrove islands, cinnamon gardens and hidden temples with a local guide who knows every path by heart.",
    duration: "Full day",
    image: img("photo-1537996194471-e657df975ab4", 1200),
  },
];

export type GalleryCategory = "Interiors" | "Pool & Gardens" | "Dining";
export const galleryCategories: ("All" | GalleryCategory)[] = ["All", "Interiors", "Pool & Gardens", "Dining"];

// Real property photos (public/gallery), in display order.
export const gallery: { src: string; alt: string; category: GalleryCategory; w: number; h: number }[] = [
  { src: "/gallery/pool-towel.jpg", alt: "Poolside lounger with a frangipani blossom", category: "Pool & Gardens", w: 960, h: 1280 },
  { src: "/gallery/bedroom-petal-heart.jpg", alt: "Four-poster bed with a flower-petal welcome", category: "Interiors", w: 1280, h: 960 },
  { src: "/gallery/garden-bar.jpg", alt: "Garden bar framed by orchids", category: "Dining", w: 960, h: 1280 },
  { src: "/gallery/frangipani-bowl.jpg", alt: "Floating frangipani at the entrance drive", category: "Pool & Gardens", w: 960, h: 1280 },
  { src: "/gallery/four-poster-canopy.jpg", alt: "Canopied four-poster bed in soft light", category: "Interiors", w: 960, h: 1280 },
  { src: "/gallery/veranda-orchids.jpg", alt: "Veranda dining beside the garden lawn", category: "Dining", w: 960, h: 1280 },
  { src: "/gallery/garden-arbour.jpg", alt: "Leafy arbour leading to the house", category: "Pool & Gardens", w: 960, h: 1280 },
  { src: "/gallery/four-poster-suite.jpg", alt: "Suite with orange cushions and bougainvillea petals", category: "Interiors", w: 960, h: 1280 },
  { src: "/gallery/lawn-and-bar.jpg", alt: "Lawn and garden bar beneath the palms", category: "Dining", w: 960, h: 1280 },
  { src: "/gallery/courtyard-gazebo.jpg", alt: "Shaded courtyard with garden seating", category: "Pool & Gardens", w: 960, h: 1280 },
  { src: "/gallery/entrance-gate.jpg", alt: "Tree-lined entrance gateway", category: "Pool & Gardens", w: 960, h: 1280 },
];

export const testimonials = [
  {
    quote: "The most restorative week of our lives. Every detail anticipated, nothing ever intrusive. We woke to birdsong over the river and fell asleep to the sea.",
    name: "Eleanor & James W.",
    origin: "London, United Kingdom",
    stay: "Stayed March 2026",
    rating: 5,
  },
  {
    quote: "Our chef cooked the finest meals we had in Sri Lanka, and the sunset from the infinity pool is simply unreal. We have already rebooked.",
    name: "Sofia Martínez",
    origin: "Madrid, Spain",
    stay: "Stayed July 2026",
    rating: 5,
  },
  {
    quote: "We brought three generations for a milestone birthday. The Family Pavilion and the team made it effortless for everyone, from age four to eighty.",
    name: "The Tanaka Family",
    origin: "Kyoto, Japan",
    stay: "Stayed September 2026",
    rating: 5,
  },
  {
    quote: "Quietly extraordinary. It feels like a private home with the hospitality of the world's best hotels.",
    name: "Daniel Okafor",
    origin: "New York, USA",
    stay: "Stayed November 2026",
    rating: 5,
  },
];

export const distances = [
  { place: "Bentota Beach", time: "10 min", mode: "drive" },
  { place: "Brief Garden (Bevis Bawa)", time: "25 min", mode: "drive" },
  { place: "Kosgoda Sea Turtle Hatchery", time: "25 min", mode: "drive" },
  { place: "Colombo city", time: "1 hr 15 min", mode: "drive" },
  { place: "Galle Fort", time: "1 hr 15 min", mode: "drive" },
  { place: "Bandaranaike International Airport (CMB)", time: "2 hr", mode: "drive" },
];
