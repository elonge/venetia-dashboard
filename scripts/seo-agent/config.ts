import path from "node:path";

export type MarketCode = "GB" | "US";
export type DeviceType = "desktop" | "mobile";
export type SerpTopic = "venetia" | "mosquito_bowl" | "gilded_age" | "jane_cumming" | "age_of_innocence" | "monte_cristo";

export type SerpTarget = {
  query: string;
  market: MarketCode;
  devices: DeviceType[];
  topic: SerpTopic;
};

export const MARKETS: Record<MarketCode, { code: MarketCode; locationCode: number; languageCode: string }> = {
  GB: { code: "GB", locationCode: 2826, languageCode: "en" },
  US: { code: "US", locationCode: 2840, languageCode: "en" },
};

export const SEO_QUERIES = [
  "Venetia Stanley",
  "Venetia Stanley biography",
  "who was Venetia Stanley",
  "Venetia Stanley Asquith",
  "Venetia Stanley letters",
  "Asquith letters to Venetia Stanley",
  "Venetia Stanley Edwin Montagu",
  "why did Venetia Stanley marry Edwin Montagu",
  "Venetia Stanley after 1915",
  "Edwin Montagu",
  "Edwin Montagu biography",
  "Edwin Montagu Venetia Stanley",
  "Edwin Montagu Precipice",
  "is Precipice a true story",
] as const;

export const SERP_TARGETS: SerpTarget[] = [
  // Core evergreen Venetia / Asquith / Edwin / Precipice (GB desktop + mobile)
  ...SEO_QUERIES.map((query): SerpTarget => ({
    query,
    market: "GB",
    devices: ["desktop", "mobile"],
    topic: "venetia",
  })),
  // The Mosquito Bowl (US mobile-first)
  { query: "who dies in the mosquito bowl", market: "US", devices: ["mobile"], topic: "mosquito_bowl" },
  { query: "the mosquito bowl true story", market: "US", devices: ["mobile"], topic: "mosquito_bowl" },
  { query: "how accurate is the mosquito bowl movie", market: "US", devices: ["mobile"], topic: "mosquito_bowl" },
  { query: "george murphy mosquito bowl", market: "US", devices: ["mobile"], topic: "mosquito_bowl" },
  // The Gilded Age Season 4 (US mobile-first)
  { query: "the gilded age season 4 fact vs fiction", market: "US", devices: ["mobile"], topic: "gilded_age" },
  { query: "gilded age fact vs fiction", market: "US", devices: ["mobile"], topic: "gilded_age" },
  { query: "frederick douglass the gilded age", market: "US", devices: ["mobile"], topic: "gilded_age" },
  { query: "what year is the gilded age season 4 set in", market: "US", devices: ["mobile"], topic: "gilded_age" },
  { query: "the gilded age season 4 real characters", market: "US", devices: ["mobile"], topic: "gilded_age" },
  { query: "is agnes van rhijn based on a real person", market: "US", devices: ["mobile"], topic: "gilded_age" },
  { query: "george russell jay gould", market: "US", devices: ["mobile"], topic: "gilded_age" },
  { query: "hudson river bridge gilded age", market: "US", devices: ["mobile"], topic: "gilded_age" },
  // The Education of Jane Cumming (GB + US mobile)
  { query: "the education of jane cumming", market: "GB", devices: ["mobile"], topic: "jane_cumming" },
  { query: "the education of jane cumming", market: "US", devices: ["mobile"], topic: "jane_cumming" },
  { query: "the education of jane cumming true story", market: "GB", devices: ["mobile"], topic: "jane_cumming" },
  { query: "the education of jane cumming true story", market: "US", devices: ["mobile"], topic: "jane_cumming" },
  { query: "the education of jane cumming real story", market: "GB", devices: ["mobile"], topic: "jane_cumming" },
  { query: "the education of jane cumming real story", market: "US", devices: ["mobile"], topic: "jane_cumming" },
  { query: "jane cumming", market: "GB", devices: ["mobile"], topic: "jane_cumming" },
  { query: "jane cumming", market: "US", devices: ["mobile"], topic: "jane_cumming" },
  { query: "jane pirie", market: "GB", devices: ["mobile"], topic: "jane_cumming" },
  { query: "jane pirie", market: "US", devices: ["mobile"], topic: "jane_cumming" },
  { query: "marianne woods", market: "GB", devices: ["mobile"], topic: "jane_cumming" },
  { query: "marianne woods", market: "US", devices: ["mobile"], topic: "jane_cumming" },
  { query: "jane pirie and marianne woods", market: "GB", devices: ["mobile"], topic: "jane_cumming" },
  { query: "what happened to jane cumming", market: "GB", devices: ["mobile"], topic: "jane_cumming" },
  { query: "what happened to jane cumming", market: "US", devices: ["mobile"], topic: "jane_cumming" },
  { query: "what happened to jane pirie", market: "GB", devices: ["mobile"], topic: "jane_cumming" },
  { query: "what happened to jane pirie", market: "US", devices: ["mobile"], topic: "jane_cumming" },
  { query: "what happened to marianne woods", market: "GB", devices: ["mobile"], topic: "jane_cumming" },
  { query: "what happened to marianne woods", market: "US", devices: ["mobile"], topic: "jane_cumming" },
  // The Age of Innocence Netflix (US + GB mobile, premieres 18 Feb 2027)
  { query: "the age of innocence netflix true story", market: "US", devices: ["mobile"], topic: "age_of_innocence" },
  { query: "the age of innocence netflix true story", market: "GB", devices: ["mobile"], topic: "age_of_innocence" },
  { query: "is the age of innocence based on a true story", market: "US", devices: ["mobile"], topic: "age_of_innocence" },
  { query: "is the age of innocence based on a true story", market: "GB", devices: ["mobile"], topic: "age_of_innocence" },
  { query: "was ellen olenska a real person", market: "US", devices: ["mobile"], topic: "age_of_innocence" },
  { query: "what year is the age of innocence set in", market: "US", devices: ["mobile"], topic: "age_of_innocence" },
  { query: "the age of innocence netflix", market: "US", devices: ["mobile"], topic: "age_of_innocence" },
  { query: "the age of innocence netflix", market: "GB", devices: ["mobile"], topic: "age_of_innocence" },
  { query: "the age of innocence historical accuracy", market: "US", devices: ["mobile"], topic: "age_of_innocence" },
  { query: "the age of innocence netflix vs movie", market: "US", devices: ["mobile"], topic: "age_of_innocence" },
  { query: "the age of innocence ending explained", market: "US", devices: ["mobile"], topic: "age_of_innocence" },
  // The Countess of Monte Cristo Netflix (US + GB mobile, premieres 4 Jan 2027)
  { query: "the countess of monte cristo true story", market: "US", devices: ["mobile"], topic: "monte_cristo" },
  { query: "the countess of monte cristo true story", market: "GB", devices: ["mobile"], topic: "monte_cristo" },
  { query: "the countess of monte cristo netflix", market: "US", devices: ["mobile"], topic: "monte_cristo" },
  { query: "the countess of monte cristo netflix", market: "GB", devices: ["mobile"], topic: "monte_cristo" },
  { query: "the countess of monte cristo ending explained", market: "US", devices: ["mobile"], topic: "monte_cristo" },
  { query: "the countess of monte cristo ending explained", market: "GB", devices: ["mobile"], topic: "monte_cristo" },
  { query: "the countess of monte cristo vs the book", market: "US", devices: ["mobile"], topic: "monte_cristo" },
  { query: "does edmond die in the countess of monte cristo", market: "US", devices: ["mobile"], topic: "monte_cristo" },
  { query: "the countess of monte cristo treasure", market: "US", devices: ["mobile"], topic: "monte_cristo" },
  { query: "the countess of monte cristo amandine", market: "US", devices: ["mobile"], topic: "monte_cristo" },
  { query: "the countess of monte cristo bertuccio", market: "US", devices: ["mobile"], topic: "monte_cristo" },
  { query: "who does mercedes end up with", market: "US", devices: ["mobile"], topic: "monte_cristo" },
  { query: "the countess of monte cristo season 2", market: "US", devices: ["mobile"], topic: "monte_cristo" },
  { query: "pierre picaud", market: "US", devices: ["mobile"], topic: "monte_cristo" },
];

function envInt(name: string, fallback: number) {
  const parsed = Number.parseInt(process.env[name] || "", 10);
  return Number.isFinite(parsed) ? parsed : fallback;
}

export const seoConfig = {
  siteUrl: process.env.SEO_SITE_URL || "https://www.thevenetiaproject.com",
  searchConsoleProperty:
    process.env.GOOGLE_SEARCH_CONSOLE_PROPERTY || "sc-domain:thevenetiaproject.com",
  lookbackDays: envInt("SEO_LOOKBACK_DAYS", 28),
  dataLagDays: envInt("SEO_DATA_LAG_DAYS", 3),
  mixpanelOverlapDays: envInt("MIXPANEL_OVERLAP_DAYS", 7),
  outputDir: path.resolve(process.env.SEO_OUTPUT_DIR || "reports/seo"),
  mongoDatabase: process.env.SEO_MONGODB_DATABASE || "venetia_seo",
  markets: [MARKETS.GB, MARKETS.US],
};
