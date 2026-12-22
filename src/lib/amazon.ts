export const AMAZON_TAG_US = "charlielingan-20";
export const AMAZON_TAG_ES = "charlielingan-21";

export type AmazonStoreRegion = "ES" | "US";

export const AMAZON_REGION_STORAGE_KEY = "mpec_amazon_region";
export const AMAZON_REGION_EVENT = "mpec:amazon-region-change";

export interface AmazonLinkTarget {
  queryES: string;
  queryUS: string;
  asinES?: string;
  asinUS?: string;
}

export interface FeaturedAmazonProduct extends AmazonLinkTarget {
  id: string;
  badge: string;
  title: string;
  subtitle: string;
  features: string[];
  ctaLabel: string;
}

/**
 * Generates an official Amazon Affiliate link with geolocation store support:
 * - Spain / Europe (ES): amazon.es with tag=charlielingan-21
 * - USA & Latin America (US): amazon.com with tag=charlielingan-20
 */
export function buildAmazonUrl(
  target: AmazonLinkTarget,
  region: AmazonStoreRegion
): string {
  if (region === "ES") {
    if (target.asinES) {
      return `https://www.amazon.es/dp/${target.asinES}?tag=${AMAZON_TAG_ES}`;
    }
    const q = encodeURIComponent(target.queryES);
    return `https://www.amazon.es/s?k=${q}&tag=${AMAZON_TAG_ES}`;
  }

  if (target.asinUS) {
    return `https://www.amazon.com/dp/${target.asinUS}?tag=${AMAZON_TAG_US}`;
  }
  const q = encodeURIComponent(target.queryUS);
  return `https://www.amazon.com/s?k=${q}&tag=${AMAZON_TAG_US}`;
}

export function detectUserAmazonRegion(): AmazonStoreRegion {
  if (typeof window === "undefined") {
    return "ES";
  }
  try {
    const saved = localStorage.getItem(AMAZON_REGION_STORAGE_KEY);
    if (saved === "ES" || saved === "US") return saved;

    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
    const lang = (navigator.language || "").toLowerCase();

    if (
      tz === "Europe/Madrid" ||
      tz === "Atlantic/Canary" ||
      tz === "Europe/Ceuta" ||
      lang === "es-es" ||
      tz.startsWith("Europe/")
    ) {
      return "ES";
    }
    return "US";
  } catch {
    return "ES";
  }
}

export function setUserAmazonRegion(region: AmazonStoreRegion): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(AMAZON_REGION_STORAGE_KEY, region);
    window.dispatchEvent(new CustomEvent(AMAZON_REGION_EVENT, { detail: { region } }));
  } catch {
    // ignore storage errors
  }
}

/**
 * Curated real Amazon flagship products for each of the 6 clusters
 * (ensuring every hub, calculator, legal page, and article displays at least one relevant Amazon card).
 */
export const FEATURED_AMAZON_CATALOG: Record<string, FeaturedAmazonProduct> = {
  "panificadoras-automaticas": {
    id: "panasonic-sd-yr2550sxe",
    badge: "🏆 Referente Gama Alta en Amazon",
    title: "Panasonic SD-YR2550SXE — Panificadora con Doble Dispensador",
    subtitle:
      "31 programas automáticos (masa madre, centeno y sin gluten), doble sensor térmico y dispensadores independientes para levadura y semillas.",
    features: [
      "Dispensador automático de levadura y compartimento de frutos secos/semillas",
      "Sensores duales de temperatura ambiente e interior para levado constante todo el año",
      "4 programas específicos sin gluten y ciclo dedicado para cultivo de masa madre",
    ],
    queryES: "Panasonic SD-YR2550SXE panificadora",
    queryUS: "Panasonic bread maker yeast dispenser",
    ctaLabel: "Ver precio en Amazon",
  },
  "amasadoras-y-amasado": {
    id: "bosch-mum5-creationline",
    badge: "⭐ Mejor Equilibrio Calidad-Precio",
    title: "Bosch MUM5 CreationLine (1000 W) — Amasadora Planetaria 3D",
    subtitle:
      "Motor de 1000 W con movimiento planetario 3D, bol de acero inoxidable de 3,9 L y gancho específico para masas densas de pan casero.",
    features: [
      "Movimiento planetario 3D que recoge la masa del fondo y paredes sin zonas muertas",
      "7 velocidades + función pulse para controlar la fricción térmica del gluten",
      "Capacidad real para amasar hasta 1 kg de harina más agua y masa madre",
    ],
    queryES: "Bosch MUM5 CreationLine amasadora 1000W",
    queryUS: "Bosch MUM5 stand mixer bread dough",
    ctaLabel: "Ver ofertas en Amazon",
  },
  "hornos-ollas-y-coccion": {
    id: "lodge-combo-cooker-lcc3",
    badge: "🔥 Favorita para Masa Madre",
    title: "Lodge Combo Cooker LCC3 (3,2 Qt) — Olla de Hierro Fundido 2 en 1",
    subtitle:
      "Su diseño invertido permite cargar la hogaza sobre la base plana sin quemarse y atrapar el vapor bajo la cúpula de hierro fundido.",
    features: [
      "Hierro fundido pre-curado apto hasta 260 °C para máximo golpe de horno (oven spring)",
      "Base sartén poco profunda que evita quemaduras al bajar la masa greñada",
      "Tapa honda con cierre firme que genera vapor natural los primeros 20 minutos",
    ],
    queryES: "Lodge Combo Cooker LCC3 hierro fundido pan",
    queryUS: "Lodge Combo Cooker LCC3 cast iron bread",
    ctaLabel: "Ver disponibilidad en Amazon",
  },
  "masa-madre-fermentacion-y-moldes": {
    id: "usa-pan-pullman-loaf",
    badge: "🥖 Precisión de Obrador",
    title: "USA Pan Molde Pullman con Tapa Deslizante — Acero Aluminizado",
    subtitle:
      "Acero aluminizado de calibre comercial con paredes corrugadas y antiadherente Americoat libre de PTFE/PFOA para pan de molde perfecto.",
    features: [
      "Tapa deslizante para hornear pan cuadrado estilo Shokupan o retirar para cúpula clásica",
      "Superficie acanalada que mejora la circulación del aire y facilita el desmolde limpio",
      "Calibre grueso que distribuye el calor uniformemente sin deformarse a altas temperaturas",
    ],
    queryES: "USA Pan molde Pullman con tapa pan de molde",
    queryUS: "USA Pan Pullman loaf pan with cover",
    ctaLabel: "Ver modelos en Amazon",
  },
  "utensilios-basculas-y-molinos": {
    id: "my-weigh-kd8000",
    badge: "⚖️ Báscula #1 para Panaderos",
    title: "My Weigh KD-8000 — Báscula Digital con Porcentaje de Panadero",
    subtitle:
      "Capacidad de hasta 8 kg con resolución de 1 gramo, función nativa Baker's Percentage y cubierta protectora lavable contra la harina.",
    features: [
      "Calcula porcentajes de panadero directamente sobre el peso de la harina sin calculadora",
      "Plataforma amplia de acero inoxidable con protector abatible para pantalla y botones",
      "Respuesta instantánea y apagado automático desactivable durante largos amasados",
    ],
    queryES: "My Weigh KD-8000 bascula panaderia",
    queryUS: "My Weigh KD-8000 baker scale",
    ctaLabel: "Ver precio en Amazon",
  },
  "harinas-levaduras-e-ingredientes": {
    id: "caputo-manitoba-oro",
    badge: "🌾 Fuerza W 360–380",
    title: "Harina Caputo Manitoba Oro — Gran Fuerza para Largas Fermentaciones",
    subtitle:
      "Trigo tierno de alta proteína y elasticidad diseñado para fermentaciones de 24 a 72 horas, brioche, panettone y masa madre de alta hidratación.",
    features: [
      "Fuerza panadera W 360–380 con proteína en torno al 14% para soportar mantequilla o alta agua",
      "Ideal pura para masas enriquecidas o mezclada al 20%–40% para reforzar harinas comunes",
      "Molienda fina italiana constante en formatos de 1 kg y sacos ahorro en Amazon",
    ],
    queryES: "Harina Caputo Manitoba Oro panaderia",
    queryUS: "Caputo Manitoba Oro flour bread",
    ctaLabel: "Ver formatos en Amazon",
  },
};
