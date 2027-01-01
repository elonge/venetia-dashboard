import { google } from "googleapis";
import type { SearchRow, UrlInspectionResult } from "./types";

function gscClient() {
  const auth = new google.auth.GoogleAuth({
    scopes: ["https://www.googleapis.com/auth/webmasters.readonly"],
  });
  return google.searchconsole({ version: "v1", auth });
}

export async function fetchSearchConsole(
  siteUrl: string,
  startDate: string,
  endDate: string,
): Promise<SearchRow[]> {
  const client = gscClient();
  const rows: SearchRow[] = [];

  for (let startRow = 0; ; startRow += 25_000) {
    const response = await client.searchanalytics.query({
      siteUrl,
      requestBody: {
        startDate,
        endDate,
        type: "web",
        dataState: "final",
        dimensions: ["date", "query", "page", "country", "device"],
        aggregationType: "byPage",
        rowLimit: 25_000,
        startRow,
      },
    });
    const batch = response.data.rows || [];
    for (const row of batch) {
      const keys = row.keys || [];
      rows.push({
        date: keys[0] || "",
        query: keys[1] || "",
        page: keys[2] || "",
        country: keys[3] || "",
        device: keys[4] || "",
        clicks: row.clicks || 0,
        impressions: row.impressions || 0,
        ctr: row.ctr || 0,
        position: row.position || 0,
      });
    }
    if (batch.length < 25_000) break;
  }
  return rows;
}

export async function inspectUrls(
  siteUrl: string,
  urls: string[],
): Promise<UrlInspectionResult[]> {
  const client = gscClient();
  const results: UrlInspectionResult[] = new Array(urls.length);
  let cursor = 0;

  async function worker() {
    while (cursor < urls.length) {
      const idx = cursor++;
      const url = urls[idx];
      try {
        const res = await client.urlInspection.index.inspect({
          requestBody: {
            inspectionUrl: url,
            siteUrl,
            languageCode: "en",
          },
        });
        const idxResult = res.data.inspectionResult?.indexStatusResult;
        results[idx] = {
          url,
          verdict: idxResult?.verdict || undefined,
          coverageState: idxResult?.coverageState || undefined,
          indexingState: idxResult?.indexingState || undefined,
          robotsTxtState: idxResult?.robotsTxtState || undefined,
          lastCrawlTime: idxResult?.lastCrawlTime || undefined,
          googleCanonical: idxResult?.googleCanonical || undefined,
          userCanonical: idxResult?.userCanonical || undefined,
          crawledAs: idxResult?.crawledAs || undefined,
        };
      } catch (error) {
        results[idx] = {
          url,
          error: error instanceof Error ? error.message : String(error),
        };
      }
    }
  }

  await Promise.all(Array.from({ length: 3 }, () => worker()));
  return results;
}
