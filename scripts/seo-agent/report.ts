import fs from "node:fs/promises";
import path from "node:path";
import { seoOverview } from "./analytics";
import type { EvidencePackage } from "./types";

function pct(value: number) { return `${(value * 100).toFixed(2)}%`; }
function change(current: number, previous: number) {
  if (!previous) return current ? "new" : "0%";
  const result = ((current - previous) / previous) * 100;
  return `${result >= 0 ? "+" : ""}${result.toFixed(1)}%`;
}
function esc(value: string) {
  return value.replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;" })[char] || char);
}

function fmtRank(rank: number | null) { return rank === null ? "—" : `#${rank}`; }
function fmtDelta(previous: number | null, current: number | null, delta: number | null) {
  if (previous === null && current !== null) return "new";
  if (previous !== null && current === null) return "dropped";
  if (delta === null || delta === 0) return "0";
  return `${delta > 0 ? "+" : ""}${delta}`;
}
function shortPath(url?: string) {
  if (!url) return "—";
  try { return new URL(url).pathname; } catch { return url; }
}

export function renderEvidenceMarkdown(evidence: EvidencePackage) {
  const overview = seoOverview(evidence);
  const sources = Object.entries(evidence.sources).map(([name, status]) => `- **${name}:** ${status}`).join("\n");
  const quality = evidence.dataQuality.length ? evidence.dataQuality.map((item) => `- ${item}`).join("\n") : "- No collector warnings.";
  const clusters = overview.queryClusters.map((item) =>
    `| ${item.cluster} | ${item.clicks} | ${item.impressions} | ${pct(item.ctr)} | ${item.position.toFixed(1)} |`,
  ).join("\n");
  const pages = overview.topLandingPages.map((item) =>
    `| ${item.page} | ${item.clicks} | ${item.impressions} | ${pct(item.ctr)} | ${item.position.toFixed(1)} |`,
  ).join("\n");
  const realStories = overview.realStoriesPages.length
    ? overview.realStoriesPages.map((item) =>
      `| ${shortPath(item.page)} | ${item.clicks} | ${item.impressions} | ${pct(item.ctr)} | ${item.position.toFixed(1)} |`,
    ).join("\n")
    : "| — | 0 | 0 | 0.00% | 0.0 |";

  const serpRows = (evidence.serp.movements || [])
    .filter((m) => m.currentRank !== null || m.previousRank !== null)
    .map((m) =>
      `| ${m.query} | ${m.market} ${m.device} | ${fmtRank(m.previousRank)} | ${fmtRank(m.currentRank)} | ${fmtDelta(m.previousRank, m.currentRank, m.delta)} | ${shortPath(m.page || m.previousPage)} |`,
    ).join("\n");

  const inspectionRows = (evidence.indexInspection?.pages || []).map((item) => {
    const canonMatch = item.googleCanonical && item.userCanonical
      ? (item.googleCanonical === item.userCanonical ? "match" : shortPath(item.googleCanonical))
      : (item.googleCanonical ? shortPath(item.googleCanonical) : "—");
    const lastCrawl = item.lastCrawlTime ? item.lastCrawlTime.slice(0, 10) : "—";
    const status = item.error ? `ERROR: ${item.error}` : (item.coverageState || "—");
    return `| ${shortPath(item.url)} | ${item.verdict || "—"} | ${status} | ${lastCrawl} | ${canonMatch} |`;
  }).join("\n");

  const engagementRows = (evidence.mixpanel.pageEngagement28d || []).slice(0, 15).map((item) => {
    const orgScroll = item.organicAvgScrollPercent !== null && item.organicAvgScrollPercent !== undefined
      ? `${item.organicAvgScrollPercent}% (n=${item.organicScrollSampleSize ?? 0})`
      : "—";
    const allScroll = item.avgScrollPercent !== null
      ? `${item.avgScrollPercent}% (n=${item.scrollSampleSize ?? 0})`
      : "—";
    return `| ${item.page} | ${item.organicUniqueUsers} | ${item.organicPageViews} | ${item.uniqueUsers} | ${orgScroll} | ${allScroll} | ${item.clicks} |`;
  }).join("\n");

  return `# The Venetia Project — SEO Evidence Summary

Generated: ${evidence.generatedAt}

This file reports collected evidence only. It intentionally contains no automated recommendations.

## Relevant organic performance

| Metric | Current | Comparison | Change |
|---|---:|---:|---:|
| Clicks | ${overview.current.clicks} | ${overview.comparison.clicks} | ${change(overview.current.clicks, overview.comparison.clicks)} |
| Impressions | ${overview.current.impressions} | ${overview.comparison.impressions} | ${change(overview.current.impressions, overview.comparison.impressions)} |
| CTR | ${pct(overview.current.ctr)} | ${pct(overview.comparison.ctr)} | — |
| Average position | ${overview.current.position.toFixed(1)} | ${overview.comparison.position.toFixed(1)} | — |

## Query clusters

| Cluster | Clicks | Impressions | CTR | Position |
|---|---:|---:|---:|---:|
${clusters}

## Landing pages

| Page | Clicks | Impressions | CTR | Position |
|---|---:|---:|---:|---:|
${pages}

## Real Stories & Film Guides

| Page | Clicks | Impressions | CTR | Position |
|---|---:|---:|---:|---:|
${realStories}

## SERP positions & movements (vs. prior run)

| Query | Market / Device | Previous | Current | Change | Ranking Page |
|---|---|---:|---:|---:|---|
${serpRows || "| No ranked queries tracked | — | — | — | — | — |"}

## GSC URL inspection

| Page | Verdict | Coverage State | Last Crawl | Google Canonical |
|---|---|---|---|---|
${inspectionRows || "| Not collected | — | — | — | — |"}

## 28-day page engagement (Mixpanel, session-level organic)

| Page | Session Org Users | Session Org Views | All Users | Org Scroll | All Scroll | Clicks |
|---|---:|---:|---:|---:|---:|---:|
${engagementRows || "| Not collected | — | — | — | — | — | — |"}

## Source status

${sources}

## Data quality

${quality}

## Collected context

- Repository pages: ${evidence.repository.pages.length}
- Production checks: ${evidence.production.pages.length}
- URL inspections: ${evidence.indexInspection?.pages.length || 0}
- Git changes: ${evidence.git.changes.length}
- SERP results: ${evidence.serp.current.length}
- SERP tasks awaiting retry: ${evidence.serp.pendingTasks?.length || 0}
- Mixpanel events stored: ${evidence.mixpanel.totalStoredEvents?.toLocaleString() || "unavailable"}
`;
}

export function renderEvidenceHtml(evidence: EvidencePackage) {
  const body = renderEvidenceMarkdown(evidence).split("\n").map((line) => {
    if (line.startsWith("## ")) return `<h2>${esc(line.slice(3))}</h2>`;
    if (line.startsWith("# ")) return `<h1>${esc(line.slice(2))}</h1>`;
    if (line.startsWith("- ")) return `<p>• ${esc(line.slice(2))}</p>`;
    if (line.startsWith("|")) return `<pre>${esc(line)}</pre>`;
    return line ? `<p>${esc(line).replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>")}</p>` : "";
  }).join("\n");
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Venetia SEO evidence</title><style>body{font:16px/1.5 system-ui;max-width:1100px;margin:40px auto;padding:0 24px;background:#faf9f6;color:#17202a}h1,h2{font-family:Georgia,serif;color:#24364b}h2{margin-top:2rem;border-bottom:1px solid #ddd;padding-bottom:.3rem}pre{margin:0;background:#fff;padding:.3rem;overflow:auto}</style></head><body>${body}</body></html>`;
}

export async function writeEvidence(evidence: EvidencePackage, outputDir: string) {
  const runId = evidence.generatedAt.replace(/[:.]/g, "-");
  const evidenceDir = path.join(outputDir, "evidence");
  const summaryDir = path.join(outputDir, "summaries");
  await Promise.all([fs.mkdir(path.join(evidenceDir, "runs"), { recursive: true }), fs.mkdir(path.join(summaryDir, "runs"), { recursive: true })]);
  const json = JSON.stringify(evidence, null, 2);
  const markdown = renderEvidenceMarkdown(evidence);
  const html = renderEvidenceHtml(evidence);
  const files = {
    evidence: path.join(evidenceDir, "latest.json"),
    markdown: path.join(summaryDir, "latest.md"),
    html: path.join(summaryDir, "latest.html"),
  };
  await Promise.all([
    fs.writeFile(files.evidence, json), fs.writeFile(path.join(evidenceDir, "runs", `${runId}.json`), json),
    fs.writeFile(files.markdown, markdown), fs.writeFile(path.join(summaryDir, "runs", `${runId}.md`), markdown),
    fs.writeFile(files.html, html), fs.writeFile(path.join(summaryDir, "runs", `${runId}.html`), html),
  ]);
  return files;
}
