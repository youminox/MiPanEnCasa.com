import type { Metadata } from "next";
import Link from "next/link";
import BreadCalculatorsSuite from "@/components/BreadCalculatorsSuite";
import AmazonProductCard from "@/components/AmazonProductCard";
import { FEATURED_AMAZON_CATALOG } from "@/lib/amazon";
import { SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: "Calculadoras de Pan Casero: Hidratación, TDM, Costos y Ahorro",
  description:
    "Usa nuestras 4 calculadoras panaderas gratuitas: hidratación real con masa madre, escalado y temperatura del agua (TDM), costo por hogaza con kWh y ahorro anual en casa.",
  alternates: { canonical: `${SITE_URL}/calculadoras/` },
};

export default function CalculadorasPage() {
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
            <span className="text-[#d98a3c]">Calculadoras</span>
          </nav>
          <h1 className="mt-4 font-display text-3xl font-extrabold text-white sm:text-5xl">
            Calculadoras Interactivas de Panadería Casera
          </h1>
          <p className="mt-3 text-base text-[#e5dccf]">
            Herramientas gratuitas de {SITE_DOMAIN} para clavar la hidratación de masas con masa
            madre, calcular la temperatura exacta del agua (TDM), medir el consumo eléctrico real
            por hogaza y proyectar tu ahorro anual frente al pan comprado.
          </p>
        </div>
      </header>

      <div className="wrap mt-8 space-y-10">
        <BreadCalculatorsSuite />
        <div className="grid gap-6 md:grid-cols-2">
          <AmazonProductCard
            product={FEATURED_AMAZON_CATALOG["utensilios-basculas-y-molinos"]}
            cluster="utensilios-basculas-y-molinos"
          />
          <AmazonProductCard
            product={FEATURED_AMAZON_CATALOG["panificadoras-automaticas"]}
            cluster="panificadoras-automaticas"
          />
        </div>
      </div>
    </div>
  );
}
