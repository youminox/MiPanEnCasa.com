import Link from "next/link";
import { CLUSTERS, LEGAL_OWNER, SITE_DOMAIN } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="mt-16 border-t border-[#e5dccf] bg-[#161412] text-[#faf6f0]">
      <div className="wrap py-12">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-4">
            <div className="flex items-center gap-2.5">
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-[#b85d28] text-lg text-white">
                🍞
              </span>
              <span className="font-display text-lg font-extrabold">{SITE_DOMAIN}</span>
            </div>
            <p className="mt-3 text-xs leading-relaxed text-[#d9cfc3]">
              Guía independiente en español sobre elaboración de pan casero, masa madre,
              calculadoras de hidratación y ahorro doméstico, y comparativas técnicas de
              panificadoras, amasadoras, hornos, ollas y utensilios disponibles en Amazon.
            </p>
            <p className="mt-4 rounded-xl border border-white/10 bg-white/5 p-3 text-[11px] leading-relaxed text-[#d9cfc3]">
              En calidad de Afiliado de Amazon (España y USA/LatAm), {SITE_DOMAIN} obtiene
              ingresos por las compras adscritas que cumplen los requisitos aplicables, sin coste
              adicional para el lector.
            </p>
          </div>

          <div className="md:col-span-5">
            <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#d98a3c]">
              Categorías y Silos
            </p>
            <ul className="mt-3 grid gap-2 text-sm text-[#e5dccf] sm:grid-cols-2">
              {CLUSTERS.map((c) => (
                <li key={c.id}>
                  <Link href={`/${c.id}/`} className="hover:text-[#d98a3c]">
                    {c.icon} {c.shortName}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/calculadoras/" className="font-semibold text-[#d98a3c] hover:underline">
                  🧮 4 Calculadoras Panaderas
                </Link>
              </li>
              <li>
                <Link href="/guias/" className="hover:text-[#d98a3c]">
                  📚 Archivo de Guías
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#d98a3c]">
              Confianza y Legal
            </p>
            <ul className="mt-3 space-y-2 text-sm text-[#e5dccf]">
              <li>
                <Link href="/sobre-nosotros/" className="hover:text-[#d98a3c]">
                  Sobre Nosotros y Metodología
                </Link>
              </li>
              <li>
                <Link href="/aviso-de-afiliados/" className="hover:text-[#d98a3c]">
                  Aviso de Afiliados Amazon
                </Link>
              </li>
              <li>
                <Link href="/politica-de-privacidad/" className="hover:text-[#d98a3c]">
                  Política de Privacidad
                </Link>
              </li>
              <li>
                <Link href="/terminos-y-condiciones/" className="hover:text-[#d98a3c]">
                  Términos y Condiciones
                </Link>
              </li>
              <li>
                <Link href="/aviso-legal/" className="hover:text-[#d98a3c]">
                  Aviso Legal
                </Link>
              </li>
              <li>
                <Link href="/carlos-eden-lingan-borja/" className="hover:text-[#d98a3c]">
                  Titularidad Editorial
                </Link>
              </li>
              <li>
                <Link href="/contacto/" className="hover:text-[#d98a3c]">
                  Contacto
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-6 font-mono text-[11px] text-[#b8ae9f]">
          <p>
            © {new Date().getFullYear()} {SITE_DOMAIN} · Esta web es Propiedad de{" "}
            <Link
              href="/carlos-eden-lingan-borja/"
              className="font-semibold text-[#d98a3c] underline underline-offset-2 hover:text-white"
            >
              CARLOS EDEN LINGAN BORJA
            </Link>
            . ({LEGAL_OWNER.address} · {LEGAL_OWNER.email})
          </p>
          <p>Español · ISR Automatizado</p>
        </div>
      </div>
    </footer>
  );
}
