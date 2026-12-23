export const SITE_DOMAIN = "MiPanEnCasa.com";
export const SITE_NAME = "MiPanEnCasa";
export const SITE_URL = "https://mipanencasa.com";
export const SITE_TAGLINE =
  "Guía de Pan Casero, Masa Madre, Calculadoras Panaderas y Equipamiento en Amazon";
export const LAUNCH_DATE_ISO = "2026-12-22";
export const ADSENSE_CLIENT = "ca-pub-1070738569472471";

export const LEGAL_OWNER = {
  name: "CARLOS EDEN LINGAN BORJA",
  address: "Lima, Peru",
  email: "info@charlielingan.com",
};

export interface ClusterConfig {
  id: string;
  name: string;
  shortName: string;
  badge: string;
  icon: string;
  description: string;
  intro: string;
  seoTitle: string;
  seoDescription: string;
}

export const CLUSTERS: ClusterConfig[] = [
  {
    id: "panificadoras-automaticas",
    name: "Panificadoras Automáticas y Pan Diario en Casa",
    shortName: "Panificadoras Automáticas",
    badge: "Panasonic · Moulinex · Cecotec · Tefal",
    icon: "🍞",
    description:
      "Análisis reales de panificadoras automáticas en Amazon (Panasonic, Moulinex, Cecotec, Tefal, Zojirushi, Unold), guías sin gluten, programación nocturna y ahorro eléctrico.",
    intro:
      "Las panificadoras automáticas permiten despertar cada mañana con pan recién horneado controlando harinas, sal y tiempo de fermentación a una fracción del gasto eléctrico de un horno convencional. En este hub analizamos modelos reales como Panasonic SD-YR2550SXE, Moulinex Pain Doré OW2101, Cecotec Bread&Co 1500, Tefal Pain & Délices y Zojirushi Virtuoso Plus junto con guías prácticas para clavar cada ciclo.",
    seoTitle: "Panificadoras Automáticas: Comparativas y Guías | MiPanEnCasa.com",
    seoDescription:
      "Comparativas y análisis técnicos de panificadoras automáticas Panasonic, Moulinex, Cecotec, Tefal y Zojirushi en Amazon, además de recetas y solución de fallos.",
  },
  {
    id: "amasadoras-y-amasado",
    name: "Amasadoras para Pan, Desarrollo del Gluten y Masas Enriquecidas",
    shortName: "Amasadoras y Amasado",
    badge: "KitchenAid · Ankarsrum · Bosch MUM · Kenwood",
    icon: "🥣",
    description:
      "Comparativas de amasadoras planetarias y de bol giratorio para masas pesadas de pan, autólisis, amasado francés, pliegues y recetas de brioche o shokupan.",
    intro:
      "Amasar masas de pan de baja o alta hidratación exige par motor sostenido, buena transmisión y control térmico para no recalentar ni rasgar la red de gluten. Evaluamos en profundidad KitchenAid Artisan y Heavy Duty, Ankarsrum AKM 6230, Bosch MUM5, Kenwood Titanium Chef Baker y Cecotec Twist&Fusion junto a técnicas manuales y mecánicas de obrador.",
    seoTitle: "Amasadoras para Pan Casero y Técnicas de Amasado | MiPanEnCasa.com",
    seoDescription:
      "Análisis de amasadoras KitchenAid, Ankarsrum, Bosch MUM, Kenwood y Cecotec en Amazon, más guías de autólisis, pliegues, membrana y masas enriquecidas.",
  },
  {
    id: "hornos-ollas-y-coccion",
    name: "Hornos de Sobremesa, Ollas de Hierro Fundido y Cocción con Vapor",
    shortName: "Hornos, Ollas y Cocción",
    badge: "Lodge · Challenger · Emile Henry · Baking Steel",
    icon: "🔥",
    description:
      "Guías y rankings de ollas de hierro fundido (Dutch Oven), campanas cerámicas, hornos eléctricos de sobremesa, piedras de cordierita, aceros de hornear y vapor.",
    intro:
      "El golpe de calor inicial y el vapor durante los primeros veinte minutos determinan la explosión de horno (oven spring), la oreja y el crujido de la corteza. Comparamos Lodge Combo Cooker, Challenger Bread Pan, Le Creuset, Staub, Emile Henry Bread Cloche, Baking Steel y hornos de sobremesa Breville, Moulinex y Cecotec junto a protocolos probados de vapor y cocción.",
    seoTitle: "Hornos, Ollas de Hierro Fundido y Piedras para Pan | MiPanEnCasa.com",
    seoDescription:
      "Descubre las mejores ollas de hierro fundido, campanas cerámicas, piedras de cordierita, aceros de hornear y hornos de sobremesa para pan casero en Amazon.",
  },
  {
    id: "masa-madre-fermentacion-y-moldes",
    name: "Masa Madre, Bannetons, Fermentación Controlada y Moldes",
    shortName: "Masa Madre y Moldes",
    badge: "Brod & Taylor · USA Pan · De Buyer · Bannetons",
    icon: "🌾",
    description:
      "Todo sobre el cultivo de masa madre natural, fermentación en bloque, retardo nocturno en frío, cámaras fermentadoras, bannetons de ratán o pulpa y moldes Pullman.",
    intro:
      "Dominar la fermentación separa un pan plano o gomoso de una hogaza aromática, digestiva y con alveolado equilibrado. Reunimos nuestras guías paso a paso de masa madre y diagnóstico de fermentación junto a comparativas reales de fermentadoras Brod & Taylor, cubetas graduadas Cambro, bannetons de ratán y pulpa de madera y moldes USA Pan, De Buyer y Lékué.",
    seoTitle: "Masa Madre, Bannetons y Moldes para Pan Casero | MiPanEnCasa.com",
    seoDescription:
      "Guías completas de masa madre y fermentación junto a comparativas de bannetons, fermentadoras Brod & Taylor y moldes Pullman USA Pan y De Buyer en Amazon.",
  },
  {
    id: "utensilios-basculas-y-molinos",
    name: "Básculas de Precisión, Molinos de Grano, Greñado y Corte",
    shortName: "Básculas, Molinos y Corte",
    badge: "My Weigh · Mockmill · Victorinox · Arcos · Ritter",
    icon: "⚖️",
    description:
      "Rankings de básculas digitales para porcentaje de panadero, molinos de piedra domésticos, termómetros sonda, cuchillas lame, cuchillos paneros, cortadoras y paneras.",
    intro:
      "La panadería casera repetible se apoya en pesar cada ingrediente al gramo, medir la temperatura interna de la miga y contar con un filo limpio que respete la corteza. Comparamos My Weigh KD-8000, OXO Good Grips, Tanita, molinos Mockmill y KoMo Fidibus, termómetros ThermoPro, cuchillos paneros Victorinox y Arcos, cortadoras Ritter y paneras Brabantia.",
    seoTitle: "Básculas, Molinos de Cereal y Utensilios de Panadería | MiPanEnCasa.com",
    seoDescription:
      "Comparativas de básculas digitales de panadero, molinos de grano Mockmill y KoMo, termómetros, lames, cuchillos paneros y paneras en Amazon.",
  },
  {
    id: "harinas-levaduras-e-ingredientes",
    name: "Harinas de Fuerza, Cereales Especiales, Sin Gluten y Levaduras",
    shortName: "Harinas e Ingredientes",
    badge: "Caputo · King Arthur · Saf-Instant · Psyllium",
    icon: "🌿",
    description:
      "Análisis de harinas panificables y de gran fuerza en Amazon, equivalencias entre países (W, 000, 00, T65), levaduras secas profesionales, psyllium sin gluten y recetas.",
    intro:
      "Conocer la fuerza W, la proteína, la extracción y la capacidad de absorción de cada harina evita masas desparramadas o migas densas. Analizamos harinas reales disponibles en Amazon como Caputo Manitoba Oro, Caputo Cuoco, King Arthur Bread Flour, levadura Saf-Instant y psyllium para pan sin gluten, junto a equivalencias España-Latam y fórmulas por cereal.",
    seoTitle: "Harinas de Fuerza, Levaduras y Pan Sin Gluten | MiPanEnCasa.com",
    seoDescription:
      "Guías técnicas de fuerza W, equivalencias de harinas, centeno, espelta y pan sin gluten con comparativas de Caputo, King Arthur, Saf-Instant y psyllium en Amazon.",
  },
];

export function getClusterById(id: string): ClusterConfig | undefined {
  return CLUSTERS.find((c) => c.id === id);
}
