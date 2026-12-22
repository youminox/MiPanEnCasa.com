#!/usr/bin/env node
/**
 * Vault CLI for MiPanEnCasa.com (inspired by fuxion.site)
 * Commands:
 *   node scripts/manage_vault.mjs status
 *   node scripts/manage_vault.mjs release --count 10
 */
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const PLAN_PATH = path.join(ROOT, "data", "seo-plan.json");
const ARTICLES_DIR = path.join(ROOT, "src", "content", "articles");
const INDEX_PATH = path.join(ROOT, "data", "article-index.json");

function todayIso() {
  return new Date().toISOString().slice(0, 10);
}

function loadPlan() {
  return JSON.parse(fs.readFileSync(PLAN_PATH, "utf8"));
}

function savePlanCompact(plan) {
  const lines = plan.map((item) => JSON.stringify(item));
  fs.writeFileSync(PLAN_PATH, "[\n" + lines.join(",\n") + "\n]\n", "utf8");
}

function rebuildArticleIndex() {
  if (!fs.existsSync(ARTICLES_DIR)) return;
  const files = fs.readdirSync(ARTICLES_DIR).filter((f) => f.endsWith(".json")).sort();
  const entries = files.map((f) => {
    const a = JSON.parse(fs.readFileSync(path.join(ARTICLES_DIR, f), "utf8"));
    return {
      slug: a.slug,
      type: a.type,
      transactionalSubtype: a.transactionalSubtype || null,
      cluster: a.cluster,
      title: a.title,
      metaDescription: a.metaDescription,
      primaryKeyword: a.primaryKeyword,
      wordCount: a.wordCount,
      requiresImage: Boolean(a.requiresImage),
      image: a.image || null,
      imageWidth: a.imageWidth || null,
      imageHeight: a.imageHeight || null,
      imageAlt: a.imageAlt || null,
      readTime: a.readTime,
      seoStatus: a.seoStatus,
      releaseAt: a.releaseAt,
      publishedAt: a.publishedAt,
      updatedAt: a.updatedAt,
    };
  });
  fs.writeFileSync(INDEX_PATH, JSON.stringify(entries, null, 2) + "\n", "utf8");
}

const cmd = process.argv[2] || "status";
const plan = loadPlan();
const today = todayIso();

if (cmd === "status") {
  const indexed = plan.filter((p) => p.seoStatus === "indexed");
  const vault = plan.filter((p) => p.seoStatus === "vault");
  const activeToday = plan.filter(
    (p) => p.seoStatus === "indexed" || (p.seoStatus === "vault" && p.releaseAt <= today)
  );
  const completed = plan.filter((p) => p.status === "completed");
  const pending = plan.filter((p) => p.status !== "completed");

  const byMonth = {};
  for (const v of vault) {
    const ym = (v.releaseAt || "unknown").slice(0, 7);
    byMonth[ym] = (byMonth[ym] || 0) + 1;
  }

  console.log("=== MiPanEnCasa.com — Estado de Bóveda ISR ===");
  console.log(`Fecha actual:      ${today}`);
  console.log(`Total plan:        ${plan.length} artículos`);
  console.log(`Ola Inicial (D1):  ${indexed.length} (${((indexed.length / plan.length) * 100).toFixed(1)}%)`);
  console.log(`En Bóveda:         ${vault.length} (${((vault.length / plan.length) * 100).toFixed(1)}%)`);
  console.log(`Activos hoy:       ${activeToday.length}`);
  console.log(`Redactados:        ${completed.length}/${plan.length} (pendientes: ${pending.length})`);
  console.log("\nCalendario de liberación de bóveda por mes:");
  for (const [ym, count] of Object.entries(byMonth).sort()) {
    console.log(`  ${ym}: ${count} artículos`);
  }
} else if (cmd === "release") {
  const idxArg = process.argv.indexOf("--count");
  const count = idxArg >= 0 ? Math.max(1, Number(process.argv[idxArg + 1]) || 0) : 0;
  if (!count) {
    console.error("Uso: node scripts/manage_vault.mjs release --count N");
    process.exit(1);
  }
  const candidates = plan
    .filter((p) => p.seoStatus === "vault" && p.releaseAt > today)
    .sort((a, b) => a.releaseAt.localeCompare(b.releaseAt))
    .slice(0, count);

  for (const item of candidates) {
    item.seoStatus = "indexed";
    item.releaseAt = today;
    const artFile = path.join(ARTICLES_DIR, `${item.slug}.json`);
    if (fs.existsSync(artFile)) {
      const art = JSON.parse(fs.readFileSync(artFile, "utf8"));
      art.seoStatus = "indexed";
      art.releaseAt = today;
      art.publishedAt = today;
      art.updatedAt = today;
      fs.writeFileSync(artFile, JSON.stringify(art, null, 2) + "\n", "utf8");
    }
  }
  savePlanCompact(plan);
  rebuildArticleIndex();
  console.log(`Liberados manualmente ${candidates.length} artículos con fecha ${today}.`);
} else {
  console.error("Comando no reconocido. Usa: status | release --count N");
  process.exit(1);
}
