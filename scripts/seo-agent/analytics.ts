import fs from "node:fs/promises";
import path from "node:path";
import { clusterQuery, isIgnoredQuery, isRelevantQuery, type QueryCluster } from "./query-clusters";
import { seoConfig } from "./config";
import type { EvidencePackage, SearchRow, SerpMovement, SerpResult } from "./types";

export type Metrics = { clicks: number; impressions: number; ctr: number; position: number };

export async function loadEvidence(): Promise<EvidencePackage> {
  const file = path.join(seoConfig.outputDir, "evidence", "latest.json");
  return JSON.parse(await fs.readFile(file, "utf8")) as EvidencePackage;
}

export function metrics(rows: SearchRow[]): Metrics {
  const clicks = rows.reduce((sum, row) => sum + row.clicks, 0);
  const impressions = rows.reduce((sum, row) => sum + row.impressions, 0);
  const weightedPosition = rows.reduce((sum, row) => sum + row.position * row.impressions, 0);
  return { clicks, impressions, ctr: impressions ? clicks / impressions : 0, position: impressions ? weightedPosition / impressions : 0 };
}

function aggregate<T>(rows: SearchRow[], key: (row: SearchRow) => string, map: (key: string, rows: SearchRow[]) => T) {
  const grouped = new Map<string, SearchRow[]>();
  for (const row of rows) grouped.set(key(row), [...(grouped.get(key(row)) || []), row]);
  return [...grouped].map(([value, items]) => map(value, items));
}

function matchCountry(row: SearchRow, country?: string) {
  if (!country) return true;
  return row.country.toLowerCase() === country.toLowerCase();
}

export function dailySeries(rows: SearchRow[]) {
  return aggregate(rows, (row) => row.date, (date, items) => ({ date, ...metrics(items) }))
    .sort((a, b) => a.date.localeCompare(b.date));
}

function relevant(rows: SearchRow[]) {
  return rows.filter((row) => !isIgnoredQuery(row.query) && isRelevantQuery(row.query));
}

function serpKey(item: { query: string; market: string; device: string }) {
  return `${item.query}\u0000${item.market}\u0000${item.device}`;
}

function siteOrganicRanks(results: SerpResult[], siteHost: string) {
  const grouped = new Map<string, SerpResult[]>();
  for (const row of results) {
    if (row.resultType !== "organic") continue;
    const key = serpKey(row);
    const list = grouped.get(key);
    if (list) list.push(row);
    else grouped.set(key, [row]);
  }
  const ranks = new Map<string, { rank: number; page: string; query: string; market: string; device: string }>();
  for (const [key, list] of grouped) {
    list.sort((a, b) => a.rank - b.rank);
    const idx = list.findIndex((item) => item.domain.toLowerCase().includes(siteHost));
    if (idx >= 0) {
      const hit = list[idx];
      ranks.set(key, {
        rank: hit.rankGroup ?? idx + 1,
        page: hit.url,
        query: hit.query,
        market: hit.market,
        device: hit.device,
      });
    }
  }
  return ranks;
}

export function computeSerpMovements(
  current: SerpResult[],
  previous: SerpResult[],
  siteHost = "thevenetiaproject.com",
): SerpMovement[] {
  const curRanks = siteOrganicRanks(current, siteHost);
  const prevRanks = siteOrganicRanks(previous, siteHost);
  const allTasks = new Map<string, { query: string; market: string; device: string }>();
  for (const row of current) {
    const key = serpKey(row);
    if (!allTasks.has(key)) allTasks.set(key, { query: row.query, market: row.market, device: row.device });
  }
  const movements: SerpMovement[] = [];
  for (const [key, task] of allTasks) {
    const cur = curRanks.get(key);
    const prev = prevRanks.get(key);
    const currentRank = cur ? cur.rank : null;
    const previousRank = prev ? prev.rank : null;
    const delta = currentRank !== null && previousRank !== null ? previousRank - currentRank : null;
    movements.push({
      query: task.query,
      market: task.market,
      device: task.device,
      previousRank,
      currentRank,
      delta,
      page: cur?.page,
      previousPage: prev?.page,
    });
  }
  return movements.sort((a, b) => {
    const aChanged = a.previousRank !== a.currentRank ? 1 : 0;
    const bChanged = b.previousRank !== b.currentRank ? 1 : 0;
    if (aChanged !== bChanged) return bChanged - aChanged;
    const aAbs = Math.abs(a.delta ?? 0);
    const bAbs = Math.abs(b.delta ?? 0);
    if (aAbs !== bAbs) return bAbs - aAbs;
    const aRank = a.currentRank ?? 999;
    const bRank = b.currentRank ?? 999;
    if (aRank !== bRank) return aRank - bRank;
    return a.query.localeCompare(b.query);
  });
}

export function seoOverview(evidence: EvidencePackage) {
  const current = relevant(evidence.searchConsole.current);
  const comparison = relevant(evidence.searchConsole.comparison);
  const clusters = aggregate(current, (row) => clusterQuery(row.query), (cluster, items) => ({ cluster, ...metrics(items) }))
    .sort((a, b) => b.impressions - a.impressions);
  const pages = aggregate(current, (row) => row.page, (page, items) => ({ page, ...metrics(items) }))
    .sort((a, b) => b.impressions - a.impressions).slice(0, 15);
  const realStoryRows = evidence.searchConsole.current.filter((row) =>
    !isIgnoredQuery(row.query) && /\/(the-mosquito-bowl-true-story|real-stories\/)/.test(row.page),
  );
  const realStoriesPages = aggregate(realStoryRows, (row) => row.page, (page, items) => ({ page, ...metrics(items) }))
    .sort((a, b) => b.impressions - a.impressions);
  const serpMovements = (evidence.serp.movements || []).filter(
    (m) => m.previousRank !== m.currentRank && (m.currentRank !== null || m.previousRank !== null),
  );
  return {
    generatedAt: evidence.generatedAt, period: evidence.period,
    current: metrics(current), comparison: metrics(comparison),
    queryClusters: clusters, topLandingPages: pages, realStoriesPages, serpMovements,
    sources: evidence.sources, dataQuality: evidence.dataQuality,
  };
}

export function analyzeQueryEvidence(
  evidence: EvidencePackage,
  query: string,
  cluster?: QueryCluster,
  country?: string,
) {
  const allowIgnored = !cluster && Boolean(query) && isIgnoredQuery(query);
  const predicate = (row: SearchRow) => {
    if (!allowIgnored && isIgnoredQuery(row.query)) return false;
    if (!matchCountry(row, country)) return false;
    return cluster
      ? clusterQuery(row.query) === cluster
      : row.query.toLowerCase().includes(query.toLowerCase());
  };
  const current = evidence.searchConsole.current.filter(predicate);
  const comparison = evidence.searchConsole.comparison.filter(predicate);
  return {
    query,
    cluster: cluster || undefined,
    country: country?.toLowerCase() || undefined,
    current: metrics(current),
    comparison: metrics(comparison),
    daily: dailySeries(current),
    countries: aggregate(current, (row) => row.country, (code, items) => ({ country: code, ...metrics(items) }))
      .sort((a, b) => b.impressions - a.impressions).slice(0, 10),
    landingPages: aggregate(current, (row) => row.page, (page, items) => ({ page, ...metrics(items) }))
      .sort((a, b) => b.impressions - a.impressions).slice(0, 20),
    variants: aggregate(current, (row) => row.query, (value, items) => ({ query: value, ...metrics(items) }))
      .sort((a, b) => b.impressions - a.impressions).slice(0, 30),
  };
}

export function analyzePageEvidence(evidence: EvidencePackage, page: string, country?: string) {
  const matchPage = (row: SearchRow) =>
    !isIgnoredQuery(row.query)
    && matchCountry(row, country)
    && (row.page === page || new URL(row.page).pathname === page);
  const current = evidence.searchConsole.current.filter(matchPage);
  const comparison = evidence.searchConsole.comparison.filter(matchPage);
  const route = page.startsWith("http") ? new URL(page).pathname : page;
  return {
    page: route,
    country: country?.toLowerCase() || undefined,
    current: metrics(current),
    comparison: metrics(comparison),
    daily: dailySeries(current),
    countries: aggregate(current, (row) => row.country, (code, items) => ({ country: code, ...metrics(items) }))
      .sort((a, b) => b.impressions - a.impressions).slice(0, 10),
    queries: aggregate(current, (row) => row.query, (query, items) => ({ query, cluster: clusterQuery(query), ...metrics(items) }))
      .sort((a, b) => b.impressions - a.impressions).slice(0, 40),
    repository: evidence.repository.pages.find((item) => item.route === route),
    production: evidence.production.pages.find((item) => new URL(item.url).pathname === route),
    indexInspection: evidence.indexInspection?.pages.find((item) => new URL(item.url).pathname === route),
    changes: evidence.git.changes.filter((change) => change.affectedRoutes.includes(route)).slice(0, 30),
    engagement28d: evidence.mixpanel.pageEngagement28d?.find((item) => item.page === route),
    engagement: evidence.mixpanel.topPages?.filter((item) => item.page.includes(route)).slice(0, 10) || [],
  };
}

export function changeTimeline(evidence: EvidencePackage, page: string, start?: string, end?: string) {
  const analysis = analyzePageEvidence(evidence, page);
  const within = (date: string) => (!start || date >= start) && (!end || date <= end);
  return {
    page: analysis.page,
    search: analysis.daily.filter((item) => within(item.date)),
    changes: analysis.changes.filter((item) => within(item.committedAt.slice(0, 10))),
    production: analysis.production,
    caveat: "Temporal proximity is correlation evidence only; Google crawl/index timing is not observed directly.",
  };
}
