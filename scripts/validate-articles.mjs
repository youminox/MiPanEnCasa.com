#!/usr/bin/env node
/**
 * Article Quality, SEO & Word-Count Validator + Article Index Rebuilder for MiPanEnCasa.com
 */
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const PLAN_PATH = path.join(ROOT, "data", "seo-plan.json");
const ARTICLES_DIR = path.join(ROOT, "src", "content", "articles");
const INDEX_PATH = path.join(ROOT, "data", "article-index.json");
const PUBLIC_DIR = path.join(ROOT, "public");
const MAX_IMAGE_BYTES = 100 * 1024;

const AI_CLICHES = [
  "en el mundo actual",
  "en la era digital actual",
  "sumérgete en",
  "sumergete en",
  "ya seas un experto o un principiante",
  "en conclusión,",
  "en conclusion,",
  "es crucial destacar que",
];

function countWords(text) {
  return String(text || "")
    .replace(/<\/?[a-z][^>]*>/gi, " ")
    .replace(/\s+/g, " ")
    .trim()
    .split(" ")
    .filter(Boolean).length;
}

function computeArticleWordCount(a) {
  const chunks = [a.title, a.metaDescription, a.directAnswer];
  if (a.comparisonTable) {
    chunks.push(a.comparisonTable.caption || "");
    chunks.push(...(a.comparisonTable.headers || []));
    for (const r of a.comparisonTable.rows || []) chunks.push(...r);
  }
  for (const p of a.products || []) {
    chunks.push(p.name, p.bestFor, p.analysis, ...(p.keySpecs || []), ...(p.pros || []), ...(p.cons || []));
  }
  for (const s of a.sections || []) {
    chunks.push(s.heading, ...(s.paragraphs || []), ...(s.bullets || []));
    if (s.callout) chunks.push(s.callout.label, s.callout.text);
    if (s.table) {
      chunks.push(s.table.caption || "", ...(s.table.headers || []));
      for (const r of s.table.rows || []) chunks.push(...r);
    }
  }
  if (a.buyersGuide) {
    chunks.push(a.buyersGuide.heading, ...(a.buyersGuide.paragraphs || []));
  }
  for (const f of a.faqs || []) {
    chunks.push(f.question, f.answer);
  }
  return countWords(chunks.join(" "));
}

const plan = JSON.parse(fs.readFileSync(PLAN_PATH, "utf8"));
const planBySlug = new Map(plan.map((p) => [p.slug, p]));

const args = process.argv.slice(2);
const filterSlugs = new Set();
for (let i = 0; i < args.length; i++) {
  if (args[i] === "--slug" && args[i + 1]) {
    filterSlugs.add(args[i + 1]);
    i++;
  }
}
const strictAll = args.includes("--all");

if (!fs.existsSync(ARTICLES_DIR)) {
  console.log("No src/content/articles directory yet.");
  process.exit(0);
}

const files = fs.readdirSync(ARTICLES_DIR).filter((f) => f.endsWith(".json")).sort();
const errors = [];
const indexEntries = [];

for (const f of files) {
  const slug = f.replace(/\.json$/, "");
  const fullPath = path.join(ARTICLES_DIR, f);
  let art;
  try {
    art = JSON.parse(fs.readFileSync(fullPath, "utf8"));
  } catch (err) {
    errors.push(`Invalid JSON in ${f}: ${err.message}`);
    continue;
  }

  const planItem = planBySlug.get(slug);
  const actualWords = computeArticleWordCount(art);
  if (art.wordCount !== actualWords) {
    art.wordCount = actualWords;
    art.readTime = `${Math.max(4, Math.ceil(actualWords / 210))} min de lectura`;
    fs.writeFileSync(fullPath, JSON.stringify(art, null, 2) + "\n", "utf8");
  }

  indexEntries.push({
    slug: art.slug,
    type: art.type,
    transactionalSubtype: art.type === "transactional" ? art.transactionalSubtype || "top-ranking" : null,
    cluster: art.cluster,
    title: art.title,
    metaDescription: art.metaDescription,
    primaryKeyword: art.primaryKeyword,
    wordCount: art.wordCount,
    requiresImage: Boolean(art.requiresImage),
    image: art.image || null,
    imageWidth: art.imageWidth || null,
    imageHeight: art.imageHeight || null,
    imageAlt: art.imageAlt || null,
    readTime: art.readTime,
    seoStatus: art.seoStatus,
    releaseAt: art.releaseAt,
    publishedAt: art.publishedAt,
    updatedAt: art.updatedAt,
  });

  if (filterSlugs.size > 0 && !filterSlugs.has(slug)) continue;

  if (!planItem) {
    errors.push(`Article ${slug} is not in data/seo-plan.json`);
    continue;
  }
  if (art.slug !== planItem.slug) errors.push(`${slug}: slug mismatch`);
  if (art.type !== planItem.type) errors.push(`${slug}: type mismatch`);
  if (art.cluster !== planItem.cluster) errors.push(`${slug}: cluster mismatch`);
  if (art.seoStatus !== planItem.seoStatus || art.releaseAt !== planItem.releaseAt) {
    errors.push(`${slug}: seoStatus/releaseAt mismatch with seo-plan.json`);
  }
  if (art.publishedAt !== art.releaseAt || art.updatedAt !== art.releaseAt) {
    errors.push(`${slug}: publishedAt/updatedAt must match releaseAt (${art.releaseAt})`);
  }

  const minWords = art.type === "transactional" ? 1100 : 850;
  if (actualWords < minWords) {
    errors.push(`${slug}: wordCount ${actualWords} < minimum ${minWords} (${art.type})`);
  }

  if (!art.directAnswer || countWords(art.directAnswer) < 28) {
    errors.push(`${slug}: directAnswer too short`);
  }

  if (!Array.isArray(art.faqs) || art.faqs.length < 3) {
    errors.push(`${slug}: must have at least 3 FAQs`);
  }

  if (!Array.isArray(art.products) || art.products.length < 1) {
    errors.push(`${slug}: must include at least 1 real Amazon product card`);
  }

  if (art.type === "transactional") {
    if (!art.comparisonTable || !art.comparisonTable.rows?.length) {
      errors.push(`${slug}: transactional must include comparisonTable`);
    }
    if (planItem.requiresImage) {
      if (!art.requiresImage || !art.image) {
        errors.push(`${slug}: requiresImage=true in plan but missing image field`);
      } else {
        const imgAbs = path.join(PUBLIC_DIR, art.image.replace(/^\/+/, ""));
        if (!fs.existsSync(imgAbs)) {
          errors.push(`${slug}: image file missing on disk (${art.image})`);
        } else {
          const sz = fs.statSync(imgAbs).size;
          if (sz >= MAX_IMAGE_BYTES) {
            errors.push(`${slug}: image exceeds 100 KB (${sz} bytes)`);
          }
        }
      }
    } else if (art.requiresImage || art.image) {
      errors.push(`${slug}: non-image transactional must have requiresImage=false & image=null`);
    }
  } else {
    if (art.requiresImage || art.image) {
      errors.push(`${slug}: informational must NOT have images`);
    }
    const hasTableOrBullets =
      (art.sections || []).some((s) => s.table || (s.bullets && s.bullets.length >= 3));
    if (!hasTableOrBullets) {
      errors.push(`${slug}: informational must include at least 1 table or structured bullet list`);
    }
  }

  for (const rel of art.relatedSlugs || []) {
    const t = planBySlug.get(rel);
    if (!t) errors.push(`${slug}: unknown relatedSlug '${rel}'`);
    else if (t.releaseAt > art.releaseAt) {
      errors.push(`${slug}: relatedSlug '${rel}' has future releaseAt (${t.releaseAt} > ${art.releaseAt})`);
    }
  }

  const fullTextLower = JSON.stringify(art).toLowerCase();
  for (const cliche of AI_CLICHES) {
    if (fullTextLower.includes(cliche)) {
      errors.push(`${slug}: contains forbidden AI cliché '${cliche}'`);
    }
  }
}

if (strictAll && files.length !== plan.length) {
  errors.push(`Strict mode: found ${files.length} article files, expected ${plan.length}`);
}

fs.writeFileSync(INDEX_PATH, JSON.stringify(indexEntries, null, 2) + "\n", "utf8");

if (errors.length > 0) {
  console.error(`ARTICLE VALIDATION FAILED (${errors.length} errors):`);
  for (const e of errors.slice(0, 40)) console.error("  -", e);
  process.exit(1);
}

console.log(
  `=== ARTICLES VALIDATED OK === (${files.length}/${plan.length} files indexed in data/article-index.json)`
);
