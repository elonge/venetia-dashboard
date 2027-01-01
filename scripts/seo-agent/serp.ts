import { MARKETS, SERP_TARGETS } from "./config";
import { progress } from "./progress";
import type { SerpResult, SerpTaskFailure } from "./types";

type DfsItem = {
  type?: string;
  rank_absolute?: number;
  rank_group?: number;
  domain?: string;
  url?: string;
  breadcrumb?: string;
  title?: string;
  description?: string;
  items?: Array<string | { title?: string; text?: string; url?: string }>;
};

const FEATURE_TYPES = new Set([
  "knowledge_graph",
  "people_also_ask",
  "people_also_search",
  "related_searches",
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
  if (
    (item.type === "people_also_ask" || item.type === "people_also_search" || item.type === "related_searches") &&
    item.items?.length
  ) {
    return item.items
      .map((entry) => (typeof entry === "string" ? entry : entry.title || entry.text))
      .filter(Boolean)
      .join(" | ");
  }
  if (item.description) return item.description;
  if (item.items?.length) {
    return item.items
      .map((entry) => (typeof entry === "string" ? entry : entry.title || entry.text))
      .filter(Boolean)
      .slice(0, 6)
      .join(" | ");
  }
  return "";
}

export type SerpTask = { query: string; market: string; device: string };

export type SerpCollection = {
  results: SerpResult[];
  completedTasks: SerpTask[];
  failedTasks: SerpTaskFailure[];
  requestedTasks: number;
};

export function configuredSerpTasks(): SerpTask[] {
  return SERP_TARGETS.flatMap((target) =>
    target.devices.map((device) => ({
      query: target.query,
      market: target.market,
      device,
    })),
  );
}

function parseDfsItems(
  items: DfsItem[],
  meta: SerpTask,
  checkedAt: string,
): SerpResult[] {
  const results: SerpResult[] = [];
  for (const item of items) {
    if (!item.rank_absolute) continue;
    const itemType = item.type || "organic";
    if (item.url) {
      results.push({
        query: meta.query,
        market: meta.market,
        device: meta.device,
        checkedAt,
        rank: item.rank_absolute,
        rankGroup: item.rank_group,
        domain: extractDomain(item),
        url: item.url,
        title: item.title || "",
        description: item.description || "",
        resultType: itemType,
      });
    } else if (FEATURE_TYPES.has(itemType)) {
      results.push({
        query: meta.query,
        market: meta.market,
        device: meta.device,
        checkedAt,
        rank: item.rank_absolute,
        rankGroup: item.rank_group,
        domain: "",
        url: "",
        title: item.title || itemType,
        description: extractFeatureDescription(item),
        resultType: itemType,
      });
    }
  }
  return results;
}

export async function fetchSerps(onlyTasks?: SerpTask[]): Promise<SerpCollection> {
  const login = process.env.DATAFORSEO_LOGIN;
  const password = process.env.DATAFORSEO_PASSWORD;
  if (!login || !password) return { results: [], completedTasks: [], failedTasks: [], requestedTasks: 0 };

  const checkedAt = new Date().toISOString();
  const allRequests = SERP_TARGETS.flatMap((target) => {
    const market = MARKETS[target.market];
    return target.devices.map((device) => ({
      meta: { query: target.query, market: market.code, device } as SerpTask,
      task: {
        keyword: target.query,
        location_code: market.locationCode,
        language_code: market.languageCode,
        device,
        depth: 10,
        resolve_poisoned_results: true,
      },
    }));
  });

  const retryKeys = new Set(onlyTasks?.map((item) => `${item.query}\u0000${item.market}\u0000${item.device}`));
  const requests = retryKeys.size
    ? allRequests.filter(({ meta }) => retryKeys.has(`${meta.query}\u0000${meta.market}\u0000${meta.device}`))
    : allRequests;
  if (!requests.length) return { results: [], completedTasks: [], failedTasks: [], requestedTasks: 0 };

  const headers = {
    Authorization: `Basic ${Buffer.from(`${login}:${password}`).toString("base64")}`,
    "Content-Type": "application/json",
  };
  const queueTimeoutMs = Number.parseInt(process.env.DATAFORSEO_QUEUE_TIMEOUT_MS || "480000", 10);
  const pollIntervalMs = Number.parseInt(process.env.DATAFORSEO_POLL_INTERVAL_MS || "6000", 10);
  const httpTimeoutMs = Number.parseInt(process.env.DATAFORSEO_HTTP_TIMEOUT_MS || "30000", 10);

  const output: SerpResult[] = [];
  const completedTasks: SerpTask[] = [];
  const failedTasks: SerpTaskFailure[] = [];
  const pending = new Map<string, SerpTask>();

  // Standard Queue accepts up to 100 tasks in one POST, runs them in parallel on
  // DataForSEO's servers, automatically resolves google.com/goto URLs, and costs ~3x less than Live.
  for (let offset = 0; offset < requests.length; offset += 100) {
    const chunk = requests.slice(offset, offset + 100);
    const postRes = await fetch("https://api.dataforseo.com/v3/serp/google/organic/task_post", {
      method: "POST",
      headers,
      body: JSON.stringify(chunk.map((item) => item.task)),
      signal: AbortSignal.timeout(httpTimeoutMs),
    });
    const postText = await postRes.text();
    if (!postRes.ok) {
      throw new Error(`DataForSEO task_post failed: HTTP ${postRes.status} — ${postText.slice(0, 300)}`);
    }
    const postPayload = JSON.parse(postText) as {
      status_code?: number;
      status_message?: string;
      cost?: number;
      tasks?: Array<{ id?: string; status_code?: number; status_message?: string }>;
    };
    if (postPayload.status_code !== 20000) {
      throw new Error(`DataForSEO task_post failed: ${postPayload.status_code} — ${postPayload.status_message}`);
    }
    (postPayload.tasks || []).forEach((taskResult, index) => {
      const meta = chunk[index]?.meta;
      if (!meta) return;
      if (taskResult.status_code === 20100 && taskResult.id) {
        pending.set(taskResult.id, meta);
      } else {
        failedTasks.push({
          ...meta,
          error: `DataForSEO task_post rejected: ${taskResult.status_code} — ${taskResult.status_message || "unknown error"}`,
        });
      }
    });
    progress(
      `DataForSEO: queued ${pending.size}/${requests.length} Standard Queue SERP tasks` +
        (typeof postPayload.cost === "number" ? ` ($${postPayload.cost.toFixed(4)})` : ""),
    );
  }

  async function fetchReadyTask(id: string, meta: SerpTask) {
    try {
      const res = await fetch(`https://api.dataforseo.com/v3/serp/google/organic/task_get/advanced/${id}`, {
        headers,
        signal: AbortSignal.timeout(httpTimeoutMs),
      });
      const text = await res.text();
      if (!res.ok) throw new Error(`HTTP ${res.status} — ${text.slice(0, 200)}`);
      const payload = JSON.parse(text) as {
        status_code?: number;
        status_message?: string;
        tasks?: Array<{
          status_code?: number;
          status_message?: string;
          result?: Array<{ items?: DfsItem[] }>;
        }>;
      };
      const taskObj = payload.tasks?.[0];
      if (payload.status_code !== 20000 || !taskObj || taskObj.status_code !== 20000) {
        const code = taskObj?.status_code || payload.status_code || "unknown";
        const msg = taskObj?.status_message || payload.status_message || "unknown error";
        throw new Error(`DataForSEO task failed: ${code} — ${msg}`);
      }
      const items = taskObj.result?.[0]?.items || [];
      output.push(...parseDfsItems(items, meta, checkedAt));
      completedTasks.push(meta);
    } catch (error) {
      failedTasks.push({
        ...meta,
        error: error instanceof Error ? error.message : String(error),
      });
    }
  }

  const startedAt = Date.now();
  let lastLoggedCount = 0;
  let lastLogAt = startedAt;

  while (pending.size > 0 && Date.now() - startedAt < queueTimeoutMs) {
    await new Promise((resolve) => setTimeout(resolve, pollIntervalMs));
    try {
      const readyRes = await fetch("https://api.dataforseo.com/v3/serp/google/organic/tasks_ready", {
        headers,
        signal: AbortSignal.timeout(httpTimeoutMs),
      });
      if (!readyRes.ok) continue;
      const readyPayload = (await readyRes.json()) as {
        tasks?: Array<{ result?: Array<{ id?: string }> }>;
      };
      const readyIds = (readyPayload.tasks?.[0]?.result || [])
        .map((entry) => entry.id)
        .filter((id): id is string => Boolean(id && pending.has(id)));

      if (readyIds.length) {
        const batch = readyIds.map((id) => {
          const meta = pending.get(id)!;
          pending.delete(id);
          return { id, meta };
        });
        for (let i = 0; i < batch.length; i += 6) {
          await Promise.all(batch.slice(i, i + 6).map(({ id, meta }) => fetchReadyTask(id, meta)));
        }
      }
    } catch {
      // Transient poll error; try again on next tick until queueTimeoutMs.
    }

    const doneCount = completedTasks.length + failedTasks.length;
    if (doneCount !== lastLoggedCount || Date.now() - lastLogAt >= 30_000) {
      progress(
        `DataForSEO: ${completedTasks.length}/${requests.length} SERPs collected` +
          (failedTasks.length ? ` (${failedTasks.length} failed)` : "") +
          (pending.size ? `, ${pending.size} pending` : ""),
      );
      lastLoggedCount = doneCount;
      lastLogAt = Date.now();
    }
  }

  for (const meta of pending.values()) {
    failedTasks.push({
      ...meta,
      error: `DataForSEO Standard Queue task did not complete within ${Math.round(queueTimeoutMs / 1000)}s`,
    });
  }

  return { results: output, completedTasks, failedTasks, requestedTasks: requests.length };
}
