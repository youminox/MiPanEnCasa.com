#!/usr/bin/env node
/**
 * Full Site Pre-Deploy Audit for MiPanEnCasa.com
 */
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const PLAN_PATH = path.join(ROOT, "data", "seo-plan.json");
const USED_PROMPTS_PATH = path.join(ROOT, "data", "used-image-prompts.json");
const ARTICLES_DIR = path.join(ROOT, "src", "content", "articles");
const IMAGES_DIR = path.join(ROOT, "public", "images", "articles");
const AMAZON_LIB = path.join(ROOT, "src", "lib", "amazon.ts");
const MAX_IMAGE_BYTES = 100 * 1024;

const errors = [];
const plan = JSON.parse(fs.readFileSync(PLAN_PATH, "utf8"));
const articleFiles = fs.existsSync(ARTICLES_DIR)
  ? fs.readdirSync(ARTICLES_DIR).filter((f) => f.endsWith(".json"))
  : [];
const imageFiles = fs.existsSync(IMAGES_DIR)
  ? fs.readdirSync(IMAGES_DIR).filter((f) => f.endsWith(".webp"))
  : [];
const usedPrompts = fs.existsSync(USED_PROMPTS_PATH)
  ? JSON.parse(fs.readFileSync(USED_PROMPTS_PATH, "utf8"))
  : [];

if (plan.length !== 300) errors.push(`Plan length ${plan.length} != 300`);
if (articleFiles.length !== 300) errors.push(`Article files on disk ${articleFiles.length} != 300`);
if (imageFiles.length !== 20) errors.push(`Image WebP count ${imageFiles.length} != 20`);
if (usedPrompts.length !== 20) errors.push(`used-image-prompts count ${usedPrompts.length} != 20`);

const sigs = new Set(usedPrompts.map((u) => u.signature));
if (sigs.size !== usedPrompts.length) errors.push(`Duplicate visual prompt signatures detected`);

for (const img of imageFiles) {
  const bytes = fs.statSync(path.join(IMAGES_DIR, img)).size;
  if (bytes <= 0 || bytes >= MAX_IMAGE_BYTES) {
    errors.push(`Image ${img} invalid size: ${bytes} bytes`);
  }
}

const completed = plan.filter((p) => p.status === "completed").length;
if (completed !== 300) errors.push(`Plan completed count ${completed} != 300`);

const amazonCode = fs.readFileSync(AMAZON_LIB, "utf8");
if (!amazonCode.includes("charlielingan-21") || !amazonCode.includes("charlielingan-20")) {
  errors.push("Missing charlielingan-21 / charlielingan-20 Amazon tags in src/lib/amazon.ts");
}

// Verify no client component imports src/lib/articles.ts
const srcFiles = [];
function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full);
    else if (/\.(ts|tsx)$/.test(entry.name)) srcFiles.push(full);
  }
}
walk(path.join(ROOT, "src"));
for (const sf of srcFiles) {
  const text = fs.readFileSync(sf, "utf8");
  if (text.trimStart().startsWith('"use client"') && text.includes("@/lib/articles")) {
    errors.push(`Client component leaks server-only articles import: ${sf}`);
  }
}

if (errors.length > 0) {
  console.error(`SITE AUDIT FAILED (${errors.length} issues):`);
  for (const e of errors) console.error("  -", e);
  process.exit(1);
}

console.log("=== FULL SITE AUDIT PASSED 100% ===");
console.log(`Articles: ${articleFiles.length}/300 | Completed: ${completed}/300`);
console.log(`Images: ${imageFiles.length}/20 WebP (< 100 KB each) | Unique visual briefs: ${sigs.size}/20`);
console.log(`Amazon Tags: charlielingan-21 (ES) & charlielingan-20 (US/Latam) verified.`);
