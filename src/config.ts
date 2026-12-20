// Web3Forms access key. This key is public by design: it only tells Web3Forms
// which inbox receives the "Submit a Property" form.
// Get it at https://web3forms.com (enter your email, then copy the key from the email).
export const WEB3FORMS_ACCESS_KEY = "2139949c-a0e9-4b7d-b977-a5fb022a19d3";

// Travelpayouts partner ID (called "marker"). Leave empty until you have it.
// When set, every Agoda link goes through Travelpayouts so bookings earn a commission.
export const TRAVELPAYOUTS_MARKER = "";

// Agoda program link details used by Travelpayouts (from Travelpayouts' Agoda offer page).
const AGODA_CLICK_BASE = "https://c104.travelpayouts.com/click";
const AGODA_PROMO_ID = "2854";

/** Wrap Agoda links in a Travelpayouts tracking link. Other links are unchanged. */
export function affiliateUrl(url: string): string {
  if (TRAVELPAYOUTS_MARKER === "" || !url.includes("agoda.com")) return url;
  const params = new URLSearchParams({
    shmarker: TRAVELPAYOUTS_MARKER,
    promo_id: AGODA_PROMO_ID,
    source_type: "customlink",
    type: "click",
    custom_url: url,
  });
  return `${AGODA_CLICK_BASE}?${params.toString()}`;
}
