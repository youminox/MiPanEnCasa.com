import type { Metadata } from "next";
import Link from "next/link";
import AmazonProductCard from "@/components/AmazonProductCard";
import { FEATURED_AMAZON_CATALOG } from "@/lib/amazon";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: "Política de Privacidad",
  description:
    "Política de privacidad y tratamiento de datos de MiPanEnCasa.com, propiedad de CARLOS EDEN LINGAN BORJA.",
  alternates: { canonical: `${SITE_URL}/politica-de-privacidad/` },
};

export default function PoliticaPrivacidadPage() {
  return (
    <div className="pb-16">
      <header className="hearth-stage py-12">
        <div className="hearth-grid" aria-hidden="true" />
        <div className="wrap relative z-10 max-w-4xl">
          <h1 className="font-display text-3xl font-extrabold text-white sm:text-5xl">
            Política de Privacidad
          </h1>
          <p className="mt-2 font-mono text-xs text-[#d9cfc3]">
            Última actualización: diciembre 2026 · {SITE_DOMAIN}
          </p>
        </div>
      </header>

      <div className="wrap mt-10 max-w-4xl space-y-6 text-sm leading-relaxed text-[#231f1b] sm:text-base">
        <div className="bakery-card space-y-4 p-6 sm:p-8">
          <h2 className="font-display text-xl font-extrabold text-[#161412]">
            1. Responsable del Tratamiento
          </h2>
          <p>
            El presente sitio web <strong>{SITE_DOMAIN}</strong> pertenece a{" "}
            <strong>{LEGAL_OWNER.name}</strong>, domiciliado en <strong>{LEGAL_OWNER.address}</strong>,
            con correo electrónico de contacto{" "}
            <a href={`mailto:${LEGAL_OWNER.email}`} className="font-semibold text-[#b85d28] underline">
              {LEGAL_OWNER.email}
            </a>
            .
          </p>

          <h2 className="font-display text-xl font-extrabold text-[#161412]">
            2. Datos Recopilados y Finalidad
          </h2>
          <p>
            La navegación por {SITE_DOMAIN} y el uso de las 4 calculadoras panaderas no requieren
            registro previo. Solo se procesan datos técnicos mínimos cuando:
          </p>
          <ul className="list-disc space-y-1.5 pl-5">
            <li>
              Utilizas el chat online de asistencia panadera: se almacena un identificador anónimo
              de visitante en el navegador y el texto de la conversación para ofrecer respuestas y
              mejorar el servicio.
            </li>
            <li>
              Nos escribes directamente a {LEGAL_OWNER.email}: tus datos se utilizan únicamente para
              atender tu consulta.
            </li>
            <li>
              Preferencia de tienda Amazon (`ES` / `US`): se guarda exclusivamente en el{" "}
              <code>localStorage</code> de tu navegador.
            </li>
          </ul>

          <h2 className="font-display text-xl font-extrabold text-[#161412]">
            3. Publicidad (Google AdSense) y Afiliación (Amazon)
          </h2>
          <p>
            Este sitio utiliza servicios de terceros como Google AdSense y enlaces del Programa de
            Afiliados de Amazon, que pueden emplear cookies conforme a sus propias políticas de
            privacidad para medir rendimiento publicitario y atribuir compras adscritas. Puedes
            configurar o desactivar cookies desde los ajustes de tu navegador.
          </p>

          <h2 className="font-display text-xl font-extrabold text-[#161412]">
            4. Derechos del Usuario
          </h2>
          <p>
            Puedes solicitar acceso, rectificación o eliminación de cualquier dato personal enviado
            a través del sitio escribiendo a{" "}
            <a href={`mailto:${LEGAL_OWNER.email}`} className="font-semibold text-[#b85d28] underline">
              {LEGAL_OWNER.email}
            </a>
            . Consulta también nuestro{" "}
            <Link href="/aviso-legal/" className="font-semibold text-[#b85d28] underline">
              Aviso Legal
            </Link>{" "}
            y{" "}
            <Link href="/terminos-y-condiciones/" className="font-semibold text-[#b85d28] underline">
              Términos y Condiciones
            </Link>
            .
          </p>
        </div>

        <AmazonProductCard
          product={FEATURED_AMAZON_CATALOG["masa-madre-fermentacion-y-moldes"]}
          cluster="masa-madre-fermentacion-y-moldes"
        />
      </div>
    </div>
  );
}
