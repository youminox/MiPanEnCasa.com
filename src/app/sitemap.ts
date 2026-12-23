import type { MetadataRoute } from "next";
import { getPublishedArticleIndex } from "@/lib/articles";
import { CLUSTERS, LAUNCH_DATE_ISO, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages: MetadataRoute.Sitemap = [
    { url: `${SITE_URL}/`, lastModified: LAUNCH_DATE_ISO, changeFrequency: "daily", priority: 1.0 },
    { url: `${SITE_URL}/calculadoras/`, lastModified: LAUNCH_DATE_ISO, changeFrequency: "weekly", priority: 0.95 },
    { url: `${SITE_URL}/guias/`, lastModified: LAUNCH_DATE_ISO, changeFrequency: "daily", priority: 0.8 },
    { url: `${SITE_URL}/sobre-nosotros/`, lastModified: LAUNCH_DATE_ISO, changeFrequency: "monthly", priority: 0.5 },
    { url: `${SITE_URL}/carlos-eden-lingan-borja/`, lastModified: "2026-12-23", changeFrequency: "monthly", priority: 0.7 },
    { url: `${SITE_URL}/contacto/`, lastModified: LAUNCH_DATE_ISO, changeFrequency: "monthly", priority: 0.4 },
    { url: `${SITE_URL}/aviso-legal/`, lastModified: LAUNCH_DATE_ISO, changeFrequency: "yearly", priority: 0.3 },
    { url: `${SITE_URL}/politica-de-privacidad/`, lastModified: LAUNCH_DATE_ISO, changeFrequency: "yearly", priority: 0.3 },
    { url: `${SITE_URL}/terminos-y-condiciones/`, lastModified: LAUNCH_DATE_ISO, changeFrequency: "yearly", priority: 0.3 },
    { url: `${SITE_URL}/aviso-de-afiliados/`, lastModified: LAUNCH_DATE_ISO, changeFrequency: "yearly", priority: 0.3 },
    ...CLUSTERS.map((c) => ({
      url: `${SITE_URL}/${c.id}/`,
      lastModified: LAUNCH_DATE_ISO,
      changeFrequency: "daily" as const,
      priority: 0.85,
    })),
  ];

  const publishedArticles: MetadataRoute.Sitemap = getPublishedArticleIndex().map((art) => ({
    url: `${SITE_URL}/${art.slug}/`,
    lastModified: art.updatedAt || art.releaseAt,
    changeFrequency: "monthly",
    priority: art.type === "transactional" ? (art.requiresImage ? 0.9 : 0.8) : 0.7,
  }));

  return [...staticPages, ...publishedArticles];
}
