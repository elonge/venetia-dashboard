import { MongoClient } from "mongodb";
import { seoConfig } from "./config";
import type { MixpanelEvidence, PageEngagement28d } from "./types";

function normalizePath(raw: unknown): string {
  if (typeof raw !== "string" || !raw) return "";
  if (raw.startsWith("http")) {
    try {
      return new URL(raw).pathname;
    } catch {
      return raw;
    }
  }
  return raw.split("?")[0];
}

function isSessionOrganicProps(props: Record<string, unknown>): boolean {
  return (
    /google|bing|duckduckgo|yahoo|ecosia/i.test(String(props.$referring_domain || "")) ||
    /google|bing|duckduckgo|yahoo/i.test(String(props.utm_source || "")) ||
    /google\.|bing\.|duckduckgo\.|search\.yahoo\./i.test(String(props.$referrer || ""))
  );
}

function isInitialOrganicProps(props: Record<string, unknown>): boolean {
  return (
    isSessionOrganicProps(props) ||
    /google|bing|duckduckgo|yahoo|ecosia/i.test(String(props.$initial_referring_domain || ""))
  );
}

export async function collectMixpanelEvidence(
  status: string,
  lookbackDays = seoConfig.lookbackDays,
): Promise<MixpanelEvidence> {
  if (!process.env.MONGODB_URI) return { status };
  const client = new MongoClient(process.env.MONGODB_URI);
  await client.connect();
  try {
    const collection = client.db(seoConfig.mongoDatabase).collection("mixpanel_events");
    const [totalStoredEvents, topEvents, topPages, organicEvents] = await Promise.all([
      collection.countDocuments(),
      collection.aggregate<{ _id: string; count: number }>([
        { $group: { _id: "$event", count: { $sum: 1 } } }, { $sort: { count: -1 } }, { $limit: 20 },
      ]).toArray(),
      collection.aggregate<{ _id: string; count: number }>([
        { $project: { page: { $ifNull: ["$properties.current_url", { $ifNull: ["$properties.pathname", "$properties.page"] }] } } },
        { $match: { page: { $type: "string", $ne: "" } } },
        { $group: { _id: "$page", count: { $sum: 1 } } }, { $sort: { count: -1 } }, { $limit: 20 },
      ]).toArray(),
      collection.countDocuments({ $or: [
        { "properties.$initial_referring_domain": /google|bing/i },
        { "properties.$referring_domain": /google|bing/i },
        { "properties.utm_source": /google|bing/i },
        { "properties.$referrer": /google\.|bing\./i },
      ] }),
    ]);

    // 28-day per-page session-level organic & scroll engagement breakdown
    const cutoffMs = Date.now() - lookbackDays * 24 * 60 * 60 * 1000;
    const cutoffSec = Math.floor(cutoffMs / 1000);
    const cursor = collection.find(
      {
        $or: [
          { "properties.time": { $gte: cutoffMs } },
          { "properties.time": { $gte: cutoffSec, $lt: 10_000_000_000 } },
        ],
      },
      { projection: { event: 1, properties: 1 } },
    );

    type PageAcc = {
      users: Set<string>;
      sessionOrganicUsers: Set<string>;
      initialOrganicUsers: Set<string>;
      pageViews: number;
      sessionOrganicPageViews: number;
      initialOrganicPageViews: number;
      clicks: number;
      scrollSum: number;
      scrollCount: number;
      reached75Count: number;
      organicScrollSum: number;
      organicScrollCount: number;
      organicReached75Count: number;
    };
    const byPage = new Map<string, PageAcc>();
    const getAcc = (page: string): PageAcc => {
      let acc = byPage.get(page);
      if (!acc) {
        acc = {
          users: new Set(),
          sessionOrganicUsers: new Set(),
          initialOrganicUsers: new Set(),
          pageViews: 0,
          sessionOrganicPageViews: 0,
          initialOrganicPageViews: 0,
          clicks: 0,
          scrollSum: 0,
          scrollCount: 0,
          reached75Count: 0,
          organicScrollSum: 0,
          organicScrollCount: 0,
          organicReached75Count: 0,
        };
        byPage.set(page, acc);
      }
      return acc;
    };

    for await (const doc of cursor) {
      const props = (doc.properties || {}) as Record<string, unknown>;
      const rawTime = Number(props.time);
      if (!Number.isFinite(rawTime)) continue;
      const tsMs = rawTime < 10_000_000_000 ? rawTime * 1000 : rawTime;
      if (tsMs < cutoffMs) continue;

      const page = normalizePath(props.pathname ?? props.current_url ?? props.page);
      if (!page) continue;
      const acc = getAcc(page);
      const uid = typeof props.distinct_id === "string" ? props.distinct_id : "";
      const sessionOrganic = isSessionOrganicProps(props);
      const initialOrganic = isInitialOrganicProps(props);
      if (uid) {
        acc.users.add(uid);
        if (sessionOrganic) acc.sessionOrganicUsers.add(uid);
        if (initialOrganic) acc.initialOrganicUsers.add(uid);
      }
      const eventName = String(doc.event || "");
      if (eventName === "Page View") {
        acc.pageViews += 1;
        if (sessionOrganic) acc.sessionOrganicPageViews += 1;
        if (initialOrganic) acc.initialOrganicPageViews += 1;
      } else if (/Click/.test(eventName)) {
        acc.clicks += 1;
      } else if (eventName === "Page Scroll Summary") {
        const pct = Number(props.max_scroll_percent);
        if (Number.isFinite(pct)) {
          acc.scrollSum += pct;
          acc.scrollCount += 1;
          if (pct >= 75) acc.reached75Count += 1;
          if (sessionOrganic) {
            acc.organicScrollSum += pct;
            acc.organicScrollCount += 1;
            if (pct >= 75) acc.organicReached75Count += 1;
          }
        }
      }
    }

    const pageEngagement28d: PageEngagement28d[] = [...byPage.entries()]
      .map(([page, acc]) => ({
        page,
        uniqueUsers: acc.users.size,
        organicUniqueUsers: acc.sessionOrganicUsers.size,
        initialOrganicUniqueUsers: acc.initialOrganicUsers.size,
        pageViews: acc.pageViews,
        organicPageViews: acc.sessionOrganicPageViews,
        initialOrganicPageViews: acc.initialOrganicPageViews,
        avgScrollPercent: acc.scrollCount ? Math.round((acc.scrollSum / acc.scrollCount) * 10) / 10 : null,
        reached75Pct: acc.scrollCount ? Math.round((acc.reached75Count / acc.scrollCount) * 100) : null,
        scrollSampleSize: acc.scrollCount,
        organicAvgScrollPercent: acc.organicScrollCount
          ? Math.round((acc.organicScrollSum / acc.organicScrollCount) * 10) / 10
          : null,
        organicReached75Pct: acc.organicScrollCount
          ? Math.round((acc.organicReached75Count / acc.organicScrollCount) * 100)
          : null,
        organicScrollSampleSize: acc.organicScrollCount,
        clicks: acc.clicks,
      }))
      .sort((a, b) => b.organicPageViews - a.organicPageViews || b.pageViews - a.pageViews)
      .slice(0, 25);

    return {
      status, totalStoredEvents,
      topEvents: topEvents.map((item) => ({ event: item._id || "unknown", count: item.count })),
      topPages: topPages.map((item) => ({ page: item._id, count: item.count })),
      organicAttributionAvailable: organicEvents > 0, organicEvents,
      pageEngagement28d,
    };
  } finally {
    await client.close();
  }
}
