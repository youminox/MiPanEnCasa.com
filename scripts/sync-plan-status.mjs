#!/usr/bin/env node
/**
 * Marks validated articles present on disk in src/content/articles/*.json as status="completed" in data/seo-plan.json
 */
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const PLAN_PATH = path.join(ROOT, "data", "seo-plan.json");
const ARTICLES_DIR = path.join(ROOT, "src", "content", "articles");

const plan = JSON.parse(fs.readFileSync(PLAN_PATH, "utf8"));
const onDisk = new Set(
  fs.existsSync(ARTICLES_DIR)
    ? fs.readdirSync(ARTICLES_DIR).filter((f) => f.endsWith(".json")).map((f) => f.replace(/\.json$/, ""))
    : []
);

let completed = 0;
let pending = 0;
for (const item of plan) {
  if (onDisk.has(item.slug)) {
    item.status = "completed";
    completed += 1;
  } else {
    item.status = "pending";
    pending += 1;
  }
}

fs.writeFileSync(PLAN_PATH, "[\n" + plan.map((o) => JSON.stringify(o)).join(",\n") + "\n]\n", "utf8");
console.log(`Synced data/seo-plan.json: ${completed}/${plan.length} completed, ${pending} pending.`);
