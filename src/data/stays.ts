import { moreStays } from "./stays-more";
import { img, type AmenityKey, type Category, type Stars, type Stay, type StayTier } from "./stay-types";
export type { AmenityKey, Category, Features, Stars, Stay, StayTier } from "./stay-types";

const coreStays: Stay[] = [
  {
    id: "memmo-alfama",
    name: "Memmo Alfama",
    neighborhood: "Alfama",
    district: "Santa Maria Maior",
    highlight: "Minimalist hideaway with a rooftop pool over Alfama’s red roofs.",
    description:
      "A boutique hotel set among the lanes of Lisbon’s oldest quarter, built around a former bakery and shoe-polish factory. Its terrace and plunge pool look straight across the rooftops to the Tagus.",
    price: 195,
    tier: "boutique",
    stars: 4,
    features: {
      rooftop: true, pool: true, spa: false, kitchen: false, breakfast: true, ac: true,
      accessible: true, wifi: true, parking: true, gym: true, restaurant: false, bar: true,
      desk24: true, nonsmoking: true, elevator: false, shuttle: false, roomservice: false, pets: false,
    },
    image: img("photo-1571896349842-33c89424de2d"),
    amenities: [
      "Rooftop plunge pool",
      "Terrace wine bar",
      "Breakfast available",
      "Air conditioning",
      "Accessible rooms",
      "Fitness center",
      "Parking",
      "Free Wi-Fi",
      "24-hour front desk",
      "Non-smoking rooms",
    ],
    vibes: ["views", "romantic", "design"],
    categories: ["rooftop", "historic"],
    bookingUrl: "https://www.agoda.com/memmo-alfama-design-hotels/hotel/lisbon-pt.html",
  },
  {
    id: "the-lumiares",
    name: "The Lumiares Hotel & Spa",
    neighborhood: "Bairro Alto",
    district: "Misericórdia",
    highlight: "Apartment-style suites with kitchens and a castle-view rooftop.",
    description:
      "Housed in an 18th-century palace beside the Miradouro de São Pedro de Alcântara, every suite has its own kitchenette and living space, which makes longer working stays easy. The rooftop bar faces São Jorge Castle.",
    price: 220,
    tier: "luxury",
    stars: 5,
    features: {
      rooftop: true, pool: false, spa: true, kitchen: true, breakfast: true, ac: true,
      accessible: true, wifi: true, parking: true, gym: true, restaurant: true, bar: true,
      desk24: true, nonsmoking: true, elevator: false, shuttle: true, roomservice: true, pets: true,
    },
    image: img("photo-1505693416388-ac5ce068fe85"),
    amenities: [
      "Kitchenette in every suite",
      "Rooftop restaurant and bar",
      "Spa, sauna and gym",
      "Breakfast available",
      "Accessible rooms",
      "Air conditioning",
      "Parking",
      "Airport shuttle",
      "Room service",
      "Free Wi-Fi",
    ],
    vibes: ["views", "work", "city"],
    categories: ["rooftop", "remote"],
    bookingUrl: "https://www.agoda.com/the-lumiares-hotel-spa_2/hotel/lisbon-pt.html",
  },
  {
    id: "palacio-principe-real",
    name: "Palácio Príncipe Real",
    neighborhood: "Príncipe Real",
    district: "Santo António",
    highlight: "A 19th-century palace with a private garden and heated pool.",
    description:
      "An intimate palace hotel hidden behind garden walls in one of Lisbon’s most elegant neighbourhoods, a short walk from its concept stores and the Jardim do Príncipe Real.",
    price: 260,
    tier: "luxury",
    stars: 5,
    features: {
      rooftop: false, pool: true, spa: true, kitchen: false, breakfast: true, ac: true,
      accessible: true, wifi: true, parking: true, gym: false, restaurant: true, bar: true,
      desk24: true, nonsmoking: true, elevator: false, shuttle: true, roomservice: false, pets: false,
    },
    image: img("photo-1582719478250-c89cae4dc85b"),
    amenities: [
      "Heated outdoor pool",
      "Private garden",
      "Breakfast included",
      "Restaurant EVOO and Mick's Bar",
      "Paz wellness room",
      "Accessible rooms",
      "Air conditioning",
      "Parking",
      "24-hour front desk",
      "Free Wi-Fi",
    ],
    vibes: ["garden", "calm", "historic"],
    categories: ["historic", "remote"],
    // This hotel has no Agoda listing; link to its official booking site.
    bookingUrl: "https://www.palacioprincipereal.com/",
  },
  {
    id: "santiago-de-alfama",
    name: "Santiago de Alfama",
    neighborhood: "Alfama",
    district: "Santa Maria Maior",
    highlight: "A restored 15th-century palace on the road to the castle.",
    description:
      "Original stonework and calm, light-filled rooms in a palace on the hill below São Jorge Castle. Some suites look out over the river and the rooftops of Alfama.",
    price: 210,
    tier: "boutique",
    stars: 5,
    features: {
      rooftop: false, pool: false, spa: true, kitchen: false, breakfast: true, ac: true,
      accessible: true, wifi: true, parking: true, gym: false, restaurant: true, bar: true,
      desk24: true, nonsmoking: true, elevator: false, shuttle: true, roomservice: false, pets: false,
    },
    image: img("photo-1611892440504-42a792e24d32"),
    amenities: [
      "River-view suites",
      "Restaurant Audreys Cafe",
      "Bar",
      "Breakfast",
      "Massage and beauty treatments",
      "Accessible rooms",
      "Air conditioning",
      "Free parking",
      "Airport shuttle",
      "24-hour front desk",
    ],
    vibes: ["historic", "romantic", "views"],
    categories: ["historic"],
    bookingUrl: "https://www.agoda.com/santiago-de-alfama-boutique-hotel_10/hotel/lisbon-pt.html",
  },
  {
    id: "as-janelas-verdes",
    name: "As Janelas Verdes",
    neighborhood: "Santos",
    district: "Estrela",
    highlight: "An 18th-century townhouse next to the Ancient Art Museum.",
    description:
      "A quiet residence on Rua das Janelas Verdes with a leafy courtyard, a top-floor library and glimpses of the river, right beside the National Museum of Ancient Art.",
    price: 150,
    tier: "boutique",
    stars: 4,
    features: {
      rooftop: false, pool: false, spa: false, kitchen: false, breakfast: true, ac: true,
      accessible: false, wifi: true, parking: true, gym: false, restaurant: false, bar: true,
      desk24: true, nonsmoking: true, elevator: true, shuttle: true, roomservice: true, pets: false,
    },
    image: img("photo-1590490360182-c33d57733427"),
    amenities: [
      "Courtyard garden",
      "Rooftop library lounge",
      "Breakfast available",
      "Bar",
      "Air conditioning",
      "Free Wi-Fi",
      "Private parking",
      "Airport shuttle",
      "Room service",
      "Elevator",
    ],
    vibes: ["historic", "quiet", "garden"],
    categories: ["historic"],
    bookingUrl: "https://www.agoda.com/as-janelas-verdes-lisbon-heritage-collection/hotel/lisbon-pt.html",
  },
  {
    id: "the-independente",
    name: "The Independente Suites & Terrace",
    neighborhood: "Príncipe Real",
    district: "Misericórdia",
    highlight: "Stylish suites and rooms beside the São Pedro de Alcântara viewpoint.",
    description:
      "A lively, design-led stay in a grand old building facing one of Lisbon’s best viewpoints, with simpler rooms for travellers on a budget and a terrace looking over the city.",
    price: 95,
    tier: "value",
    stars: null,
    features: {
      rooftop: true, pool: false, spa: false, kitchen: true, breakfast: true, ac: true,
      accessible: false, wifi: true, parking: false, gym: false, restaurant: true, bar: true,
      desk24: true, nonsmoking: true, elevator: true, shuttle: false, roomservice: false, pets: false,
    },
    image: img("photo-1522708323590-d24dbb6b0267"),
    amenities: [
      "City-view terrace",
      "Restaurant and bar Decadente",
      "Breakfast served daily",
      "Shared kitchen",
      "Air conditioning",
      "Free Wi-Fi",
      "24-hour front desk",
      "Elevator",
      "Non-smoking rooms",
    ],
    vibes: ["views", "budget", "work"],
    categories: ["rooftop", "remote"],
    bookingUrl: "https://www.agoda.com/the-independente-suites-terrace_11/hotel/lisbon-pt.html",
  },
];

export const stays: Stay[] = [...coreStays, ...moreStays];

export type FilterId = "all" | Category | "budget";

export const filters: { id: FilterId; label: string }[] = [
  { id: "all", label: "All" },
  { id: "rooftop", label: "Rooftop Views" },
  { id: "historic", label: "Alfama & Historic" },
  { id: "remote", label: "Remote Work Ready" },
  { id: "budget", label: "Under €120" },
];

/** Common words that should also find a feature with another name. */
const searchAliases: Record<string, string[]> = {
  swim: ["pool"], swimming: ["pool"], internet: ["wifi"], fitness: ["gym"],
  massage: ["massage", "spa"], wellness: ["spa", "massage"], spa: ["spa", "massage"],
  balcony: ["terrace"], view: ["view", "views"], views: ["view", "views"], roof: ["rooftop"],
  gym: ["gym", "fitness"], wifi: ["wifi"], pet: ["pets"], pets: ["pets"], dog: ["pets"], dogs: ["pets"],
};

/** All text of a stay that the search box looks at. True features add their names too. */
function searchableText(stay: Stay): string {
  const featureWords = amenityOptions.filter((option) => stay.features[option.id]).flatMap((option) => [option.id, option.label]);
  return normalizeSearch([stay.name, stay.neighborhood, stay.district, stay.highlight, stay.description, stay.tier, ...stay.amenities, ...stay.vibes, ...featureWords].join(" "));
}

export function filterStays(list: Stay[], filter: FilterId, query: string): Stay[] {
  const terms = normalizeSearch(query).split(" ").filter(Boolean);
  return list.filter((s) => {
    const byFilter =
      filter === "all" ? true : filter === "budget" ? s.price < 120 : s.categories.includes(filter);
    if (!byFilter) return false;
    const searchable = searchableText(s);
    return terms.every((term) => [term, ...(searchAliases[term] ?? [])].some((word) => searchable.includes(word)));
  });
}

export type StayOptions = {
  minStars: Stars | null;
  maxStars: Stars | null;
  districts: string[];
  minPrice: number | null;
  maxPrice: number | null;
  amenities: AmenityKey[];
};

export const emptyOptions: StayOptions = { minStars: null, maxStars: null, districts: [], minPrice: null, maxPrice: null, amenities: [] };

export const starOptions: Stars[] = [1, 2, 3, 4, 5];

export const amenityOptions: { id: AmenityKey; label: string }[] = [
  { id: "rooftop", label: "Rooftop" },
  { id: "pool", label: "Pool" },
  { id: "spa", label: "Spa" },
  { id: "kitchen", label: "Kitchen" },
  { id: "breakfast", label: "Breakfast" },
  { id: "ac", label: "Air conditioning" },
  { id: "accessible", label: "Accessible rooms" },
  { id: "wifi", label: "Free Wi-Fi" },
  { id: "parking", label: "Parking" },
  { id: "gym", label: "Gym" },
  { id: "restaurant", label: "Restaurant" },
  { id: "bar", label: "Bar" },
  { id: "desk24", label: "24-hour front desk" },
  { id: "nonsmoking", label: "Non-smoking rooms" },
  { id: "elevator", label: "Elevator" },
  { id: "shuttle", label: "Airport shuttle" },
  { id: "roomservice", label: "Room service" },
  { id: "pets", label: "Pets allowed" },
];

/** The 24 official freguesias (parishes) of Lisbon. */
export const lisbonDistricts = [
  "Ajuda",
  "Alcântara",
  "Alvalade",
  "Areeiro",
  "Arroios",
  "Avenidas Novas",
  "Beato",
  "Belém",
  "Benfica",
  "Campo de Ourique",
  "Campolide",
  "Carnide",
  "Estrela",
  "Lumiar",
  "Marvila",
  "Misericórdia",
  "Olivais",
  "Parque das Nações",
  "Penha de França",
  "Santa Clara",
  "Santa Maria Maior",
  "Santo António",
  "São Domingos de Benfica",
  "São Vicente",
];

/** URL-safe slug for a district name, without accents (e.g. "Misericórdia" -> "misericordia"). */
export function districtSlug(name: string): string {
  return normalizeSearch(name).replace(/ /g, "-");
}

/** URL slug for a search, e.g. "rooftop pool" -> "rooftop-pool". */
export function searchSlug(query: string): string {
  return normalizeSearch(query).replace(/ /g, "-");
}

/** Turns the slug in /stays/<slug> back into search words, e.g. "rooftop-pool" -> "rooftop pool". */
export function queryFromSlug(slug: string): string {
  return normalizeSearch(slug).replace(/-/g, " ");
}

/** Finds the district name for a slug, or undefined when no Lisbon district matches. */
export function districtBySlug(slug: string): string | undefined {
  return lisbonDistricts.find((district) => districtSlug(district) === slug);
}

/** Finds a stay by its page slug (the stay id). */
export function stayBySlug(slug: string): Stay | undefined {
  return stays.find((stay) => stay.id === slug);
}

/** All stays we list in one district. */
export function staysInDistrict(district: string): Stay[] {
  return stays.filter((stay) => stay.district === district);
}

/** How many stays we list in each district. */
export const districtCounts: Record<string, number> = Object.fromEntries(
  lisbonDistricts.map((district) => [district, stays.filter((stay) => stay.district === district).length]),
);

export function hasOptions(options: StayOptions): boolean {
  return options.minStars !== null || options.maxStars !== null || options.districts.length > 0 || options.minPrice !== null || options.maxPrice !== null || options.amenities.length > 0;
}

/** How many choices the user has made. Each field or pick counts as one, and a price or star range counts as one. */
export function countOptions(options: StayOptions): number {
  return (
    (options.minStars !== null || options.maxStars !== null ? 1 : 0) +
    options.districts.length +
    (options.minPrice !== null || options.maxPrice !== null ? 1 : 0) +
    options.amenities.length
  );
}

export function matchesOptions(stay: Stay, options: StayOptions): boolean {
  if (options.minStars !== null || options.maxStars !== null) {
    if (stay.stars === null) return false;
    if (options.minStars !== null && stay.stars < options.minStars) return false;
    if (options.maxStars !== null && stay.stars > options.maxStars) return false;
  }
  if (options.districts.length > 0 && !options.districts.includes(stay.district)) return false;
  if (options.minPrice !== null && stay.price < options.minPrice) return false;
  if (options.maxPrice !== null && stay.price > options.maxPrice) return false;
  return options.amenities.every((key) => stay.features[key]);
}

export function filterByOptions(list: Stay[], options: StayOptions): Stay[] {
  return list.filter((stay) => matchesOptions(stay, options));
}

function normalizeSearch(value: string): string {
  return value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
}

export const sortOptions = [
  { id: "standard", label: "Standard order" },
  { id: "price-low", label: "Price: low to high" },
  { id: "price-high", label: "Price: high to low" },
  { id: "tier-low", label: "Tier: low to high" },
  { id: "tier-high", label: "Tier: high to low" },
] as const;

export type SortId = (typeof sortOptions)[number]["id"];
export const tierLabels: Record<StayTier, string> = { value: "Value", boutique: "Boutique", luxury: "Luxury" };
const tierRank: Record<StayTier, number> = { value: 1, boutique: 2, luxury: 3 };

export function isSortId(value: string): value is SortId {
  return sortOptions.some((option) => option.id === value);
}

export function sortStays(list: Stay[], order: SortId): Stay[] {
  if (order === "standard") return [...list];
  return list.toSorted((a, b) => {
    if (order === "price-low") return a.price - b.price;
    if (order === "price-high") return b.price - a.price;
    if (order === "tier-low") return tierRank[a.tier] - tierRank[b.tier];
    return tierRank[b.tier] - tierRank[a.tier];
  });
}
