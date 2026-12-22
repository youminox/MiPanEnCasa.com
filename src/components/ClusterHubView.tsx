import Link from "next/link";
import AmazonProductCard from "@/components/AmazonProductCard";
import { FEATURED_AMAZON_CATALOG } from "@/lib/amazon";
import { SITE_URL, type ClusterConfig } from "@/lib/site";
import { SUBTYPE_LABELS, type ArticleCardDTO } from "@/lib/types";

export const CLUSTER_PAGE_SIZE = 24;

export default function ClusterHubView({
  cluster,
  articles,
  page = 1,
}: {
  cluster: ClusterConfig;
  articles: ArticleCardDTO[];
  page?: number;
}) {
  const totalPages = Math.max(1, Math.ceil(articles.length / CLUSTER_PAGE_SIZE));
  const safePage = Math.min(Math.max(1, page), totalPages);
  const start = (safePage - 1) * CLUSTER_PAGE_SIZE;
  const slice = articles.slice(start, start + CLUSTER_PAGE_SIZE);
  const featuredProduct = FEATURED_AMAZON_CATALOG[cluster.id];

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Inicio", item: `${SITE_URL}/` },
      {
        "@type": "ListItem",
        position: 2,
        name: cluster.shortName,
        item: `${SITE_URL}/${cluster.id}/`,
      },
    ],
  };

  return (
    <div className="pb-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <header className="hearth-stage py-12 sm:py-16">
        <div className="hearth-grid" aria-hidden="true" />
        <div className="wrap relative z-10 max-w-4xl">
          <nav
            className="flex items-center gap-2 font-mono text-xs text-[#d9cfc3]"
            aria-label="Migas de pan"
          >
            <Link href="/" className="hover:text-white">
              Inicio
            </Link>
            <span>/</span>
            <span className="text-[#d98a3c]">{cluster.shortName}</span>
          </nav>

          <div className="mt-4 flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-[#d98a3c]/15 px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-[#d98a3c]">
              {cluster.icon} {cluster.badge}
            </span>
            <span className="rounded-full border border-white/15 bg-white/5 px-3 py-1 font-mono text-[11px] text-[#faf6f0]">
              {articles.length} guías activas
            </span>
          </div>

          <h1 className="mt-4 font-display text-3xl font-extrabold text-white sm:text-5xl">
            {cluster.name}
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#e5dccf]">{cluster.intro}</p>
        </div>
      </header>

      <div className="wrap mt-8">
        {featuredProduct && <AmazonProductCard product={featuredProduct} cluster={cluster.id} />}

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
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
                    className="aspect-[3/2] w-full object-cover transition-transform duration-500 hover:scale-105"
                  />
                </Link>
              )}
              <div className="flex flex-1 flex-col p-5">
                <div className="flex items-center justify-between gap-2 font-mono text-[10px] font-bold uppercase tracking-wider">
                  <span className="text-[#b85d28]">
                    {art.type === "transactional" && art.transactionalSubtype
                      ? SUBTYPE_LABELS[art.transactionalSubtype]
                      : "Guía de Obrador"}
                  </span>
                  <span className="text-[#62584d]">{art.readTime}</span>
                </div>
                <h2 className="mt-2 font-display text-lg font-extrabold leading-snug text-[#161412]">
                  <Link href={`/${art.slug}/`} className="hover:text-[#b85d28]">
                    {art.title}
                  </Link>
                </h2>
                <p className="mt-2 line-clamp-3 flex-1 text-xs leading-relaxed text-[#62584d]">
                  {art.metaDescription}
                </p>
                <Link
                  href={`/${art.slug}/`}
                  className="mt-4 inline-flex font-mono text-xs font-bold text-[#161412] hover:text-[#b85d28]"
                >
                  Leer guía completa →
                </Link>
              </div>
            </article>
          ))}
        </div>

        {/* Real Crawlable HTML Pagination */}
        {totalPages > 1 && (
          <nav
            aria-label="Paginación de categoría"
            className="mt-10 flex flex-wrap items-center justify-center gap-2"
          >
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => {
              const href = p === 1 ? `/${cluster.id}/` : `/${cluster.id}/pagina/${p}/`;
              return (
                <Link
                  key={p}
                  href={href}
                  className={`rounded-xl px-4 py-2 font-mono text-xs font-bold ${
                    p === safePage
                      ? "bg-[#161412] text-[#d98a3c]"
                      : "border border-[#e5dccf] bg-white text-[#231f1b] hover:border-[#b85d28]"
                  }`}
                >
                  {p}
                </Link>
              );
            })}
          </nav>
        )}
      </div>
    </div>
  );
}
