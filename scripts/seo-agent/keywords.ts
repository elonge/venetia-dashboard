import "dotenv/config";
import fs from "node:fs/promises";
import path from "node:path";
import { seoConfig } from "./config";
import { progress } from "./progress";

const LOCATION_CODE: Record<"GB" | "US", number> = { GB: 2826, US: 2840 };

const DEFAULT_SEEDS = [
  "the education of jane cumming",
  "jane cumming true story",
  "jane pirie marianne woods",
  "the children's hour true story",
  "the gilded age season 4",
  "the gilded age true story",
  "the gilded age fact vs fiction",
];

type MonthlySearch = { year: number; month: number; search_volume: number };

type KeywordIdea = {
  keyword: string;
  market: "GB" | "US";
  searchVolume: number | null;
  competition: string | null;
  competitionIndex: number | null;
  cpc: number | null;
  latestMonthVolume: number | null;
  isSeed: boolean;
  monthlySearches?: MonthlySearch[];
};

type KeywordReport = {
  generatedAt: string;
  markets: Array<"GB" | "US">;
  seeds: string[];
  costUsd: number;
  results: KeywordIdea[];
};

function parseArgs(argv: string[]) {
  const markets: Array<"GB" | "US"> = [];
  const seeds: string[] = [];
  let limit = 80;

  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === "--market" && argv[i + 1]) {
      const val = argv[++i].toUpperCase();
      if (val === "ALL" || val === "BOTH") {
        markets.push("US", "GB");
      } else if (val === "US" || val === "GB") {
        markets.push(val);
      } else {
        throw new Error(`Unsupported --market value "${val}". Use US, GB, or ALL.`);
      }
    } else if (arg === "--limit" && argv[i + 1]) {
      limit = Math.max(10, Number(argv[++i]) || 80);
    } else if (!arg.startsWith("--")) {
      seeds.push(arg.trim());
    }
  }

  const dedupedMarkets = [...new Set(markets.length ? markets : (["US", "GB"] as const))];
  const finalSeeds = seeds.length ? seeds : DEFAULT_SEEDS;
  return { markets: dedupedMarkets, seeds: finalSeeds, limit };
}

async function fetchKeywordsForMarket(
  auth: string,
  market: "GB" | "US",
  seeds: string[],
): Promise<{ ideas: KeywordIdea[]; cost: number }> {
  const seedSet = new Set(seeds.map((s) => s.toLowerCase()));
  // Google Ads keywords_for_keywords accepts up to 20 seeds per task
  const chunks: string[][] = [];
  for (let i = 0; i < seeds.length; i += 20) chunks.push(seeds.slice(i, i + 20));

  const body = chunks.map((chunk) => ({
    keywords: chunk,
    location_code: LOCATION_CODE[market],
    language_code: "en",
    sort_by: "search_volume",
    include_adult_keywords: false,
  }));

  const response = await fetch("https://api.dataforseo.com/v3/keywords_data/google_ads/keywords_for_keywords/live", {
    method: "POST",
    headers: { Authorization: `Basic ${auth}`, "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  const json = await response.json();
  if (!response.ok || json.status_code !== 20000) {
    throw new Error(`DataForSEO keywords error (${market}): HTTP ${response.status} — ${json.status_message || "unknown"}`);
  }

  const cost = Number(json.cost || 0);
  const byKeyword = new Map<string, KeywordIdea>();
  for (const task of json.tasks || []) {
    if (task.status_code !== 20000) {
      progress(`DataForSEO keywords warning (${market}): ${task.status_message}`);
      continue;
    }
    for (const item of task.result || []) {
      const kw = String(item.keyword || "").trim();
      if (!kw) continue;
      const key = kw.toLowerCase();
      const monthly = Array.isArray(item.monthly_searches) ? (item.monthly_searches as MonthlySearch[]) : undefined;
      const latest = monthly?.length ? monthly[0]?.search_volume ?? null : null;
      const idea: KeywordIdea = {
        keyword: kw,
        market,
        searchVolume: typeof item.search_volume === "number" ? item.search_volume : null,
        competition: typeof item.competition === "string" ? item.competition : null,
        competitionIndex: typeof item.competition_index === "number" ? item.competition_index : null,
        cpc: typeof item.cpc === "number" ? Number(item.cpc.toFixed(2)) : null,
        latestMonthVolume: latest,
        isSeed: seedSet.has(key),
        monthlySearches: monthly,
      };
      const existing = byKeyword.get(key);
      if (!existing || (idea.searchVolume ?? -1) > (existing.searchVolume ?? -1)) {
        byKeyword.set(key, idea);
      }
    }
  }

  const ideas = [...byKeyword.values()].sort((a, b) => {
    const volDiff = (b.searchVolume ?? -1) - (a.searchVolume ?? -1);
    if (volDiff !== 0) return volDiff;
    if (a.isSeed !== b.isSeed) return a.isSeed ? -1 : 1;
    return a.keyword.localeCompare(b.keyword);
  });
  return { ideas, cost };
}

function renderMarkdown(report: KeywordReport, limit: number) {
  const sections = report.markets.map((market) => {
    const rows = report.results
      .filter((item) => item.market === market)
      .slice(0, limit)
      .map((item) => {
        const tag = item.isSeed ? " *(seed)*" : "";
        return `| ${item.keyword}${tag} | ${item.searchVolume ?? "—"} | ${item.latestMonthVolume ?? "—"} | ${item.competition || "—"} | ${item.competitionIndex ?? "—"} | ${item.cpc !== null ? `$${item.cpc.toFixed(2)}` : "—"} |`;
      })
      .join("\n");
    return `## Market: ${market} (top ${Math.min(limit, report.results.filter((i) => i.market === market).length)})

| Keyword | Avg Monthly Vol | Latest Month | Competition | Comp Idx | CPC |
|---|---:|---:|---|---:|---:|
${rows || "| No results | — | — | — | — | — |"}`;
  }).join("\n\n");

  return `# Keyword Discovery Report

Generated: ${report.generatedAt}
Markets: ${report.markets.join(", ")}
Seeds: ${report.seeds.map((s) => `\`${s}\``).join(", ")}
API Cost: $${report.costUsd.toFixed(4)}
Total unique keyword rows: ${report.results.length}

${sections}
`;
}

async function main() {
  const login = process.env.DATAFORSEO_LOGIN;
  const password = process.env.DATAFORSEO_PASSWORD;
  if (!login || !password) {
    throw new Error("DATAFORSEO_LOGIN and DATAFORSEO_PASSWORD must be configured in .env.local");
  }
  const auth = Buffer.from(`${login}:${password}`).toString("base64");
  const { markets, seeds, limit } = parseArgs(process.argv.slice(2));

  progress(`Keywords: querying Google Ads keyword ideas for ${seeds.length} seed(s) across ${markets.join(", ")}`);
  const allResults: KeywordIdea[] = [];
  let totalCost = 0;

  for (const market of markets) {
    const { ideas, cost } = await fetchKeywordsForMarket(auth, market, seeds);
    totalCost += cost;
    allResults.push(...ideas);
    progress(`Keywords (${market}): ${ideas.length} keyword ideas returned ($${cost.toFixed(4)})`);
  }

  const report: KeywordReport = {
    generatedAt: new Date().toISOString(),
    markets,
    seeds,
    costUsd: Number(totalCost.toFixed(4)),
    results: allResults,
  };

  const outDir = path.join(seoConfig.outputDir, "keywords");
  const runsDir = path.join(outDir, "runs");
  await fs.mkdir(runsDir, { recursive: true });
  const runId = report.generatedAt.replace(/[:.]/g, "-");
  const latestJson = path.join(outDir, "latest.json");
  const latestMd = path.join(outDir, "latest.md");
  const markdown = renderMarkdown(report, limit);

  await Promise.all([
    fs.writeFile(latestJson, JSON.stringify(report, null, 2)),
    fs.writeFile(path.join(runsDir, `${runId}.json`), JSON.stringify(report, null, 2)),
    fs.writeFile(latestMd, markdown),
  ]);

  console.log(`\nKeyword discovery written ($${report.costUsd.toFixed(4)}):\n- ${latestJson}\n- ${latestMd}\n`);
  for (const market of markets) {
    const top = allResults.filter((item) => item.market === market).slice(0, 15);
    console.log(`Top ${top.length} (${market}):`);
    for (const item of top) {
      console.log(`  ${String(item.searchVolume ?? 0).padStart(7)} /mo | ${item.keyword}${item.isSeed ? " [seed]" : ""}`);
    }
  }
}

main().catch((error) => {
  console.error(error instanceof Error ? error.message : error);
  process.exitCode = 1;
});
