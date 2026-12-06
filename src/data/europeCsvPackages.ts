export interface EuropeCsvPackage {
  code: string;
  nights: string;
  title: string;
  price: string;
  places: string[];
  destinations: string[];
  itinerary: { day: number; title: string; description: string }[];
}

function buildItinerary(
  stops: { city: string; nights: number }[]
): { day: number; title: string; description: string }[] {
  const days: { day: number; title: string; description: string }[] = [];
  let currentDay = 1;

  stops.forEach((stop, stopIdx) => {
    for (let n = 0; n < stop.nights; n++) {
      if (currentDay === 1) {
        days.push({
          day: currentDay,
          title: `Arrival in ${stop.city}`,
          description: `Arrive in ${stop.city}, transfer to your hotel, and enjoy an evening at leisure.`,
        });
      } else if (n === 0 && stopIdx > 0) {
        days.push({
          day: currentDay,
          title: `Transfer to ${stop.city}`,
          description: `Travel to ${stop.city}, check in to your hotel, and explore the local neighborhood.`,
        });
      } else {
        days.push({
          day: currentDay,
          title: `Explore ${stop.city}`,
          description: `Full day of curated sightseeing, cultural landmarks, and leisure in ${stop.city}.`,
        });
      }
      currentDay++;
    }
  });

  const lastCity = stops[stops.length - 1]?.city ?? "Europe";
  days.push({
    day: currentDay,
    title: `Departure from ${lastCity}`,
    description: `Check out after breakfast and transfer to the airport for your onward flight.`,
  });

  return days;
}

export const EUROPE_CSV_PACKAGES: EuropeCsvPackage[] = [
  {
    code: "Europe 01",
    nights: "6 Nights",
    title: "Amsterdam (2) + Brussels (2) + Paris (2) - Budget Package",
    price: "₹2,00,000/-",
    places: ["Amsterdam (2N)", "Brussels (2N)", "Paris (2N)"],
    destinations: ["netherlands", "belgium", "france"],
    itinerary: buildItinerary([
      { city: "Amsterdam", nights: 2 },
      { city: "Brussels", nights: 2 },
      { city: "Paris", nights: 2 },
    ]),
  },
  {
    code: "Europe 1.1",
    nights: "6 Nights",
    title: "Amsterdam (2) + Brussels (2) + Paris (2)",
    price: "₹2,25,000/-",
    places: ["Amsterdam (2N)", "Brussels (2N)", "Paris (2N)"],
    destinations: ["netherlands", "belgium", "france"],
    itinerary: buildItinerary([
      { city: "Amsterdam", nights: 2 },
      { city: "Brussels", nights: 2 },
      { city: "Paris", nights: 2 },
    ]),
  },
  {
    code: "Europe 02",
    nights: "7 Nights",
    title: "Amsterdam (2) + Brussels (2) + Paris (3)",
    price: "₹2,40,000/-",
    places: ["Amsterdam (2N)", "Brussels (2N)", "Paris (3N)"],
    destinations: ["netherlands", "belgium", "france"],
    itinerary: buildItinerary([
      { city: "Amsterdam", nights: 2 },
      { city: "Brussels", nights: 2 },
      { city: "Paris", nights: 3 },
    ]),
  },
  {
    code: "Europe 2.1",
    nights: "7 Nights",
    title: "Amsterdam (2) + Brussels (2) + Paris (3) (Disneyland Special Package)",
    price: "₹2,55,000/-",
    places: ["Amsterdam (2N)", "Brussels (2N)", "Paris & Disneyland (3N)"],
    destinations: ["netherlands", "belgium", "france"],
    itinerary: buildItinerary([
      { city: "Amsterdam", nights: 2 },
      { city: "Brussels", nights: 2 },
      { city: "Paris & Disneyland", nights: 3 },
    ]),
  },
  {
    code: "Europe 03",
    nights: "7 Nights",
    title: "Paris (3) + Swiss (3) + Milan (1)",
    price: "₹2,90,000/-",
    places: ["Paris (3N)", "Switzerland (3N)", "Milan (1N)"],
    destinations: ["france", "switzerland", "italy"],
    itinerary: buildItinerary([
      { city: "Paris", nights: 3 },
      { city: "Switzerland", nights: 3 },
      { city: "Milan", nights: 1 },
    ]),
  },
  {
    code: "Europe 04",
    nights: "8 Nights",
    title: "Paris (3) + Florence (2) + Rome (3)",
    price: "₹2,85,000/-",
    places: ["Paris (3N)", "Florence (2N)", "Rome (3N)"],
    destinations: ["france", "italy"],
    itinerary: buildItinerary([
      { city: "Paris", nights: 3 },
      { city: "Florence", nights: 2 },
      { city: "Rome", nights: 3 },
    ]),
  },
  {
    code: "Europe 05",
    nights: "6 Nights",
    title: "Prague (2) + Vienna (2) + Budapest (2)",
    price: "₹1,80,000/-",
    places: ["Prague (2N)", "Vienna (2N)", "Budapest (2N)"],
    destinations: ["the-czech-republic", "austria", "hungary"],
    itinerary: buildItinerary([
      { city: "Prague", nights: 2 },
      { city: "Vienna", nights: 2 },
      { city: "Budapest", nights: 2 },
    ]),
  },
  {
    code: "Europe 06",
    nights: "5 Nights",
    title: "Helsinki (3) + Rovaniemi (2) - Northern Lights",
    price: "₹2,40,000/-",
    places: ["Helsinki (3N)", "Rovaniemi (2N)"],
    destinations: ["finland"],
    itinerary: buildItinerary([
      { city: "Helsinki", nights: 3 },
      { city: "Rovaniemi", nights: 2 },
    ]),
  },
  {
    code: "Europe 07",
    nights: "6 Nights",
    title: "Paris (3) + Rome (3)",
    price: "₹2,40,000/-",
    places: ["Paris (3N)", "Rome (3N)"],
    destinations: ["france", "italy"],
    itinerary: buildItinerary([
      { city: "Paris", nights: 3 },
      { city: "Rome", nights: 3 },
    ]),
  },
  {
    code: "Europe 08",
    nights: "6 Nights",
    title: "Madrid (2) + Valencia (1) + Barcelona (3)",
    price: "₹2,30,000/-",
    places: ["Madrid (2N)", "Valencia (1N)", "Barcelona (3N)"],
    destinations: ["spain"],
    itinerary: buildItinerary([
      { city: "Madrid", nights: 2 },
      { city: "Valencia", nights: 1 },
      { city: "Barcelona", nights: 3 },
    ]),
  },
  {
    code: "Europe 09",
    nights: "6 Nights",
    title: "Milan (2) + Florence (2) + Rome (2)",
    price: "₹2,25,000/-",
    places: ["Milan (2N)", "Florence (2N)", "Rome (2N)"],
    destinations: ["italy"],
    itinerary: buildItinerary([
      { city: "Milan", nights: 2 },
      { city: "Florence", nights: 2 },
      { city: "Rome", nights: 2 },
    ]),
  },
  {
    code: "Europe 10",
    nights: "8 Nights",
    title: "Milan (2) + Florence (2) + Amalfi (2) + Rome (2)",
    price: "₹2,80,000/-",
    places: ["Milan (2N)", "Florence (2N)", "Amalfi (2N)", "Rome (2N)"],
    destinations: ["italy"],
    itinerary: buildItinerary([
      { city: "Milan", nights: 2 },
      { city: "Florence", nights: 2 },
      { city: "Amalfi", nights: 2 },
      { city: "Rome", nights: 2 },
    ]),
  },
  {
    code: "Europe 11",
    nights: "9 Nights",
    title: "Prague (2) + Munich (2) + Vienna (2) + Bratislava (1) + Budapest (2)",
    price: "₹2,65,000/-",
    places: ["Prague (2N)", "Munich (2N)", "Vienna (2N)", "Bratislava (1N)", "Budapest (2N)"],
    destinations: ["the-czech-republic", "germany", "austria", "slovakia", "hungary"],
    itinerary: buildItinerary([
      { city: "Prague", nights: 2 },
      { city: "Munich", nights: 2 },
      { city: "Vienna", nights: 2 },
      { city: "Bratislava", nights: 1 },
      { city: "Budapest", nights: 2 },
    ]),
  },
  {
    code: "Europe 12",
    nights: "10 Nights",
    title: "Amsterdam (2) + Brussels (2) + Paris (3) + Swiss (3)",
    price: "₹4,20,000/-",
    places: ["Amsterdam (2N)", "Brussels (2N)", "Paris (3N)", "Switzerland (3N)"],
    destinations: ["netherlands", "belgium", "france", "switzerland"],
    itinerary: buildItinerary([
      { city: "Amsterdam", nights: 2 },
      { city: "Brussels", nights: 2 },
      { city: "Paris", nights: 3 },
      { city: "Switzerland", nights: 3 },
    ]),
  },
  {
    code: "Europe 13",
    nights: "14 Nights",
    title: "Amsterdam (2) + Brussels (2) + Paris (3) + Swiss (3) + Florence (2) + Rome (2)",
    price: "₹5,55,000/-",
    places: ["Amsterdam (2N)", "Brussels (2N)", "Paris (3N)", "Switzerland (3N)", "Florence (2N)", "Rome (2N)"],
    destinations: ["netherlands", "belgium", "france", "switzerland", "italy"],
    itinerary: buildItinerary([
      { city: "Amsterdam", nights: 2 },
      { city: "Brussels", nights: 2 },
      { city: "Paris", nights: 3 },
      { city: "Switzerland", nights: 3 },
      { city: "Florence", nights: 2 },
      { city: "Rome", nights: 2 },
    ]),
  },
  {
    code: "Europe 14",
    nights: "14 Nights",
    title: "Amsterdam (3) + Paris (3) + Nice (2) + Zurich (2) + Rome (2) + Barcelona (2)",
    price: "₹5,20,000/-",
    places: ["Amsterdam (3N)", "Paris (3N)", "Nice (2N)", "Zurich (2N)", "Rome (2N)", "Barcelona (2N)"],
    destinations: ["netherlands", "france", "switzerland", "italy", "spain"],
    itinerary: buildItinerary([
      { city: "Amsterdam", nights: 3 },
      { city: "Paris", nights: 3 },
      { city: "Nice", nights: 2 },
      { city: "Zurich", nights: 2 },
      { city: "Rome", nights: 2 },
      { city: "Barcelona", nights: 2 },
    ]),
  },
  {
    code: "Europe 15",
    nights: "9 Nights",
    title: "Paris (3) + Rome (3) + Barcelona (3)",
    price: "₹3,50,000/-",
    places: ["Paris (3N)", "Rome (3N)", "Barcelona (3N)"],
    destinations: ["france", "italy", "spain"],
    itinerary: buildItinerary([
      { city: "Paris", nights: 3 },
      { city: "Rome", nights: 3 },
      { city: "Barcelona", nights: 3 },
    ]),
  },
  {
    code: "Europe 16",
    nights: "10 Nights",
    title: "Finland (5) + Amsterdam (2) + Paris (3)",
    price: "₹4,20,000/-",
    places: ["Finland (5N)", "Amsterdam (2N)", "Paris (3N)"],
    destinations: ["finland", "netherlands", "france"],
    itinerary: buildItinerary([
      { city: "Finland", nights: 5 },
      { city: "Amsterdam", nights: 2 },
      { city: "Paris", nights: 3 },
    ]),
  },
  {
    code: "Europe 17",
    nights: "5 Nights",
    title: "Lucerne (3) + Zurich (2) - Swiss Only",
    price: "₹2,10,000/-",
    places: ["Lucerne (3N)", "Zurich (2N)"],
    destinations: ["switzerland"],
    itinerary: buildItinerary([
      { city: "Lucerne", nights: 3 },
      { city: "Zurich", nights: 2 },
    ]),
  },
  {
    code: "Europe 18",
    nights: "6 Nights",
    title: "Prague (2) + Vienna (2) + Budapest (2) - Budget Package",
    price: "₹1,40,000/-",
    places: ["Prague (2N)", "Vienna (2N)", "Budapest (2N)"],
    destinations: ["the-czech-republic", "austria", "hungary"],
    itinerary: buildItinerary([
      { city: "Prague", nights: 2 },
      { city: "Vienna", nights: 2 },
      { city: "Budapest", nights: 2 },
    ]),
  },
  {
    code: "Europe 19",
    nights: "4 Nights",
    title: "Paris Only",
    price: "₹1,65,000/-",
    places: ["Paris (4N)"],
    destinations: ["france"],
    itinerary: buildItinerary([{ city: "Paris", nights: 4 }]),
  },
  {
    code: "Europe 20",
    nights: "8 Nights",
    title: "Spain Only (Madrid, Valencia, Barcelona)",
    price: "₹2,25,000/-",
    places: ["Madrid", "Valencia", "Barcelona (8N Total)"],
    destinations: ["spain"],
    itinerary: buildItinerary([
      { city: "Madrid", nights: 3 },
      { city: "Valencia", nights: 2 },
      { city: "Barcelona", nights: 3 },
    ]),
  },
  {
    code: "Europe 21",
    nights: "6 Nights",
    title: "Paris (3) + Barcelona (3)",
    price: "₹2,00,000/-",
    places: ["Paris (3N)", "Barcelona (3N)"],
    destinations: ["france", "spain"],
    itinerary: buildItinerary([
      { city: "Paris", nights: 3 },
      { city: "Barcelona", nights: 3 },
    ]),
  },
  {
    code: "Europe 22",
    nights: "6 Nights",
    title: "Amsterdam (2) + Brussels (2) + Paris (2) - 1.6L Budget Itinerary",
    price: "₹1,60,000/-",
    places: ["Amsterdam (2N)", "Brussels (2N)", "Paris (2N)"],
    destinations: ["netherlands", "belgium", "france"],
    itinerary: buildItinerary([
      { city: "Amsterdam", nights: 2 },
      { city: "Brussels", nights: 2 },
      { city: "Paris", nights: 2 },
    ]),
  },
  {
    code: "Europe 23",
    nights: "9 Nights",
    title: "Paris (3) + Swiss (3) + Rome (3)",
    price: "₹3,60,000/-",
    places: ["Paris (3N)", "Switzerland (3N)", "Rome (3N)"],
    destinations: ["france", "switzerland", "italy"],
    itinerary: buildItinerary([
      { city: "Paris", nights: 3 },
      { city: "Switzerland", nights: 3 },
      { city: "Rome", nights: 3 },
    ]),
  },
  {
    code: "Europe 24",
    nights: "8 Nights",
    title: "Paris (3) + Swiss (3) + Milan (2)",
    price: "₹3,20,000/-",
    places: ["Paris (3N)", "Switzerland (3N)", "Milan (2N)"],
    destinations: ["france", "switzerland", "italy"],
    itinerary: buildItinerary([
      { city: "Paris", nights: 3 },
      { city: "Switzerland", nights: 3 },
      { city: "Milan", nights: 2 },
    ]),
  },
  {
    code: "Europe 25",
    nights: "7 Nights",
    title: "Northern Lights: Helsinki (2) + Lapland (3) + Copenhagen (2)",
    price: "₹2,00,000/-",
    places: ["Helsinki (2N)", "Lapland (3N)", "Copenhagen (2N)"],
    destinations: ["finland", "denmark"],
    itinerary: buildItinerary([
      { city: "Helsinki", nights: 2 },
      { city: "Lapland", nights: 3 },
      { city: "Copenhagen", nights: 2 },
    ]),
  },
  {
    code: "Europe 26",
    nights: "6 Nights",
    title: "Iceland",
    price: "₹2,50,000/-",
    places: ["Reykjavik & Golden Circle (6N)"],
    destinations: ["iceland"],
    itinerary: buildItinerary([{ city: "Iceland", nights: 6 }]),
  },
  {
    code: "Swiss + Milan 7 N",
    nights: "7 Nights",
    title: "Swiss + Milan",
    price: "On Request",
    places: ["Switzerland", "Milan (7N Total)"],
    destinations: ["switzerland", "italy"],
    itinerary: buildItinerary([
      { city: "Switzerland", nights: 5 },
      { city: "Milan", nights: 2 },
    ]),
  },
];

