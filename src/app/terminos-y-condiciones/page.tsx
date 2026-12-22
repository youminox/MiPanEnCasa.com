import type { Metadata } from "next";
import AmazonProductCard from "@/components/AmazonProductCard";
import { FEATURED_AMAZON_CATALOG } from "@/lib/amazon";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: "Términos y Condiciones de Uso",
  description:
    "Condiciones generales de acceso y uso de las guías, calculadoras y comparativas de MiPanEnCasa.com.",
  alternates: { canonical: `${SITE_URL}/terminos-y-condiciones/` },
};

export default function TerminosCondicionesPage() {
  return (
    <div className="pb-16">
      <header className="hearth-stage py-12">
        <div className="hearth-grid" aria-hidden="true" />
        <div className="wrap relative z-10 max-w-4xl">
          <h1 className="font-display text-3xl font-extrabold text-white sm:text-5xl">
            Términos y Condiciones de Uso
          </h1>
          <p className="mt-2 font-mono text-xs text-[#d9cfc3]">
            Titular: {LEGAL_OWNER.name} · {SITE_DOMAIN}
          </p>
        </div>
      </header>

      <div className="wrap mt-10 max-w-4xl space-y-6 text-sm leading-relaxed text-[#231f1b] sm:text-base">
        <div className="bakery-card space-y-4 p-6 sm:p-8">
          <h2 className="font-display text-xl font-extrabold text-[#161412]">1. Titularidad</h2>
          <p>
            El sitio web <strong>{SITE_DOMAIN}</strong> es operado y pertenece a{" "}
            <strong>{LEGAL_OWNER.name}</strong>, domiciliado en <strong>{LEGAL_OWNER.address}</strong>,
            correo electrónico <strong>{LEGAL_OWNER.email}</strong>. El acceso y uso del portal
            implica la aceptación plena de estos términos.
          </p>

          <h2 className="font-display text-xl font-extrabold text-[#161412]">
            2. Carácter Informativo de Guías y Calculadoras
          </h2>
          <p>
            Las recetas, porcentajes de panadero, cálculos de temperatura de masa (TDM), consumos
            eléctricos en kWh y estimaciones de ahorro tienen carácter orientativo. Los resultados
            pueden variar según humedad ambiental, fuerza real de la harina local, calibración de
            horno y tarifas eléctricas vigentes. Para dietas médicas específicas (celiaquía severa o
            alergias alimentarias), verifica siempre el etiquetado certificado de cada ingrediente y
            consulta con un profesional sanitario.
          </p>

          <h2 className="font-display text-xl font-extrabold text-[#161412]">
            3. Enlaces Externos y Compras en Amazon
          </h2>
          <p>
            {SITE_DOMAIN} no vende directamente electrodomésticos ni ingredientes; todas las compras
            se perfeccionan en las plataformas externas enlazadas (principalmente Amazon.es y
            Amazon.com), bajo sus propias condiciones de venta, garantías y devoluciones.
          </p>

          <h2 className="font-display text-xl font-extrabold text-[#161412]">
            4. Propiedad Intelectual
          </h2>
          <p>
            Todos los textos, tablas técnicas, calculadoras y diseño editorial de {SITE_DOMAIN} están
            protegidos por las leyes de propiedad intelectual vigentes. Queda prohibida su
            reproducción masiva o redistribución comercial sin autorización expresa por escrito.
          </p>
        </div>

        <AmazonProductCard
          product={FEATURED_AMAZON_CATALOG["amasadoras-y-amasado"]}
          cluster="amasadoras-y-amasado"
        />
      </div>
    </div>
  );
}
