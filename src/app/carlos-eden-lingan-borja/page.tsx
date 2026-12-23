import type { Metadata } from "next";
import Link from "next/link";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

const PAGE_URL = `${SITE_URL}/carlos-eden-lingan-borja/`;

export const metadata: Metadata = {
  title: "Carlos Eden Lingan Borja (Charlie Lingan) — Titular Oficial",
  description:
    "Página oficial de titularidad y transparencia editorial de MiPanEnCasa.com, propiedad de Carlos Eden Lingan Borja (Charlie Lingan). Misión en panadería casera, masa madre, trayectoria de marcas y contacto directo.",
  alternates: {
    canonical: PAGE_URL,
  },
  openGraph: {
    title:
      "Carlos Eden Lingan Borja (Charlie Lingan) — Titular de MiPanEnCasa.com",
    description:
      "Conoce al fundador, titular legal y director editorial de MiPanEnCasa.com, nuestro propósito con las calculadoras y comparativas de pan casero, y el correo oficial de contacto.",
    url: PAGE_URL,
    siteName: SITE_DOMAIN,
    locale: "es_ES",
    type: "profile",
  },
};

const profileSchema = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  name: "Carlos Eden Lingan Borja (Charlie Lingan) — Titular de MiPanEnCasa.com",
  url: PAGE_URL,
  inLanguage: "es",
  dateModified: "2026-12-23",
  isPartOf: {
    "@type": "WebSite",
    name: SITE_DOMAIN,
    url: `${SITE_URL}/`,
  },
  mainEntity: {
    "@type": "Person",
    name: "Carlos Eden Lingan Borja",
    alternateName: "Charlie Lingan",
    jobTitle: "Fundador, Titular Legal y Director Editorial",
    email: "info@charlielingan.com",
    url: "https://charlielingan.com",
    sameAs: ["https://charlielingan.com"],
    knowsAbout: [
      "Panadería artesanal doméstica y masa madre",
      "Calculadoras de hidratación y equipamiento de cocina",
      "Emprendimiento digital y desarrollo de marcas propias",
    ],
  },
};

const BUSINESS_BRANDS = [
  {
    name: "You Minox",
    area: "Marca consolidada de cuidado personal",
    detail:
      "Desarrollo integral de producto, cumplimiento regulatorio y construcción de comunidad activa enfocada en resultados medibles y confianza del comprador.",
  },
  {
    name: "Venzzio",
    area: "Comercio electrónico y posicionamiento de marca",
    detail:
      "Gestión orientada a calidad percibida, experiencia de compra cuidada y estándares claros en cada detalle del catálogo.",
  },
  {
    name: "Proflimsa",
    area: "Operación empresarial y suministro especializado",
    detail:
      "Trayectoria en gestión operativa, logística y atención a clientes exigentes que inspira el rigor práctico de nuestras comparativas.",
  },
];

export default function CarlosEdenLinganBorjaPage() {
  return (
    <div className="pb-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(profileSchema) }}
      />

      {/* Hearth Hero (Variant 3: Centered Artisanal Header) */}
      <header className="hearth-stage py-14 sm:py-18">
        <div className="hearth-grid" aria-hidden="true" />
        <div className="wrap relative z-10 max-w-4xl text-center">
          <nav
            aria-label="Ruta de navegación"
            className="flex items-center justify-center gap-2 font-mono text-xs text-[#d9cfc3]"
          >
            <Link href="/" className="hover:text-white transition-colors">
              Inicio
            </Link>
            <span>/</span>
            <span className="text-[#d98a3c]">Titularidad Editorial</span>
          </nav>

          <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-[#d98a3c]/40 bg-[#d98a3c]/10 px-4 py-1 font-mono text-xs font-bold uppercase tracking-wider text-[#d98a3c]">
            <span>Declaración de Propiedad · {SITE_DOMAIN}</span>
          </div>

          <h1 className="mt-5 font-display text-3xl font-extrabold text-white sm:text-5xl">
            Carlos Eden Lingan Borja{" "}
            <span className="text-[#d98a3c]">(Charlie Lingan)</span>
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-[#e5dccf] sm:text-base">
            Titular legal, fundador y director editorial responsable de{" "}
            <strong className="text-white">mipanencasa.com</strong>, nuestras
            calculadoras de panificación y cada comparativa de equipamiento
            publicada en el portal.
          </p>
        </div>
      </header>

      <div className="wrap mt-10 max-w-4xl space-y-8">
        {/* Section 1: Ownership Identity & E-E-A-T Compliance Card */}
        <section className="bakery-card p-6 sm:p-9">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#e5dccf] pb-4">
            <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#b85d28]">
              01 · Transparencia Legal y Editorial
            </span>
            <span className="rounded-full bg-[#faf6f0] border border-[#e5dccf] px-3 py-1 font-mono text-[11px] font-semibold text-[#62584d]">
              AdSense · Amazon Afiliados · E-E-A-T
            </span>
          </div>

          <h2 className="mt-4 font-display text-2xl font-extrabold text-[#161412] sm:text-3xl">
            Identidad legal y responsabilidad editorial detrás de MiPanEnCasa.com
          </h2>

          <p className="mt-4 text-sm leading-relaxed text-[#231f1b] sm:text-base">
            Hacemos constar de forma pública y transparente que{" "}
            <strong>mipanencasa.com</strong> es propiedad de{" "}
            <strong>
              CARLOS EDEN LINGAN BORJA, más conocido como Charlie Lingan
            </strong>
            , quien ejerce como fundador, titular legal y director editorial a
            cargo de la línea de contenidos, la actualización de las fichas
            técnicas y el cumplimiento operativo del sitio. Esta divulgación
            responde a las políticas de <strong>Google AdSense</strong>, al{" "}
            <strong>Acuerdo Operativo de Amazon Afiliados</strong> y a las
            directrices de experiencia, pericia, autoridad y confiabilidad (
            <strong>E-E-A-T</strong>) de Google.
          </p>

          <div className="mt-6 grid gap-3 sm:grid-cols-3">
            <div className="rounded-2xl border border-[#e5dccf] bg-[#faf6f0] p-4">
              <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#8f4318]">
                Titular Legal
              </p>
              <p className="mt-1 font-display text-sm font-extrabold text-[#161412]">
                {LEGAL_OWNER.name}
              </p>
            </div>
            <div className="rounded-2xl border border-[#e5dccf] bg-[#faf6f0] p-4">
              <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#8f4318]">
                Conocido como
              </p>
              <p className="mt-1 font-display text-sm font-extrabold text-[#161412]">
                Charlie Lingan
              </p>
            </div>
            <div className="rounded-2xl border border-[#e5dccf] bg-[#faf6f0] p-4">
              <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#8f4318]">
                Dominio Oficial
              </p>
              <p className="mt-1 font-display text-sm font-extrabold text-[#161412]">
                mipanencasa.com
              </p>
            </div>
          </div>
        </section>

        {/* Section 2: Niche Purpose Adapted to Home Baking & Sourdough */}
        <section className="bakery-card p-6 sm:p-9">
          <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#b85d28]">
            02 · Propósito del Portal Panadero
          </span>
          <h2 className="mt-3 font-display text-2xl font-extrabold text-[#161412] sm:text-3xl">
            Por qué creamos MiPanEnCasa.com para dominar el pan casero y la masa madre
          </h2>

          <div className="mt-4 space-y-4 text-sm leading-relaxed text-[#231f1b] sm:text-base">
            <p>
              Quien empieza a hornear pan artesanal en casa suele toparse con
              recetas vagas por tazas, tablas confusas de fuerza W según el país
              y reseñas superficiales de panificadoras o amasadoras que nunca
              explican si el motor aguanta una masa integral al 75 % de
              hidratación. <strong>MiPanEnCasa.com</strong> nació para resolver
              esas dudas concretas con herramientas útiles y análisis técnicos
              claros en español.
            </p>
            <p>
              Por eso reunimos calculadoras interactivas de hidratación,
              porcentaje de panadero, costo por hogaza y ahorro frente a la
              panadería comercial, junto a comparativas honestas de
              panificadoras, amasadoras, hornos, ollas de hierro fundido,
              bannetons, básculas y harinas disponibles en Amazon. Cada guía
              busca ayudarte a hornear con mayor precisión y a invertir solo en
              utensilios que realmente aportan valor a tu cocina, ahorrando
              tiempo y dinero desde el primer amasado.
            </p>
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/calculadoras/"
              className="rounded-xl bg-[#b85d28] px-4 py-2.5 text-xs font-bold text-white transition hover:bg-[#8f4318]"
            >
              Explorar calculadoras panaderas
            </Link>
            <Link
              href="/guias/"
              className="rounded-xl border border-[#e5dccf] bg-[#faf6f0] px-4 py-2.5 text-xs font-bold text-[#161412] transition hover:border-[#b85d28] hover:text-[#b85d28]"
            >
              Ver archivo de guías
            </Link>
          </div>
        </section>

        {/* Section 3: Business Trajectory Credential Showcase */}
        <section className="rounded-3xl border border-[#2c2620] bg-[#161412] p-6 text-[#faf6f0] shadow-lg sm:p-9">
          <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#d98a3c]">
            03 · Respaldo Empresarial
          </span>
          <h2 className="mt-3 font-display text-2xl font-extrabold text-white sm:text-3xl">
            Trayectoria emprendedora de Charlie Lingan que respalda a MiPanEnCasa.com
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#d9cfc3] sm:text-base">
            Más allá de la publicación editorial, Charlie Lingan es un
            emprendedor digital y constructor de marcas consolidadas que
            combina experiencia real en producto, comercio electrónico y gestión
            empresarial a través de iniciativas reconocidas:
          </p>

          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {BUSINESS_BRANDS.map((item) => (
              <div
                key={item.name}
                className="rounded-2xl border border-white/10 bg-[#231f1b] p-5"
              >
                <p className="font-display text-lg font-extrabold text-[#d98a3c]">
                  {item.name}
                </p>
                <p className="mt-1 font-mono text-[11px] font-semibold uppercase tracking-wide text-[#e5dccf]">
                  {item.area}
                </p>
                <p className="mt-3 text-xs leading-relaxed text-[#d9cfc3] sm:text-sm">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Section 4: Two-column Bottom Band (Contact + Single Official Dofollow Link) */}
        <div className="grid gap-6 md:grid-cols-2">
          {/* Direct Official Contact */}
          <section className="bakery-card flex flex-col justify-between p-6 sm:p-8">
            <div>
              <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#b85d28]">
                04 · Comunicación Directa
              </span>
              <h2 className="mt-3 font-display text-xl font-extrabold text-[#161412]">
                Correo oficial para consultas, correcciones y alianzas de MiPanEnCasa.com
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#231f1b]">
                Si deseas proponer una mejora en nuestras calculadoras de
                panadería, reportar una actualización de modelos en Amazon,
                enviar una corrección editorial o plantear una consulta
                comercial, puedes escribirnos directamente al correo oficial:
              </p>
            </div>

            <div className="mt-6">
              <a
                href="mailto:info@charlielingan.com"
                className="inline-flex items-center justify-center rounded-xl bg-[#b85d28] px-5 py-3 font-mono text-sm font-bold text-white transition hover:bg-[#8f4318]"
              >
                info@charlielingan.com
              </a>
              <p className="mt-2.5 text-xs text-[#62584d]">
                Buzón atendido para lectores, fabricantes y asuntos de
                titularidad de {SITE_DOMAIN}.
              </p>
            </div>
          </section>

          {/* Official Founder Website (SINGLE external dofollow link) */}
          <section className="bakery-card flex flex-col justify-between border-[#d98a3c]/40 bg-gradient-to-br from-white to-[#faf6f0] p-6 sm:p-8">
            <div>
              <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#8f4318]">
                05 · Sitio Personal del Fundador
              </span>
              <h2 className="mt-3 font-display text-xl font-extrabold text-[#161412]">
                Dónde conocer más proyectos digitales del creador de MiPanEnCasa.com
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#231f1b]">
                Quienes quieran profundizar en la trayectoria empresarial, las
                publicaciones temáticas y el ecosistema de proyectos liderados
                por el fundador fuera de la panadería casera pueden visitar la{" "}
                <a
                  href="https://charlielingan.com"
                  target="_blank"
                  rel="noopener"
                  className="font-bold text-[#b85d28] underline decoration-[#d98a3c] underline-offset-4 hover:text-[#8f4318]"
                >
                  web oficial de Charlie Lingan
                </a>
                , espacio central donde comparte su perfil profesional y nuevas
                iniciativas.
              </p>
            </div>

            <div className="mt-6 rounded-xl border border-[#e5dccf] bg-white/80 p-3.5 text-xs text-[#62584d]">
              Referencia institucional verificada para lectores y revisores
              editoriales de {SITE_DOMAIN}.
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
