"use client";

import Link from "next/link";
import { useState } from "react";

const STORY_STEPS = [
  {
    num: "01",
    title: "Harina, Agua y Autólisis",
    metric: "68% – 78% Hidratación",
    desc: "Al hidratar la harina de fuerza antes de añadir sal o fermento, las proteínas gliadina y glutenina forman la red elástica sin esfuerzo mecánico.",
    href: "/harinas-levaduras-e-ingredientes/",
  },
  {
    num: "02",
    title: "Fermentación Viva y Pliegues",
    metric: "24 °C – 26 °C TDM",
    desc: "La masa madre natural o un poolish transforman azúcares complejos en gas carbónico y ácidos orgánicos que multiplican sabor y digestibilidad.",
    href: "/masa-madre-fermentacion-y-moldes/",
  },
  {
    num: "03",
    title: "Retardo Nocturno en Banneton",
    metric: "12 – 16 h a 4 °C",
    desc: "El reposo en frío dentro de un banneton de ratán o pulpa frena las levaduras mientras las bacterias desarrollan aromas y ampollas en corteza.",
    href: "/masa-madre-fermentacion-y-moldes/",
  },
  {
    num: "04",
    title: "Greñado y Vapor en Hierro Fundido",
    metric: "250 °C + 20 min tapa",
    desc: "Un corte a 30° con cuchilla lame y vapor atrapado en Dutch Oven o campana cerámica disparan la expansión vertical y crean la oreja crujiente.",
    href: "/hornos-ollas-y-coccion/",
  },
];

const ORBIT_PILLARS = [
  {
    key: "fuerza",
    icon: "🌾",
    name: "Fuerza W",
    role: "Capacidad de sostener gas y agua",
    detail:
      "Una harina panificable ronda W 180–220, ideal para panes diarios; una gran fuerza Manitoba (W 360+) resiste mantequilla, brioche y 72 horas en frío.",
    href: "/harinas-levaduras-e-ingredientes/",
  },
  {
    key: "hidratacion",
    icon: "💧",
    name: "Hidratación %",
    role: "Textura de la miga y alveolado",
    detail:
      "Subir del 62% al 75% transforma una miga prieta en alveolos abiertos y gelatinosos, siempre que la harina y el formado mantengan la tensión.",
    href: "/calculadoras/",
  },
  {
    key: "masa-madre",
    icon: "🫧",
    name: "Masa Madre",
    role: "Levaduras salvajes y pH ácido",
    detail:
      "Equilibrar refrescos y temperatura regula el balance entre ácido láctico (notas lácteas suaves) y ácido acético (carácter intenso de obrador).",
    href: "/masa-madre-fermentacion-y-moldes/",
  },
  {
    key: "amasado",
    icon: "🥣",
    name: "Red de Gluten",
    role: "Amasado manual o planetario",
    detail:
      "Desde el amasado francés Bertinet hasta ganchos espirales en Ankarsrum o Bosch MUM5, el objetivo es superar la prueba de la membrana sin superar 27 °C.",
    href: "/amasadoras-y-amasado/",
  },
  {
    key: "vapor",
    icon: "💨",
    name: "Vapor Inicial",
    role: "Explosión de horno (Oven Spring)",
    detail:
      "El vapor mantiene la piel elástica durante los primeros 18–20 minutos para que el pan crezca al máximo antes de caramelizar la corteza.",
    href: "/hornos-ollas-y-coccion/",
  },
  {
    key: "precision",
    icon: "⚖️",
    name: "Pesaje al Gramo",
    role: "Repetibilidad sin improvisar",
    detail:
      "Medir en gramos con báscula digital y controlar los 98 °C internos con sonda convierte cada horneado en un resultado predecible y económico.",
    href: "/utensilios-basculas-y-molinos/",
  },
];

export function ScrollStory() {
  return (
    <section className="wrap py-16">
      <div className="max-w-2xl" data-reveal>
        <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#b85d28]">
          El Proceso Artesanal
        </span>
        <h2 className="mt-2 font-display text-3xl font-extrabold text-[#161412] sm:text-4xl">
          Del grano vivo a la corteza crujiente en 4 fases medibles
        </h2>
      </div>
      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {STORY_STEPS.map((s, idx) => (
          <Link
            key={s.num}
            href={s.href}
            data-reveal
            data-reveal-delay={String(idx % 3)}
            className="bakery-card spot flex flex-col justify-between p-6"
          >
            <div>
              <div className="flex items-center justify-between">
                <span className="font-mono text-2xl font-extrabold text-[#b85d28]/40">{s.num}</span>
                <span className="rounded-full bg-[#faf6f0] px-2.5 py-1 font-mono text-[10px] font-bold text-[#8f4318]">
                  {s.metric}
                </span>
              </div>
              <h3 className="mt-4 font-display text-lg font-extrabold text-[#161412]">{s.title}</h3>
              <p className="mt-2 text-xs leading-relaxed text-[#62584d]">{s.desc}</p>
            </div>
            <span className="mt-4 font-mono text-xs font-bold text-[#b85d28]">
              Explorar guías →
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}

export function BakerOrbit() {
  const [selected, setSelected] = useState(ORBIT_PILLARS[0]);

  return (
    <section className="hearth-stage py-16">
      <div className="hearth-grid" aria-hidden="true" />
      <div className="wrap relative z-10 grid items-center gap-10 lg:grid-cols-12">
        <div className="lg:col-span-5" data-reveal>
          <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#d98a3c]">
            Ciencia de la Panificación
          </span>
          <h2 className="mt-2 font-display text-3xl font-extrabold text-white sm:text-4xl">
            Los 6 pilares que definen tu miga y corteza
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#d9cfc3]">
            Haz clic en cada variable física para entender cómo impacta en el volumen, sabor y
            rendimiento del equipamiento que elijas.
          </p>
          <div className="mt-6 rounded-2xl border border-white/15 bg-white/5 p-5 backdrop-blur-sm">
            <div className="flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-[#b85d28] text-xl">
                {selected.icon}
              </span>
              <div>
                <h3 className="font-display text-lg font-extrabold text-white">{selected.name}</h3>
                <p className="font-mono text-[11px] text-[#d98a3c]">{selected.role}</p>
              </div>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-[#e5dccf]">{selected.detail}</p>
            <Link
              href={selected.href}
              className="mt-4 inline-block font-mono text-xs font-bold text-[#d98a3c] hover:underline"
            >
              Ir a las guías de {selected.name} →
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:col-span-7">
          {ORBIT_PILLARS.map((item) => {
            const active = selected.key === item.key;
            return (
              <button
                key={item.key}
                type="button"
                onClick={() => setSelected(item)}
                className={`rounded-2xl border p-5 text-left transition-all ${
                  active
                    ? "scale-[1.02] border-[#d98a3c] bg-[#b85d28]/25 text-white shadow-lg"
                    : "border-white/10 bg-white/5 text-[#e5dccf] hover:border-white/25 hover:bg-white/10"
                }`}
              >
                <span className="text-2xl">{item.icon}</span>
                <p className="mt-3 font-display text-base font-extrabold">{item.name}</p>
                <p className="mt-1 text-xs text-[#d9cfc3]">{item.role}</p>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function DayNightSlider() {
  const [coldPct, setColdPct] = useState(50);

  return (
    <section className="wrap py-16">
      <div className="bakery-card p-6 sm:p-8" data-reveal>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#b85d28]">
              Comparador Interactivo de Fermentación
            </span>
            <h2 className="mt-1 font-display text-2xl font-extrabold text-[#161412] sm:text-3xl">
              Fermentación Directa (25 °C) vs Retardo Nocturno en Frío (4 °C)
            </h2>
          </div>
          <span className="rounded-full bg-[#faf6f0] px-3 py-1 font-mono text-xs font-bold text-[#8f4318]">
            Desliza para comparar ambos métodos
          </span>
        </div>

        <div className="mt-6">
          <input
            type="range"
            min={0}
            max={100}
            value={coldPct}
            onChange={(e) => setColdPct(Number(e.target.value))}
            aria-label="Comparar fermentación directa frente a retardo en frío"
            className="w-full accent-[#b85d28]"
          />
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            <div
              className="rounded-2xl border p-5 transition-opacity"
              style={{
                opacity: coldPct > 75 ? 0.55 : 1,
                borderColor: coldPct <= 50 ? "#b85d28" : "#e5dccf",
                background: coldPct <= 50 ? "#fdf7f2" : "#faf6f0",
              }}
            >
              <p className="font-mono text-xs font-bold uppercase text-[#b85d28]">
                ☀️ Fermentación Directa en el Día (3 – 5 horas)
              </p>
              <ul className="mt-3 space-y-1.5 text-xs text-[#231f1b]">
                <li>• Ideal para panificadoras automáticas o pan con levadura en el mismo día.</li>
                <li>• Perfil de sabor suave, dulce a cereal y menor acidez orgánica.</li>
                <li>• Corteza fina y greñado más delicado al estar la masa templada.</li>
              </ul>
            </div>

            <div
              className="rounded-2xl border p-5 transition-opacity"
              style={{
                opacity: coldPct < 25 ? 0.55 : 1,
                borderColor: coldPct > 50 ? "#4c7c44" : "#e5dccf",
                background: coldPct > 50 ? "#f2f7f0" : "#faf6f0",
              }}
            >
              <p className="font-mono text-xs font-bold uppercase text-[#4c7c44]">
                🌙 Retardo en Nevera a 4 °C (12 – 18 horas)
              </p>
              <ul className="mt-3 space-y-1.5 text-xs text-[#231f1b]">
                <li>• Masa firme recién sacada del frío: permite greñar con máxima precisión.</li>
                <li>• Corteza con ampollas crujientes (blisters) y mayor conservación 3–4 días.</li>
                <li>• Mejor degradación de fitatos y flexibilidad total para hornear al despertar.</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
