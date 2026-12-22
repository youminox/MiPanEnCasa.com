import type { Metadata } from "next";
import Link from "next/link";
import AmazonProductCard from "@/components/AmazonProductCard";
import { FEATURED_AMAZON_CATALOG } from "@/lib/amazon";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: "Contacto",
  description:
    "Contacta con el equipo editorial y titular de MiPanEnCasa.com para consultas, correcciones técnicas o sugerencias de comparativas.",
  alternates: { canonical: `${SITE_URL}/contacto/` },
};

export default function ContactoPage() {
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
            <span className="text-[#d98a3c]">Contacto</span>
          </nav>
          <h1 className="mt-4 font-display text-3xl font-extrabold text-white sm:text-5xl">
            Contacto — {SITE_DOMAIN}
          </h1>
          <p className="mt-3 text-base text-[#e5dccf]">
            ¿Tienes una duda sobre una receta, quieres sugerir un modelo para analizar o notificar
            una actualización técnica? Escríbenos directamente.
          </p>
        </div>
      </header>

      <div className="wrap mt-10 max-w-4xl space-y-6 text-sm leading-relaxed text-[#231f1b] sm:text-base">
        <div className="bakery-card space-y-4 p-6 sm:p-8">
          <h2 className="font-display text-2xl font-extrabold text-[#161412]">
            Canales Directos de Atención
          </h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-[#e5dccf] bg-[#faf6f0] p-5">
              <p className="font-mono text-xs font-bold uppercase text-[#b85d28]">
                Correo Electrónico Oficial
              </p>
              <a
                href={`mailto:${LEGAL_OWNER.email}`}
                className="mt-2 block font-display text-lg font-extrabold text-[#161412] hover:text-[#b85d28]"
              >
                {LEGAL_OWNER.email}
              </a>
              <p className="mt-2 text-xs text-[#62584d]">
                Titular responsable: {LEGAL_OWNER.name} ({LEGAL_OWNER.address}).
              </p>
            </div>
            <div className="rounded-2xl border border-[#e5dccf] bg-[#faf6f0] p-5">
              <p className="font-mono text-xs font-bold uppercase text-[#4c7c44]">
                Asistencia Inmediata 24/7
              </p>
              <p className="mt-2 font-display text-lg font-extrabold text-[#161412]">
                Chat Online Maestro Panadero
              </p>
              <p className="mt-2 text-xs text-[#62584d]">
                Haz clic en el botón inferior derecho para consultar al instante dudas sobre
                hidratación, masa madre o qué equipo elegir en Amazon.
              </p>
            </div>
          </div>
        </div>

        <AmazonProductCard
          product={FEATURED_AMAZON_CATALOG["harinas-levaduras-e-ingredientes"]}
          cluster="harinas-levaduras-e-ingredientes"
        />
      </div>
    </div>
  );
}
