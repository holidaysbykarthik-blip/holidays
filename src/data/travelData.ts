export interface Destination {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  region: string;
  image: string;
  description: string;
  bestTimeToVisit: string;
  featuredExperiences: string[];
  popularPackages: string[];
}

export interface PackageTour {
  id: string;
  slug: string;
  title: string;
  country: string;
  duration: string;
  description: string;
  overview: string;
  startingPrice: string;
  pricePerPerson: number;
  image: string;
  gallery: string[];
  tourHighlights: string[];
  itinerary: {
    day: number;
    title: string;
    description: string;
  }[];
  included: string[];
  destinationSlug: string;
}

export interface HeroSlide {
  id: number;
  slideNumber: string;
  location: string;
  country: string;
  headlineLine1: string;
  headlineLine2: string;
  subheadline: string;
  description: string;
  image: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 1,
    slideNumber: "01 — 03",
    location: "AMALFI COAST",
    country: "ITALY",
    subheadline: "BESPOKE INTERNATIONAL JOURNEYS",
    headlineLine1: "The World,",
    headlineLine2: "Beyond the Ordinary.",
    description: "Discover extraordinary destinations, exceptional stays, and journeys crafted around you.",
    image: "https://images.unsplash.com/photo-1533105079780-92b9be482077?q=80&w=2000&auto=format&fit=crop",
  },
  {
    id: 2,
    slideNumber: "02 — 03",
    location: "SANTORINI",
    country: "GREECE",
    subheadline: "CURATED MEDITERRANEAN ESCAPES",
    headlineLine1: "Timeless Beauty,",
    headlineLine2: "Personalised for You.",
    description: "Experience azure waters, whitewashed cliffside sanctuaries, and private catamaran sunsets.",
    image: "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?q=80&w=2000&auto=format&fit=crop",
  },
  {
    id: 3,
    slideNumber: "03 — 03",
    location: "ZERMATT & ALPS",
    country: "SWITZERLAND",
    subheadline: "EXCLUSIVE ALPINE SANCTUARIES",
    headlineLine1: "Majestic Horizons,",
    headlineLine2: "Effortless Elegance.",
    description: "Unwind in alpine chalets, panoramic glass trains, and Michelin-starred mountain dining.",
    image: "https://images.unsplash.com/photo-1502784444187-359ac186c5bb?q=80&w=2000&auto=format&fit=crop",
  },
];

export const DESTINATIONS: Destination[] = [
  {
    id: "islands",
    slug: "islands",
    title: "Islands",
    subtitle: "Pristine atolls, turquoise lagoons & secluded sanctuaries",
    region: "Indian Ocean & Pacific",
    image: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?q=80&w=1200&auto=format&fit=crop",
    description: "From the untouched atolls of the Maldives to the dramatic granite boulders of Seychelles and lush volcanic peaks of Mauritius, our island escapes redefine serenity and seclusion.",
    bestTimeToVisit: "November to April",
    featuredExperiences: [
      "Private overwater villa stays with personal butler",
      "Sunset dolphin cruises on luxury catamarans",
      "Underwater dining and private coral reef restoration",
      "Sandbank champagne dinners under the stars",
    ],
    popularPackages: ["maldives-overwater-retreat"],
  },
  {
    id: "europe",
    slug: "europe",
    title: "Europe",
    subtitle: "Historic grandeur, dramatic coastlines & alpine majesty",
    region: "Western & Southern Europe",
    image: "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?q=80&w=1200&auto=format&fit=crop",
    description: "Immerse yourself in centuries of culture, sun-drenched Mediterranean coastlines, Swiss alpine wonderlands, and romantic Parisian avenues crafted with private access and curated pacing.",
    bestTimeToVisit: "May to October",
    featuredExperiences: [
      "Private yacht charters along the Amalfi and French Riviera",
      "Skip-the-line private curator tours of iconic art galleries",
      "Exclusive vineyard tastings in Bordeaux and Douro Valley",
      "First-class panoramic alpine rail journeys",
    ],
    popularPackages: ["portugal-explorer", "turkey-in-depth", "switzerland-alpine-elegance"],
  },
  {
    id: "middle-east",
    slug: "middle-east",
    title: "Middle East",
    subtitle: "Ancient wonders, dramatic desert dunes & futuristic luxury",
    region: "Middle East & Arabia",
    image: "https://images.unsplash.com/photo-1568322445389-f64ac2515020?q=80&w=1200&auto=format&fit=crop",
    description: "Step into legendary antiquity from the rose-red rock carvings of Petra to the shimmering ultramodern skyline of Dubai and the celestial quietude of desert glamping.",
    bestTimeToVisit: "October to April",
    featuredExperiences: [
      "Candlelit private evening tours of the Petra Treasury",
      "Desert luxury pavilion stays with private falconry displays",
      "VIP architectural tours in Dubai and Doha",
      "Helicopter flyovers over the Red Sea coastline",
    ],
    popularPackages: ["middle-east-desert-wonders"],
  },
  {
    id: "australia",
    slug: "australia",
    title: "Australia",
    subtitle: "Vibrant coastal cities, ancient red earth & great reef waters",
    region: "Oceania",
    image: "https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?q=80&w=1200&auto=format&fit=crop",
    description: "Experience the striking contrast of Sydney’s harbour vibrancy, the ancient spiritual heartbeat of Uluru, world-class cool-climate vineyards, and the kaleidoscope of the Great Barrier Reef.",
    bestTimeToVisit: "September to November & March to May",
    featuredExperiences: [
      "Private seaplane flights to secluded Whitsunday beaches",
      "Behind-the-scenes Sydney Opera House access and chef tables",
      "Indigenous-guided explorations through sacred wilderness",
      "Bespoke wine tasting tours through Barossa and Yarra Valley",
    ],
    popularPackages: ["australia-highlights"],
  },
  {
    id: "new-zealand",
    slug: "new-zealand",
    title: "New Zealand",
    subtitle: "Dramatic fjords, snow-capped peaks & world-renowned lodges",
    region: "Australasia",
    image: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?q=80&w=1200&auto=format&fit=crop",
    description: "A pristine sanctuary of dramatic landscapes, pure alpine air, cinematic fjords, and some of the world's most prestigious luxury eco-lodges.",
    bestTimeToVisit: "December to March",
    featuredExperiences: [
      "Helicopter landings atop glaciers in the Southern Alps",
      "Private catamaran charters through Milford Sound",
      "World-class Pinot Noir tastings in Central Otago",
      "Private geothermal hot springs and Maori cultural evenings",
    ],
    popularPackages: ["new-zealand-pure-wonders"],
  },
  {
    id: "south-asia",
    slug: "south-asia",
    title: "South Asia",
    subtitle: "Ancient temples, spice hills, emerald tea estates & tropical shores",
    region: "South & Southeast Asia",
    image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=1200&auto=format&fit=crop",
    description: "Discover sacred traditions, mystical jungle temples, emerald tea plantations, and tranquil private beach villas across Bali, Sri Lanka, Vietnam, and Thailand.",
    bestTimeToVisit: "November to April",
    featuredExperiences: [
      "Private blessings with master priests in historic Balinese water temples",
      "Restored colonial tea plantation bungalow retreats in Sri Lanka",
      "Private junk boat expeditions through hidden Halong Bay coves",
      "Exclusive culinary masterclasses with Michelin-starred chefs",
    ],
    popularPackages: ["bali-luxury-wellness"],
  },
];

export const PACKAGES: PackageTour[] = [
  {
    id: "turkey-in-depth",
    slug: "turkey-in-depth",
    title: "Turkey in Depth",
    country: "TURKEY",
    duration: "6 Days",
    description: "A captivating journey through Istanbul, Cappadocia and beyond.",
    overview: "Enveloped by sea on three sides, Turkey bridges East and West with spellbinding architectural marvels, vibrant bazaars, surreal lunar landscapes, and cave sanctuaries. Fly over fairy chimneys at sunrise and explore imperial Byzantine wonders.",
    startingPrice: "₹1,27,000",
    pricePerPerson: 127000,
    image: "https://images.unsplash.com/photo-1527838832700-5059252407fa?q=80&w=1200&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1641128324571-a93c349b71c4?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1527838832700-5059252407fa?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1541432901042-2d8bd64b4a9b?q=80&w=1200&auto=format&fit=crop",
    ],
    tourHighlights: [
      "Iconic sunrise hot air balloon flight over Cappadocia's surreal valleys",
      "Private guided tour of the Blue Mosque, Hagia Sophia & Topkapi Palace",
      "Bespoke sunset yacht cruise along the Bosphorus Strait",
      "Luxury cave suite accommodation with panoramic terrace views",
      "Underground city exploration at Derinkuyu",
    ],
    itinerary: [
      {
        day: 1,
        title: "Arrival in Istanbul & Bosphorus Sunset",
        description: "Private VIP airport transfer to your luxury historic hotel. In the evening, embark on a private sunset yacht cruise along the Bosphorus connecting Europe and Asia.",
      },
      {
        day: 2,
        title: "Imperial Istanbul Heritage",
        description: "Private historian-guided exploration of the Hagia Sophia, Blue Mosque, Basilica Cistern, and an exclusive VIP artisan tour of the Grand Bazaar.",
      },
      {
        day: 3,
        title: "Flight to Cappadocia & Lunar Landscapes",
        description: "Domestic flight to Cappadocia. Check into a boutique luxury cave suite. Explore Devrent Valley, Pasabag fairy chimneys, and sunset over Goreme.",
      },
      {
        day: 4,
        title: "Sunrise Hot Air Balloon & Underground Wonders",
        description: "Dawn balloon flight soaring over Cappadocia's fairy valleys with champagne toast. Afternoon visit to the multi-level underground city of Kaymakli.",
      },
      {
        day: 5,
        title: "Rose Valley Trek & Authentic Culinary Evening",
        description: "Gentle trek through Rose Valley's hidden rock-cut churches followed by a private Anatolian culinary masterclass and fine local wine tasting.",
      },
      {
        day: 6,
        title: "Farewell Istanbul & Departure",
        description: "Return flight to Istanbul for last-minute shopping at the Spice Market before private chauffeur transfer for your onward international flight.",
      },
    ],
    included: [
      "5 nights in 5-star hand-picked luxury hotels & cave suites",
      "Daily gourmet breakfast and curated dining experiences",
      "Cappadocia deluxe sunrise hot air balloon flight",
      "Private chauffeured luxury Mercedes transport throughout",
      "Dedicated licensed English-speaking private historian guide",
      "All entrance fees, Bosphorus private yacht, and internal flights",
    ],
    destinationSlug: "europe",
  },
  {
    id: "sweden-northern-lights",
    slug: "sweden-northern-lights",
    title: "Sweden – Northern Lights",
    country: "SWEDEN",
    duration: "6 Days",
    description: "Experience the magic of Arctic wilderness, where nature puts on a spectacular show.",
    overview: "Traverse deep into Finnish and Swedish Lapland under dancing green and violet auroras. Sleep in heated glass igloos beneath starry polar skies, mush husky dog teams across snow-covered taiga forests, and savour Arctic gastronomy around wood fires.",
    startingPrice: "₹1,98,000",
    pricePerPerson: 198000,
    image: "https://images.unsplash.com/photo-1531366936337-7c912a4589a7?q=80&w=1200&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1531366936337-7c912a4589a7?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1517411032315-54ef2cb783bb?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1579033461380-adb47c3eb938?q=80&w=1200&auto=format&fit=crop",
    ],
    tourHighlights: [
      "2 nights in a heated glass dome igloo with uninterrupted sky views",
      "Private night snowmobile safari chasing the Aurora Borealis with expert guide",
      "Siberian husky dog sledding through pristine snowfields",
      "Traditional Sami reindeer farm visit and campfire storytelling",
      "Traditional Swedish wood-fired sauna and Arctic ice dip experience",
    ],
    itinerary: [
      {
        day: 1,
        title: "Stockholm to Kiruna Arctic Gateway",
        description: "Fly into Kiruna. Private transfer to your remote wilderness lodge. Welcome dinner featuring locally sourced Arctic delicacies like arctic char and cloudberries.",
      },
      {
        day: 2,
        title: "Husky Sledding & Ice Hotel Tour",
        description: "Drive your own husky team across frozen lakes. Tour the iconic hand-carved ice sculptures at the original Icehotel with warm lingonberry juice.",
      },
      {
        day: 3,
        title: "Transfer to Heated Glass Igloo Sanctuary",
        description: "Check into your private glass igloo. Relax in the cedarwood sauna. As darkness falls, lie back in bed watching for the Northern Lights directly overhead.",
      },
      {
        day: 4,
        title: "Sami Reindeer Culture & Snowshoe Trek",
        description: "Meet indigenous Sami reindeer herders, feed the reindeer, and learn centuries-old Arctic survival wisdom. Evening Northern Lights photography workshop.",
      },
      {
        day: 5,
        title: "Snowmobile Expedition & Aurora Hunt",
        description: "High-octane snowmobile excursion deep into untouched taiga forests. Stop in a traditional wilderness tepee for warm stew and hot chocolate.",
      },
      {
        day: 6,
        title: "Farewell Lapland & Onward Journey",
        description: "Final sunrise over the snowfields followed by private chauffeur transfer to Kiruna airport for your return connection.",
      },
    ],
    included: [
      "5 nights luxury accommodation including 2 nights in Glass Igloo",
      "Full Arctic expedition cold-weather gear (thermal suits, boots, gloves)",
      "All meals: daily breakfasts, wilderness lunches, and gourmet dinners",
      "Private Aurora tracker guide and professional camera assistance",
      "Husky mushing and snowmobile excursions",
      "All private transfers and internal domestic travel",
    ],
    destinationSlug: "europe",
  },
  {
    id: "portugal-explorer",
    slug: "portugal-explorer",
    title: "Portugal Explorer",
    country: "PORTUGAL",
    duration: "6 Days",
    description: "Charming cities, stunning coastlines and rich heritage.",
    overview: "From the cobblestone hills and soulful fado of Lisbon to the romantic fairytale palaces of Sintra and the golden ocean cliffs of the Algarve, Portugal is a symphony of Atlantic light, fresh seafood, and warm hospitality.",
    startingPrice: "₹1,35,000",
    pricePerPerson: 135000,
    image: "https://images.unsplash.com/photo-1508672019048-805c876b67e2?q=80&w=1200&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1555881400-74d7acaacd81?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1508672019048-805c876b67e2?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1513682125134-86d07c74b67d?q=80&w=1200&auto=format&fit=crop",
    ],
    tourHighlights: [
      "Private vintage tram tour through Lisbon's historic Alfama quarter",
      "VIP private access to Sintra's Pena National Palace & Quinta da Regaleira",
      "Scenic coastal drive and sunset overlooking Cabo da Roca",
      "Private yacht cruise into Benagil Sea Cave along the Algarve coast",
      "Exclusive wine and pastel de nata pastry masterclass",
    ],
    itinerary: [
      {
        day: 1,
        title: "Welcome to Lisbon & Sunset Over the Tagus",
        description: "Private chauffeur transfer to your boutique 5-star palace hotel in Chiado. Evening welcome cocktails and dinner overlooking the Tagus River.",
      },
      {
        day: 2,
        title: "Alfama Heritage & Private Fado Evening",
        description: "Explore Belem Tower, Jeronimos Monastery, and taste original Pasteis de Belem. In the evening, private dinner in a historic fado tavern with live performance.",
      },
      {
        day: 3,
        title: "Fairytale Palaces of Sintra & Cascais Riviera",
        description: "Chauffeured excursion to the colorful Pena Palace, mysterious gardens of Regaleira, and the chic seaside resort town of Cascais.",
      },
      {
        day: 4,
        title: "Journey South to the Golden Algarve",
        description: "Travel in a luxury Mercedes to the south coast. Check into a cliffside resort. Unwind on the golden sands of Praia da Marinha.",
      },
      {
        day: 5,
        title: "Benagil Caves Private Boat Charter",
        description: "Board a private boat to explore the cathedral-like Benagil Cave and hidden cliffside grottoes. Seafood lunch at a Michelin-recommended beach restaurant.",
      },
      {
        day: 6,
        title: "Faro / Lisbon Departure",
        description: "Morning leisure on the Atlantic coast before private transfer to Faro or Lisbon airport for your onward flight.",
      },
    ],
    included: [
      "5 nights in hand-picked luxury 5-star hotels and cliffside resorts",
      "Private Mercedes transport with professional English-speaking driver",
      "Private local guides in Lisbon, Sintra, and the Algarve",
      "Private boat excursion to Benagil Sea Caves",
      "All monument entry tickets and VIP skip-the-line passes",
    ],
    destinationSlug: "europe",
  },
  {
    id: "switzerland-alpine-elegance",
    slug: "switzerland-alpine-elegance",
    title: "Switzerland Alpine Luxury",
    country: "SWITZERLAND",
    duration: "7 Days",
    description: "Panoramic Glacier Express, Zermatt Matterhorn views, and five-star lakefront serenity.",
    overview: "Gaze upon majestic snow-capped peaks, glide through enchanted alpine valleys on first-class panoramic railways, and indulge in world-renowned Swiss hospitality.",
    startingPrice: "₹2,45,000",
    pricePerPerson: 245000,
    image: "https://images.unsplash.com/photo-1502784444187-359ac186c5bb?q=80&w=1200&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1502784444187-359ac186c5bb?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?q=80&w=1200&auto=format&fit=crop",
    ],
    tourHighlights: [
      "First-Class Excellence Class journey aboard the Glacier Express",
      "Matterhorn Glacier Paradise cable car and summit viewing platform",
      "Private Lake Lucerne vintage wooden motorboat cruise",
      "Artisan Swiss chocolate and cheese private tasting sessions",
    ],
    itinerary: [
      {
        day: 1,
        title: "Arrival in Zurich & Transfer to Lucerne",
        description: "Private meet & greet at Zurich Airport. Scenic lakefront drive to Lucerne. Stroll across the Chapel Bridge followed by a private lakeside dinner.",
      },
      {
        day: 2,
        title: "Mount Pilatus Golden Roundtrip",
        description: "Ascend Mount Pilatus via the world's steepest cogwheel railway. Breathtaking views across 73 alpine peaks.",
      },
      {
        day: 3,
        title: "Glacier Express to Zermatt",
        description: "Board the legendary Glacier Express with 5-course gourmet dining and panoramic floor-to-ceiling windows. Arrive in car-free Zermatt.",
      },
      {
        day: 4,
        title: "Matterhorn Glacier Paradise",
        description: "Europe's highest mountain cable car station at 3,883m. Explore the ice palace and gaze upon eternal glaciers.",
      },
      {
        day: 5,
        title: "Interlaken & Jungfraujoch",
        description: "Travel to the Top of Europe at Jungfraujoch with private mountain guide and scenic helicopter transfer option.",
      },
      {
        day: 6,
        title: "Geneva Riviera & Lavaux Vineyards",
        description: "UNESCO Lavaux terraced vineyards wine tasting overlooking Lake Geneva. Farewell dinner in Montreux.",
      },
      {
        day: 7,
        title: "Departure from Geneva",
        description: "Private chauffeur transfer to Geneva International Airport for your return flight.",
      },
    ],
    included: [
      "6 nights in luxury 5-star Swiss Deluxe hotels",
      "First-Class Swiss Travel Pass with seat reservations on panoramic trains",
      "Glacier Express Excellence Class 5-course lunch and wine pairings",
      "Private mountain guides and all cableway admissions",
      "Private baggage door-to-door transfer services",
    ],
    destinationSlug: "europe",
  },
  {
    id: "maldives-overwater-retreat",
    slug: "maldives-overwater-retreat",
    title: "Maldives Overwater Sanctuary",
    country: "MALDIVES",
    duration: "5 Days",
    description: "Bespoke private island living, overwater villas, and underwater culinary experiences.",
    overview: "Drift away to azure lagoons where floor-to-ceiling glass reveals vibrant marine life. Indulge in private infinity pools extending over turquoise waters and bespoke candlelit sandbank dining.",
    startingPrice: "₹1,85,000",
    pricePerPerson: 185000,
    image: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?q=80&w=1200&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1540555700478-4be289fbecef?q=80&w=1200&auto=format&fit=crop",
    ],
    tourHighlights: [
      "Deluxe overwater pool villa with direct ocean lagoon access",
      "Roundtrip scenic seaplane transfers over crystal atolls",
      "Private sunset champagne cruise with wild dolphin watching",
      "Couples overwater spa massage with glass floor treatment rooms",
      "Private deserted sandbank dinner crafted by executive chef",
    ],
    itinerary: [
      {
        day: 1,
        title: "Velana Airport to Private Atoll Island",
        description: "Warm welcome in the private lounge. Breathtaking seaplane flight to your 5-star resort. Check in with personal butler service.",
      },
      {
        day: 2,
        title: "Turquoise Lagoon & House Reef Snorkeling",
        description: "Guided private marine biologist snorkeling excursion discovering sea turtles and manta rays. Evening beach barbecue.",
      },
      {
        day: 3,
        title: "Sunset Dolphin Catamaran & Overwater Spa",
        description: "Morning Ayurvedic rejuvenating treatment. In the late afternoon, set sail on a private catamaran for champagne sunset dolphin sightings.",
      },
      {
        day: 4,
        title: "Private Sandbank Lunch & Underwater Dinner",
        description: "Speedboat transfer to a private sandbank for gourmet picnic lunch. In the evening, unforgettable dining five meters below sea level.",
      },
      {
        day: 5,
        title: "Seaplane Transfer & Departure",
        description: "Morning floating breakfast in your private villa pool before scenic seaplane return to Male for your flight home.",
      },
    ],
    included: [
      "4 nights in a 5-star Overwater Pool Villa",
      "Roundtrip scenic seaplane transfers",
      "Full Board gourmet dining & select premium beverages",
      "Dedicated 24/7 personal island butler (Thakuru)",
      "Complimentary water sports and snorkeling equipment",
    ],
    destinationSlug: "islands",
  },
  {
    id: "new-zealand-pure-wonders",
    slug: "new-zealand-pure-wonders",
    title: "New Zealand Unveiled",
    country: "NEW ZEALAND",
    duration: "10 Days",
    description: "Fjords, dramatic southern alps, luxury lodges, and Maori cultural heritage.",
    overview: "Journey through Lord of the Rings landscapes, from glacial carved fiords and mirror lakes to geothermal geysers and world-class cool-climate vineyards.",
    startingPrice: "₹3,10,000",
    pricePerPerson: 310000,
    image: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?q=80&w=1200&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1507699622108-4be3abd695ad?q=80&w=1200&auto=format&fit=crop",
    ],
    tourHighlights: [
      "Private helicopter flight and snow landing in the Southern Alps",
      "Milford Sound luxury nature cruise with onboard naturalist",
      "Boutique winery tastings in Central Otago Pinot Noir region",
      "Te Puia indigenous Maori cultural performance and geothermal hangi feast",
    ],
    itinerary: [
      {
        day: 1,
        title: "Auckland Arrival & Harbour Cruise",
        description: "Private meet and transfer to your waterfront luxury hotel. Sunset sail around Waitemata Harbour.",
      },
      {
        day: 2,
        title: "Waiheke Island Artisan Vineyards",
        description: "Ferry to Waiheke Island for private olive oil and vineyard tastings with sweeping ocean views.",
      },
      {
        day: 3,
        title: "Rotorua Geothermal & Maori Heritage",
        description: "Travel to Rotorua. Witness shooting geysers and participate in an authentic evening cultural gathering.",
      },
      {
        day: 4,
        title: "Flight to Queenstown Alpine Capital",
        description: "Fly south to Queenstown. Check into an alpine lakeview lodge with stunning views of the Remarkables.",
      },
      {
        day: 5,
        title: "Milford Sound Fiordland Expedition",
        description: "Fly or drive along scenic alpine corridors to cruise beneath towering waterfalls in Milford Sound.",
      },
      {
        day: 6,
        title: "Central Otago Wine & Arrowtown",
        description: "Explore the historic gold-mining settlement of Arrowtown and tour boutique wineries with chief winemakers.",
      },
      {
        day: 7,
        title: "Southern Alps Helicopter Alpine Landing",
        description: "Soar over rugged mountain peaks and land on an alpine glacier for once-in-a-lifetime photos.",
      },
      {
        day: 8,
        title: "Wanaka Lake & Wilderness Exploration",
        description: "Day trip to picturesque Lake Wanaka. Private boat to Mou Waho island nature reserve.",
      },
      {
        day: 9,
        title: "Mount Cook & Stargazing Reserve",
        description: "Visit Aoraki / Mount Cook National Park and experience the world's largest Dark Sky Reserve.",
      },
      {
        day: 10,
        title: "Christchurch Departure",
        description: "Scenic drive through Canterbury Plains to Christchurch Airport for your return departure.",
      },
    ],
    included: [
      "9 nights in luxury 5-star lodges and boutique hotels",
      "Private chauffeured luxury SUV throughout",
      "Helicopter glacier landing and Milford Sound cruise",
      "Private Maori cultural guide and geothermal permits",
      "Domestic flights within New Zealand",
    ],
    destinationSlug: "new-zealand",
  },
];

export const COMPANY_DETAILS = {
  name: "Avoir Travel",
  legalName: "Avoir Travel Private Limited",
  phone: "+91 87542 20929",
  phoneTel: "tel:+918754220929",
  whatsappNumber: "+918754220929",
  email: "info@avoirtravel.com",
  address: "43, Residency Road, Museum Road, Shanthala Nagar, Ashok Nagar, Bengaluru, Karnataka 560025, India",
  instagram: "https://www.instagram.com/avoirtravel/",
  workingHours: "Monday – Saturday: 9:30 AM – 7:30 PM (IST)",
  tagline: "The World, Beyond the Ordinary.",
  description: "Bespoke international journeys, crafted with care, for travellers who seek more.",
  stats: {
    destinations: "40+",
    satisfiedTravelers: "5,000+",
    tailoredTrips: "1,200+",
    rating: "4.9 / 5.0",
  },
};

export const VISA_COUNTRIES = [
  { region: "Europe (Schengen)", countries: ["France", "Switzerland", "Italy", "Spain", "Germany", "Austria", "Greece", "Netherlands", "Portugal", "Sweden", "Denmark", "Norway", "Finland", "Iceland", "Belgium", "Czech Republic", "Poland", "Hungary", "Malta", "Luxembourg", "Estonia"] },
  { region: "Middle East", countries: ["Dubai (UAE)", "Qatar", "Saudi Arabia", "Oman", "Jordan"] },
  { region: "Oceania", countries: ["Australia", "New Zealand"] },
  { region: "South & Southeast Asia", countries: ["Singapore", "Malaysia", "Indonesia (Bali)", "Thailand", "Vietnam", "Sri Lanka"] },
  { region: "Islands", countries: ["Maldives", "Mauritius", "Seychelles"] },
];
