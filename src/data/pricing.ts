/**
 * Single source of truth for pricing. Used by the homepage pricing section,
 * /pricing, /pricing.md, llms.txt and the SoftwareApplication JSON-LD offers.
 */

export interface Tier {
  /** Events per month included in this tier. */
  events: number;
  /** Monthly price in USD. 0 = free. */
  price: number;
}

export const currency = "USD";

export const tiers: Tier[] = [
  { events: 20_000, price: 0 },
  { events: 200_000, price: 10 },
  { events: 1_000_000, price: 20 },
  { events: 2_000_000, price: 40 },
  { events: 5_000_000, price: 75 },
  { events: 10_000_000, price: 140 },
  { events: 20_000_000, price: 240 },
  { events: 30_000_000, price: 300 },
  { events: 50_000_000, price: 450 },
  { events: 100_000_000, price: 750 },
  { events: 200_000_000, price: 1200 },
  { events: 500_000_000, price: 2000 },
];

export const freeTier = tiers[0];
export const firstPaidTier = tiers[1];
export const lastTier = tiers[tiers.length - 1];

/** Above this many events/month, pricing is by agreement. */
export const contactThreshold = lastTier.events;

/** Included in every plan, free or paid. */
export const planFeatures = [
  "Unlimited Apps",
  "EU or US data residency",
  "Built-in Dashboard",
  "Live View Dashboard",
  "Session Timeline",
  "Export to CSV",
  "MCP server for AI assistants",
  "Read-only REST API",
  "SDKs for popular platforms",
  "100% Data Ownership",
];

export const formatEvents = (n: number) => n.toLocaleString("en-US");
export const formatPrice = (price: number) =>
  price === 0 ? "Free" : `$${price.toLocaleString("en-US")}`;
export const formatPricePerMonth = (price: number) =>
  price === 0 ? "Free" : `$${price.toLocaleString("en-US")}/month`;

export const pricingNotes = {
  /** One-line answer to "what does it cost?", shown under the pricing headings. */
  tagline: `Free up to ${formatEvents(freeTier.events)} events a month, then from ${formatPricePerMonth(firstPaidTier.price)}. No overage fees.`,
  billing: "Billed monthly in USD. Cancel any time.",
  noCreditCard: "No credit card required for the free plan.",
  overage:
    "There are no overage fees. We email you when you're close to your plan's monthly limit; if you exceed it, analytics pause until you upgrade or the next month starts.",
  /** What happens when you outgrow a tier. Rendered directly under the tier table. */
  nextTier:
    "Plans don't change automatically. Upgrade to the next tier whenever you need to. Exceed your tier's limit and analytics pause until you upgrade or the next month starts.",
};
