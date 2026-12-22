#!/usr/bin/env node
/**
 * Builds compact data/seo-plan.json (300 items: 160 transactional + 140 informational)
 * - Day-1 Active (20% = 60 items): seoStatus="indexed", releaseAt="2026-12-21" (10 per cluster, incl. all 20 requiresImage=true)
 * - Vault Drip (80% = 240 items): seoStatus="vault", exactly 2/day (60/month = 20%/month) across 120 days
 *   starting 2026-12-22, Round-Robin interleaved across distinct clusters (1 transactional + 1 informational per day where possible)
 * - Interlinking rule: relatedClusterSlugs strictly point to items with releaseAt <= item.releaseAt (0 forward links to noindex).
 */
import fs from "node:fs";
import path from "node:path";
import { TRANSACTIONAL_ITEMS } from "./seo-data-transactional.mjs";
import { INFORMATIONAL_ITEMS } from "./seo-data-informational.mjs";

const LAUNCH_DATE = "2026-12-22";
const ROOT = process.cwd();
const PLAN_PATH = path.join(ROOT, "data", "seo-plan.json");

function addDays(isoDate, days) {
  const d = new Date(`${isoDate}T12:00:00Z`);
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
}

const CLUSTERS = [
  "panificadoras-automaticas",
  "amasadoras-y-amasado",
  "hornos-ollas-y-coccion",
  "masa-madre-fermentacion-y-moldes",
  "utensilios-basculas-y-molinos",
  "harinas-levaduras-e-ingredientes",
];

// Normalize all raw entries
const rawAll = [
  ...TRANSACTIONAL_ITEMS.map((item) => ({
    type: "transactional",
    transactionalSubtype: item.subtype,
    cluster: item.cluster,
    slug: item.slug,
    primaryKeyword: item.primaryKeyword,
    secondaryKeywords: item.secondaryKeywords,
    searchIntentSummary: `Intención comercial (${item.subtype}): ${item.primaryKeyword}`,
    title: item.title,
    metaDescription: item.metaDescription,
    amazonBrandsModels: item.amazonBrandsModels,
    targetWords: "1200-1800",
    minWords: 1100,
    requiresImage: Boolean(item.requiresImage),
    uniqueVisualBrief: item.requiresImage ? item.uniqueVisualBrief : null,
    preferDay1: Boolean(item.day1 || item.requiresImage),
  })),
  ...INFORMATIONAL_ITEMS.map((item) => ({
    type: "informational",
    transactionalSubtype: null,
    cluster: item.cluster,
    slug: item.slug,
    primaryKeyword: item.primaryKeyword,
    secondaryKeywords: item.secondaryKeywords,
    searchIntentSummary: `Intención informativa/guía práctica: ${item.primaryKeyword}`,
    title: item.title,
    metaDescription: item.metaDescription,
    amazonBrandsModels: item.amazonBrandsModels,
    targetWords: "900-1300",
    minWords: 850,
    requiresImage: false,
    uniqueVisualBrief: null,
    preferDay1: Boolean(item.day1),
  })),
];

// Select EXACTLY 60 Day-1 "indexed" items: 10 per cluster, including ALL 20 requiresImage=true
const day1Set = new Set();
for (const c of CLUSTERS) {
  const cItems = rawAll.filter((x) => x.cluster === c);
  const picked = [];
  // 1) All image items in this cluster
  for (const x of cItems) {
    if (x.requiresImage) picked.push(x);
  }
  // 2) Marked preferDay1 items
  for (const x of cItems) {
    if (picked.length >= 10) break;
    if (!picked.includes(x) && x.preferDay1) picked.push(x);
  }
  // 3) Fill to exact 10 alternating transactional & informational if needed
  for (const x of cItems) {
    if (picked.length >= 10) break;
    if (!picked.includes(x)) picked.push(x);
  }
  for (const p of picked) day1Set.add(p.slug);
}

const day1Items = rawAll
  .filter((x) => day1Set.has(x.slug))
  .sort((a, b) => {
    if (a.requiresImage !== b.requiresImage) return a.requiresImage ? -1 : 1;
    if (a.type !== b.type) return a.type === "transactional" ? -1 : 1;
    return CLUSTERS.indexOf(a.cluster) - CLUSTERS.indexOf(b.cluster);
  })
  .map((x) => ({
    ...x,
    seoStatus: "indexed",
    releaseAt: LAUNCH_DATE,
  }));

// Build Round-Robin Vault Schedule (240 items -> 2 per day = 120 days)
// Strategy: create per-cluster queues for transactional and informational, then pick pairs
// on each day ensuring item1.cluster !== item2.cluster and alternating transactional + informational.
const vaultPool = rawAll.filter((x) => !day1Set.has(x.slug));
const transQueues = new Map(CLUSTERS.map((c) => [c, vaultPool.filter((x) => x.cluster === c && x.type === "transactional")]));
const infoQueues = new Map(CLUSTERS.map((c) => [c, vaultPool.filter((x) => x.cluster === c && x.type === "informational")]));

function popFromLargest(queues, excludeCluster = null) {
  let bestCluster = null;
  let bestLen = 0;
  for (const [c, q] of queues.entries()) {
    if (c === excludeCluster) continue;
    if (q.length > bestLen) {
      bestLen = q.length;
      bestCluster = c;
    }
  }
  if (!bestCluster) return null;
  return queues.get(bestCluster).shift();
}

const vaultItems = [];
let dayOffset = 1;
while (vaultItems.length < vaultPool.length) {
  const dateStr = addDays(LAUNCH_DATE, dayOffset);
  const first = popFromLargest(transQueues) || popFromLargest(infoQueues);
  if (!first) break;
  const second =
    popFromLargest(infoQueues, first.cluster) ||
    popFromLargest(transQueues, first.cluster) ||
    popFromLargest(infoQueues) ||
    popFromLargest(transQueues);

  vaultItems.push({ ...first, seoStatus: "vault", releaseAt: dateStr });
  if (second) {
    vaultItems.push({ ...second, seoStatus: "vault", releaseAt: dateStr });
  }
  dayOffset += 1;
}

const allPlanned = [...day1Items, ...vaultItems];

// Preserve any existing completed status if rebuilding
let prevStatus = new Map();
if (fs.existsSync(PLAN_PATH)) {
  try {
    const prev = JSON.parse(fs.readFileSync(PLAN_PATH, "utf8"));
    for (const p of prev) prevStatus.set(p.slug, p.status);
  } catch {
    // ignore
  }
}

// Compute safe relatedClusterSlugs (STRICTLY releaseAt <= item.releaseAt, prioritizing same cluster pillars)
const finalPlan = allPlanned.map((item, idx) => {
  const eligibleSameCluster = allPlanned.filter(
    (other) =>
      other.slug !== item.slug &&
      other.cluster === item.cluster &&
      other.releaseAt <= item.releaseAt
  );
  // Prioritize opposite type (informational <-> transactional) + requiresImage pillars
  eligibleSameCluster.sort((a, b) => {
    const aOpp = a.type !== item.type ? 1 : 0;
    const bOpp = b.type !== item.type ? 1 : 0;
    if (aOpp !== bOpp) return bOpp - aOpp;
    if (a.requiresImage !== b.requiresImage) return a.requiresImage ? -1 : 1;
    return a.releaseAt.localeCompare(b.releaseAt);
  });

  const related = eligibleSameCluster.slice(0, 4).map((x) => x.slug);
  // Add 1 cross-cluster Day-1 pillar if fewer than 4
  if (related.length < 4) {
    for (const d1 of day1Items) {
      if (d1.slug !== item.slug && !related.includes(d1.slug)) {
        related.push(d1.slug);
        if (related.length >= 4) break;
      }
    }
  }

  return {
    id: idx + 1,
    type: item.type,
    transactionalSubtype: item.transactionalSubtype,
    cluster: item.cluster,
    slug: item.slug,
    primaryKeyword: item.primaryKeyword,
    secondaryKeywords: item.secondaryKeywords,
    searchIntentSummary: item.searchIntentSummary,
    title: item.title,
    metaDescription: item.metaDescription,
    relatedClusterSlugs: related,
    amazonBrandsModels: item.amazonBrandsModels,
    targetWords: item.targetWords,
    minWords: item.minWords,
    requiresImage: item.requiresImage,
    uniqueVisualBrief: item.uniqueVisualBrief,
    seoStatus: item.seoStatus,
    releaseAt: item.releaseAt,
    status: prevStatus.get(item.slug) || "pending",
  };
});

fs.mkdirSync(path.dirname(PLAN_PATH), { recursive: true });
const compact = "[\n" + finalPlan.map((o) => JSON.stringify(o)).join(",\n") + "\n]\n";
fs.writeFileSync(PLAN_PATH, compact, "utf8");

console.log(`Built data/seo-plan.json with ${finalPlan.length} items.`);
