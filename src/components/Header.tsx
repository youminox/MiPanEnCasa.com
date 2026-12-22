"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import {
  AMAZON_REGION_EVENT,
  detectUserAmazonRegion,
  setUserAmazonRegion,
  type AmazonStoreRegion,
} from "@/lib/amazon";
import { CLUSTERS, SITE_DOMAIN } from "@/lib/site";

export interface SearchDTO {
  slug: string;
  title: string;
  cluster: string;
  type: "informational" | "transactional";
}

export default function Header({ searchItems = [] }: { searchItems?: SearchDTO[] }) {
  const [region, setRegion] = useState<AmazonStoreRegion>("ES");
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");

  useEffect(() => {
    setRegion(detectUserAmazonRegion());
    const handler = (ev: Event) => {
      const detail = (ev as CustomEvent<{ region?: AmazonStoreRegion }>).detail;
      if (detail?.region === "ES" || detail?.region === "US") {
        setRegion(detail.region);
      }
    };
    window.addEventListener(AMAZON_REGION_EVENT, handler);
    return () => window.removeEventListener(AMAZON_REGION_EVENT, handler);
  }, []);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (q.length < 2) return [];
    return searchItems
      .filter((item) => item.title.toLowerCase().includes(q) || item.slug.includes(q))
      .slice(0, 8);
  }, [query, searchItems]);

  const toggleRegion = (next: AmazonStoreRegion) => {
    setRegion(next);
    setUserAmazonRegion(next);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#e5dccf] bg-[#faf6f0]/92 backdrop-blur-md">
      <div className="wrap flex h-[68px] items-center justify-between gap-3">
        <Link href="/" className="flex items-center gap-2.5">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-[#161412] text-lg text-[#d98a3c] shadow-sm">
            🍞
          </span>
          <div className="leading-tight">
            <span className="block font-display text-base font-extrabold tracking-tight text-[#161412]">
              {SITE_DOMAIN}
            </span>
            <span className="block font-mono text-[10px] font-semibold uppercase tracking-wider text-[#b85d28]">
              Pan Casero &amp; Masa Madre
            </span>
          </div>
        </Link>

        <nav className="hidden items-center gap-5 text-sm font-semibold text-[#231f1b] lg:flex">
          <Link href="/calculadoras/" className="text-[#b85d28] hover:text-[#8f4318]">
            Calculadoras
          </Link>
          <Link href="/panificadoras-automaticas/" className="hover:text-[#b85d28]">
            Panificadoras
          </Link>
          <Link href="/amasadoras-y-amasado/" className="hover:text-[#b85d28]">
            Amasadoras
          </Link>
          <Link href="/hornos-ollas-y-coccion/" className="hover:text-[#b85d28]">
            Hornos y Ollas
          </Link>
          <Link href="/masa-madre-fermentacion-y-moldes/" className="hover:text-[#b85d28]">
            Masa Madre
          </Link>
          <Link href="/guias/" className="hover:text-[#b85d28]">
            Todas las Guías
          </Link>
        </nav>

        <div className="flex items-center gap-2">
          {/* Lightweight instant search */}
          <button
            type="button"
            onClick={() => setSearchOpen((v) => !v)}
            aria-label="Buscar guías y productos"
            className="rounded-xl border border-[#e5dccf] bg-white px-2.5 py-1.5 font-mono text-xs font-semibold text-[#161412] hover:border-[#b85d28]"
          >
            🔍 <span className="hidden sm:inline">Buscar</span>
          </button>

          {/* Amazon Store Switcher */}
          <div
            className="flex items-center rounded-xl border border-[#e5dccf] bg-white p-0.5 font-mono text-[11px]"
            role="group"
            aria-label="Tienda Amazon"
          >
            <button
              type="button"
              onClick={() => toggleRegion("ES")}
              className={`rounded-lg px-2 py-1 font-bold transition-colors ${
                region === "ES" ? "bg-[#161412] text-[#d98a3c]" : "text-[#62584d] hover:text-[#161412]"
              }`}
              title="Amazon España (charlielingan-21)"
            >
              🇪🇸 ES
            </button>
            <button
              type="button"
              onClick={() => toggleRegion("US")}
              className={`rounded-lg px-2 py-1 font-bold transition-colors ${
                region === "US" ? "bg-[#161412] text-[#d98a3c]" : "text-[#62584d] hover:text-[#161412]"
              }`}
              title="Amazon USA / Latinoamérica (charlielingan-20)"
            >
              🌎 US
            </button>
          </div>

          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            className="rounded-xl border border-[#e5dccf] bg-white px-2.5 py-1.5 text-sm font-bold text-[#161412] lg:hidden"
            aria-label="Abrir menú"
          >
            {menuOpen ? "✕" : "☰"}
          </button>
        </div>
      </div>

      {/* Search Drawer */}
      {searchOpen && (
        <div className="border-t border-[#e5dccf] bg-white px-4 py-4 shadow-lg">
          <div className="wrap max-w-2xl">
            <div className="flex items-center gap-2">
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Buscar panificadoras Panasonic, KitchenAid, masa madre, bannetons..."
                autoFocus
                className="w-full rounded-xl border border-[#e5dccf] bg-[#faf6f0] px-4 py-2.5 text-sm text-[#161412] focus:border-[#b85d28] focus:outline-none"
              />
              <button
                type="button"
                onClick={() => {
                  setSearchOpen(false);
                  setQuery("");
                }}
                className="rounded-xl border border-[#e5dccf] px-3 py-2.5 text-xs font-bold text-[#62584d]"
              >
                Cerrar
              </button>
            </div>
            {results.length > 0 && (
              <ul className="mt-3 divide-y divide-[#e5dccf]/60 rounded-xl border border-[#e5dccf] bg-[#faf6f0]">
                {results.map((r) => (
                  <li key={r.slug}>
                    <Link
                      href={`/${r.slug}/`}
                      onClick={() => {
                        setSearchOpen(false);
                        setQuery("");
                      }}
                      className="flex items-center justify-between gap-3 px-4 py-2.5 text-sm hover:bg-white"
                    >
                      <span className="font-semibold text-[#161412]">{r.title}</span>
                      <span className="shrink-0 rounded-full bg-[#b85d28]/15 px-2 py-0.5 font-mono text-[10px] font-bold uppercase text-[#8f4318]">
                        {r.type === "transactional" ? "Análisis" : "Guía"}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
            {query.trim().length >= 2 && results.length === 0 && (
              <p className="mt-2 font-mono text-xs text-[#62584d]">
                Sin resultados publicados para &ldquo;{query}&rdquo;. Explora nuestros 6 hubs o abre las calculadoras.
              </p>
            )}
          </div>
        </div>
      )}

      {/* Mobile Nav */}
      {menuOpen && (
        <div className="border-t border-[#e5dccf] bg-white px-4 py-4 lg:hidden">
          <div className="grid gap-2 text-sm font-semibold">
            <Link
              href="/calculadoras/"
              onClick={() => setMenuOpen(false)}
              className="rounded-xl bg-[#b85d28] px-3.5 py-2.5 text-white"
            >
              🧮 Suite de 4 Calculadoras Panaderas
            </Link>
            {CLUSTERS.map((c) => (
              <Link
                key={c.id}
                href={`/${c.id}/`}
                onClick={() => setMenuOpen(false)}
                className="rounded-xl border border-[#e5dccf] bg-[#faf6f0] px-3.5 py-2 text-[#161412]"
              >
                {c.icon} {c.shortName}
              </Link>
            ))}
            <Link
              href="/guias/"
              onClick={() => setMenuOpen(false)}
              className="rounded-xl border border-[#e5dccf] px-3.5 py-2 text-[#62584d]"
            >
              📚 Todas las Guías y Comparativas
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
