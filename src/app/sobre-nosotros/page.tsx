import type { Metadata } from "next";
import Link from "next/link";
import AmazonProductCard from "@/components/AmazonProductCard";
import { FEATURED_AMAZON_CATALOG } from "@/lib/amazon";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: "Sobre Nosotros y Metodología Editorial",
  description:
    "Conoce el equipo editorial de MiPanEnCasa.com, nuestra metodología técnica para evaluar panificadoras, amasadoras, hornos, ollas de hierro y harinas en Amazon.",
  alternates: { canonical: `${SITE_URL}/sobre-nosotros/` },
};

export default function SobreNosotrosPage() {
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
            <span className="text-[#d98a3c]">Sobre Nosotros</span>
          </nav>
          <h1 className="mt-4 font-display text-3xl font-extrabold text-white sm:text-5xl">
            Sobre {SITE_DOMAIN} y Nuestra Metodología de Evaluación
          </h1>
          <p className="mt-3 text-base text-[#e5dccf]">
            Panadería casera basada en porcentajes reales, termodinámica de horno y análisis
            independiente de equipamiento en Amazon.
          </p>
        </div>
      </header>

      <div className="wrap mt-10 max-w-4xl space-y-6 text-sm leading-relaxed text-[#231f1b] sm:text-base">
        <section className="bakery-card p-6 sm:p-8">
          <h2 className="font-display text-2xl font-extrabold text-[#161412]">
            Qué es {SITE_DOMAIN}
          </h2>
          <p className="mt-3">
            <strong>{SITE_DOMAIN}</strong> es una publicación especializada en español dedicada al
            pan artesanal hecho en casa, el cultivo de masa madre natural, la formulación mediante
            porcentaje de panadero y la evaluación rigurosa de panificadoras automáticas,
            amasadoras, hornos de sobremesa, ollas de hierro fundido, bannetons, básculas y harinas
            comercializadas en Amazon España y Amazon USA/Latinoamérica.
          </p>
          <p className="mt-3">
            El proyecto editorial pertenece a <strong>{LEGAL_OWNER.name}</strong>, domiciliado en{" "}
            <strong>{LEGAL_OWNER.address}</strong>, con correo electrónico de contacto{" "}
            <a href={`mailto:${LEGAL_OWNER.email}`} className="font-semibold text-[#b85d28] underline">
              {LEGAL_OWNER.email}
            </a>
            .
          </p>
        </section>

        <section className="bakery-card p-6 sm:p-8">
          <h2 className="font-display text-2xl font-extrabold text-[#161412]">
            Cómo Investigamos y Evaluamos Cada Producto
          </h2>
          <ul className="mt-4 space-y-3">
            <li>
              <strong>1. Contraste de especificaciones verificables:</strong> Analizamos fichas
              técnicas de fabricantes (potencia real y tipo de motor AC/DC, recubrimientos cerámicos
              o libres de PFOA, sensores térmicos, diámetro interno de cocottes, resolución de 0.1 g
              o fuerza W de harinas) descartando cifras infladas de marketing.
            </li>
            <li>
              <strong>2. Criterios prácticos de panificación:</strong> Evaluamos cómo responde cada
              equipo ante masas reales de baja y alta hidratación (60% a 82%), masas integrales o de
              centeno denso, retención de vapor en los primeros 20 minutos y consumo real en kWh.
            </li>
            <li>
              <strong>3. Transparencia en pros, contras y alternativas:</strong> Ninguna marca paga
              por reseñas favorables. En cada análisis detallamos explícitamente para qué tipo de
              panadero sí compensa el modelo y qué limitaciones conviene conocer antes de comprar.
            </li>
            <li>
              <strong>4. Cobertura hispana unificada:</strong> Contrastamos stock y equivalencias de
              voltaje/enchufe y disponibilidad tanto en Amazon España como en Amazon Estados
              Unidos/Latinoamérica.
            </li>
          </ul>
        </section>

        <AmazonProductCard
          product={FEATURED_AMAZON_CATALOG["utensilios-basculas-y-molinos"]}
          cluster="utensilios-basculas-y-molinos"
        />
      </div>
    </div>
  );
}
