#!/usr/bin/env node
/**
 * Automated Realistic Image Pipeline (< 100 KB WebP) for MiPanEnCasa.com
 * STRICT SAFETY RULES:
 * 1. ONLY runs for items with type === "transactional" AND requiresImage === true.
 * 2. HARD CEILING: MAX_TOTAL_IMAGES = 20 across the entire project. Refuses any API call once 20 images exist.
 * 3. Calls Supabase Edge Function `mipanencasa-images` (gpt-image-2.5-flare, quality="low", output_format="webp").
 * 4. Compresses via `sharp` to strictly < 100 KB (< 102,400 bytes) and logs distinct visual specs in data/used-image-prompts.json.
 */
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";
import { pathToFileURL } from "node:url";

const ROOT = process.cwd();
const ENDPOINT = "https://ehwjvuhbimqakvzqbvvg.supabase.co/functions/v1/mipanencasa-images";
const TOKEN = process.env.MPEC_IMG_TOKEN || "mpec-img-2026";
const MAX_BYTES = 100 * 1024; // 102,400 bytes strict ceiling
export const MAX_TOTAL_IMAGES = 20;

const OUT_DIR = path.join(ROOT, "public", "images", "articles");
const USED_PROMPTS_PATH = path.join(ROOT, "data", "used-image-prompts.json");
const SEO_PLAN_PATH = path.join(ROOT, "data", "seo-plan.json");
const ARTICLES_DIR = path.join(ROOT, "src", "content", "articles");

fs.mkdirSync(OUT_DIR, { recursive: true });
fs.mkdirSync(path.dirname(USED_PROMPTS_PATH), { recursive: true });

const CAMERA_ANGLES = [
  "35mm eye-level artisanal kitchen counter editorial framing",
  "50mm shallow depth-of-field close-up highlighting caramelized sourdough ear and kitchen steel",
  "three-quarter wide home bakery workstation perspective with soft natural window bokeh",
  "clean 45-degree diagonal rustic oak table composition with flour dust",
  "85mm crisp macro detail shot focusing on cast-iron texture and blistered bread crust",
  "overhead flat-lay artisanal breadmaking kit neatly arranged on warm linen cloth",
  "low-angle dynamic framing along a honed stone counter with fresh sliced loaf",
  "side-profile studio framing emphasizing ergonomic appliance silhouette and bread basket",
  "relaxed candid three-quarter breakfast table view with cooling rack and sliced boule",
  "tight horizontal editorial framing next to glass sourdough starter jar and wheat stalks",
];

const LIGHTINGS = [
  "warm golden morning sunlight streaming through a rustic kitchen window",
  "neutral 5200K daylight inside a bright European home bakery kitchen",
  "soft diffused overcast window light highlighting delicate flour dust and matte cast iron",
  "late-afternoon amber raking light emphasizing crust blisters and natural wood grain",
  "bright Scandinavian kitchen skylight illumination with clean subtle reflections",
  "directional side-lighting revealing open crumb alveoli and ceramic glaze texture",
  "balanced natural culinary editorial studio daylight with soft warm shadows",
];

const SETTINGS = [
  "sunlit European oak butcher-block kitchen island beside ceramic bowls and linen tea towel",
  "modern minimalist matte-stone kitchen countertop with stoneware canisters in soft bokeh",
  "warm rustic farmhouse wooden baker bench dusted lightly with unbleached wheat flour",
  "clean contemporary stainless-and-walnut apartment kitchen beside a sunlit window",
  "artisan home breadmaking station with cooling wire rack, rye ears, and glass starter jar",
  "bright Mediterranean tiled kitchen counter with olive oil cruet and cotton bread bag",
  "cozy brick-accent kitchen nook with cast-iron trivet and handwoven proofing cloth",
  "neat Nordic birchwood workbench with ceramic salt pinch bowl and wooden dough scraper",
  "sleek dark slate countertop contrasting warm golden bread crust and brushed steel",
  "inviting sunlit dining counter set for morning toast with linen napkin and wooden board",
];

const PALETTES = [
  "warm caramelized crust brown, unbleached flour cream, matte cast-iron black, brushed steel",
  "toasted wheat amber, warm oak honey, crisp linen ecru, muted olive herb",
  "deep espresso slate, golden brioche ochre, soft ivory stoneware, burnished copper",
  "natural rattan tan, chalky rice-flour white, charcoal iron, warm terracotta tile",
  "sunlit birchwood beige, toasted chestnut crust, muted sage green, satin aluminum",
  "rich walnut wood, creamy crumb beige, soft pewter gray, burnt sienna accent",
  "warm limestone off-white, matte black enamel, amber sourdough honey, natural flax",
  "deep anthracite counter, bright flour alabaster, golden sesame crust, brushed brass",
  "pale linen gray, toasted rye brown, glazed Burgundy ceramic, soft cream",
  "warm sunlit honey, natural stone beige, matte stainless steel, dark roasted crust",
];

export function loadUsedPrompts() {
  if (!fs.existsSync(USED_PROMPTS_PATH)) return [];
  try {
    const raw = JSON.parse(fs.readFileSync(USED_PROMPTS_PATH, "utf8"));
    return Array.isArray(raw) ? raw : [];
  } catch {
    return [];
  }
}

export function saveUsedPrompts(list) {
  fs.writeFileSync(USED_PROMPTS_PATH, JSON.stringify(list, null, 2) + "\n", "utf8");
}

export function countExistingImagesOnDisk() {
  if (!fs.existsSync(OUT_DIR)) return 0;
  return fs.readdirSync(OUT_DIR).filter((f) => f.endsWith(".webp")).length;
}

function buildUniquePromptParts(item, index, usedPrompts) {
  const usedSignatures = new Set(usedPrompts.map((u) => u.signature));
  let chosen = null;

  for (let offset = 0; offset < 120; offset++) {
    const aIdx = (index + offset) % CAMERA_ANGLES.length;
    const lIdx = (index * 3 + offset + 1) % LIGHTINGS.length;
    const sIdx = (index * 5 + offset + 2) % SETTINGS.length;
    const pIdx = (index * 7 + offset + 3) % PALETTES.length;
    const signature = `${aIdx}-${lIdx}-${sIdx}-${pIdx}`;
    if (!usedSignatures.has(signature) || offset === 119) {
      chosen = {
        angle: CAMERA_ANGLES[aIdx],
        lighting: LIGHTINGS[lIdx],
        setting: SETTINGS[sIdx],
        palette: PALETTES[pIdx],
        signature,
      };
      break;
    }
  }

  const subject = item.uniqueVisualBrief || item.title;
  const action = "authentically staged for realistic editorial home breadmaking review photography";
  const prompt = `${subject}, ${chosen.angle}, set in a ${chosen.setting}, ${chosen.lighting}, color palette of ${chosen.palette}`;

  return {
    slug: item.slug,
    subject,
    action,
    setting: chosen.setting,
    lighting: chosen.lighting,
    palette: chosen.palette,
    angle: chosen.angle,
    signature: chosen.signature,
    prompt,
  };
}

async function optimizeWebpUnder100KB(buffer) {
  let width = 840;
  let quality = 74;
  let out = await sharp(buffer)
    .resize({ width, withoutEnlargement: true })
    .webp({ quality, effort: 6 })
    .toBuffer();

  while (out.length >= MAX_BYTES && quality > 26) {
    quality -= 8;
    if (quality <= 46 && width > 680) width = 680;
    out = await sharp(buffer)
      .resize({ width, withoutEnlargement: true })
      .webp({ quality, effort: 6 })
      .toBuffer();
  }

  if (out.length >= MAX_BYTES) {
    out = await sharp(buffer)
      .resize({ width: 560, withoutEnlargement: true })
      .webp({ quality: 26, effort: 6 })
      .toBuffer();
  }

  const meta = await sharp(out).metadata();
  return {
    buffer: out,
    bytes: out.length,
    width: meta.width || width,
    height: meta.height || Math.round((width * 2) / 3),
  };
}

function syncImageIntoArticleJson(slug, info, altText) {
  const artPath = path.join(ARTICLES_DIR, `${slug}.json`);
  if (!fs.existsSync(artPath)) return;
  try {
    const art = JSON.parse(fs.readFileSync(artPath, "utf8"));
    art.requiresImage = true;
    art.image = info.imagePath;
    art.imageWidth = info.width;
    art.imageHeight = info.height;
    art.imageAlt = art.imageAlt || altText;
    fs.writeFileSync(artPath, JSON.stringify(art, null, 2) + "\n", "utf8");
  } catch {
    // ignore if article not written yet
  }
}

export async function generateImageForItem(item, index, usedPrompts) {
  if (!item || item.type !== "transactional" || item.requiresImage !== true) {
    throw new Error(
      `FORBIDDEN: Image generation prohibited unless type==="transactional" && requiresImage===true (${item?.slug})`
    );
  }

  const outPath = path.join(OUT_DIR, `${item.slug}.webp`);
  if (fs.existsSync(outPath)) {
    const stat = fs.statSync(outPath);
    if (stat.size > 0 && stat.size < MAX_BYTES) {
      const meta = await sharp(outPath).metadata();
      const info = {
        slug: item.slug,
        imagePath: `/images/articles/${item.slug}.webp`,
        bytes: stat.size,
        width: meta.width || 840,
        height: meta.height || 560,
        cached: true,
      };
      syncImageIntoArticleJson(item.slug, info, item.title);
      return info;
    }
  }

  const existingDiskCount = countExistingImagesOnDisk();
  const existingLoggedSlugs = new Set(usedPrompts.map((u) => u.slug));
  if (
    existingDiskCount >= MAX_TOTAL_IMAGES ||
    (!existingLoggedSlugs.has(item.slug) && existingLoggedSlugs.size >= MAX_TOTAL_IMAGES)
  ) {
    throw new Error(
      `STRICT IMAGE CAP REACHED (${existingDiskCount}/${MAX_TOTAL_IMAGES} on disk, ${existingLoggedSlugs.size}/${MAX_TOTAL_IMAGES} logged): Blocking API call for ${item.slug}`
    );
  }

  const parts = buildUniquePromptParts(item, index, usedPrompts);

  let data = null;
  let lastErr = null;
  const delays = [3000, 8000, 15000, 25000];
  for (let attempt = 0; attempt <= delays.length; attempt++) {
    try {
      const res = await fetch(ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-mpec-token": TOKEN,
        },
        body: JSON.stringify({
          slug: item.slug,
          prompt: parts.prompt,
          size: "landscape",
        }),
      });
      const json = await res.json().catch(() => ({}));
      if (res.ok && json.ok && json.b64_json) {
        data = json;
        break;
      }
      const errText = String(json.error || res.status);
      lastErr = new Error(`Image API failed for ${item.slug}: ${errText}`);
      if (/billing|insufficient_quota|invalid_api_key|model_not_found/i.test(errText)) {
        throw lastErr;
      }
      if (res.status < 500 && res.status !== 429) break;
    } catch (err) {
      lastErr = err;
      if (/billing|insufficient_quota|invalid_api_key|model_not_found/i.test(String(err))) throw err;
    }
    if (attempt < delays.length) {
      await new Promise((r) => setTimeout(r, delays[attempt]));
    }
  }

  if (!data?.b64_json) {
    throw lastErr || new Error(`No b64_json returned for ${item.slug}`);
  }

  const rawBuf = Buffer.from(data.b64_json, "base64");
  const optimized = await optimizeWebpUnder100KB(rawBuf);
  if (optimized.bytes >= MAX_BYTES) {
    throw new Error(`Could not compress ${item.slug} below 100 KB (got ${optimized.bytes} bytes)`);
  }

  fs.writeFileSync(outPath, optimized.buffer);

  const entry = {
    slug: item.slug,
    model: "gpt-image-2.5-flare",
    quality: "low",
    bytes: optimized.bytes,
    width: optimized.width,
    height: optimized.height,
    subject: parts.subject,
    action: parts.action,
    setting: parts.setting,
    lighting: parts.lighting,
    palette: parts.palette,
    angle: parts.angle,
    signature: parts.signature,
    generatedAt: new Date().toISOString(),
  };

  const idx = usedPrompts.findIndex((u) => u.slug === item.slug);
  if (idx >= 0) usedPrompts[idx] = entry;
  else usedPrompts.push(entry);
  saveUsedPrompts(usedPrompts);

  const info = {
    slug: item.slug,
    imagePath: `/images/articles/${item.slug}.webp`,
    bytes: optimized.bytes,
    width: optimized.width,
    height: optimized.height,
    cached: false,
  };
  syncImageIntoArticleJson(item.slug, info, item.title);
  return info;
}

async function main() {
  const args = process.argv.slice(2);
  const slugFilter = new Set();
  for (let i = 0; i < args.length; i++) {
    if (args[i] === "--slug" && args[i + 1]) {
      slugFilter.add(args[i + 1]);
      i++;
    }
  }

  if (!fs.existsSync(SEO_PLAN_PATH)) {
    throw new Error("Missing data/seo-plan.json");
  }

  const plan = JSON.parse(fs.readFileSync(SEO_PLAN_PATH, "utf8"));
  const imageItems = plan.filter((p) => p.type === "transactional" && p.requiresImage === true);
  if (imageItems.length > MAX_TOTAL_IMAGES) {
    throw new Error(`seo-plan.json has ${imageItems.length} requiresImage items > ${MAX_TOTAL_IMAGES}`);
  }

  const targets =
    slugFilter.size > 0 ? imageItems.filter((i) => slugFilter.has(i.slug)) : imageItems;
  const usedPrompts = loadUsedPrompts();

  console.log(`Generating/verifying ${targets.length} images (hard cap ${MAX_TOTAL_IMAGES})...`);
  for (let i = 0; i < targets.length; i++) {
    const item = targets[i];
    const globalIdx = imageItems.findIndex((x) => x.slug === item.slug);
    const res = await generateImageForItem(item, globalIdx >= 0 ? globalIdx : i, usedPrompts);
    console.log(
      `[${i + 1}/${targets.length}] ${res.slug}.webp -> ${(res.bytes / 1024).toFixed(1)} KB (${res.width}x${res.height}) ${res.cached ? "[cached]" : "[new]"}`
    );
  }
  console.log(`Done. Total images on disk: ${countExistingImagesOnDisk()}/${MAX_TOTAL_IMAGES}`);
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  main().catch((err) => {
    console.error("IMAGE PIPELINE ERROR:", err.message);
    process.exit(1);
  });
}
