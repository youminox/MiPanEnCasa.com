#!/usr/bin/env node
/**
 * Deep SEO Anti-Cannibalization & Vault Calendar Auditor for data/seo-plan.json
 */
import fs from "node:fs";
import path from "node:path";

const PLAN_PATH = path.join(process.cwd(), "data", "seo-plan.json");
const VALID_SUBTYPES = new Set([
  "single-product",
  "brand",
  "product-type",
  "top-ranking",
  "vs-comparison",
]);
const VALID_CLUSTERS = new Set([
  "panificadoras-automaticas",
  "amasadoras-y-amasado",
  "hornos-ollas-y-coccion",
  "masa-madre-fermentacion-y-moldes",
  "utensilios-basculas-y-molinos",
  "harinas-levaduras-e-ingredientes",
]);

function normalizeKey(s) {
  return String(s || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

const plan = JSON.parse(fs.readFileSync(PLAN_PATH, "utf8"));
const errors = [];

const trans = plan.filter((p) => p.type === "transactional");
const info = plan.filter((p) => p.type === "informational");

if (plan.length !== 300) errors.push(`Expected 300 total items, got ${plan.length}`);
if (trans.length !== 160) errors.push(`Expected 160 transactional items, got ${trans.length}`);
if (info.length !== 140) errors.push(`Expected 140 informational items, got ${info.length}`);

const withImages = plan.filter((p) => p.requiresImage === true);
if (withImages.length !== 20) {
  errors.push(`Expected exactly 20 requiresImage:true items, got ${withImages.length}`);
}

const indexed = plan.filter((p) => p.seoStatus === "indexed");
const vault = plan.filter((p) => p.seoStatus === "vault");
if (indexed.length !== 60) errors.push(`Expected 60 indexed Day-1 items (20%), got ${indexed.length}`);
if (vault.length !== 240) errors.push(`Expected 240 vault items (80%), got ${vault.length}`);

const seenSlugs = new Set();
const seenKw = new Set();
const seenTitles = new Set();
const bySlug = new Map(plan.map((p) => [p.slug, p]));

const day1ByCluster = {};
const vaultByDate = {};
const subtypesCount = {};

for (const item of plan) {
  if (!VALID_CLUSTERS.has(item.cluster)) {
    errors.push(`Invalid cluster '${item.cluster}' on ${item.slug}`);
  }
  if (!/^[a-z0-9-]+$/.test(item.slug) || /202[0-9]/.test(item.slug)) {
    errors.push(`Invalid/non-evergreen slug: ${item.slug}`);
  }
  if (seenSlugs.has(item.slug)) errors.push(`Duplicate slug: ${item.slug}`);
  seenSlugs.add(item.slug);

  const nk = normalizeKey(item.primaryKeyword);
  if (seenKw.has(nk)) errors.push(`Duplicate primaryKeyword: ${item.primaryKeyword} (${item.slug})`);
  seenKw.add(nk);

  const nt = normalizeKey(item.title);
  if (seenTitles.has(nt)) errors.push(`Duplicate title: ${item.title} (${item.slug})`);
  seenTitles.add(nt);

  if (item.type === "transactional") {
    if (!VALID_SUBTYPES.has(item.transactionalSubtype)) {
      errors.push(`Invalid transactionalSubtype '${item.transactionalSubtype}' on ${item.slug}`);
    }
    subtypesCount[item.transactionalSubtype] = (subtypesCount[item.transactionalSubtype] || 0) + 1;
    if (!Array.isArray(item.amazonBrandsModels) || item.amazonBrandsModels.length === 0) {
      errors.push(`Missing amazonBrandsModels on transactional ${item.slug}`);
    }
    if (item.minWords !== 1100) errors.push(`Expected minWords=1100 on ${item.slug}`);
  } else {
    if (item.transactionalSubtype !== null) {
      errors.push(`Informational item must have transactionalSubtype=null: ${item.slug}`);
    }
    if (item.requiresImage !== false || item.uniqueVisualBrief !== null) {
      errors.push(`Informational item must NOT require image: ${item.slug}`);
    }
    if (item.minWords !== 850) errors.push(`Expected minWords=850 on ${item.slug}`);
  }

  if (item.requiresImage) {
    if (item.type !== "transactional") errors.push(`Non-transactional requiresImage: ${item.slug}`);
    if (item.seoStatus !== "indexed") errors.push(`Image item must be Day-1 indexed: ${item.slug}`);
    if (!item.uniqueVisualBrief || item.uniqueVisualBrief.length < 20) {
      errors.push(`Missing uniqueVisualBrief on ${item.slug}`);
    }
  }

  if (item.seoStatus === "indexed") {
    day1ByCluster[item.cluster] = (day1ByCluster[item.cluster] || 0) + 1;
  } else {
    vaultByDate[item.releaseAt] = vaultByDate[item.releaseAt] || [];
    vaultByDate[item.releaseAt].push(item);
  }

  // Interlinking safety: no links to future releaseAt
  for (const relSlug of item.relatedClusterSlugs || []) {
    const target = bySlug.get(relSlug);
    if (!target) {
      errors.push(`Broken relatedClusterSlug '${relSlug}' on ${item.slug}`);
    } else if (target.releaseAt > item.releaseAt) {
      errors.push(
        `Forward link violation: ${item.slug} (${item.releaseAt}) -> ${relSlug} (${target.releaseAt})`
      );
    }
  }
}

for (const c of VALID_CLUSTERS) {
  const n = day1ByCluster[c] || 0;
  if (n < 3) errors.push(`Cluster '${c}' has only ${n} Day-1 indexed articles (min 3)`);
}

for (const [date, items] of Object.entries(vaultByDate)) {
  if (items.length > 2) {
    errors.push(`Vault date spike on ${date}: ${items.length} items (expected <= 2/day)`);
  }
  if (items.length === 2 && items[0].cluster === items[1].cluster) {
    errors.push(`Same-day same-cluster collision on ${date}: ${items[0].cluster}`);
  }
}

if (errors.length > 0) {
  console.error(`SEO PLAN AUDIT FAILED (${errors.length} errors):`);
  for (const e of errors.slice(0, 30)) console.error("  -", e);
  process.exit(1);
}

console.log("=== SEO PLAN AUDIT PASSED 100% ===");
console.log(`Total: ${plan.length} (${trans.length} Transactional + ${info.length} Informational)`);
console.log(`Images: ${withImages.length} (all Day-1 transactional)`);
console.log(`Day-1 Indexed: ${indexed.length} | Vault: ${vault.length} across ${Object.keys(vaultByDate).length} days`);
console.log("Day-1 by cluster:", day1ByCluster);
console.log("Transactional subtypes:", subtypesCount);
