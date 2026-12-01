// Verified local media manifest for the TraceApp Halal showcase website.
// Note: Pixabay search endpoints returned a Cloudflare challenge (HTTP 403), so
// bespoke Halal-compliant editorial photography was generated locally under
// public/media/. You can also drop an optional looping MP4 into
// public/media/hero-bg.mp4 and set heroVideo: './media/hero-bg.mp4'.

export const MEDIA = {
  heroVideo: null,
  heroPoster: './media/hero-poster.jpg',
  heroPosterActive: './media/hero-poster-active.jpg',
  halalAuthorityImg: './media/authority-halal.jpg',
  cardColdChain: './media/card-coldchain.jpg',
  cardProcessing: './media/card-processing.jpg',
  cardPackaging: './media/card-packaging.jpg',
  screenshots: {
    logo: './assets/logo-icon.svg',
    dashboard: './assets/screenshots/dashboard-overview.png',
    receiving: './assets/screenshots/receiving-list.png',
    disassembly: './assets/screenshots/disassembly-plans.png',
    productionLots: './assets/screenshots/production-lots.png',
    productionStandards: './assets/screenshots/production-standards.png',
    warehouseLayout: './assets/screenshots/warehouses-layout.png',
    warehouseFinder: './assets/screenshots/warehouse-finder.png',
    traceabilityTree: './assets/screenshots/traceability-tree.png',
    traceabilityList: './assets/screenshots/traceability-tree-list.png',
    traceabilityNodes: './assets/screenshots/traceability-tree-nodes.png',
    recalls: './assets/screenshots/customer-recalls.png',
    inventory: './assets/screenshots/inventory-stock.png',
    disposals: './assets/screenshots/stock-disposals.png',
    scaleBindings: './assets/screenshots/settings-scale-bindings.png',
    digitalForms: './assets/screenshots/apps-digital-forms.png',
    demandForecast: './assets/screenshots/demand-forecast.png',
    salesOrders: './assets/screenshots/sales-orders.png',
  },
  legacy: {
    productionLot: './assets/legacy/legacy-production-lot.jpg',
    scaleSetup: './assets/legacy/legacy-scale-setup.jpg',
    traceabilityReport: './assets/legacy/legacy-traceability-report.jpg',
    masterData: './assets/legacy/legacy-master-data.jpg',
  },
};
