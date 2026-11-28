export type Room = {
  slug: string;
  name: string;
  tag: string;
  price: number;
  description: string;
  longDescription: string[];
  image: string;
  imageAlt: string;
  capacity: string;
  size: string;
  bed: string;
  view: string;
  amenities: string[];
};

export const rooms: Room[] = [
  {
    slug: "deluxe-garden-suite",
    name: "Deluxe Garden Suite",
    tag: "The quiet essential",
    price: 8500,
    description:
      "A light-filled suite opening onto a private balcony, where frangipani shadows cross the terrace each afternoon.",
    longDescription: [
      "Set within the oldest part of the estate, the Deluxe Garden Suite is our most quietly confident room. Wide timber doors open onto a private balcony framed by heliconia and old frangipani trees, with the garden close enough to touch.",
      "Inside, a king-size bed dressed in hand-finished linen anchors the room, while a deep armchair and writing desk invite slower mornings. The bathroom is finished in local stone, with a rain shower and a window onto green.",
    ],
    image: "/images/room-garden.jpg",
    imageAlt:
      "Deluxe Garden Suite with a king bed, ivory linen, timber panelling, and garden doors",
    capacity: "2 adults + 1 child",
    size: "48 m²",
    bed: "King-size bed",
    view: "Garden view",
    amenities: [
      "Private balcony",
      "Rain shower",
      "Daily breakfast",
      "Nespresso bar",
      "Handmade bath amenities",
      "Evening turndown",
    ],
  },
  {
    slug: "premium-pool-villa",
    name: "Premium Pool Villa",
    tag: "Space to disappear",
    price: 14500,
    description:
      "A walled villa with its own plunge pool, outdoor lounge, and the kind of privacy that makes a week feel like a month.",
    longDescription: [
      "The Premium Pool Villa is a self-contained world: a walled garden, a private plunge pool that catches the late sun, and a shaded outdoor lounge built for long conversations and longer silences.",
      "The interior is generous and calm, with a separate sitting area, a freestanding stone bath, and doors that fold away entirely so the garden becomes part of the room.",
    ],
    image: "/images/room-villa.jpg",
    imageAlt:
      "Premium Pool Villa with a private plunge pool, timber pergola, and cushioned daybeds",
    capacity: "2 adults + 1 child",
    size: "96 m²",
    bed: "King-size bed",
    view: "Private garden",
    amenities: [
      "Private plunge pool",
      "Outdoor lounge",
      "Freestanding bath",
      "Butler on call",
      "Daily breakfast",
      "In-villa dining",
    ],
  },
  {
    slug: "presidential-retreat",
    name: "Presidential Retreat",
    tag: "The whole horizon",
    price: 24000,
    description:
      "Our largest residence, with two bedrooms, a dining pavilion, and a dedicated team quietly attuned to how you like to live.",
    longDescription: [
      "The Presidential Retreat occupies the highest corner of the estate, where the gardens give way to the sea. Two bedrooms, a double-height living room, and a private dining pavilion create a residence rather than a room.",
      "A dedicated butler and private chef are available throughout your stay, and every detail — from the books on the shelf to the tea left steeping — is arranged around your rhythms rather than ours.",
    ],
    image: "/images/room-presidential.jpg",
    imageAlt:
      "Presidential Retreat living room with cream plaster walls, dark timber, and garden windows",
    capacity: "4 adults + 2 children",
    size: "210 m²",
    bed: "Two king bedrooms",
    view: "Sea and garden",
    amenities: [
      "Dedicated butler",
      "Private dining pavilion",
      "Two bedrooms",
      "Private chef on request",
      "Spa treatments in suite",
      "Airport transfers",
    ],
  },
];

export const roomOptions = [
  ...rooms.map((room) => ({ value: room.slug, label: room.name })),
  { value: "undecided", label: "I would like a recommendation" },
] as const;

export type Experience = {
  slug: string;
  title: string;
  eyebrow: string;
  summary: string;
  description: string[];
  image: string;
  imageAlt: string;
  highlights: string[];
};

export const experiences: Experience[] = [
  {
    slug: "wellness-and-spa",
    title: "Wellness & Spa",
    eyebrow: "The Sanctuary",
    summary:
      "Ayurvedic rituals, sound healing, and long, unhurried treatments in rooms that open to the garden.",
    description: [
      "Our spa is built around a simple idea: that restoration cannot be rushed. Treatments begin with a consultation and a cup of herbal tea, then unfold at their own pace in rooms open to the green.",
      "Choose from traditional Ayurvedic therapies, intuitive massage, and sound healing with himalayan bowls, or simply spend an afternoon between the plunge pool, the steam room, and the shade of the old banyan.",
    ],
    image: "/images/exp-spa.jpg",
    imageAlt:
      "Spa treatment room with a linen-dressed bed, timber screens, candles, and garden views",
    highlights: [
      "Daily yoga and pranayama",
      "Ayurvedic consultations",
      "Couples' treatment suites",
    ],
  },
  {
    slug: "fine-dining",
    title: "Fine Dining",
    eyebrow: "Tables & Terraces",
    summary:
      "A seasonal coastal kitchen, a candlelit garden pavilion, and a cellar worth lingering in.",
    description: [
      "The kitchen at AURELIA follows the coast and the season. Fishermen arrive at the gate each morning; the kitchen garden supplies the rest. Menus are written daily, not quarterly.",
      "Dinner is served in the stone pavilion, under the arches, or wherever you would rather be. Breakfast lasts as long as you like, and the cellar keeps a small, careful list of old-world bottles alongside remarkable Indian producers.",
    ],
    image: "/images/exp-dining.jpg",
    imageAlt:
      "Candlelit dining table with crystal glassware and linen under a stone archway at dusk",
    highlights: [
      "Daily changing coastal menus",
      "Private garden dining",
      "Curated wine cellar",
    ],
  },
  {
    slug: "pool-and-slow-mornings",
    title: "Pool & Slow Mornings",
    eyebrow: "The Long Morning",
    summary:
      "An infinity pool that meets the horizon, shaded daybeds, and nothing in particular to do.",
    description: [
      "The main pool is thirty metres of still water set against the treeline, warm from the sun by mid-morning and lantern-lit after dark. Attendants appear when needed and disappear when not.",
      "For those who prefer the sea, a short path leads to a quiet stretch of coast. Picnic hampers, cold towels, and a shaded cabana can be arranged for the day.",
    ],
    image: "/images/hero.jpg",
    imageAlt:
      "Infinity pool reflecting a golden sky between palm trees and resort villas",
    highlights: [
      "30-metre infinity pool",
      "Private cabanas",
      "Beach picnic hampers",
    ],
  },
  {
    slug: "nature-experiences",
    title: "Nature Experiences",
    eyebrow: "Into the Green",
    summary:
      "Guided forest walks, birdwatching at first light, and the quiet drama of the Konkan coast.",
    description: [
      "The estate sits between the hills and the sea, and the land around it is alive with birdsong. Our naturalists lead small groups at first light, when the forest is at its most generous.",
      "Further afield, discover laterite forts, fishing villages, and mango orchards that have been in the same families for generations. Every outing is private and paced to you.",
    ],
    image: "/images/exp-nature.jpg",
    imageAlt:
      "Timber boardwalk through misty rainforest leading toward a secluded waterfall",
    highlights: [
      "Dawn birdwatching walks",
      "Guided forest trails",
      "Coastal village excursions",
    ],
  },
  {
    slug: "romance-and-renewal",
    title: "Romance & Renewal",
    eyebrow: "Just the Two of You",
    summary:
      "Sunrise breakfasts, private dinners on the water, and rituals designed for two.",
    description: [
      "Some places make it easy to pay attention to each other. AURELIA is one of them. We keep the gestures simple and the setting extraordinary: a table set at the edge of the garden, a boat at dusk, breakfast brought to the villa without a word.",
      "Our romance programme can include couples' spa rituals, a private coastal dinner, and a photographer for the moments you would like to keep.",
    ],
    image: "/images/gallery-breakfast.jpg",
    imageAlt:
      "Breakfast for two on a shaded terrace with tropical fruit, coffee, and garden views",
    highlights: [
      "Private coastal dinners",
      "Couples' spa rituals",
      "Sunrise breakfast in villa",
    ],
  },
  {
    slug: "private-celebrations",
    title: "Private Celebrations",
    eyebrow: "Occasions, Unhurried",
    summary:
      "Intimate weddings, milestone birthdays, and gatherings held with warmth rather than ceremony.",
    description: [
      "We host a small number of celebrations each year, and we host them properly. The lawn, the pavilion, and the garden courtyard can be arranged for dinners of twenty or ceremonies of eighty.",
      "Our team works with a short list of florists, musicians, and chefs, or with yours. The result is never a production — only a very good evening that happens to be yours.",
    ],
    image: "/images/exp-celebration.jpg",
    imageAlt:
      "Long candlelit table set for a private celebration under a pergola with festoon lights",
    highlights: [
      "Private lawn and pavilion",
      "Bespoke menus",
      "Up to 80 guests",
    ],
  },
];

export type GalleryCategory =
  | "Architecture"
  | "Rooms"
  | "Dining"
  | "Nature"
  | "Experiences";

export type GalleryItem = {
  id: string;
  src: string;
  alt: string;
  caption: string;
  category: GalleryCategory;
  orientation: "portrait" | "landscape" | "wide";
};

export const galleryItems: GalleryItem[] = [
  {
    id: "colonnade",
    src: "/images/architecture.jpg",
    alt: "Cream stone arches and timber screens along a resort walkway",
    caption: "The colonnade, late afternoon",
    category: "Architecture",
    orientation: "portrait",
  },
  {
    id: "infinity-edge",
    src: "/images/hero.jpg",
    alt: "Infinity pool reflecting a golden sky between resort villas",
    caption: "The infinity edge at golden hour",
    category: "Architecture",
    orientation: "wide",
  },
  {
    id: "courtyard-detail",
    src: "/images/detail.jpg",
    alt: "Stone courtyard with a water basin, ceramic vase, and palm shadows",
    caption: "A quiet corner of the courtyard",
    category: "Architecture",
    orientation: "portrait",
  },
  {
    id: "garden-suite",
    src: "/images/room-garden.jpg",
    alt: "King bed with ivory linen in a timber-lined garden suite",
    caption: "Deluxe Garden Suite",
    category: "Rooms",
    orientation: "landscape",
  },
  {
    id: "pool-villa",
    src: "/images/room-villa.jpg",
    alt: "Private plunge pool and outdoor daybeds at a pool villa",
    caption: "Premium Pool Villa",
    category: "Rooms",
    orientation: "landscape",
  },
  {
    id: "presidential-retreat",
    src: "/images/room-presidential.jpg",
    alt: "Expansive living room with cream walls and garden windows",
    caption: "Presidential Retreat",
    category: "Rooms",
    orientation: "landscape",
  },
  {
    id: "dinner-arches",
    src: "/images/exp-dining.jpg",
    alt: "Candlelit dinner table under stone arches at dusk",
    caption: "Dinner beneath the arches",
    category: "Dining",
    orientation: "portrait",
  },
  {
    id: "terrace-breakfast",
    src: "/images/gallery-breakfast.jpg",
    alt: "Breakfast table with tropical fruit and coffee on a shaded terrace",
    caption: "Breakfast, unhurried",
    category: "Dining",
    orientation: "landscape",
  },
  {
    id: "estate-gardens",
    src: "/images/garden.jpg",
    alt: "Landscaped tropical garden path in soft morning light",
    caption: "The gardens at first light",
    category: "Nature",
    orientation: "portrait",
  },
  {
    id: "forest-trail",
    src: "/images/exp-nature.jpg",
    alt: "Boardwalk trail through rainforest toward a waterfall",
    caption: "The forest trail",
    category: "Nature",
    orientation: "portrait",
  },
  {
    id: "spa-sanctuary",
    src: "/images/exp-spa.jpg",
    alt: "Spa room with linen bed, timber screens, and candlelight",
    caption: "The spa sanctuary",
    category: "Experiences",
    orientation: "portrait",
  },
  {
    id: "yoga-pavilion",
    src: "/images/gallery-yoga.jpg",
    alt: "Open-air yoga pavilion with linen curtains at sunrise",
    caption: "Sunrise at the pavilion",
    category: "Experiences",
    orientation: "portrait",
  },
  {
    id: "private-celebration",
    src: "/images/exp-celebration.jpg",
    alt: "Long candlelit table set beneath a pergola with festoon lights",
    caption: "An evening made for you",
    category: "Experiences",
    orientation: "portrait",
  },
  {
    id: "twilight-pool",
    src: "/images/cta.jpg",
    alt: "Infinity pool at twilight with lanterns and silhouetted palms",
    caption: "Twilight from the terrace",
    category: "Experiences",
    orientation: "wide",
  },
];

export const galleryCategories: Array<GalleryCategory | "All"> = [
  "All",
  "Architecture",
  "Rooms",
  "Dining",
  "Nature",
  "Experiences",
];

export type Testimonial = {
  quote: string;
  name: string;
  location: string;
  stay: string;
  rating: number;
};

export const testimonials: Testimonial[] = [
  {
    quote:
      "We came for three nights and left planning a return before we had reached the gate. What stayed with us was the stillness — and the way the team seemed to know what we needed before we did.",
    name: "Ananya & Rohan Mehta",
    location: "Mumbai, India",
    stay: "Premium Pool Villa",
    rating: 5,
  },
  {
    quote:
      "There is a particular kind of luxury in being left alone, beautifully. Breakfast appeared without a sound, the garden was ours by eight, and nobody hurried us along. I have not slept that well in years.",
    name: "Sophie Laurent",
    location: "Paris, France",
    stay: "Deluxe Garden Suite",
    rating: 5,
  },
  {
    quote:
      "The villa was extraordinary, but it was the people who made it. A birthday cake we never asked for, a boat ride arranged at short notice, a table moved twice without a sigh. Genuine warmth, quietly delivered.",
    name: "James & Priya Whitfield",
    location: "Dubai, UAE",
    stay: "Presidential Retreat",
    rating: 5,
  },
];

export const estateStats = [
  { value: "12", label: "Acres of garden" },
  { value: "48", label: "Suites and villas" },
  { value: "01", label: "Private stretch of coast" },
] as const;

export const designPrinciples = [
  {
    title: "Rooted in place",
    body: "Local stone, laterite, teak, and the work of Konkan artisans. The estate belongs to its landscape rather than the other way around.",
  },
  {
    title: "Quiet by design",
    body: "No lobby music, no queues, no theatre. Spaces are arranged so that the loudest thing you hear is usually the sea.",
  },
  {
    title: "Service without ceremony",
    body: "Attentive, never intrusive. Our team is trained to read a room and to disappear from it at precisely the right moment.",
  },
] as const;
