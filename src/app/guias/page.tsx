import type { Metadata } from "next";
import Link from "next/link";
import AmazonProductCard from "@/components/AmazonProductCard";
import { FEATURED_AMAZON_CATALOG } from "@/lib/amazon";
import { getPublishedArticleIndex } from "@/lib/articles";
import { CLUSTERS, SITE_URL } from "@/lib/site";
import { SUBTYPE_LABELS } from "@/lib/types";

export const revalidate = 86400;
export const GUIAS_PAGE_SIZE = 24;

export const metadata: Metadata = {
  title: "Todas las Guías y Comparativas de Pan Casero y Masa Madre",
  description:
    "Explora todas las guías técnicas de masa madre, harinas, fermentación y comparativas de panificadoras, amasadoras y hornos publicadas en MiPanEnCasa.com.",
  alternates: { canonical: `${SITE_URL}/guias/` },
};

export function GuiasDirectoryView({ page = 1 }: { page?: number }) {
  const published = getPublishedArticleIndex().sort((a, b) => {
    if (a.requiresImage !== b.requiresImage) return a.requiresImage ? -1 : 1;
    return b.releaseAt.localeCompare(a.releaseAt) || a.slug.localeCompare(b.slug);
  });
  const totalPages = Math.max(1, Math.ceil(published.length / GUIAS_PAGE_SIZE));
  const safePage = Math.min(Math.max(1, page), totalPages);
  const slice = published.slice((safePage - 1) * GUIAS_PAGE_SIZE, safePage * GUIAS_PAGE_SIZE);

  return (
    <div className="pb-16">
      <header className="hearth-stage py-12">
        <div className="hearth-grid" aria-hidden="true" />
        <div className="wrap relative z-10 max-w-4xl">
          <nav className="flex items-center gap-2 font-mono text-xs text-[#d9cfc3]">
            <Link href="/" className="hover:text-white">
              Inicio
            </Link>
            <span>/</span>
            <span className="text-[#d98a3c]">Todas las Guías</span>
          </nav>
          <h1 className="mt-4 font-display text-3xl font-extrabold text-white sm:text-5xl">
            Archivo de Guías y Comparativas de Panadería
          </h1>
          <p className="mt-3 text-base text-[#e5dccf]">
            {published.length} artículos publicados hoy · Página {safePage} de {totalPages}.
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            {CLUSTERS.map((c) => (
              <Link
                key={c.id}
                href={`/${c.id}/`}
                className="rounded-full border border-white/15 bg-white/10 px-3 py-1 font-mono text-xs font-semibold text-white hover:border-[#d98a3c] hover:text-[#d98a3c]"
              >
                {c.icon} {c.shortName}
              </Link>
            ))}
          </div>
        </div>
      </header>

      <div className="wrap mt-8">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {slice.map((art) => (
            <article key={art.slug} className="bakery-card spot flex flex-col overflow-hidden">
              {art.type === "transactional" && art.requiresImage && art.image && (
                <Link href={`/${art.slug}/`} className="block overflow-hidden bg-[#161412]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={art.image}
                    alt={art.imageAlt || art.title}
                    width={art.imageWidth || 840}
                    height={art.imageHeight || 560}
                    loading="lazy"
                    className="aspect-[3/2] w-full object-cover"
                  />
                </Link>
              )}
              <div className="flex flex-1 flex-col p-5">
                <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#b85d28]">
                  {art.type === "transactional" && art.transactionalSubtype
                    ? SUBTYPE_LABELS[art.transactionalSubtype]
                    : "Guía de Obrador"}
                </span>
                <h2 className="mt-1.5 font-display text-lg font-extrabold leading-snug text-[#161412]">
                  <Link href={`/${art.slug}/`} className="hover:text-[#b85d28]">
                    {art.title}
                  </Link>
                </h2>
                <p className="mt-2 line-clamp-3 flex-1 text-xs text-[#62584d]">
                  {art.metaDescription}
                </p>
                <Link
                  href={`/${art.slug}/`}
                  className="mt-4 font-mono text-xs font-bold text-[#161412] hover:text-[#b85d28]"
                >
                  Leer artículo →
                </Link>
              </div>
            </article>
          ))}
        </div>

        {totalPages > 1 && (
          <nav
            aria-label="Paginación de guías"
            className="mt-10 flex flex-wrap items-center justify-center gap-2"
          >
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
              <Link
                key={p}
                href={p === 1 ? "/guias/" : `/guias/pagina/${p}/`}
                className={`rounded-xl px-4 py-2 font-mono text-xs font-bold ${
                  p === safePage
                    ? "bg-[#161412] text-[#d98a3c]"
                    : "border border-[#e5dccf] bg-white text-[#231f1b] hover:border-[#b85d28]"
                }`}
              >
                {p}
              </Link>
            ))}
          </nav>
        )}

        <div className="mt-10">
          <AmazonProductCard
            product={FEATURED_AMAZON_CATALOG["hornos-ollas-y-coccion"]}
            cluster="hornos-ollas-y-coccion"
          />
        </div>
      </div>
    </div>
  );
}

export default function GuiasPage() {
  return <GuiasDirectoryView page={1} />;
}
