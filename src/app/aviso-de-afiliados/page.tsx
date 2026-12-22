import type { Metadata } from "next";
import Link from "next/link";
import AmazonProductCard from "@/components/AmazonProductCard";
import { FEATURED_AMAZON_CATALOG } from "@/lib/amazon";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: "Aviso de Afiliados de Amazon",
  description:
    "Declaración transparente sobre la participación de MiPanEnCasa.com en el Programa de Afiliados de Amazon España y Amazon Estados Unidos.",
  alternates: { canonical: `${SITE_URL}/aviso-de-afiliados/` },
};

export default function AvisoAfiliadosPage() {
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
            <span className="text-[#d98a3c]">Aviso de Afiliados</span>
          </nav>
          <h1 className="mt-4 font-display text-3xl font-extrabold text-white sm:text-5xl">
            Aviso de Afiliados de Amazon
          </h1>
        </div>
      </header>

      <div className="wrap mt-10 max-w-4xl space-y-6 text-sm leading-relaxed text-[#231f1b] sm:text-base">
        <div className="bakery-card space-y-4 p-6 sm:p-8">
          <p className="rounded-xl border-l-4 border-[#b85d28] bg-[#faf6f0] p-4 font-semibold text-[#161412]">
            En calidad de Afiliado de Amazon, {SITE_DOMAIN} obtiene ingresos por las compras
            adscritas que cumplen los requisitos aplicables.
          </p>
          <p>
            <strong>{SITE_DOMAIN}</strong>, sitio web propiedad de{" "}
            <strong>{LEGAL_OWNER.name}</strong>, domiciliado en <strong>{LEGAL_OWNER.address}</strong>{" "}
            (contacto:{" "}
            <a href={`mailto:${LEGAL_OWNER.email}`} className="font-semibold text-[#b85d28] underline">
              {LEGAL_OWNER.email}
            </a>
            ), participa en el Programa de Afiliados de Amazon EU (Amazon.es) y en el Amazon
            Services LLC Associates Program (Amazon.com).
          </p>
          <p>
            Los enlaces dirigidos a Amazon marcados técnicamente con <code>rel=&quot;nofollow sponsored&quot;</code>{" "}
            nos permiten recibir una pequeña comisión publicitaria cuando realizas una compra
            elegible tras hacer clic, <strong>sin incrementar en ningún caso el precio final</strong>{" "}
            que pagas en Amazon.
          </p>
          <p>
            Los precios, disponibilidad, valoraciones y condiciones de envío que pudieran
            mencionarse de forma orientativa en nuestras guías están sujetos a cambios por parte de
            Amazon y sus vendedores externos. El precio válido en todo momento es el mostrado
            directamente en la página oficial de Amazon al momento de confirmar el pedido.
          </p>
          <p>
            Amazon y el logotipo de Amazon son marcas comerciales de Amazon.com, Inc. o de sus
            filiales.
          </p>
        </div>

        <AmazonProductCard
          product={FEATURED_AMAZON_CATALOG["panificadoras-automaticas"]}
          cluster="panificadoras-automaticas"
        />
      </div>
    </div>
  );
}
