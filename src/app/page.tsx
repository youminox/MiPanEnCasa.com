import type { Metadata } from "next";
import Link from "next/link";
import BreadCalculatorsSuite from "@/components/BreadCalculatorsSuite";
import AmazonProductCard from "@/components/AmazonProductCard";
import ReadingProgress from "@/components/ReadingProgress";
import SplitHeading from "@/components/SplitHeading";
import { BakerOrbit, DayNightSlider, ScrollStory } from "@/components/home/RetentionModules";
import { FEATURED_AMAZON_CATALOG } from "@/lib/amazon";
import {
  getFeaturedInformationalArticles,
  getFeaturedTransactionalArticlesWithImages,
  getPublishedArticleIndex,
  getPublishedArticlesByCluster,
} from "@/lib/articles";
import { CLUSTERS, LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";
import { SUBTYPE_LABELS } from "@/lib/types";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: "MiPanEnCasa.com — Pan Casero, Masa Madre, Calculadoras y Equipamiento",
  description:
    "Guía en español sobre pan casero y masa madre con 4 calculadoras interactivas (hidratación, TDM, costo kWh y ahorro) y comparativas reales de panificadoras, amasadoras, hornos y utensilios en Amazon.",
  alternates: { canonical: `${SITE_URL}/` },
  openGraph: {
    type: "website",
    url: `${SITE_URL}/`,
    title: "MiPanEnCasa.com — Pan Casero, Masa Madre y Comparativas Reales",
    description:
      "Calculadoras de hidratación, proporción de ingredientes y ahorro anual más análisis técnicos de panificadoras, amasadoras y hornos en Amazon.",
  },
};

const MARQUEE_1 = [
  "Panificadoras Panasonic & Moulinex",
  "Amasadoras KitchenAid & Ankarsrum",
  "Ollas de Hierro Lodge & Challenger",
  "Masa Madre 100% Natural",
  "Calculadoras de Hidratación y TDM",
  "Básculas de Panadero 0.1 g",
  "Harinas Caputo & King Arthur",
];

const MARQUEE_2 = [
  "Porcentaje de Panadero Exacto",
  "Ahorro Real en Casa (kWh)",
  "Bannetons Ratán y Pulpa",
  "Moldes Pullman USA Pan",
  "Sin Gluten Crujiente",
  "Amazon España y USA/LatAm",
];

export default function HomePage() {
  const published = getPublishedArticleIndex();
  const photoArticles = getFeaturedTransactionalArticlesWithImages(20);
  const latestInfo = getFeaturedInformationalArticles(6);

  const webSiteJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: `${SITE_URL}/`,
        name: SITE_DOMAIN,
        inLanguage: "es",
      },
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name: SITE_DOMAIN,
        url: `${SITE_URL}/`,
        founder: LEGAL_OWNER.name,
        email: LEGAL_OWNER.email,
      },
    ],
  };

  return (
    <>
      <ReadingProgress />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webSiteJsonLd) }}
      />

      {/* 1. Hero Artesanal */}
      <section className="hearth-stage py-14 sm:py-20">
        <div className="hearth-grid" aria-hidden="true" />
        <div className="wrap relative z-10 grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#d98a3c]/40 bg-[#d98a3c]/15 px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-[#d98a3c]">
              🌾 Obrador Artesanal en Español · {published.length} guías activas hoy
            </span>
            <SplitHeading
              as="h1"
              text="Domina el pan casero y la masa madre"
              accent={{ text: "con precisión de obrador", className: "text-[#d98a3c]" }}
              className="mt-4 font-display text-4xl font-extrabold leading-[1.06] text-white sm:text-6xl"
            />
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#e5dccf] sm:text-lg">
              Calcula la hidratación real con masa madre, clava la temperatura del agua, mide el
              ahorro eléctrico por hogaza y compara las mejores panificadoras, amasadoras, hornos,
              ollas de hierro y utensilios reales disponibles en Amazon España y USA/LatAm.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href="#calculadoras"
                data-magnetic
                className="shine inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#b85d28] to-[#d98a3c] px-6 py-3.5 font-display text-sm font-extrabold text-white shadow-lg"
              >
                🧮 Abrir las 4 Calculadoras
              </a>
              <a
                href="#analisis-destacados"
                data-magnetic
                className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-6 py-3.5 font-display text-sm font-bold text-white backdrop-blur-sm hover:bg-white/15"
              >
                🏆 Ver Comparativas en Amazon
              </a>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3.5 lg:col-span-5">
            {[
              ["4", "Calculadoras Interactivas", "Hidratación, TDM, costo kWh y amortización."],
              ["6", "Silos Especializados", "Panificadoras, amasadoras, cocción, fermentación y harinas."],
              ["0.40 kWh", "Consumo Panificadora", "Hasta 5x menos luz que un horno convencional."],
              ["ES + US", "Amazon Geolocalizado", "Enlaces automáticos a Amazon.es y Amazon.com."],
            ].map(([val, title, desc], i) => (
              <div
                key={title}
                data-reveal
                data-reveal-delay={String(i % 3)}
                className="rounded-2xl border border-white/12 bg-white/6 p-4 backdrop-blur-sm"
              >
                <p className="font-mono text-2xl font-extrabold text-[#d98a3c]">{val}</p>
                <p className="mt-1 font-display text-sm font-extrabold text-white">{title}</p>
                <p className="mt-1 text-xs leading-snug text-[#d9cfc3]">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. Cinta Doble Marquee (prunex1.com) */}
      <div className="border-b border-[#e5dccf] bg-white py-4">
        <div className="marquee">
          {[0, 1].map((k) => (
            <div
              key={k}
              className="marquee-track font-display text-base font-bold text-[#161412]/80"
              aria-hidden={k === 1}
            >
              {MARQUEE_1.map((t) => (
                <span key={t} className="flex items-center gap-3 whitespace-nowrap">
                  <span className="h-2 w-2 rotate-45 rounded-[2px] bg-[#b85d28]" />
                  {t}
                </span>
              ))}
            </div>
          ))}
        </div>
        <div className="marquee reverse mt-2.5" aria-hidden="true">
          {[0, 1].map((k) => (
            <div
              key={k}
              className="marquee-track font-mono text-xs font-semibold uppercase tracking-widest text-[#8f4318]/80"
            >
              {MARQUEE_2.map((t) => (
                <span key={t} className="flex items-center gap-3 whitespace-nowrap">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#4c7c44]" />
                  {t}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* 3. Suite de 4 Calculadoras Interactivas */}
      <div className="wrap py-14">
        <BreadCalculatorsSuite />
      </div>

      {/* 4. Galería Visual Obligatoria: EXCLUSIVAMENTE Artículos Transaccionales con Imagen Real (.webp < 100 KB) */}
      {photoArticles.length > 0 && (
        <section id="analisis-destacados" className="wrap py-10">
          <div className="flex flex-wrap items-end justify-between gap-4" data-reveal>
            <div>
              <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#b85d28]">
                Selección Comercial Verificada en Amazon
              </span>
              <h2 className="mt-1 font-display text-3xl font-extrabold text-[#161412] sm:text-4xl">
                Rankings y Análisis Destacados de Equipamiento
              </h2>
            </div>
            <Link
              href="/guias/"
              className="font-mono text-xs font-bold text-[#b85d28] hover:underline"
            >
              Explorar todo el catálogo →
            </Link>
          </div>

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {photoArticles.map((art) => (
              <article
                key={art.slug}
                className="bakery-card spot flex flex-col overflow-hidden"
              >
                <Link href={`/${art.slug}/`} className="block overflow-hidden bg-[#161412]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={art.image!}
                    alt={art.imageAlt || art.title}
                    width={art.imageWidth || 840}
                    height={art.imageHeight || 560}
                    loading="lazy"
                    className="aspect-[3/2] w-full object-cover transition-transform duration-500 hover:scale-105"
                  />
                </Link>
                <div className="flex flex-1 flex-col p-4">
                  <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#b85d28]">
                    {art.transactionalSubtype ? SUBTYPE_LABELS[art.transactionalSubtype] : "Análisis"}
                  </span>
                  <h3 className="mt-1.5 font-display text-base font-extrabold leading-snug text-[#161412]">
                    <Link href={`/${art.slug}/`} className="hover:text-[#b85d28]">
                      {art.title}
                    </Link>
                  </h3>
                  <p className="mt-2 line-clamp-2 flex-1 text-xs text-[#62584d]">
                    {art.metaDescription}
                  </p>
                  <Link
                    href={`/${art.slug}/`}
                    className="mt-3 font-mono text-[11px] font-bold text-[#161412] hover:text-[#b85d28]"
                  >
                    Ver análisis completo →
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}

      {/* 5. Módulos de Retención Visual estilo prunex1.com */}
      <ScrollStory />
      <BakerOrbit />
      <DayNightSlider />

      {/* 6. Los 6 Hubs / Silos Temáticos */}
      <section className="wrap py-12">
        <div className="max-w-2xl" data-reveal>
          <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#b85d28]">
            Arquitectura por Silos
          </span>
          <h2 className="mt-1 font-display text-3xl font-extrabold text-[#161412] sm:text-4xl">
            Explora nuestras 6 áreas de panadería casera
          </h2>
        </div>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {CLUSTERS.map((c) => {
            const count = getPublishedArticlesByCluster(c.id).length;
            return (
              <Link
                key={c.id}
                href={`/${c.id}/`}
                className="bakery-card spot flex flex-col justify-between p-6"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-3xl">{c.icon}</span>
                    <span className="rounded-full bg-[#faf6f0] px-2.5 py-1 font-mono text-[10px] font-bold text-[#8f4318]">
                      {count} activas
                    </span>
                  </div>
                  <h3 className="mt-4 font-display text-xl font-extrabold text-[#161412]">
                    {c.shortName}
                  </h3>
                  <p className="mt-1 font-mono text-[11px] text-[#b85d28]">{c.badge}</p>
                  <p className="mt-2.5 text-xs leading-relaxed text-[#62584d]">{c.description}</p>
                </div>
                <span className="mt-4 font-mono text-xs font-bold text-[#161412]">
                  Entrar al hub →
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      {/* 7. Últimas Guías Técnicas e Informativas + Producto Estrella Amazon */}
      <section className="wrap py-10">
        {latestInfo.length > 0 && (
          <div className="mb-10">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#4c7c44]">
                  Formación de Obrador
                </span>
                <h2 className="mt-1 font-display text-2xl font-extrabold text-[#161412] sm:text-3xl">
                  Guías de Masa Madre, Técnicas y Solución de Fallos
                </h2>
              </div>
              <Link
                href="/guias/"
                className="font-mono text-xs font-bold text-[#b85d28] hover:underline"
              >
                Ver archivo completo →
              </Link>
            </div>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {latestInfo.map((art) => (
                <Link
                  key={art.slug}
                  href={`/${art.slug}/`}
                  className="bakery-card spot flex flex-col justify-between p-5"
                >
                  <div>
                    <span className="font-mono text-[10px] font-bold uppercase text-[#4c7c44]">
                      Guía Técnica · {art.readTime}
                    </span>
                    <h3 className="mt-1.5 font-display text-base font-extrabold leading-snug text-[#161412]">
                      {art.title}
                    </h3>
                    <p className="mt-2 line-clamp-2 text-xs text-[#62584d]">{art.metaDescription}</p>
                  </div>
                  <span className="mt-4 font-mono text-xs font-bold text-[#b85d28]">
                    Leer guía →
                  </span>
                </Link>
              ))}
            </div>
          </div>
        )}

        <AmazonProductCard
          product={FEATURED_AMAZON_CATALOG["panificadoras-automaticas"]}
          cluster="panificadoras-automaticas"
        />
      </section>
    </>
  );
}
