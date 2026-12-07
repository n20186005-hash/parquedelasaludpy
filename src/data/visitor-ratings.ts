const ratings: Partial<Record<string, { score: string; count: string; source: string }>> = {
  "museo-mitologico-ramon-elias": { score: "4.6", count: "469", source: "https://wanderlog.com/place/details/317419" },
  "catedral-de-san-lorenzo": { score: "4.6", count: "3,826", source: "https://wanderlog.com/place/details/317417/cathedral-of-san-lorenzo-city" },
  "museo-conmebol": { score: "4.7", count: "1,263", source: "https://wanderlog.com/place/details/317412" },
  "plaza-uruguaya": { score: "4.2", count: "8,298", source: "https://wanderlog.com/place/details/264408/plaza-uruguaya" },
  "parque-carlos-antonio-lopez": { score: "4.2", count: "3,838", source: "https://wanderlog.com/place/details/264426/parque-carlos-antonio-lopez" },
  "parque-nu-guasu": { score: "4.7", count: "10,581", source: "https://wanderlog.com/es/place/details/1715663/parque-%C3%B1u-guasu" },
  "parque-guasu-metropolitano": { score: "4.5", count: "5,832", source: "https://wanderlog.com/es/place/details/4445449/parque-guasu-metropolitano" },
  "jardin-botanico-y-zoologico": { score: "4.2", count: "7,854", source: "https://wanderlog.com/es/place/details/264412/jard%C3%ADn-bot%C3%A1nico-de-asunci%C3%B3n" },
  "casa-de-la-independencia": { score: "4.6", count: "2,120", source: "https://wanderlog.com/es/list/geoCategory/106008/atracciones" },
  "palacio-de-lopez": { score: "4.6", count: "1,031", source: "https://wanderlog.com/list/geoCategory/161777" },
  "museo-del-barro": { score: "4.7", count: "1,192", source: "https://wanderlog.com/list/geoCategory/106008" },
  "panteon-de-los-heroes": { score: "4.7", count: "3,944", source: "https://wanderlog.com/place/details/264407/national-pantheon-of-heroes" },
};

export function visitorRating(slug: string) {
  const rating = ratings[slug];
  if (!rating) return undefined;

  return {
    label: `${rating.score}(${rating.count}) · Google`,
    source: { label: "Datos de Google mostrados por Wanderlog · consulta del 7 de diciembre de 2026", href: rating.source },
  };
}
