"use client";

import { useMemo, useState } from "react";
import AmazonButton from "@/components/AmazonButton";

type CalcTab = "hidratacion" | "proporciones" | "costos" | "ahorro";

export default function BreadCalculatorsSuite() {
  const [tab, setTab] = useState<CalcTab>("hidratacion");

  // 1. Hidratación y Porcentaje de Panadero
  const [flourGrams, setFlourGrams] = useState(500);
  const [waterGrams, setWaterGrams] = useState(350);
  const [starterGrams, setStarterGrams] = useState(100);
  const [starterHydration, setStarterHydration] = useState(100);
  const [saltPct, setSaltPct] = useState(2.0);
  const [loaves, setLoaves] = useState(1);

  const hydrationResult = useMemo(() => {
    const safeFlour = Math.max(100, flourGrams);
    const starterFlour = starterGrams / (1 + starterHydration / 100);
    const starterWater = starterGrams - starterFlour;
    const totalFlour = safeFlour + starterFlour;
    const totalWater = waterGrams + starterWater;
    const realHydration = (totalWater / totalFlour) * 100;
    const saltGrams = (totalFlour * saltPct) / 100;
    const starterPct = (starterGrams / safeFlour) * 100;
    const doughPerLoaf = safeFlour + waterGrams + starterGrams + saltGrams;
    const totalBatch = doughPerLoaf * loaves;

    let style = "Masa firme y fácil de formar (pan de molde, bagels, candeal)";
    if (realHydration >= 65 && realHydration < 73) {
      style = "Hidratación equilibrada ideal para hogaza rústica de masa madre";
    } else if (realHydration >= 73 && realHydration < 80) {
      style = "Hidratación media-alta: requiere pliegues (coil folds) y harina de fuerza";
    } else if (realHydration >= 80) {
      style = "Alta hidratación (chapata, focaccia o pan de cristal): harina W > 280";
    }

    return {
      totalFlour: Math.round(totalFlour),
      totalWater: Math.round(totalWater),
      realHydration: realHydration.toFixed(1),
      saltGrams: saltGrams.toFixed(1),
      starterPct: starterPct.toFixed(1),
      doughPerLoaf: Math.round(doughPerLoaf),
      totalBatch: Math.round(totalBatch),
      style,
    };
  }, [flourGrams, waterGrams, starterGrams, starterHydration, saltPct, loaves]);

  // 2. Escalado por Molde/Banneton y Temperatura Deseada de la Masa (TDM)
  const [targetDoughWeight, setTargetDoughWeight] = useState(900);
  const [targetHydration, setTargetHydration] = useState(72);
  const [targetStarterPct, setTargetStarterPct] = useState(20);
  const [targetTdm, setTargetTdm] = useState(25);
  const [roomTemp, setRoomTemp] = useState(21);
  const [flourTemp, setFlourTemp] = useState(20);
  const [frictionFactor, setFrictionFactor] = useState(3); // 0 manual, 3-6 planetaria

  const scalingResult = useMemo(() => {
    const factorTotal = 1 + targetHydration / 100 + targetStarterPct / 100 + 0.02;
    const flour = targetDoughWeight / factorTotal;
    const water = flour * (targetHydration / 100);
    const starter = flour * (targetStarterPct / 100);
    const salt = flour * 0.02;
    const waterTemp = targetTdm * 3 - (roomTemp + flourTemp + frictionFactor);

    let bannetonSize = "Banneton de 18–20 cm (hogaza mediana 500–650 g)";
    if (targetDoughWeight >= 750 && targetDoughWeight <= 1050) {
      bannetonSize = "Banneton redondo de 22 cm u ovalado de 25 cm (estándar 900 g)";
    } else if (targetDoughWeight > 1050) {
      bannetonSize = "Banneton grande de 25–28 cm o molde Pullman de 30 cm";
    }

    return {
      flour: Math.round(flour),
      water: Math.round(water),
      starter: Math.round(starter),
      salt: salt.toFixed(1),
      waterTemp: Math.max(4, Math.min(48, Math.round(waterTemp))),
      bannetonSize,
    };
  }, [
    targetDoughWeight,
    targetHydration,
    targetStarterPct,
    targetTdm,
    roomTemp,
    flourTemp,
    frictionFactor,
  ]);

  // 3. Costo Real de Producción por Hogaza (Ingredientes + kWh)
  const [currency, setCurrency] = useState<"€" | "$">("€");
  const [flourPriceKg, setFlourPriceKg] = useState(1.65);
  const [kwhPrice, setKwhPrice] = useState(0.22);
  const [extrasCost, setExtrasCost] = useState(0.25); // levadura/sal/semillas
  const [bakeMethod, setBakeMethod] = useState<"horno" | "sobremesa" | "panificadora">("panificadora");
  const [loafFlourKg, setLoafFlourKg] = useState(0.5);

  const costResult = useMemo(() => {
    // Consumo realista: horno convencional precalentado 45m + 40m horneo (~2.3 kWh),
    // sobremesa (~1.1 kWh), panificadora ciclo completo (~0.40 kWh)
    const kwhUsed = bakeMethod === "horno" ? 2.3 : bakeMethod === "sobremesa" ? 1.1 : 0.4;
    const flourCost = flourPriceKg * loafFlourKg;
    const energyCost = kwhUsed * kwhPrice;
    const totalLoafCost = flourCost + energyCost + extrasCost;
    const doughKg = loafFlourKg * 1.72;
    const costPerKg = totalLoafCost / (doughKg * 0.88); // ~12% merma horneado

    return {
      kwhUsed: kwhUsed.toFixed(2),
      flourCost: flourCost.toFixed(2),
      energyCost: energyCost.toFixed(2),
      totalLoafCost: totalLoafCost.toFixed(2),
      costPerKg: costPerKg.toFixed(2),
    };
  }, [flourPriceKg, kwhPrice, extrasCost, bakeMethod, loafFlourKg]);

  // 4. Ahorro Económico Anual y Amortización de Equipo
  const [loavesPerWeek, setLoavesPerWeek] = useState(3);
  const [bakeryLoafPrice, setBakeryLoafPrice] = useState(4.5);
  const [homeLoafCost, setHomeLoafCost] = useState(1.15);
  const [equipmentPrice, setEquipmentPrice] = useState(149);

  const savingsResult = useMemo(() => {
    const diffPerLoaf = Math.max(0.1, bakeryLoafPrice - homeLoafCost);
    const weeklySave = diffPerLoaf * loavesPerWeek;
    const monthlySave = weeklySave * 4.33;
    const yearlySave = weeklySave * 52;
    const paybackWeeks = Math.ceil(equipmentPrice / weeklySave);
    const paybackMonths = (paybackWeeks / 4.33).toFixed(1);

    return {
      weeklySave: weeklySave.toFixed(2),
      monthlySave: monthlySave.toFixed(2),
      yearlySave: yearlySave.toFixed(0),
      paybackWeeks,
      paybackMonths,
    };
  }, [loavesPerWeek, bakeryLoafPrice, homeLoafCost, equipmentPrice]);

  return (
    <section
      id="calculadoras"
      className="bakery-card overflow-hidden border-[#d98a3c]/40 shadow-xl"
    >
      <div className="border-b border-[#e5dccf] bg-[#161412] px-5 py-5 text-white sm:px-7">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#d98a3c]">
              Suite Interactiva de Obrador en Casa
            </span>
            <h2 className="mt-1 font-display text-2xl font-extrabold sm:text-3xl">
              4 Calculadoras de Panadería, Costos y Ahorro
            </h2>
          </div>
          <div className="flex items-center gap-1 rounded-xl border border-white/15 bg-white/5 p-1 font-mono text-xs">
            <button
              type="button"
              onClick={() => setCurrency("€")}
              className={`rounded-lg px-2.5 py-1 font-bold ${
                currency === "€" ? "bg-[#d98a3c] text-[#161412]" : "text-[#d9cfc3]"
              }`}
            >
              EUR (€)
            </button>
            <button
              type="button"
              onClick={() => setCurrency("$")}
              className={`rounded-lg px-2.5 py-1 font-bold ${
                currency === "$" ? "bg-[#d98a3c] text-[#161412]" : "text-[#d9cfc3]"
              }`}
            >
              USD ($)
            </button>
          </div>
        </div>

        <div className="mt-5 grid grid-cols-2 gap-2 sm:grid-cols-4">
          {[
            { id: "hidratacion" as const, icon: "💧", label: "Hidratación Real" },
            { id: "proporciones" as const, icon: "🌡️", label: "Escalado y TDM" },
            { id: "costos" as const, icon: "⚡", label: "Costo por Hogaza" },
            { id: "ahorro" as const, icon: "💰", label: "Ahorro y Amortización" },
          ].map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id)}
              className={`rounded-xl px-3 py-2.5 text-left font-display text-xs font-extrabold transition-all sm:text-sm ${
                tab === t.id
                  ? "bg-[#b85d28] text-white shadow-md"
                  : "border border-white/10 bg-white/5 text-[#e5dccf] hover:bg-white/10"
              }`}
            >
              <span className="mr-1.5">{t.icon}</span>
              {t.label}
            </button>
          ))}
        </div>
      </div>

      <div className="bg-white p-5 sm:p-7">
        {/* TAB 1: HIDRATACION */}
        {tab === "hidratacion" && (
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-7">
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block">
                  <span className="font-mono text-xs font-bold text-[#62584d]">
                    Harina principal (g): <strong className="text-[#161412]">{flourGrams} g</strong>
                  </span>
                  <input
                    type="range"
                    min={200}
                    max={1500}
                    step={25}
                    value={flourGrams}
                    onChange={(e) => setFlourGrams(Number(e.target.value))}
                    className="mt-2 w-full accent-[#b85d28]"
                  />
                </label>
                <label className="block">
                  <span className="font-mono text-xs font-bold text-[#62584d]">
                    Agua añadida (g/ml): <strong className="text-[#161412]">{waterGrams} g</strong>
                  </span>
                  <input
                    type="range"
                    min={100}
                    max={1200}
                    step={10}
                    value={waterGrams}
                    onChange={(e) => setWaterGrams(Number(e.target.value))}
                    className="mt-2 w-full accent-[#b85d28]"
                  />
                </label>
                <label className="block">
                  <span className="font-mono text-xs font-bold text-[#62584d]">
                    Masa madre / prefermento (g):{" "}
                    <strong className="text-[#161412]">{starterGrams} g</strong>
                  </span>
                  <input
                    type="range"
                    min={0}
                    max={400}
                    step={10}
                    value={starterGrams}
                    onChange={(e) => setStarterGrams(Number(e.target.value))}
                    className="mt-2 w-full accent-[#b85d28]"
                  />
                </label>
                <label className="block">
                  <span className="font-mono text-xs font-bold text-[#62584d]">
                    Hidratación de la masa madre:{" "}
                    <strong className="text-[#161412]">{starterHydration}%</strong>
                  </span>
                  <select
                    value={starterHydration}
                    onChange={(e) => setStarterHydration(Number(e.target.value))}
                    className="mt-1.5 w-full rounded-xl border border-[#e5dccf] bg-[#faf6f0] px-3 py-2 text-sm font-semibold"
                  >
                    <option value={100}>100% — Masa madre líquida / Poolish (1:1)</option>
                    <option value={50}>50% — Masa madre sólida / Lievito madre / Biga</option>
                    <option value={65}>65% — Prefermento semisólido</option>
                  </select>
                </label>
                <label className="block">
                  <span className="font-mono text-xs font-bold text-[#62584d]">
                    Porcentaje de sal: <strong className="text-[#161412]">{saltPct}%</strong>
                  </span>
                  <input
                    type="range"
                    min={1.5}
                    max={2.6}
                    step={0.1}
                    value={saltPct}
                    onChange={(e) => setSaltPct(Number(e.target.value))}
                    className="mt-2 w-full accent-[#b85d28]"
                  />
                </label>
                <label className="block">
                  <span className="font-mono text-xs font-bold text-[#62584d]">
                    Número de hogazas: <strong className="text-[#161412]">{loaves}</strong>
                  </span>
                  <input
                    type="number"
                    min={1}
                    max={10}
                    value={loaves}
                    onChange={(e) => setLoaves(Math.max(1, Number(e.target.value) || 1))}
                    className="mt-1.5 w-full rounded-xl border border-[#e5dccf] bg-[#faf6f0] px-3 py-2 text-sm font-bold"
                  />
                </label>
              </div>
            </div>

            <div className="flex flex-col justify-between rounded-2xl border border-[#e5dccf] bg-[#faf6f0] p-5 lg:col-span-5">
              <div>
                <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#b85d28]">
                  Hidratación Real Efectiva
                </p>
                <p className="mt-1 font-display text-5xl font-extrabold text-[#161412]">
                  {hydrationResult.realHydration}%
                </p>
                <p className="mt-2 text-xs leading-relaxed text-[#62584d]">
                  {hydrationResult.style}
                </p>

                <dl className="mt-4 grid grid-cols-2 gap-2.5 font-mono text-xs">
                  <div className="rounded-xl bg-white p-2.5">
                    <dt className="text-[#62584d]">Harina total</dt>
                    <dd className="font-bold text-[#161412]">{hydrationResult.totalFlour} g</dd>
                  </div>
                  <div className="rounded-xl bg-white p-2.5">
                    <dt className="text-[#62584d]">Agua total</dt>
                    <dd className="font-bold text-[#161412]">{hydrationResult.totalWater} g</dd>
                  </div>
                  <div className="rounded-xl bg-white p-2.5">
                    <dt className="text-[#62584d]">Sal exacta</dt>
                    <dd className="font-bold text-[#161412]">{hydrationResult.saltGrams} g</dd>
                  </div>
                  <div className="rounded-xl bg-white p-2.5">
                    <dt className="text-[#62584d]">Peso lote ({loaves}x)</dt>
                    <dd className="font-bold text-[#4c7c44]">{hydrationResult.totalBatch} g</dd>
                  </div>
                </dl>
              </div>
              <div className="mt-4 pt-3">
                <AmazonButton
                  variant="compact"
                  queryES="My Weigh KD-8000 bascula panaderia porcentaje panadero"
                  queryUS="My Weigh KD-8000 digital baker scale"
                  label="Ver báscula My Weigh KD-8000 en Amazon"
                  cluster="utensilios-basculas-y-molinos"
                />
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: PROPORCIONES Y TDM */}
        {tab === "proporciones" && (
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
              <label className="block">
                <span className="font-mono text-xs font-bold text-[#62584d]">
                  Peso final de masa deseado:{" "}
                  <strong className="text-[#161412]">{targetDoughWeight} g</strong>
                </span>
                <input
                  type="range"
                  min={400}
                  max={1600}
                  step={50}
                  value={targetDoughWeight}
                  onChange={(e) => setTargetDoughWeight(Number(e.target.value))}
                  className="mt-2 w-full accent-[#b85d28]"
                />
              </label>
              <label className="block">
                <span className="font-mono text-xs font-bold text-[#62584d]">
                  Hidratación objetivo:{" "}
                  <strong className="text-[#161412]">{targetHydration}%</strong>
                </span>
                <input
                  type="range"
                  min={58}
                  max={85}
                  step={1}
                  value={targetHydration}
                  onChange={(e) => setTargetHydration(Number(e.target.value))}
                  className="mt-2 w-full accent-[#b85d28]"
                />
              </label>
              <label className="block">
                <span className="font-mono text-xs font-bold text-[#62584d]">
                  Inoculación masa madre:{" "}
                  <strong className="text-[#161412]">{targetStarterPct}%</strong>
                </span>
                <input
                  type="range"
                  min={10}
                  max={30}
                  step={1}
                  value={targetStarterPct}
                  onChange={(e) => setTargetStarterPct(Number(e.target.value))}
                  className="mt-2 w-full accent-[#b85d28]"
                />
              </label>
              <label className="block">
                <span className="font-mono text-xs font-bold text-[#62584d]">
                  Temperatura deseada de masa (TDM):{" "}
                  <strong className="text-[#161412]">{targetTdm} °C</strong>
                </span>
                <input
                  type="range"
                  min={22}
                  max={28}
                  step={1}
                  value={targetTdm}
                  onChange={(e) => setTargetTdm(Number(e.target.value))}
                  className="mt-2 w-full accent-[#b85d28]"
                />
              </label>
              <label className="block">
                <span className="font-mono text-xs font-bold text-[#62584d]">
                  Temperatura ambiente cocina ({roomTemp} °C)
                </span>
                <input
                  type="range"
                  min={12}
                  max={34}
                  step={1}
                  value={roomTemp}
                  onChange={(e) => setRoomTemp(Number(e.target.value))}
                  className="mt-2 w-full accent-[#b85d28]"
                />
              </label>
              <label className="block">
                <span className="font-mono text-xs font-bold text-[#62584d]">
                  Temperatura harina ({flourTemp} °C) y fricción
                </span>
                <div className="mt-1.5 flex gap-2">
                  <input
                    type="number"
                    min={10}
                    max={32}
                    value={flourTemp}
                    onChange={(e) => setFlourTemp(Number(e.target.value) || 20)}
                    className="w-20 rounded-xl border border-[#e5dccf] bg-[#faf6f0] px-2.5 py-1.5 text-sm font-bold"
                  />
                  <select
                    value={frictionFactor}
                    onChange={(e) => setFrictionFactor(Number(e.target.value))}
                    className="flex-1 rounded-xl border border-[#e5dccf] bg-[#faf6f0] px-2.5 py-1.5 text-xs font-semibold"
                  >
                    <option value={0}>Amasado a mano (0 °C fricción)</option>
                    <option value={3}>Amasadora lenta / espiral (+3 °C)</option>
                    <option value={6}>Amasadora planetaria rápida (+6 °C)</option>
                  </select>
                </div>
              </label>
            </div>

            <div className="flex flex-col justify-between rounded-2xl border border-[#e5dccf] bg-[#faf6f0] p-5 lg:col-span-5">
              <div>
                <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#b85d28]">
                  Temperatura Exacta del Agua
                </p>
                <p className="mt-1 font-display text-5xl font-extrabold text-[#161412]">
                  {scalingResult.waterTemp} °C
                </p>
                <p className="mt-2 text-xs text-[#62584d]">{scalingResult.bannetonSize}</p>
                <dl className="mt-4 grid grid-cols-2 gap-2.5 font-mono text-xs">
                  <div className="rounded-xl bg-white p-2.5">
                    <dt className="text-[#62584d]">Harina</dt>
                    <dd className="font-bold text-[#161412]">{scalingResult.flour} g</dd>
                  </div>
                  <div className="rounded-xl bg-white p-2.5">
                    <dt className="text-[#62584d]">Agua a {scalingResult.waterTemp} °C</dt>
                    <dd className="font-bold text-[#161412]">{scalingResult.water} g</dd>
                  </div>
                  <div className="rounded-xl bg-white p-2.5">
                    <dt className="text-[#62584d]">Masa madre</dt>
                    <dd className="font-bold text-[#161412]">{scalingResult.starter} g</dd>
                  </div>
                  <div className="rounded-xl bg-white p-2.5">
                    <dt className="text-[#62584d]">Sal (2%)</dt>
                    <dd className="font-bold text-[#161412]">{scalingResult.salt} g</dd>
                  </div>
                </dl>
              </div>
              <div className="mt-4 pt-3">
                <AmazonButton
                  variant="compact"
                  queryES="ThermoPro TP19H termometro digital cocina lectura rapida"
                  queryUS="ThermoPro TP19H digital meat bread thermometer"
                  label="Ver termómetro ThermoPro TP19H en Amazon"
                  cluster="utensilios-basculas-y-molinos"
                />
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: COSTOS POR HOGAZA */}
        {tab === "costos" && (
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
              <label className="block sm:col-span-2">
                <span className="font-mono text-xs font-bold text-[#62584d]">
                  Método de horneado (consumo eléctrico real):
                </span>
                <div className="mt-2 grid grid-cols-3 gap-2">
                  {[
                    { id: "panificadora" as const, t: "Panificadora", sub: "~0.40 kWh" },
                    { id: "sobremesa" as const, t: "Horno Sobremesa", sub: "~1.10 kWh" },
                    { id: "horno" as const, t: "Horno 60 cm", sub: "~2.30 kWh" },
                  ].map((m) => (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => setBakeMethod(m.id)}
                      className={`rounded-xl border p-3 text-left transition-colors ${
                        bakeMethod === m.id
                          ? "border-[#b85d28] bg-[#b85d28]/10 text-[#161412]"
                          : "border-[#e5dccf] bg-[#faf6f0] text-[#62584d]"
                      }`}
                    >
                      <span className="block font-display text-xs font-extrabold">{m.t}</span>
                      <span className="font-mono text-[10px]">{m.sub}</span>
                    </button>
                  ))}
                </div>
              </label>

              <label className="block">
                <span className="font-mono text-xs font-bold text-[#62584d]">
                  Precio harina ({currency}/kg)
                </span>
                <input
                  type="number"
                  step="0.1"
                  min="0.4"
                  value={flourPriceKg}
                  onChange={(e) => setFlourPriceKg(Number(e.target.value) || 0)}
                  className="mt-1.5 w-full rounded-xl border border-[#e5dccf] bg-[#faf6f0] px-3 py-2 text-sm font-bold"
                />
              </label>

              <label className="block">
                <span className="font-mono text-xs font-bold text-[#62584d]">
                  Harina usada por hogaza (kg)
                </span>
                <select
                  value={loafFlourKg}
                  onChange={(e) => setLoafFlourKg(Number(e.target.value))}
                  className="mt-1.5 w-full rounded-xl border border-[#e5dccf] bg-[#faf6f0] px-3 py-2 text-sm font-bold"
                >
                  <option value={0.4}>0.40 kg (pan mediano ~650 g)</option>
                  <option value={0.5}>0.50 kg (hogaza estándar ~800 g)</option>
                  <option value={0.65}>0.65 kg (hogaza familiar ~1 kg)</option>
                </select>
              </label>

              <label className="block">
                <span className="font-mono text-xs font-bold text-[#62584d]">
                  Tarifa eléctrica ({currency}/kWh)
                </span>
                <input
                  type="number"
                  step="0.02"
                  min="0.05"
                  value={kwhPrice}
                  onChange={(e) => setKwhPrice(Number(e.target.value) || 0)}
                  className="mt-1.5 w-full rounded-xl border border-[#e5dccf] bg-[#faf6f0] px-3 py-2 text-sm font-bold"
                />
              </label>

              <label className="block">
                <span className="font-mono text-xs font-bold text-[#62584d]">
                  Extras: sal, levadura, semillas ({currency})
                </span>
                <input
                  type="number"
                  step="0.05"
                  min="0"
                  value={extrasCost}
                  onChange={(e) => setExtrasCost(Number(e.target.value) || 0)}
                  className="mt-1.5 w-full rounded-xl border border-[#e5dccf] bg-[#faf6f0] px-3 py-2 text-sm font-bold"
                />
              </label>
            </div>

            <div className="flex flex-col justify-between rounded-2xl border border-[#e5dccf] bg-[#faf6f0] p-5 lg:col-span-5">
              <div>
                <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#4c7c44]">
                  Costo Total de tu Hogaza Casera
                </p>
                <p className="mt-1 font-display text-5xl font-extrabold text-[#161412]">
                  {currency}
                  {costResult.totalLoafCost}
                </p>
                <p className="mt-1 font-mono text-xs text-[#62584d]">
                  Equivalente a {currency}
                  {costResult.costPerKg} por kilo de pan horneado
                </p>

                <dl className="mt-4 grid grid-cols-2 gap-2.5 font-mono text-xs">
                  <div className="rounded-xl bg-white p-2.5">
                    <dt className="text-[#62584d]">Harina</dt>
                    <dd className="font-bold text-[#161412]">
                      {currency}
                      {costResult.flourCost}
                    </dd>
                  </div>
                  <div className="rounded-xl bg-white p-2.5">
                    <dt className="text-[#62584d]">Luz ({costResult.kwhUsed} kWh)</dt>
                    <dd className="font-bold text-[#b85d28]">
                      {currency}
                      {costResult.energyCost}
                    </dd>
                  </div>
                </dl>
              </div>
              <div className="mt-4 pt-3">
                <AmazonButton
                  variant="compact"
                  queryES="Moulinex Pain Dore OW2101 panificadora"
                  queryUS="Cuisinart Compact Automatic Bread Maker CBK-110"
                  label="Ver panificadoras eficientes en Amazon"
                  cluster="panificadoras-automaticas"
                />
              </div>
            </div>
          </div>
        )}

        {/* TAB 4: AHORRO Y AMORTIZACION */}
        {tab === "ahorro" && (
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
              <label className="block">
                <span className="font-mono text-xs font-bold text-[#62584d]">
                  Hogazas consumidas por semana:{" "}
                  <strong className="text-[#161412]">{loavesPerWeek}</strong>
                </span>
                <input
                  type="range"
                  min={1}
                  max={10}
                  step={1}
                  value={loavesPerWeek}
                  onChange={(e) => setLoavesPerWeek(Number(e.target.value))}
                  className="mt-2 w-full accent-[#4c7c44]"
                />
              </label>
              <label className="block">
                <span className="font-mono text-xs font-bold text-[#62584d]">
                  Precio del pan comprado ({currency}/hogaza)
                </span>
                <input
                  type="number"
                  step="0.25"
                  min="1"
                  value={bakeryLoafPrice}
                  onChange={(e) => setBakeryLoafPrice(Number(e.target.value) || 1)}
                  className="mt-1.5 w-full rounded-xl border border-[#e5dccf] bg-[#faf6f0] px-3 py-2 text-sm font-bold"
                />
              </label>
              <label className="block">
                <span className="font-mono text-xs font-bold text-[#62584d]">
                  Tu costo haciéndolo en casa ({currency}/hogaza)
                </span>
                <input
                  type="number"
                  step="0.1"
                  min="0.3"
                  value={homeLoafCost}
                  onChange={(e) => setHomeLoafCost(Number(e.target.value) || 0.5)}
                  className="mt-1.5 w-full rounded-xl border border-[#e5dccf] bg-[#faf6f0] px-3 py-2 text-sm font-bold"
                />
              </label>
              <label className="block">
                <span className="font-mono text-xs font-bold text-[#62584d]">
                  Inversión en equipo ({currency})
                </span>
                <select
                  value={equipmentPrice}
                  onChange={(e) => setEquipmentPrice(Number(e.target.value))}
                  className="mt-1.5 w-full rounded-xl border border-[#e5dccf] bg-[#faf6f0] px-3 py-2 text-sm font-bold"
                >
                  <option value={65}>Olla Lodge Combo Cooker (~65 {currency})</option>
                  <option value={109}>Panificadora Moulinex Pain Doré (~109 {currency})</option>
                  <option value={149}>Panificadora Cecotec / Tefal (~149 {currency})</option>
                  <option value={249}>Panificadora Panasonic SD-YR2550 (~249 {currency})</option>
                  <option value={299}>Amasadora Bosch MUM5 (~299 {currency})</option>
                  <option value={549}>Amasadora KitchenAid Artisan (~549 {currency})</option>
                </select>
              </label>
            </div>

            <div className="flex flex-col justify-between rounded-2xl border border-[#4c7c44]/30 bg-[#f2f7f0] p-5 lg:col-span-5">
              <div>
                <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#4c7c44]">
                  Ahorro Anual Estimado en Casa
                </p>
                <p className="mt-1 font-display text-5xl font-extrabold text-[#161412]">
                  {currency}
                  {savingsResult.yearlySave}
                  <span className="text-base font-semibold text-[#62584d]"> / año</span>
                </p>
                <dl className="mt-4 grid grid-cols-2 gap-2.5 font-mono text-xs">
                  <div className="rounded-xl bg-white p-2.5">
                    <dt className="text-[#62584d]">Ahorro mensual</dt>
                    <dd className="font-bold text-[#4c7c44]">
                      {currency}
                      {savingsResult.monthlySave}
                    </dd>
                  </div>
                  <div className="rounded-xl bg-white p-2.5">
                    <dt className="text-[#62584d]">Amortización</dt>
                    <dd className="font-bold text-[#b85d28]">
                      {savingsResult.paybackWeeks} semanas ({savingsResult.paybackMonths} meses)
                    </dd>
                  </div>
                </dl>
              </div>
              <div className="mt-4 pt-3">
                <AmazonButton
                  variant="compact"
                  queryES="Panasonic SD-YR2550SXE panificadora automatica"
                  queryUS="Zojirushi Virtuoso Plus breadmaker"
                  label="Comparar equipos en Amazon"
                  cluster="panificadoras-automaticas"
                />
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
