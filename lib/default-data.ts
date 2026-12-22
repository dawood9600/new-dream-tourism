import type {
  BlogPost,
  GalleryItem,
  Inquiry,
  Review,
  SiteSettings,
  Tour,
} from "./types";
import { DEFAULT_AED_TO_USD_RATE } from "./format";

export const DEFAULT_SITE_SETTINGS: SiteSettings = {
  brandName: "New Dream Tourism LLC",
  domain: "https://dunedesertsafari.com",
  tagline: "Luxury Red Dune Safaris & Private Desert Adventures in Dubai",
  phone: "[INSERT PHONE NUMBER]",
  whatsapp: "[INSERT PHONE NUMBER]",
  email: "info@dunedesertsafari.com",
  location: "Dubai, UAE",
  address: "Lahbab Red Dunes & Business Bay, Dubai, United Arab Emirates",
  hours: "Daily, 05:00 AM – 11:30 PM GST (24/7 WhatsApp Desk)",
  aedToUsdRate: DEFAULT_AED_TO_USD_RATE,
  heroHeadline: "Experience the Red Dunes of Dubai in Private Comfort",
  heroSubheadline:
    "Direct desert safari operator with licensed 4x4 marshals, golden-hour Lahbab dune bashing, open-fire Bedouin dining, and zero advance payment.",
  announcement: "Free Dubai hotel pickup & drop-off · Pay cash or card on arrival · Instant WhatsApp confirmation",
  social: {
    instagram: "https://instagram.com",
    facebook: "https://facebook.com",
    tiktok: "https://tiktok.com",
    youtube: "https://youtube.com",
    tripadvisor: "https://tripadvisor.com",
  },
};

export const DEFAULT_TOURS: Tour[] = [
  {
    id: "evening-red-dunes-safari",
    slug: "evening-red-dunes-safari",
    title: "Evening Red Dunes Desert Safari",
    shortTitle: "Evening Safari",
    category: "Evening Safari",
    duration: "6 Hours",
    pickupWindow: "02:30 PM – 03:15 PM",
    dropoffWindow: "09:00 PM – 09:30 PM",
    rating: 4.9,
    reviewCount: 418,
    originalPriceAed: 220,
    priceAed: 149,
    priceUnit: "per person",
    summary:
      "Sunset dune bashing in Lahbab, sandboarding, camel ride, live fire & Tanoura shows, and open-fire BBQ buffet at our lantern-lit camp.",
    description:
      "Our signature evening journey leaves Dubai's skyline behind for the deep terracotta ridges of Lahbab. Travel in a climate-controlled Land Cruiser 4x4 with a licensed desert marshal, descend sweeping slopes on a sandboard, pause for a golden-hour ridge photo stop, and settle into our Arabian Majlis camp for freshly grilled BBQ dinner and traditional live performances.",
    highlights: [
      "45-min Lahbab 4x4 Dune Bashing",
      "Sunset Photo Stop & Sandboarding",
      "Camel Ride & Henna Painting",
      "Live BBQ Buffet & 3 Shows",
    ],
    inclusions: [
      "Door-to-door 4x4 hotel pickup & drop-off in Dubai",
      "35–45 minutes red dune bashing by licensed marshal",
      "Sandboarding equipment & sunset ridge photography stop",
      "Arabic coffee (Gahwa), dates & unlimited soft drinks / water",
      "Short camel ride inside the desert camp zone",
      "Henna tattoo & traditional Arabic attire photo corner",
      "International BBQ buffet dinner (veg & non-veg options)",
      "Live Belly Dance, Tanoura & Fire Show entertainment",
    ],
    exclusions: [
      "Dune buggy or quad bike sessions (available as add-on)",
      "VIP seated Majlis table service (upgradeable)",
      "Alcoholic beverages & shisha at the lounge corner",
      "Falcon photography and personal gratuities",
    ],
    itinerary: [
      {
        time: "02:30 PM – 03:15 PM",
        title: "Dubai Hotel Pickup",
        description:
          "Your marshal arrives at your hotel, residence, or cruise terminal in a clean, air-conditioned 4x4 SUV.",
      },
      {
        time: "04:00 PM",
        title: "Lahbab Red Dunes Arrival",
        description:
          "Short rest stop for refreshments and tire deflation before entering the high red dunes.",
      },
      {
        time: "04:20 PM – 05:30 PM",
        title: "Dune Bashing & Sandboarding",
        description:
          "Thrilling guided drive across tall dune crests followed by sandboarding and wide sunset portraits.",
      },
      {
        time: "06:00 PM – 08:30 PM",
        title: "Desert Camp, BBQ & Live Shows",
        description:
          "Camel ride, Gahwa welcome, live charcoal BBQ dinner, Tanoura spinning, fire show, and Belly Dance.",
      },
      {
        time: "09:00 PM – 09:30 PM",
        title: "Return Drop-off in Dubai",
        description: "Relaxed evening drive straight back to your pickup address.",
      },
    ],
    faqs: [
      {
        question: "Do I need to pay online before the safari?",
        answer:
          "No advance payment is required. Submit your booking request and pay the driver in cash (AED, USD, EUR, GBP) or by card on the day of your safari.",
      },
      {
        question: "Is dune bashing suitable for young children or pregnant guests?",
        answer:
          "Children under 3 and expectant mothers should avoid aggressive dune bashing. Let us know in Special Requests and we can arrange a smooth camp-direct transfer.",
      },
      {
        question: "What should I wear for the evening desert safari?",
        answer:
          "Light breathable clothing and open sandals or sneakers are ideal. Between November and March, bring a light jacket for the cooler breeze after sunset.",
      },
    ],
    images: ["/images/evening-camp.jpg", "/images/hero-desert.jpg", "/images/camel-sunset.jpg"],
    featured: true,
    active: true,
    badge: "Most Popular",
    sortOrder: 1,
  },
  {
    id: "morning-sunrise-desert-safari",
    slug: "morning-sunrise-desert-safari",
    title: "Morning Sunrise Desert Safari",
    shortTitle: "Morning Safari",
    category: "Morning Safari",
    duration: "4 Hours",
    pickupWindow: "05:30 AM – 06:00 AM",
    dropoffWindow: "09:30 AM – 10:00 AM",
    rating: 4.8,
    reviewCount: 196,
    originalPriceAed: 240,
    priceAed: 169,
    priceUnit: "per person",
    summary:
      "Untouched golden dunes at first light, brisk 4x4 dune bashing, sandboarding, camel ride, and Arabic coffee before the midday heat.",
    description:
      "Ideal for travelers with packed afternoon plans, photographers, and early risers. Step onto wind-rippled sand that no vehicle has touched since dawn, watch the Arabian horizon shift from cool indigo to molten amber, enjoy an energetic Lahbab 4x4 drive, and return to Dubai in time for a relaxed breakfast or beach afternoon.",
    highlights: [
      "First-Light Sunrise Photo Stop",
      "45-min Red Dune Bashing",
      "Sandboarding on Quiet Slopes",
      "Morning Camel Ride & Gahwa",
    ],
    inclusions: [
      "Hotel pickup & drop-off in a 4x4 Land Cruiser",
      "Guided sunrise viewing on untouched Lahbab dunes",
      "45-minute thrilling dune bashing session",
      "Sandboarding & short camel trekking experience",
      "Chilled bottled water, soft drinks & Arabic coffee",
    ],
    exclusions: [
      "Full breakfast buffet (optional private add-on)",
      "Quad bike or dune buggy riding",
      "Personal travel insurance & gratuities",
    ],
    itinerary: [
      {
        time: "05:30 AM",
        title: "Early Morning Pickup",
        description: "Prompt collection from your Dubai hotel while city roads are quiet.",
      },
      {
        time: "06:15 AM",
        title: "Sunrise Over Lahbab",
        description: "Quiet ridge stop to watch first light sweep across virgin red dunes.",
      },
      {
        time: "06:45 AM – 08:15 AM",
        title: "Dune Bashing & Sandboarding",
        description: "Energetic 4x4 cresting followed by guided sandboard descents.",
      },
      {
        time: "08:30 AM – 09:45 AM",
        title: "Camel Ride & Return to Dubai",
        description: "Short camel loop with refreshments, then drop-off before 10:00 AM.",
      },
    ],
    faqs: [
      {
        question: "What time is best for sunrise photos?",
        answer:
          "Between November and February sunrise is around 6:45–7:05 AM; in summer it shifts closer to 5:30 AM. We adjust pickup timing automatically and confirm via WhatsApp.",
      },
      {
        question: "Can we add a 30-minute quad bike ride?",
        answer:
          "Yes! Note it in your booking request and our marshal will reserve an ATV at our private desert station.",
      },
    ],
    images: ["/images/morning-safari.jpg", "/images/camel-sunset.jpg", "/images/hero-desert.jpg"],
    featured: true,
    active: true,
    badge: "Cool Weather",
    sortOrder: 2,
  },
  {
    id: "overnight-desert-glamping-safari",
    slug: "overnight-desert-glamping-safari",
    title: "Overnight Desert Glamping Safari",
    shortTitle: "Overnight Safari",
    category: "Overnight Safari",
    duration: "18 Hours",
    pickupWindow: "02:45 PM – 03:30 PM",
    dropoffWindow: "09:00 AM (Next Day)",
    rating: 4.9,
    reviewCount: 142,
    originalPriceAed: 590,
    priceAed: 449,
    priceUnit: "per person",
    summary:
      "Full evening safari experience plus a lantern-lit canvas tent under Arabian stars, campfire tea, stargazing, and sunrise breakfast.",
    description:
      "When day visitors return to the city, the desert grows completely still. Stay overnight in a comfortably outfitted canvas tent with crisp bedding, brass lanterns, wool throws, and private restroom access. Gather around the low fire pit beneath the stars, then wake to golden sunrise over silent dunes and a freshly prepared breakfast.",
    highlights: [
      "Private Lantern-Lit Canvas Tent",
      "Full Evening Safari & BBQ",
      "Fireside Stargazing & Tea",
      "Fresh Sunrise Desert Breakfast",
    ],
    inclusions: [
      "All Evening Red Dunes Safari activities & BBQ dinner",
      "Private equipped canvas bell tent or Bedouin sleeping suite",
      "Clean mattresses, pillows, wool blankets & linens",
      "Evening campfire with karak chai & light midnight snacks",
      "Morning sunrise walk & freshly prepared breakfast",
      "Next-morning return 4x4 transfer to Dubai hotel",
    ],
    exclusions: [
      "Private dune buggy or quad biking session",
      "Alcoholic beverages & shisha",
      "Personal items & gratuities",
    ],
    itinerary: [
      {
        time: "03:00 PM",
        title: "Dubai Pickup & Dune Bashing",
        description: "Arrive at Lahbab dunes for afternoon 4x4 bashing, sandboarding, and sunset.",
      },
      {
        time: "06:30 PM – 09:00 PM",
        title: "BBQ Feast & Live Entertainment",
        description: "Enjoy camp hospitality, camel ride, open-fire dinner, and live evening shows.",
      },
      {
        time: "09:30 PM Onward",
        title: "Stargazing & Campfire",
        description: "Once evening guests depart, unwind beside the fire pit and sleep in your lit tent.",
      },
      {
        time: "06:30 AM – 09:00 AM",
        title: "Sunrise Breakfast & Return",
        description: "Coffee and breakfast at dawn, followed by direct transfer back to Dubai.",
      },
    ],
    faqs: [
      {
        question: "Are bathroom and shower facilities available overnight?",
        answer:
          "Yes, clean modern restrooms and basic wash facilities are maintained at the camp exclusively for overnight guests.",
      },
      {
        question: "Is it safe for couples and families?",
        answer:
          "Yes, our dedicated night camp host and security marshal remain on site throughout the night.",
      },
    ],
    images: ["/images/overnight-camp.jpg", "/images/evening-camp.jpg", "/images/camel-sunset.jpg"],
    featured: true,
    active: true,
    badge: "Starlight Stay",
    sortOrder: 3,
  },
  {
    id: "private-vip-luxury-safari",
    slug: "private-vip-luxury-safari",
    title: "Private VIP Candlelit Desert Safari",
    shortTitle: "Private VIP Safari",
    category: "Private VIP",
    duration: "6 Hours",
    pickupWindow: "Flexible (02:30 PM – 03:30 PM)",
    dropoffWindow: "09:00 PM – 09:30 PM",
    rating: 5.0,
    reviewCount: 204,
    originalPriceAed: 1650,
    priceAed: 1290,
    priceUnit: "per private 4x4 (up to 6 guests)",
    summary:
      "Chauffeured private Land Cruiser, secluded dune sunset table, dedicated butler service, and reserved VIP Majlis dining with zero crowds.",
    description:
      "Designed for couples celebrating milestones, discerning families, and executive guests. Your own Land Cruiser 300 and senior desert marshal pick you up on your schedule, tailor the intensity of the dune drive to your preference, and guide you to a lantern-lit private table set atop the sands—with gourmet Arabian starters and waiter-served BBQ dining.",
    highlights: [
      "Private Land Cruiser 300 4x4",
      "Reserved VIP Majlis & Waiter",
      "Custom Dune Bashing Pace",
      "Candlelit Gourmet Dinner Setup",
    ],
    inclusions: [
      "Exclusive private 4x4 vehicle (up to 6 guests) with senior marshal",
      "Flexible hotel pickup & drop-off across Dubai",
      "Tailored red dune bashing intensity & private sunset ridge stop",
      "VIP seated sofa lounge with full table-side waiter service",
      "Upgraded grilled BBQ platters, mezze, desserts & soft drinks",
      "Camel ride, sandboarding & private photography assistance",
    ],
    exclusions: [
      "Custom floral arches or live violinist (available on request)",
      "Can-Am buggy add-on",
      "Beverages outside the soft drink menu",
    ],
    itinerary: [
      {
        time: "03:00 PM",
        title: "Chauffeured Private Pickup",
        description: "Direct pickup from your hotel, villa, or yacht berth in a private SUV.",
      },
      {
        time: "04:15 PM",
        title: "Custom Dune Drive",
        description: "Choose calm scenic cruising or thrilling steep crest drops across Lahbab.",
      },
      {
        time: "05:30 PM",
        title: "Secluded Golden-Hour Stop",
        description: "Chilled mocktails and portraits on a quiet crest away from tour convoys.",
      },
      {
        time: "06:30 PM – 09:00 PM",
        title: "VIP Majlis Dinner & Shows",
        description: "Table-served BBQ feast and prime view of live fire and Tanoura performances.",
      },
    ],
    faqs: [
      {
        question: "Can we arrange a birthday cake or proposal setup?",
        answer:
          "Absolutely. Share your occasion details in Special Requests and our concierge will send a custom quote via WhatsApp.",
      },
      {
        question: "Is the price per person or for the whole car?",
        answer:
          "The listed rate covers one entire private 4x4 vehicle for up to 6 guests—ideal for couples or families.",
      },
    ],
    images: ["/images/vip-dinner.jpg", "/images/hero-desert.jpg", "/images/evening-camp.jpg"],
    featured: true,
    active: true,
    badge: "VIP Exclusive",
    sortOrder: 4,
  },
  {
    id: "can-am-dune-buggy-adventure",
    slug: "can-am-dune-buggy-adventure",
    title: "Can-Am Maverick Dune Buggy Tour",
    shortTitle: "Dune Buggy",
    category: "Dune Buggy",
    duration: "60 Mins Ride (+ Transfers)",
    pickupWindow: "Morning, Afternoon or Sunset",
    dropoffWindow: "3.5 – 4 Hours Total",
    rating: 4.9,
    reviewCount: 289,
    originalPriceAed: 950,
    priceAed: 749,
    priceUnit: "per 2-seater buggy",
    summary:
      "Take the wheel of a turbocharged Can-Am Maverick X3 across Dubai's tallest open red dunes with a private chase guide and full safety gear.",
    description:
      "No off-road experience required. After a safety briefing and helmet fitting at our desert base, strap into our maintained Can-Am Maverick X3 2-seater or 4-seater side-by-side buggy. Follow an expert trail marshal deep into untouched open-dune bowls for a full hour of exhilarating ridge climbs, sweeping descents, and panoramic stops.",
    highlights: [
      "1-Hour Self-Drive Can-Am X3",
      "Full Helmet, Goggles & Harness",
      "Private Marshal & Support 4x4",
      "Free Sandboarding & Photos",
    ],
    inclusions: [
      "Return hotel transfer from central Dubai",
      "60-minute guided Can-Am Maverick X3 self-drive session",
      "Dot-approved helmet, protective goggles & gloves",
      "Safety briefing, trail marshal & recovery support vehicle",
      "Complimentary sandboarding & unlimited chilled water",
    ],
    exclusions: [
      "Evening BBQ camp dinner (add-on available)",
      "4-seater family buggy upgrade (request on booking)",
      "Action camera rental",
    ],
    itinerary: [
      {
        time: "Pickup + 45 min",
        title: "Transfer to Buggy Base",
        description: "Arrive directly at our private Lahbab desert departure lounge.",
      },
      {
        time: "15 Mins",
        title: "Gear Fitting & Briefing",
        description: "Equip your helmet, goggles, and harness while reviewing dune riding controls.",
      },
      {
        time: "60 Mins",
        title: "Open Red Dunes Ride",
        description: "Follow your marshal across high sweeping slopes with scenic photo pauses.",
      },
      {
        time: "30 Mins + Return",
        title: "Sandboarding & Refreshments",
        description: "Cool down at the lounge before your driver returns you to Dubai.",
      },
    ],
    faqs: [
      {
        question: "Do I need a driver's license to drive the Can-Am buggy?",
        answer:
          "No license is needed inside the designated desert zone. Drivers must be at least 16 years old; younger passengers ride safely alongside an adult.",
      },
      {
        question: "Can we upgrade from 2-seater to 4-seater?",
        answer:
          "Yes, mention 4-seater in Special Requests and we will confirm availability and rate immediately via WhatsApp.",
      },
    ],
    images: ["/images/dune-buggy.jpg", "/images/quad-bike.jpg", "/images/hero-desert.jpg"],
    featured: true,
    active: true,
    badge: "Thrill Seeker",
    sortOrder: 5,
  },
  {
    id: "quad-bike-open-desert-ride",
    slug: "quad-bike-open-desert-ride",
    title: "Open Desert Quad Biking Adventure",
    shortTitle: "Quad Biking",
    category: "Quad Bike",
    duration: "60 Mins Ride (+ Transfers)",
    pickupWindow: "Morning, Afternoon or Sunset",
    dropoffWindow: "3 Hours Total",
    rating: 4.8,
    reviewCount: 231,
    originalPriceAed: 420,
    priceAed: 299,
    priceUnit: "per ATV rider",
    summary:
      "Ride a powerful automatic 400cc ATV directly across open golden dunes—not stuck in a flat fenced loop—with full gear and guide.",
    description:
      "Leave crowded fenced tracks behind and explore the real Arabian terrain on an agile, well-maintained automatic ATV quad bike. Our marshals match the pace to your comfort level—whether it's your first time twisting the throttle or you want steeper dune ridges—complete with protective gear, photo breaks, and complimentary sandboarding.",
    highlights: [
      "60-Min Open Dune ATV Ride",
      "Automatic 400cc Quad Bikes",
      "Safety Briefing & Full Gear",
      "Combo Option with BBQ Safari",
    ],
    inclusions: [
      "Optional round-trip hotel transfer across Dubai",
      "60-minute guided open-desert quad biking session",
      "Automatic quad bike (350cc–400cc, easy thumb throttle)",
      "Safety helmet, goggles & protective gloves",
      "Trail marshal, sandboarding & bottled water",
    ],
    exclusions: [
      "Evening camp BBQ dinner & live shows (available as combo)",
      "Damage from reckless riding outside guide instructions",
    ],
    itinerary: [
      {
        time: "Arrival",
        title: "Base Camp Welcome",
        description: "Meet your marshal at our Lahbab quad station with chilled water.",
      },
      {
        time: "10 Mins",
        title: "Practice & Safety Check",
        description: "Quick familiarization lap so first-time riders feel fully confident.",
      },
      {
        time: "60 Mins",
        title: "Guided Open Dune Loop",
        description: "Ride rolling red sand ridges with pauses for action photography.",
      },
      {
        time: "Return",
        title: "Sandboard & Drop-off",
        description: "Try sandboarding on a nearby slope before heading back to Dubai.",
      },
    ],
    faqs: [
      {
        question: "Is quad biking easy for beginners?",
        answer:
          "Yes. All ATVs are fully automatic with simple handlebar controls and a short practice lap before entering the dunes.",
      },
      {
        question: "Can I combine quad biking with the Evening Safari?",
        answer:
          "Yes! Add 'Combine with Evening BBQ Safari' in Special Requests for our discounted combo rate.",
      },
    ],
    images: ["/images/quad-bike.jpg", "/images/dune-buggy.jpg", "/images/camel-sunset.jpg"],
    featured: true,
    active: true,
    badge: "Best Value",
    sortOrder: 6,
  },
];

export const DEFAULT_REVIEWS: Review[] = [
  {
    id: "rev-1",
    author: "Oliver Bennett",
    country: "United Kingdom",
    rating: 5,
    tourTitle: "Evening Red Dunes Desert Safari",
    platform: "TripAdvisor",
    date: "2026-11-18",
    comment:
      "Booked directly through WhatsApp with zero deposit. Our marshal arrived five minutes early in a spotless Land Cruiser, the red dune bashing at sunset was unreal, and the BBQ dinner felt genuinely well organized.",
    verified: true,
    featured: true,
  },
  {
    id: "rev-2",
    author: "Priya Nair",
    country: "India",
    rating: 5,
    tourTitle: "Private VIP Candlelit Desert Safari",
    platform: "Google",
    date: "2026-11-29",
    comment:
      "We surprised my parents for their anniversary with the private VIP setup. Calm scenic driving, zero waiting in queues, table-side waiter service, and lanterns lit right on the sand. Easily the highlight of our Dubai trip.",
    verified: true,
    featured: true,
  },
  {
    id: "rev-3",
    author: "Markus Lindner",
    country: "Germany",
    rating: 5,
    tourTitle: "Can-Am Maverick Dune Buggy Tour",
    platform: "Google",
    date: "2026-12-04",
    comment:
      "Modern, well-maintained Can-Am X3 buggies and real open dunes rather than a boring flat circle. The guide kept a fast, safe rhythm and took brilliant photos of us cresting the sunset ridge.",
    verified: true,
    featured: true,
  },
  {
    id: "rev-4",
    author: "Hannah Al-Mansoor",
    country: "UAE",
    rating: 5,
    tourTitle: "Overnight Desert Glamping Safari",
    platform: "Trustpilot",
    date: "2026-12-09",
    comment:
      "Quiet, clean tents and surprisingly comfortable bedding. Watching the stars around the fire pit after the evening crowd left—and waking up to fresh karak chai at sunrise—felt truly restorative.",
    verified: true,
    featured: true,
  },
  {
    id: "rev-5",
    author: "Daniela Costa",
    country: "Portugal",
    rating: 5,
    tourTitle: "Morning Sunrise Desert Safari",
    platform: "TripAdvisor",
    date: "2026-12-14",
    comment:
      "Loved being back at our hotel by 10 AM after seeing untouched dunes at dawn. Perfect option if you're short on days in Dubai or traveling with kids who prefer cooler morning temperatures.",
    verified: true,
    featured: true,
  },
];

export const DEFAULT_GALLERY: GalleryItem[] = [
  {
    id: "gal-1",
    title: "Golden-Hour Lahbab Dune Crest",
    category: "Red Dunes",
    imageUrl: "/images/hero-desert.jpg",
    alt: "White 4x4 Land Cruiser cresting a golden red sand dune at sunset in Dubai",
    aspect: "wide",
    sortOrder: 1,
  },
  {
    id: "gal-2",
    title: "Lantern-Lit Arabian Majlis Camp",
    category: "Camp & Dining",
    imageUrl: "/images/evening-camp.jpg",
    alt: "Luxury Bedouin desert camp lit by warm lanterns and fire pit at twilight",
    aspect: "square",
    sortOrder: 2,
  },
  {
    id: "gal-3",
    title: "Can-Am Maverick Ridge Climb",
    category: "Dune Buggy",
    imageUrl: "/images/dune-buggy.jpg",
    alt: "Matte-black and amber Can-Am dune buggy throwing a golden plume of sand",
    aspect: "tall",
    sortOrder: 3,
  },
  {
    id: "gal-4",
    title: "Untouched Sunrise Sand Ripples",
    category: "Red Dunes",
    imageUrl: "/images/morning-safari.jpg",
    alt: "Fresh morning light sweeping across untouched red dunes in Dubai",
    aspect: "square",
    sortOrder: 4,
  },
  {
    id: "gal-5",
    title: "Starlight Glamping Bell Tent",
    category: "Camp & Dining",
    imageUrl: "/images/overnight-camp.jpg",
    alt: "Canvas bell tent glowing softly beneath a starry desert night sky",
    aspect: "wide",
    sortOrder: 5,
  },
  {
    id: "gal-6",
    title: "Open Desert Quad Expedition",
    category: "Quad Bike",
    imageUrl: "/images/quad-bike.jpg",
    alt: "Rider navigating tall golden desert dunes on a sporty black-and-gold quad bike",
    aspect: "square",
    sortOrder: 6,
  },
  {
    id: "gal-7",
    title: "Private Dune Candlelit Table",
    category: "Camp & Dining",
    imageUrl: "/images/vip-dinner.jpg",
    alt: "Private white-linen dinner table with brass lanterns set atop a golden dune",
    aspect: "tall",
    sortOrder: 7,
  },
  {
    id: "gal-8",
    title: "Sunset Camel Caravan Ridge",
    category: "Sunset & Camels",
    imageUrl: "/images/camel-sunset.jpg",
    alt: "Camel caravan silhouetted along the ridge of glowing golden sand dunes at dusk",
    aspect: "wide",
    sortOrder: 8,
  },
];

export const DEFAULT_BLOGS: BlogPost[] = [
  {
    id: "blog-1",
    slug: "best-time-for-dubai-desert-safari",
    title: "Best Time of Year (and Day) for a Dubai Desert Safari",
    excerpt:
      "Compare morning, evening, and overnight desert temperatures across every season so you book the right hour for your trip.",
    category: "Planning Guide",
    author: "New Dream Tourism Team",
    publishedAt: "2026-12-01",
    readTime: "4 min read",
    coverImage: "/images/morning-safari.jpg",
    content: [
      "The prime season for a Dubai desert safari runs from October through April, when afternoon temperatures sit comfortably between 22°C and 30°C and evenings drop into crisp hoodie weather.",
      "If you are visiting between May and September, choose a Morning Sunrise Safari departing around 5:15–5:30 AM, or book a Late Evening Camp package that skips the harsh midday sun while keeping the golden-hour views.",
      "Photographers generally favor the final 45 minutes before sunset in Lahbab, when low-angle light turns the iron-rich dunes deep amber and stretches long graphic shadows across every ridge.",
    ],
  },
  {
    id: "blog-2",
    slug: "what-to-wear-dubai-desert-safari",
    title: "What to Wear on a Dubai Desert Safari (Summer & Winter Checklist)",
    excerpt:
      "Footwear, sun protection, and evening layers explained simply—so you stay comfortable from dune bashing to the final show.",
    category: "Packing Tips",
    author: "New Dream Tourism Team",
    publishedAt: "2026-12-08",
    readTime: "3 min read",
    coverImage: "/images/camel-sunset.jpg",
    content: [
      "Choose light, breathable fabrics like cotton or linen in neutral colors. Open sandals or slip-off sneakers make it effortless to empty sand after sandboarding.",
      "Always pack polarized sunglasses, SPF 50 sunscreen, and a lightweight scarf if you plan to ride a quad bike or Can-Am buggy (though goggles and helmets are always supplied).",
      "Between December and February, desert air cools rapidly after 6:30 PM. A light overshirt, cardigan, or jacket ensures you enjoy the BBQ dinner and overnight campfire comfortably.",
    ],
  },
  {
    id: "blog-3",
    slug: "dune-buggy-vs-quad-bike-dubai",
    title: "Dune Buggy vs. Quad Bike in Dubai: Which Adventure Fits You?",
    excerpt:
      "Safety, passenger seating, power, and comfort compared side by side before you lock in your open-dune ride.",
    category: "Adventure",
    author: "New Dream Tourism Team",
    publishedAt: "2026-12-15",
    readTime: "5 min read",
    coverImage: "/images/dune-buggy.jpg",
    content: [
      "Choose a Can-Am Maverick Dune Buggy if you want roll-cage safety, bucket seats with four-point harnesses, and the ability to ride side-by-side with a partner, friend, or child.",
      "Choose a Quad Bike (ATV) if you love agile handlebar riding, solo control, and a lower starting price point. Automatic thumb-throttle bikes make learning fast even for complete beginners.",
      "Whichever machine you choose, confirm you are riding in open natural red dunes—not a cramped flat fenced circuit—for the true Lahbab desert experience.",
    ],
  },
];

export const SAMPLE_INQUIRIES: Omit<Inquiry, "id">[] = [
  {
    type: "booking",
    name: "Sophia Al-Khatib",
    email: "sophia.khatib@example.com",
    phone: "+971501234567",
    tourId: "private-vip-luxury-safari",
    tourTitle: "Private VIP Candlelit Desert Safari",
    tourSlug: "private-vip-luxury-safari",
    date: "2026-12-28",
    adults: 2,
    children: 0,
    pickupLocation: "Atlantis The Palm, Dubai",
    specialRequests: "Anniversary dinner setup if possible with vegetarian starter options.",
    estimatedTotalAed: 1290,
    currency: "AED",
    status: "New",
    adminNotes: "",
  },
  {
    type: "booking",
    name: "Liam Gallagher",
    email: "liam.g@example.com",
    phone: "+447700900123",
    tourId: "evening-red-dunes-safari",
    tourTitle: "Evening Red Dunes Desert Safari",
    tourSlug: "evening-red-dunes-safari",
    date: "2026-12-26",
    adults: 4,
    children: 1,
    pickupLocation: "JW Marriott Marquis, Business Bay",
    specialRequests: "Would like to add 2 quad bikes for 30 mins if available.",
    estimatedTotalAed: 670,
    currency: "USD",
    status: "Contacted",
    adminNotes: "Sent WhatsApp confirmation with quad bike combo pricing.",
  },
  {
    type: "booking",
    name: "Elena Petrova",
    email: "elena.p@example.com",
    phone: "+491701234567",
    tourId: "can-am-dune-buggy-adventure",
    tourTitle: "Can-Am Maverick Dune Buggy Tour",
    tourSlug: "can-am-dune-buggy-adventure",
    date: "2026-12-24",
    adults: 2,
    children: 0,
    pickupLocation: "Address Downtown Dubai",
    specialRequests: "Sunset slot preferred.",
    estimatedTotalAed: 749,
    currency: "AED",
    status: "Confirmed",
    adminNotes: "Assigned Marshal Tariq (Land Cruiser #04). Pickup at 14:45.",
  },
  {
    type: "contact",
    name: "Rajesh Sharma",
    email: "rajesh.sharma@example.com",
    phone: "+919820012345",
    subject: "Corporate Group Event for 28 Guests",
    message:
      "We are visiting Dubai in January for a team offsite and would like a private camp area with dune bashing, BBQ dinner, and live entertainment. Please share group pricing.",
    status: "New",
    adminNotes: "",
  },
];
