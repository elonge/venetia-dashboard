import "dotenv/config";
import fs from "node:fs/promises";
import path from "node:path";
import { computeSerpMovements } from "./analytics";
import { seoConfig } from "./config";
import { collectGitChanges } from "./git-history";
import { syncMixpanel } from "./mixpanel";
import { collectMixpanelEvidence } from "./mixpanel-evidence";
import { progress } from "./progress";
import { verifyProduction } from "./production";
import { inspectRepository } from "./repository";
import { writeEvidence } from "./report";
import { fetchSearchConsole, inspectUrls } from "./search-console";
import { configuredSerpTasks, fetchSerps } from "./serp";
import type { EvidencePackage, MixpanelEvidence, SearchRow, SerpResult, SerpTaskFailure, UrlInspectionResult } from "./types";

function dateOnly(date: Date) { return date.toISOString().slice(0, 10); }
function periods() {
  const end = new Date(); end.setUTCDate(end.getUTCDate() - seoConfig.dataLagDays);
  const start = new Date(end); start.setUTCDate(start.getUTCDate() - seoConfig.lookbackDays + 1);
  const comparisonEnd = new Date(start); comparisonEnd.setUTCDate(comparisonEnd.getUTCDate() - 1);
  const comparisonStart = new Date(comparisonEnd); comparisonStart.setUTCDate(comparisonStart.getUTCDate() - seoConfig.lookbackDays + 1);
  return { start: dateOnly(start), end: dateOnly(end), comparisonStart: dateOnly(comparisonStart), comparisonEnd: dateOnly(comparisonEnd) };
}
async function readFixture(file?: string): Promise<SearchRow[]> {
  return file ? JSON.parse(await fs.readFile(path.resolve(file), "utf8")) as SearchRow[] : [];
}
async function priorEvidence(): Promise<EvidencePackage | undefined> {
  try { return JSON.parse(await fs.readFile(path.join(seoConfig.outputDir, "evidence", "latest.json"), "utf8")) as EvidencePackage; }
  catch { return undefined; }
}

async function main() {
  progress("Starting SEO evidence collection");
  const period = periods();
  const previousEvidence = await priorEvidence();
  const sources: Record<string, string> = {};
  const dataQuality = [
    "Search Console query/page data can omit anonymized and low-volume rows.",
    "Git commit time is used as a deployment-time proxy until Vercel deployment data is connected.",
  ];

  progress("Repository: extracting metadata, links, headings, and content hashes");
  const repoPages = await inspectRepository();
  sources.repository = `inspected ${repoPages.length} routes`;

  let current: SearchRow[] = [];
  let comparison: SearchRow[] = [];
  if (process.env.SEO_SEARCH_CONSOLE_FIXTURE) {
    current = await readFixture(process.env.SEO_SEARCH_CONSOLE_FIXTURE);
    comparison = await readFixture(process.env.SEO_SEARCH_CONSOLE_PREVIOUS_FIXTURE);
    sources.searchConsole = "loaded fixtures";
  } else if (process.env.GOOGLE_APPLICATION_CREDENTIALS || process.env.GOOGLE_SEARCH_CONSOLE_ENABLED === "true") {
    progress(`Search Console: fetching ${period.comparisonStart} to ${period.end}`);
    try {
      [current, comparison] = await Promise.all([
        fetchSearchConsole(seoConfig.searchConsoleProperty, period.start, period.end),
        fetchSearchConsole(seoConfig.searchConsoleProperty, period.comparisonStart, period.comparisonEnd),
      ]);
      sources.searchConsole = `loaded ${current.length} current and ${comparison.length} comparison rows`;
    } catch (error) {
      sources.searchConsole = `failed (${error instanceof Error ? error.message : "unknown error"})`;
      dataQuality.push("Search Console collection failed; search evidence is incomplete.");
    }
  } else sources.searchConsole = "skipped (credentials not configured)";

  let serpResults: SerpResult[] = [];
  let lastSuccessfulSnapshot: string | undefined;
  let pendingSerpTasks: SerpTaskFailure[] = [];
  if (process.env.DATAFORSEO_LOGIN && process.env.DATAFORSEO_PASSWORD) {
    const taskKey = (item: { query: string; market: string; device: string }) =>
      `${item.query}\u0000${item.market}\u0000${item.device}`;
    const configuredKeys = new Set(configuredSerpTasks().map(taskKey));
    const prevSerpKeys = new Set((previousEvidence?.serp.current || []).map(taskKey));
    const hasMissingConfigured = [...configuredKeys].some((key) => !prevSerpKeys.has(key));
    const prevAgeMs = previousEvidence?.generatedAt
      ? Date.now() - Date.parse(previousEvidence.generatedAt)
      : Infinity;
    const priorPending = (previousEvidence?.serp.pendingTasks || []).filter((item) =>
      configuredKeys.has(taskKey(item)),
    );
    // Only do a partial retry if the previous run was recent (<24h) and no new targets were added.
    const retryTasks =
      priorPending.length && prevAgeMs < 24 * 60 * 60 * 1000 && !hasMissingConfigured
        ? priorPending
        : [];
    progress(retryTasks.length
      ? `DataForSEO: retrying ${retryTasks.length} recently failed SERPs`
      : `DataForSEO: collecting ${configuredKeys.size} tracked SERPs`);
    try {
      const collection = await fetchSerps(retryTasks.length ? retryTasks : undefined);
      const completedKeys = new Set(collection.completedTasks.map(taskKey));
      const retained = (previousEvidence?.serp.current || []).filter((item) =>
        configuredKeys.has(taskKey(item)) && !completedKeys.has(taskKey(item)));
      serpResults = [...retained, ...collection.results];
      pendingSerpTasks = collection.failedTasks;
      if (pendingSerpTasks.length) {
        sources.serp = `partial (${collection.completedTasks.length}/${collection.requestedTasks} requested SERPs completed; ${pendingSerpTasks.length} failed; retained prior results where available)`;
        lastSuccessfulSnapshot = previousEvidence?.serp.lastSuccessfulSnapshot;
        dataQuality.push(`Current SERP collection is partial; ${pendingSerpTasks.length} failed task${pendingSerpTasks.length === 1 ? "" : "s"} can be retried by running seo:collect again.`);
      } else {
        sources.serp = retryTasks.length
          ? `completed retry of ${collection.completedTasks.length} SERPs; ${serpResults.length} results now stored`
          : `loaded ${serpResults.length} results`;
        lastSuccessfulSnapshot = new Date().toISOString();
      }
    } catch (error) {
      sources.serp = `failed (${error instanceof Error ? error.message : "unknown error"})`;
      serpResults = previousEvidence?.serp.current || [];
      lastSuccessfulSnapshot = previousEvidence?.serp.lastSuccessfulSnapshot;
      pendingSerpTasks = previousEvidence?.serp.pendingTasks || [];
      dataQuality.push(`Current SERP collection failed; ${serpResults.length ? "using the previous snapshot" : "no historical snapshot is available"}.`);
    }
  } else sources.serp = "skipped (credentials not configured)";

  const serpMovements = computeSerpMovements(serpResults, previousEvidence?.serp.current || []);

  progress("Mixpanel: syncing delta and calculating aggregates");
  let mixpanelStatus: string;
  try { mixpanelStatus = await syncMixpanel(); }
  catch (error) { mixpanelStatus = `failed (${error instanceof Error ? error.message : "unknown error"})`; }
  sources.mixpanel = mixpanelStatus;
  const mixpanel: MixpanelEvidence = await collectMixpanelEvidence(mixpanelStatus, seoConfig.lookbackDays).catch((error) => ({
    status: `aggregate failed (${error instanceof Error ? error.message : "unknown error"})`,
  }));
  if (!mixpanel.organicAttributionAvailable) dataQuality.push("Mixpanel has no recognized Google/Bing attribution properties; organic engagement cannot yet be isolated reliably.");

  progress("Git: collecting route-affecting history");
  const gitChanges = await collectGitChanges();
  sources.git = `loaded ${gitChanges.length} commits from the last 120 days`;

  progress("Production: verifying important deployed pages");
  const productionPages = await verifyProduction(repoPages);
  sources.production = `checked ${productionPages.length} URLs`;
  if (productionPages.some((page) => page.error || (page.status && page.status >= 400))) dataQuality.push("One or more production verification requests failed.");

  let indexInspection: EvidencePackage["indexInspection"];
  if (process.env.GOOGLE_APPLICATION_CREDENTIALS || process.env.GOOGLE_SEARCH_CONSOLE_ENABLED === "true") {
    const htmlUrls = productionPages
      .map((page) => page.url)
      .filter((url) => !url.endsWith("/robots.txt") && !url.endsWith("/sitemap.xml"));
    progress(`Search Console: inspecting index status for ${htmlUrls.length} priority URLs`);
    try {
      const inspected: UrlInspectionResult[] = await inspectUrls(seoConfig.searchConsoleProperty, htmlUrls);
      const passed = inspected.filter((item) => item.verdict === "PASS").length;
      const errors = inspected.filter((item) => item.error).length;
      sources.indexInspection = `inspected ${inspected.length} URLs (${passed} PASS${errors ? `, ${errors} errors` : ""})`;
      if (errors) dataQuality.push(`GSC URL Inspection failed for ${errors} URL${errors === 1 ? "" : "s"}.`);
      indexInspection = { checkedAt: new Date().toISOString(), pages: inspected };
    } catch (error) {
      sources.indexInspection = `failed (${error instanceof Error ? error.message : "unknown error"})`;
      dataQuality.push("GSC URL Inspection collection failed.");
    }
  } else sources.indexInspection = "skipped (credentials not configured)";

  const evidence: EvidencePackage = {
    schemaVersion: 2, generatedAt: new Date().toISOString(), period, sources, dataQuality,
    searchConsole: { current, comparison },
    serp: { current: serpResults, lastSuccessfulSnapshot, pendingTasks: pendingSerpTasks, movements: serpMovements },
    repository: { pages: repoPages }, production: { checkedAt: new Date().toISOString(), pages: productionPages },
    indexInspection,
    git: { changes: gitChanges }, mixpanel,
  };
  progress("Output: writing immutable evidence and factual summaries");
  const files = await writeEvidence(evidence, seoConfig.outputDir);
  progress("Finished");
  console.log(`SEO evidence written:\n- ${files.evidence}\n- ${files.markdown}\n- ${files.html}`);
}

main().catch((error) => { console.error(error instanceof Error ? error.message : error); process.exitCode = 1; });
