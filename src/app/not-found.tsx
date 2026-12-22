import Link from "next/link";
import AmazonProductCard from "@/components/AmazonProductCard";
import { FEATURED_AMAZON_CATALOG } from "@/lib/amazon";

export default function NotFound() {
  return (
    <div className="wrap py-20">
      <div className="mx-auto max-w-2xl text-center">
        <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#b85d28]">
          Error 404
        </span>
        <h1 className="mt-3 font-display text-4xl font-extrabold text-[#161412]">
          Esta página no está en el horno
        </h1>
        <p className="mt-3 text-base text-[#62584d]">
          Es posible que la dirección haya cambiado o que la guía todavía esté en preparación.
          Puedes volver al inicio o abrir nuestras 4 calculadoras panaderas gratuitas.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link
            href="/"
            className="rounded-full bg-[#161412] px-6 py-3 font-display text-sm font-extrabold text-white"
          >
            Volver al inicio
          </Link>
          <Link
            href="/calculadoras/"
            className="rounded-full bg-[#b85d28] px-6 py-3 font-display text-sm font-extrabold text-white"
          >
            Abrir Calculadoras
          </Link>
        </div>
      </div>
      <div className="mx-auto mt-10 max-w-3xl">
        <AmazonProductCard
          product={FEATURED_AMAZON_CATALOG["panificadoras-automaticas"]}
          cluster="panificadoras-automaticas"
        />
      </div>
    </div>
  );
}
