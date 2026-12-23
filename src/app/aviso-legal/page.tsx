import type { Metadata } from "next";
import AmazonProductCard from "@/components/AmazonProductCard";
import { FEATURED_AMAZON_CATALOG } from "@/lib/amazon";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: "Aviso Legal",
  description:
    "Datos identificativos y aviso legal del dominio MiPanEnCasa.com, propiedad de CARLOS EDEN LINGAN BORJA.",
  alternates: { canonical: `${SITE_URL}/aviso-legal/` },
};

export default function AvisoLegalPage() {
  return (
    <div className="pb-16">
      <header className="hearth-stage py-12">
        <div className="hearth-grid" aria-hidden="true" />
        <div className="wrap relative z-10 max-w-4xl">
          <h1 className="font-display text-3xl font-extrabold text-white sm:text-5xl">
            Aviso Legal
          </h1>
        </div>
      </header>

      <div className="wrap mt-10 max-w-4xl space-y-6 text-sm leading-relaxed text-[#231f1b] sm:text-base">
        <div className="bakery-card space-y-4 p-6 sm:p-8">
          <h2 className="font-display text-xl font-extrabold text-[#161412]">
            Datos Identificativos del Titular
          </h2>
          <ul className="space-y-2 rounded-2xl bg-[#faf6f0] p-5 font-mono text-xs sm:text-sm">
            <li>
              <strong>Sitio web:</strong> {SITE_DOMAIN} ({SITE_URL})
            </li>
            <li>
              <strong>Titular:</strong> {LEGAL_OWNER.name}
            </li>
            <li>
              <strong>Domicilio:</strong> {LEGAL_OWNER.address}
            </li>
            <li>
              <strong>Correo electrónico:</strong>{" "}
              <a href={`mailto:${LEGAL_OWNER.email}`} className="text-[#b85d28] underline">
                {LEGAL_OWNER.email}
              </a>
            </li>
          </ul>
          <p>
            El contenido editorial de {SITE_DOMAIN} tiene fines divulgativos y comparativos sobre
            panadería doméstica, masa madre y utensilios de cocina. Todas las marcas comerciales
            mencionadas (Panasonic, Moulinex, Tefal, Cecotec, KitchenAid, Ankarsrum, Bosch, Kenwood,
            Lodge, Le Creuset, Staub, Emile Henry, USA Pan, Mockmill, Caputo, entre otras)
            pertenecen exclusivamente a sus respectivos propietarios y se citan con fines meramente
            informativos y comparativos.
          </p>
        </div>

        <AmazonProductCard
          product={FEATURED_AMAZON_CATALOG["hornos-ollas-y-coccion"]}
          cluster="hornos-ollas-y-coccion"
        />
      </div>
    </div>
  );
}
