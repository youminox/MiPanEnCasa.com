import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { GUIAS_PAGE_SIZE, GuiasDirectoryView } from "@/app/guias/page";
import { getPublishedArticleIndex } from "@/lib/articles";
import { SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ page: string }>;
}): Promise<Metadata> {
  const { page } = await params;
  const pageNum = Math.max(1, Number(page) || 1);
  return {
    title: `Guías y Comparativas de Panadería — Página ${pageNum}`,
    description:
      "Directorio paginado de guías técnicas de masa madre y comparativas de equipamiento panadero en Amazon.",
    alternates: {
      canonical: pageNum === 1 ? `${SITE_URL}/guias/` : `${SITE_URL}/guias/pagina/${pageNum}/`,
    },
  };
}

export default async function GuiasPaginatedPage({
  params,
}: {
  params: Promise<{ page: string }>;
}) {
  const { page } = await params;
  const pageNum = Number(page);
  const totalPages = Math.max(1, Math.ceil(getPublishedArticleIndex().length / GUIAS_PAGE_SIZE));
  if (!Number.isInteger(pageNum) || pageNum < 1 || pageNum > totalPages) notFound();
  return <GuiasDirectoryView page={pageNum} />;
}
