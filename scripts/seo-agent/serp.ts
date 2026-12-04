import { SEO_QUERIES, seoConfig } from "./config";
import { progress } from "./progress";
import type { SerpResult, SerpTaskFailure } from "./types";

type DfsItem = {
  type?: string;
  rank_absolute?: number;
  domain?: string;
  url?: string;
  breadcrumb?: string;
  title?: string;
  description?: string;
  items?: Array<{ title?: string; text?: string; url?: string }>;
};

const FEATURE_TYPES = new Set([
  "knowledge_graph",
  "people_also_ask",
  "ai_overview",
  "featured_snippet",
]);

function extractDomain(item: DfsItem): string {
  if (item.domain && item.domain !== "google.com") return item.domain;
  if (item.url) {
    try {
      const host = new URL(item.url).hostname;
      if (host !== "google.com" && host !== "www.google.com") return host;
    } catch { /* fall through */ }
  }
  if (item.breadcrumb) {
    const match = item.breadcrumb.match(/https?:\/\/([^/\s›]+)/i);
    if (match?.[1]) return match[1];
  }
  return item.domain || "";
}

function extractFeatureDescription(item: DfsItem): string {
  if (item.type === "people_also_ask" && item.items?.length) {
    return item.items.map((entry) => entry.title).filter(Boolean).join(" | ");
  }
  if (item.description) return item.description;
  if (item.items?.length) {
    return item.items.map((entry) => entry.title || entry.text).filter(Boolean).slice(0, 4).join(" | ");
  }
  return "";
}

type SerpTask = { query: string; market: string; device: string };

export type SerpCollection = {
  results: SerpResult[];
  completedTasks: SerpTask[];
  failedTasks: SerpTaskFailure[];
  requestedTasks: number;
};

export async function fetchSerps(onlyTasks?: SerpTask[]): Promise<SerpCollection> {
  const login = process.env.DATAFORSEO_LOGIN;
  const password = process.env.DATAFORSEO_PASSWORD;
  if (!login || !password) return { results: [], completedTasks: [], failedTasks: [], requestedTasks: 0 };

  const checkedAt = new Date().toISOString();
  const allRequests = seoConfig.markets.flatMap((market) =>
    SEO_QUERIES.flatMap((keyword) =>
      ["desktop", "mobile"].map((device) => ({
        market,
        task: {
          keyword,
          location_code: market.locationCode,
          language_code: market.languageCode,
          device,
          depth: 10,
          resolve_goto_urls: true,
          resolve_poisoned_results: true,
        },
      })),
    ),
  );
  const retryKeys = new Set(onlyTasks?.map((item) => `${item.query}\u0000${item.market}\u0000${item.device}`));
  const requests = retryKeys?.size
    ? allRequests.filter(({ market, task }) => retryKeys.has(`${task.keyword}\u0000${market.code}\u0000${task.device}`))
    : allRequests;
  const output: SerpResult[] = [];
  const completedTasks: SerpTask[] = [];
  const failedTasks: SerpTaskFailure[] = [];
  let nextRequest = 0;
  let completedRequests = 0;
  const timeoutMs = Number.parseInt(process.env.DATAFORSEO_TIMEOUT_MS || "240000", 10);

  // Live SERP accepts exactly one task per HTTP request. A small worker pool keeps
  // a weekly run reasonably quick without producing a large burst of connections.
  async function runTaskWithRetry(market: (typeof seoConfig.markets)[number], task: Record<string, unknown>) {
    let lastError: Error | undefined;
    for (let attempt = 1; attempt <= 3; attempt++) {
      try {
        const response = await fetch(
          "https://api.dataforseo.com/v3/serp/google/organic/live/advanced",
          {
            method: "POST",
            headers: {
              Authorization: `Basic ${Buffer.from(`${login}:${password}`).toString("base64")}`,
              "Content-Type": "application/json",
            },
            body: JSON.stringify([task]),
            signal: AbortSignal.timeout(timeoutMs),
          },
        );
        const responseText = await response.text();
        if (!response.ok) {
          const detail = responseText.replace(/\s+/g, " ").slice(0, 300);
          throw new Error(`DataForSEO failed: HTTP ${response.status}${detail ? ` — ${detail}` : ""}`);
        }
        const payload = JSON.parse(responseText) as {
          status_code?: number;
          status_message?: string;
          tasks?: Array<{
            status_code?: number;
            status_message?: string;
            data?: { keyword?: string; device?: string };
            result?: Array<{ items?: DfsItem[] }>;
          }>;
        };
        const failedTask = payload.tasks?.find((item) => item.status_code !== 20000);
        if (payload.status_code !== 20000 || failedTask) {
          const code = failedTask?.status_code || payload.status_code || "unknown";
          const msg = failedTask?.status_message || payload.status_message || "unknown error";
          throw new Error(`DataForSEO task failed: ${code} — ${msg}`);
        }
        for (const t of payload.tasks || []) {
          for (const item of t.result?.[0]?.items || []) {
            if (!item.rank_absolute) continue;
            const itemType = item.type || "organic";
            if (item.url) {
              output.push({
                query: t.data?.keyword || "",
                market: market.code,
                device: t.data?.device || "",
                checkedAt,
                rank: item.rank_absolute,
                domain: extractDomain(item),
                url: item.url,
                title: item.title || "",
                description: item.description || "",
                resultType: itemType,
              });
            } else if (FEATURE_TYPES.has(itemType)) {
              output.push({
                query: t.data?.keyword || "",
                market: market.code,
                device: t.data?.device || "",
                checkedAt,
                rank: item.rank_absolute,
                domain: "",
                url: "",
                title: item.title || itemType,
                description: extractFeatureDescription(item),
                resultType: itemType,
              });
            }
          }
        }
        return;
      } catch (err) {
        lastError = err instanceof Error ? err : new Error(String(err));
        // Do not retry auth/account errors (e.g. 40200-40299)
        if (/402\d\d/.test(lastError.message) || attempt === 3) {
          throw lastError;
        }
        await new Promise((resolve) => setTimeout(resolve, 1500 * attempt));
      }
    }
  }

  async function worker() {
    while (nextRequest < requests.length) {
      const request = requests[nextRequest++];
      const { market, task } = request;
      try {
        await runTaskWithRetry(market, task);
        completedTasks.push({ query: String(task.keyword), market: market.code, device: String(task.device) });
      } catch (error) {
        failedTasks.push({
          query: String(task.keyword), market: market.code, device: String(task.device),
          error: error instanceof Error ? error.message : String(error),
        });
      }
      completedRequests += 1;
      if (completedRequests % 4 === 0 || completedRequests === requests.length) {
        progress(`DataForSEO: ${completedRequests}/${requests.length} SERP requests processed`);
      }
    }
  }
  await Promise.all(Array.from({ length: 7 }, () => worker()));
  return { results: output, completedTasks, failedTasks, requestedTasks: requests.length };
}
