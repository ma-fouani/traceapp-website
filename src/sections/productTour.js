import { MEDIA } from '../data/media.js';

const CATEGORIES = [
  { id: 'all', label: 'All Modules (12)' },
  { id: 'floor', label: 'Floor & Receiving' },
  { id: 'production', label: 'Production & Yield' },
  { id: 'warehouse', label: 'Warehouse & Recall' },
  { id: 'extras', label: 'Smart Extras' },
];

const TOUR_ITEMS = [
  {
    id: 'dashboard',
    cat: 'floor',
    span: 'lg:col-span-7',
    badge: 'Command Center',
    telemetry: 'LIVE TELEMETRY · TODAY OUTPUT',
    title: 'Operations Dashboard',
    subtitle: 'Shift Halal output, active work orders, cold-room utilization & CCP alerts in one view.',
    img: MEDIA.screenshots.dashboard,
    highlights: [
      'Real-time plant shift status & Halal cert badge (HMA / ISNA / HQC)',
      'Live capacity gauges for COLD-01 (2–4°C) and FRZ-01 (-18°C)',
      'Instant Critical Control Point (CCP) deviation alerts',
    ],
  },
  {
    id: 'disassembly',
    cat: 'production',
    span: 'lg:col-span-5',
    badge: 'Carcass Breakdown',
    telemetry: 'YIELD PROTECTION · PRIMAL PLANS',
    title: 'Disassembly Plans',
    subtitle: 'Turn whole carcasses and quarters into tracked primal & retail cuts with exact expected yields.',
    img: MEDIA.screenshots.disassembly,
    highlights: [
      'Expected vs. actual cut percentage per carcass or forequarter',
      'By-product, trim 80/20, bone & suet accounting with zero blind spots',
      'Direct cost allocation across resulting finished SKUs',
    ],
  },
  {
    id: 'production-lots',
    cat: 'production',
    span: 'lg:col-span-4',
    badge: '4-Stage Wizard',
    telemetry: 'ROLLING 2-STEP · LIVE LABOR COST',
    title: 'Production Lots & Work Orders',
    subtitle: '4-stage progressive wizard with rolling 2-step floor tracking, Recipe Versioning, and real-time dynamic labor costing.',
    img: MEDIA.screenshots.productionLots,
    highlights: [
      'Progressive 2-step disclosure stops tired shift operators from logging into the wrong lot',
      'Recipe Versioning updates formulations without corrupting historical Halal batch audits',
      'Live dynamic labor cost calculation & auto-appended final Labeling step per child lot',
    ],
  },
  {
    id: 'warehouse-layout',
    cat: 'warehouse',
    span: 'lg:col-span-4',
    badge: '3D Digital Twin',
    telemetry: 'THREE.JS 3D · COLD-01 · FRZ-01',
    title: '3D Warehouse Digital Twin',
    subtitle: 'Inspect every rack, aisle, and pallet across coolers, freezers & quarantine zones in live 3D from any desk.',
    img: MEDIA.screenshots.warehouseLayout,
    highlights: [
      'Interactive Three.js 3D Warehouse Builder & wide-angle shelf camera view',
      'Live bin occupancy by Lot, Product & Pallet with physical Halal segregation',
      'Instant spatial awareness & temperature-zone compliance per cold room',
    ],
  },
  {
    id: 'traceability-tree',
    cat: 'warehouse',
    span: 'lg:col-span-4',
    badge: 'Genealogy Graph',
    telemetry: 'PARENT-CHILD · LIVE MARGIN',
    title: '1-Click Traceability Tree',
    subtitle: 'Walk multi-level parent-child lot links from abattoir kill date to customer pallets with live Cost & Profit Breakdown.',
    img: MEDIA.screenshots.traceabilityTree,
    highlights: [
      'Both backward (FP -> spice/meat RM -> supplier) & forward trace in under a second',
      'Real-time batch Yield KPIs & Net Profit / Margin breakdown per lot',
      '1-click PDF trace report & Excel audit spreadsheet export',
    ],
  },
  {
    id: 'warehouse-finder',
    cat: 'warehouse',
    span: 'lg:col-span-4',
    badge: '3D Product Finder',
    telemetry: 'FEFO · FIRST EXPIRED, FIRST OUT',
    title: '3D Product & Bin Finder',
    subtitle: 'Locate any pallet in 3D space in seconds and guide pickers strictly by FEFO expiry priority.',
    img: MEDIA.screenshots.warehouseFinder,
    highlights: [
      'Instant search by Lot#, GTIN, Product Code or Pallet ID',
      'Near-expiry countdown alerts before meat loses shelf value',
      'Zero accidental shipping of quarantined or held inventory',
    ],
  },
  {
    id: 'digital-forms',
    cat: 'extras',
    span: 'lg:col-span-4',
    badge: 'Paperless QA',
    telemetry: 'DRAG & DROP · E-SIGNATURES',
    title: 'Digital iForms Builder',
    subtitle: 'Replace clipboards with versioned sanitation, pre-op & Halal inspection forms with signatures.',
    img: MEDIA.screenshots.digitalForms,
    highlights: [
      'Conditional show/hide logic, numeric tolerances & signatures',
      'Attached directly to Work Orders & processing steps',
      'Immutable submission history tied to exact form version',
    ],
  },
  {
    id: 'demand-forecast',
    cat: 'extras',
    span: 'lg:col-span-4',
    badge: 'Smart Insights',
    telemetry: 'STOCK HEALTH · FORECAST',
    title: 'Demand Forecast & Alerts',
    subtitle: 'Spot raw-material shortfalls, over-max coolers, and seasonal Halal demand peaks ahead of time.',
    img: MEDIA.screenshots.demandForecast,
    highlights: [
      'Exception alerts for low stock, over-max & expiring lots',
      '1-click Purchasing Profiles for repeat commodity beef/poultry POs',
      'Supplier-to-Product bi-directional pricing & SKU validation',
    ],
  },
  {
    id: 'traceability-nodes',
    cat: 'warehouse',
    span: 'lg:col-span-6',
    badge: 'Vertical Node View',
    telemetry: 'SUPPLIERS → ALLOCATION → MIX → STEPS',
    title: 'Visual Genealogy Node View',
    subtitle: 'Redesigned vertical flow tracing every supplier, raw lot, spice mix, and completed step with live yield badges.',
    img: MEDIA.screenshots.traceabilityNodes,
    highlights: [
      'Top-to-bottom visual chain from Halal poultry/beef suppliers through every processing step',
      'Instant Consumed / Completed status and step-level yield percentages (100.0%)',
      'Switch cleanly between Card View, List View, and Vertical Node View in one click',
    ],
  },
  {
    id: 'inventory-stock',
    cat: 'warehouse',
    span: 'lg:col-span-6',
    badge: 'Unified Inventory',
    telemetry: 'BY PRODUCT · BY LOT · BY PALLET · CASES',
    title: 'Consolidated Inventory & Lot Audit',
    subtitle: 'One unified stock hub with By Product, By Lot, By Pallet, and Cases views plus direct 3D Product Finder launch.',
    img: MEDIA.screenshots.inventory,
    highlights: [
      'Consolidated lot stock visibility with earliest-expiry FEFO warnings (Fresh / Expiring Soon / Rework)',
      'Built-in Lot Audit Logs tracking every receipt, consumption, transfer, and adjustment',
      'One-click jump into the 3D Product Finder to locate any pallet on the racks',
    ],
  },
  {
    id: 'stock-disposals',
    cat: 'floor',
    span: 'lg:col-span-6',
    badge: 'Shrinkage Control',
    telemetry: 'TWO-COLOR GOVERNANCE · LOSS LEDGER',
    title: 'Stock Disposals & Loss Control',
    subtitle: 'Streamlined two-color disposal tracking that ties damaged or expired stock directly into lot costing.',
    img: MEDIA.screenshots.disposals,
    highlights: [
      'High-contrast, distraction-free table UX for fast floor write-offs and QA approvals',
      'Automatic cost-impact linking into the Traceability Tree Cost & Profit Breakdown',
      'Full audit trail of reason codes, weights, and responsible sign-offs',
    ],
  },
  {
    id: 'sales-orders',
    cat: 'floor',
    span: 'lg:col-span-6',
    badge: 'Dispatch & ASN',
    telemetry: 'FEFO AUTO-ALLOCATION · CUSTOMER PALLET TRACE',
    title: 'Sales Orders & Customer Shipping',
    subtitle: 'Automatically allocate oldest-expiry Halal lots to butcher shops, supermarkets, and distributors.',
    img: MEDIA.screenshots.salesOrders,
    highlights: [
      'Automatic FEFO lot suggestion per customer order line',
      'Bill-to / Ship-to accounts, carrier tracking & delivery proof',
      'Every shipped carton permanently bound to customer recall history',
    ],
  },
];

function renderCard(item, idx) {
  return `
    <article
      data-tour-card
      data-cat="${item.cat}"
      data-tour-index="${idx}"
      tabindex="0"
      role="button"
      aria-label="Inspect ${item.title} screenshot"
      class="tour-card glass-frost group col-span-4 flex cursor-pointer flex-col overflow-hidden rounded-[26px] p-3.5 transition-all duration-500 hover:-translate-y-1 hover:shadow-2xl ${item.span}"
    >
      <div class="relative aspect-[16/10] w-full overflow-hidden rounded-[18px] bg-[#201f1a]">
        <img
          src="${item.img}"
          alt="${item.title} screenshot"
          loading="lazy"
          decoding="async"
          class="h-full w-full object-cover object-left-top transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
        />
        <div class="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#201f1a]/65 via-transparent to-transparent opacity-80 transition-opacity group-hover:opacity-60"></div>

        <div class="glass-frost-dark absolute left-3 top-3 inline-flex items-center gap-2 rounded-full px-3 py-1 text-white">
          <span class="amber-dot relative z-[2]" style="width:6px;height:6px"></span>
          <span class="relative z-[2] font-mono-tech text-[9.5px] uppercase tracking-[0.1em]">${item.telemetry}</span>
        </div>

        <div class="glass-frost absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[11.5px] font-semibold text-[#201f1a] shadow-lg transition-transform duration-300 group-hover:scale-105">
          <i data-lucide="maximize-2" class="h-3.5 w-3.5"></i>
          <span>Inspect UI</span>
        </div>
      </div>

      <div class="flex flex-1 flex-col justify-between px-2 pb-1.5 pt-4">
        <div>
          <span class="mono-pill mono-pill--sage">${item.badge}</span>
          <h3 class="h3-editorial mt-3 text-[#201f1a]">${item.title}</h3>
          <p class="mt-2 text-[14px] leading-relaxed text-[#413f32]/80">${item.subtitle}</p>
        </div>
      </div>
    </article>`;
}

export function renderProductTour() {
  return `
  <section
    id="smart-floor"
    data-chapter="4"
    data-chapter-title="Smart Floor Tour"
    class="relative bg-[#f5f5f5] py-24 text-[#201f1a] lg:py-32"
  >
    <div class="site-grid">
      <header class="tour-reveal col-span-4 grid grid-cols-1 gap-6 md:col-span-12 md:grid-cols-12 md:items-end">
        <div class="md:col-span-3">
          <span class="mono-pill mono-pill--dark">
            <span class="amber-dot" style="width:6px;height:6px"></span>
            Inside TraceApp
          </span>
        </div>

        <div class="md:col-span-6">
          <h2 class="h2-editorial text-[#201f1a]">
            Built for the cold floor, not just the back office.
          </h2>
          <p class="mt-4 max-w-[54ch] text-[16px] leading-relaxed text-[#413f32]/80">
            Click any live screen below to inspect the real TraceApp interface — every table, cold-room map, disassembly plan, and digital form your team uses daily.
          </p>
        </div>

        <div class="md:col-span-3 md:flex md:justify-end">
          <a href="#scale-demo" data-nav-jump="#scale-demo" class="cta-dots text-[#201f1a]">
            <span>Try live scale lab</span>
            <i data-lucide="arrow-right" class="cta-arrow"></i>
          </a>
        </div>
      </header>

      <!-- Category Filter Tabs -->
      <div class="col-span-4 mt-10 flex flex-wrap items-center gap-2 md:col-span-12" role="tablist" aria-label="Filter TraceApp modules">
        ${CATEGORIES.map(
          (cat, i) => `
          <button
            type="button"
            role="tab"
            aria-selected="${i === 0 ? 'true' : 'false'}"
            data-tour-tab="${cat.id}"
            class="tour-tab rounded-full px-4 py-2 font-mono-tech text-[11px] uppercase tracking-[0.1em] transition-all duration-300 ${
              i === 0
                ? 'bg-[#201f1a] text-white shadow-md'
                : 'border border-[#413f32]/15 bg-white text-[#413f32] hover:bg-[#e3e9d5]'
            }"
          >
            ${cat.label}
          </button>`,
        ).join('')}
      </div>

      <!-- Bento Grid of Real Screenshots -->
      <div class="col-span-4 mt-8 grid grid-cols-4 gap-4 md:col-span-12 lg:grid-cols-12 lg:gap-5" id="tour-bento-grid">
        ${TOUR_ITEMS.map(renderCard).join('')}
      </div>
    </div>

    <!-- Grainy Frost Lightbox Modal -->
    <div
      id="tour-lightbox"
      role="dialog"
      aria-modal="true"
      aria-labelledby="tour-lb-title"
      class="glass-frost-dark noise-strong fixed inset-0 z-[80] hidden items-center justify-center p-4 sm:p-8"
      data-lenis-prevent
    >
      <div class="relative z-[2] flex max-h-[92vh] w-full max-w-6xl flex-col overflow-hidden rounded-[30px] border border-white/20 bg-[#201f1a]/95 text-white shadow-2xl">
        <!-- Modal Header -->
        <div class="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 px-6 py-4">
          <div class="flex items-center gap-3">
            <span id="tour-lb-badge" class="mono-pill mono-pill--glass">Module</span>
            <h3 id="tour-lb-title" class="font-serif-display text-2xl text-white"></h3>
          </div>
          <div class="flex items-center gap-2">
            <button type="button" id="tour-lb-prev" aria-label="Previous screen" class="grid h-9 w-9 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20">
              <i data-lucide="chevron-left" class="h-4 w-4"></i>
            </button>
            <button type="button" id="tour-lb-next" aria-label="Next screen" class="grid h-9 w-9 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20">
              <i data-lucide="chevron-right" class="h-4 w-4"></i>
            </button>
            <button type="button" id="tour-lb-close" aria-label="Close screen preview" class="grid h-9 w-9 place-items-center rounded-full bg-white text-[#201f1a] hover:bg-[#ebab66]">
              <i data-lucide="x" class="h-4 w-4"></i>
            </button>
          </div>
        </div>

        <!-- Modal Body -->
        <div class="scroll-thin grid flex-1 gap-6 overflow-y-auto p-6 lg:grid-cols-12">
          <div class="overflow-hidden rounded-2xl border border-white/15 bg-[#141411] lg:col-span-8">
            <img id="tour-lb-img" src="" alt="" class="w-full object-contain" />
          </div>
          <div class="flex flex-col justify-between gap-6 lg:col-span-4">
            <div>
              <div id="tour-lb-telemetry" class="font-mono-tech text-[10.5px] uppercase tracking-[0.12em] text-[#ebab66]"></div>
              <p id="tour-lb-subtitle" class="mt-3 text-[15px] leading-relaxed text-white/85"></p>

              <div class="mt-6 border-t border-white/10 pt-5">
                <div class="font-mono-tech text-[10.5px] uppercase tracking-[0.12em] text-white/55">Smart Operational Advantages</div>
                <ul id="tour-lb-highlights" class="mt-3 space-y-2.5 text-[14px] text-white/90"></ul>
              </div>
            </div>

            <div class="rounded-2xl border border-white/10 bg-white/5 p-4 text-[12.5px] text-white/75">
              <span class="font-mono-tech text-[10px] uppercase tracking-[0.1em] text-[#c7d2ac]">Metronic 8 Dark/Light Floor UI</span>
              <p class="mt-1">Every TraceApp screen ships with responsive Dark Mode for low-light cold rooms and full EN/FR localization.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>`;
}

export function initProductTour(gsap, ScrollTrigger) {
  const section = document.getElementById('smart-floor');
  if (!section) return;

  const tabs = Array.from(section.querySelectorAll('[data-tour-tab]'));
  const cards = Array.from(section.querySelectorAll('[data-tour-card]'));
  const lightbox = document.getElementById('tour-lightbox');
  const lbImg = document.getElementById('tour-lb-img');
  const lbTitle = document.getElementById('tour-lb-title');
  const lbBadge = document.getElementById('tour-lb-badge');
  const lbTelemetry = document.getElementById('tour-lb-telemetry');
  const lbSubtitle = document.getElementById('tour-lb-subtitle');
  const lbHighlights = document.getElementById('tour-lb-highlights');
  const lbClose = document.getElementById('tour-lb-close');
  const lbPrev = document.getElementById('tour-lb-prev');
  const lbNext = document.getElementById('tour-lb-next');

  let currentIndex = 0;

  // Category filtering
  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const filter = tab.getAttribute('data-tour-tab');
      tabs.forEach((t) => {
        const active = t === tab;
        t.setAttribute('aria-selected', active ? 'true' : 'false');
        t.className = `tour-tab rounded-full px-4 py-2 font-mono-tech text-[11px] uppercase tracking-[0.1em] transition-all duration-300 ${
          active
            ? 'bg-[#201f1a] text-white shadow-md'
            : 'border border-[#413f32]/15 bg-white text-[#413f32] hover:bg-[#e3e9d5]'
        }`;
      });

      cards.forEach((card) => {
        const matches = filter === 'all' || card.getAttribute('data-cat') === filter;
        card.style.display = matches ? '' : 'none';
      });

      if (ScrollTrigger) ScrollTrigger.refresh();
    });
  });

  // Lightbox helpers
  const renderLightboxItem = (idx) => {
    currentIndex = (idx + TOUR_ITEMS.length) % TOUR_ITEMS.length;
    const item = TOUR_ITEMS[currentIndex];
    if (!item || !lbImg || !lbTitle) return;
    lbImg.src = item.img;
    lbImg.alt = `${item.title} full UI screenshot`;
    lbTitle.textContent = item.title;
    if (lbBadge) lbBadge.textContent = item.badge;
    if (lbTelemetry) lbTelemetry.textContent = item.telemetry;
    if (lbSubtitle) lbSubtitle.textContent = item.subtitle;
    if (lbHighlights) {
      lbHighlights.innerHTML = item.highlights
        .map(
          (h) => `
          <li class="flex items-start gap-2.5">
            <span class="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#ebab66]"></span>
            <span>${h}</span>
          </li>`,
        )
        .join('');
    }
  };

  const openLightbox = (idx) => {
    if (!lightbox) return;
    renderLightboxItem(idx);
    lightbox.classList.remove('hidden');
    lightbox.classList.add('flex');
    document.body.dataset.modalOpen = 'true';
    window.lenis?.stop?.();
  };

  const closeLightbox = () => {
    if (!lightbox) return;
    lightbox.classList.add('hidden');
    lightbox.classList.remove('flex');
    delete document.body.dataset.modalOpen;
    window.lenis?.start?.();
  };

  cards.forEach((card) => {
    const idx = Number(card.getAttribute('data-tour-index') || 0);
    card.addEventListener('click', () => openLightbox(idx));
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openLightbox(idx);
      }
    });
  });

  lbClose?.addEventListener('click', closeLightbox);
  lbPrev?.addEventListener('click', () => renderLightboxItem(currentIndex - 1));
  lbNext?.addEventListener('click', () => renderLightboxItem(currentIndex + 1));
  lightbox?.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  document.addEventListener('keydown', (e) => {
    if (lightbox?.classList.contains('hidden')) return;
    if (e.key === 'Escape') {
      e.stopPropagation();
      closeLightbox();
    } else if (e.key === 'ArrowRight') {
      renderLightboxItem(currentIndex + 1);
    } else if (e.key === 'ArrowLeft') {
      renderLightboxItem(currentIndex - 1);
    }
  });

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!reduced && gsap && ScrollTrigger) {
    gsap.from(section.querySelectorAll('.tour-reveal > *'), {
      y: 24,
      opacity: 0,
      duration: 0.85,
      stagger: 0.1,
      ease: 'power3.out',
      scrollTrigger: { trigger: section, start: 'top 80%', once: true },
    });
  }
}
