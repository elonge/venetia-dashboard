export type Period = { start: string; end: string; comparisonStart: string; comparisonEnd: string };

export type SearchRow = {
  date: string; query: string; page: string; country: string; device: string;
  clicks: number; impressions: number; ctr: number; position: number;
};

export type SerpResult = {
  query: string; market: string; device: string; checkedAt: string;
  rank: number; rankGroup?: number;
  domain: string; url: string; title: string; description: string; resultType: string;
};

export type SerpTaskFailure = {
  query: string; market: string; device: string; error: string;
};

export type RepoPage = {
  route: string; source: string; hasMetadata: boolean; hasCanonical: boolean;
  hasStructuredData: boolean; title?: string; description?: string; headings: string[];
  internalLinks: string[]; contentHash: string;
};

export type GitChange = {
  commit: string; committedAt: string; subject: string; files: string[];
  affectedRoutes: string[]; changeTypes: string[];
};

export type ProductionPage = {
  url: string; status?: number; finalUrl?: string; title?: string; description?: string;
  canonical?: string; robots?: string; h1?: string; wordCount?: number;
  headings?: string[]; internalLinks?: string[];
  structuredDataTypes?: string[]; error?: string;
};

export type UrlInspectionResult = {
  url: string;
  verdict?: string;
  coverageState?: string;
  indexingState?: string;
  robotsTxtState?: string;
  lastCrawlTime?: string;
  googleCanonical?: string;
  userCanonical?: string;
  crawledAs?: string;
  error?: string;
};

export type PageEngagement28d = {
  page: string;
  uniqueUsers: number;
  organicUniqueUsers: number;
  initialOrganicUniqueUsers?: number;
  pageViews: number;
  organicPageViews: number;
  initialOrganicPageViews?: number;
  avgScrollPercent: number | null;
  reached75Pct: number | null;
  scrollSampleSize?: number;
  organicAvgScrollPercent?: number | null;
  organicReached75Pct?: number | null;
  organicScrollSampleSize?: number;
  clicks: number;
};

export type MixpanelEvidence = {
  status: string; totalStoredEvents?: number;
  topEvents?: Array<{ event: string; count: number }>;
  topPages?: Array<{ page: string; count: number }>;
  organicAttributionAvailable?: boolean; organicEvents?: number;
  pageEngagement28d?: PageEngagement28d[];
};

export type SerpMovement = {
  query: string;
  market: string;
  device: string;
  previousRank: number | null;
  currentRank: number | null;
  delta: number | null;
  page?: string;
  previousPage?: string;
};

export type EvidencePackage = {
  schemaVersion: 2; generatedAt: string; period: Period; sources: Record<string, string>;
  dataQuality: string[];
  searchConsole: { current: SearchRow[]; comparison: SearchRow[] };
  serp: {
    current: SerpResult[];
    lastSuccessfulSnapshot?: string;
    pendingTasks?: SerpTaskFailure[];
    movements?: SerpMovement[];
  };
  repository: { pages: RepoPage[] };
  production: { checkedAt: string; pages: ProductionPage[] };
  indexInspection?: { checkedAt: string; pages: UrlInspectionResult[] };
  git: { changes: GitChange[] };
  mixpanel: MixpanelEvidence;
};
