import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ClusterHubView, { CLUSTER_PAGE_SIZE } from "@/components/ClusterHubView";
import { getPublishedArticlesByCluster } from "@/lib/articles";
import { getClusterById, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string; page: string }>;
}): Promise<Metadata> {
  const { slug, page } = await params;
  const cluster = getClusterById(slug);
  const pageNum = Math.max(1, Number(page) || 1);
  if (!cluster) return { title: "No encontrada", robots: { index: false, follow: false } };

  const canonical =
    pageNum === 1 ? `${SITE_URL}/${cluster.id}/` : `${SITE_URL}/${cluster.id}/pagina/${pageNum}/`;

  return {
    title: `${cluster.shortName} — Página ${pageNum}`,
    description: cluster.seoDescription,
    alternates: { canonical },
    robots: { index: true, follow: true },
  };
}

export default async function ClusterPaginatedPage({
  params,
}: {
  params: Promise<{ slug: string; page: string }>;
}) {
  const { slug, page } = await params;
  const cluster = getClusterById(slug);
  if (!cluster) notFound();

  const published = getPublishedArticlesByCluster(cluster.id);
  const pageNum = Number(page);
  const totalPages = Math.max(1, Math.ceil(published.length / CLUSTER_PAGE_SIZE));
  if (!Number.isInteger(pageNum) || pageNum < 1 || pageNum > totalPages) notFound();

  return <ClusterHubView cluster={cluster} articles={published} page={pageNum} />;
}
