export type Category = "rooftop" | "historic" | "remote";
export type StayTier = "value" | "boutique" | "luxury";
export type Stars = 1 | 2 | 3 | 4 | 5;
export type AmenityKey =
  | "rooftop"
  | "pool"
  | "spa"
  | "kitchen"
  | "breakfast"
  | "ac"
  | "accessible"
  | "wifi"
  | "parking"
  | "gym"
  | "restaurant"
  | "bar"
  | "desk24"
  | "nonsmoking"
  | "elevator"
  | "shuttle"
  | "roomservice"
  | "pets";

/** True only where the listing text above confirms the feature. */
export type Features = Record<AmenityKey, boolean>;

export interface Stay {
  id: string;
  name: string;
  neighborhood: string;
  /** Official Lisbon freguesia (parish). */
  district: string;
  highlight: string;
  description: string;
  price: number;
  tier: StayTier;
  /** Official hotel star classification. Null when the hotel has none. */
  stars: Stars | null;
  features: Features;
  image: string;
  amenities: string[];
  vibes: string[];
  categories: Category[];
  bookingUrl: string;
}

export const img = (id: string) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1200&q=80`;
