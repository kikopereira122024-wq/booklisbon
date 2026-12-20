import { describe, expect, it } from "vitest";
import { filterStays, sortStays, stays } from "../data/stays";

describe("filterStays", () => {
  it("Under €120 shows only stays below 120", () => {
    expect(filterStays(stays, "budget", "").every((s) => s.price < 120)).toBe(true);
  });
  it("search matches neighborhood", () => {
    expect(filterStays(stays, "all", "santos").map((s) => s.neighborhood)).toEqual(["Santos"]);
  });
  it("search matches vibe", () => {
    expect(filterStays(stays, "all", "romantic").length).toBe(2);
  });
  it("matches hotel names without accents", () => {
    expect(filterStays(stays, "all", "palacio principe real").map((s) => s.id)).toEqual(["palacio-principe-real"]);
  });
  it("matches all search words across hotel fields, ignoring case and punctuation", () => {
    expect(filterStays(stays, "all", "  ALFAMA, rooftop pool ").map((s) => s.id)).toEqual(["memmo-alfama"]);
  });
  it("searches amenities", () => {
    expect(filterStays(stays, "all", "kitchenette spa").map((s) => s.id)).toEqual(["the-lumiares"]);
  });
  it("requires every search term and respects the active collection", () => {
    expect(filterStays(stays, "budget", "memmo")).toEqual([]);
    expect(filterStays(stays, "all", "alfama nonexistent")).toEqual([]);
  });
});

describe("sortStays", () => {
  it("preserves the curated standard order", () => {
    expect(sortStays(stays, "standard").map((s) => s.id)).toEqual(stays.map((s) => s.id));
  });
  it("sorts prices from lowest to highest", () => {
    expect(sortStays(stays, "price-low").map((s) => s.price)).toEqual([95, 95, 105, 125, 150, 150, 150, 160, 180, 195, 210, 220, 250, 260, 260, 280, 300, 320]);
  });
  it("sorts prices from highest to lowest", () => {
    expect(sortStays(stays, "price-high").map((s) => s.price)).toEqual([320, 300, 280, 260, 260, 250, 220, 210, 195, 180, 160, 150, 150, 150, 125, 105, 95, 95]);
  });
  it("sorts editorial tiers from value to luxury, keeping ties stable", () => {
    expect(sortStays(stays, "tier-low").map((s) => s.id)).toEqual(["the-independente", "hf-fenix-urban", "ikonik-lisboa", "hotel-acta-moa", "memmo-alfama", "santiago-de-alfama", "as-janelas-verdes", "lumen-hotel", "hotel-da-estrela", "vincci-alfama", "docas-hotel-lisbon", "the-lumiares", "palacio-principe-real", "pestana-palace", "palacio-do-governador", "hotel-avenida-palace", "memmo-principe-real", "palacio-ludovice"]);
  });
  it("sorts editorial tiers from luxury to value", () => {
    expect(sortStays(stays, "tier-high").map((s) => s.tier)).toEqual(["luxury", "luxury", "luxury", "luxury", "luxury", "luxury", "luxury", "boutique", "boutique", "boutique", "boutique", "boutique", "boutique", "boutique", "value", "value", "value", "value"]);
  });
  it("does not mutate listings when changing sort order", () => {
    const original = stays.map((s) => s.id);
    sortStays(stays, "price-low");
    expect(stays.map((s) => s.id)).toEqual(original);
  });
});
