import { MEDIA } from '../data/media.js';

const VIEWS = [
  {
    id: 'builder',
    tab: '3D Warehouse Map',
    badge: '3D WAREHOUSE · LAYOUT',
    title: 'Model your facility once in 3D.',
    copy: 'Map every cooler, freezer, rack, and processing zone so your entire facility lives on one screen.',
    img: MEDIA.screenshots.warehouseLayout,
    alt: 'TraceApp 3D Warehouse Map showing chilled cooler, deep freeze vault, and processing hall',
    metrics: [
      { label: 'Temp Zones', value: 'Chilled · Frozen · Quarantine' },
      { label: 'Spatial Grid', value: '36m × 24m Live Twin' },
      { label: 'Floor Zones', value: 'Thaw · Cut · Pack' },
    ],
  },
  {
    id: 'finder',
    tab: '3D Inventory Viewer',
    badge: 'LIVE INVENTORY · 3D VIEWER',
    title: 'Locate any pallet in seconds.',
    copy: 'Search any product, lot, or pallet to highlight its exact aisle, rack, and shelf in seconds.',
    img: MEDIA.screenshots.warehouseFinder,
    alt: 'TraceApp 3D Inventory Viewer highlighting exact pallet location in aisle A01',
    metrics: [
      { label: 'Lookup', value: 'Product · Lot · Pallet' },
      { label: 'Precision', value: 'Zone · Aisle · Bay · Level' },
      { label: 'Picking', value: 'Zero-Waste Smart FEFO' },
    ],
  },
  {
    id: 'genealogy',
    tab: 'Traceability & Profit',
    badge: 'FULL TRACEABILITY · LIVE MARGIN',
    title: 'Full origin alongside true batch margin.',
    copy: 'See raw inputs, workforce cost, waste, and net batch margin in one instant view.',
    img: MEDIA.screenshots.traceabilityTree,
    alt: 'TraceApp full-lot traceability view with live yield, waste, and profit breakdown',
    metrics: [
      { label: 'Trace Speed', value: '0.8s Full Recall Tree' },
      { label: 'Yield KPI', value: '99.1% Actual vs. Std' },
      { label: 'Gross Margin', value: '+32.4% Live Batch' },
    ],
  },
  {
    id: 'nodes',
    tab: 'Full Lot Flow',
    badge: 'SUPPLIER TO CUSTOMER · ALL LEVELS',
    title: 'Every link from supplier to sibling cuts.',
    copy: 'Follow raw materials through mixes, processing steps, sibling products, and shipped customer orders.',
    img: MEDIA.screenshots.traceabilityNodes,
    alt: 'TraceApp full lot flow linking suppliers, mixes, processing steps, sibling cuts, and customers',
    metrics: [
      { label: 'Coverage', value: 'Suppliers · Siblings · Clients' },
      { label: 'Audit Export', value: 'PDF & Excel Ready' },
      { label: 'Quarantine', value: '1-Click Bin Lock' },
    ],
  },
  {
    id: 'recipes',
    tab: 'Recipes & Cuts',
    badge: 'PREDEFINED RECIPES · BRANCHING',
    title: 'Standard cuts, live costing, and mid-run splits.',
    copy: 'Track step-by-step labor and expected yields — or split a production lot mid-run whenever plans change.',
    img: MEDIA.screenshots.disassembly,
    alt: 'TraceApp Recipes and Cuts interface tracking steps, labor, yield, and mid-run lot splits',
    metrics: [
      { label: 'Recipes', value: 'Versioned BOM & Cuts' },
      { label: 'Live Costing', value: 'Step Labor & Waste Tracked' },
      { label: 'Flexibility', value: 'Mid-Run Lot Branching' },
    ],
  },
  {
    id: 'forecast',
    tab: 'Demand Forecast',
    badge: 'PRODUCTION & PURCHASE FORECAST',
    title: 'Upcoming production and purchasing, unified.',
    copy: 'Spot stock shortages early, launch production lots in one click, and generate optimal ingredient POs.',
    img: MEDIA.screenshots.demandForecast,
    alt: 'TraceApp Demand Forecast highlighting product shortages and optimal ingredient purchase orders',
    metrics: [
      { label: 'Shortages', value: '3 Products Flagged' },
      { label: 'Ingredients', value: '5 Auto-Calculated' },
      { label: 'Smart Orders', value: '2 Optimal POs ($9.5K)' },
    ],
  },
];

export function renderWarehouseTwin() {
  const first = VIEWS[0];

  return `
  <section
    id="warehouse-twin"
    data-chapter="6"
    data-chapter-title="3D Twin & Live UI"
    class="overflow-x-clip relative bg-[#0f1b2d] py-24 text-white lg:py-32"
  >
    <!-- Soft architectural blue ambient glows -->
    <div
      class="pointer-events-none absolute -left-24 top-1/4 h-[520px] w-[520px] rounded-full bg-[#0095ff]/14 blur-[130px]"
      aria-hidden="true"
    ></div>
    <div
      class="pointer-events-none absolute -right-24 bottom-0 h-[460px] w-[460px] rounded-full bg-[#3e97ff]/14 blur-[130px]"
      aria-hidden="true"
    ></div>

    <div class="site-grid relative z-10">
      <!-- Concise 3-zone header -->
      <header class="twin-reveal col-span-4 grid grid-cols-1 gap-6 md:col-span-12 md:grid-cols-12 md:items-end">
        <div class="md:col-span-3">
          <span class="mono-pill mono-pill--glass">
            <span class="amber-dot" style="width:6px;height:6px"></span>
            THE WORKSPACE
          </span>
        </div>

        <div class="md:col-span-6">
          <h2 class="h2-editorial font-light text-white">
            Every corner of the plant, in one view.
          </h2>
          <p class="mt-3 max-w-[52ch] text-[15px] leading-relaxed text-white/70">
            Actual product screens — select any workspace to inspect it in full detail.
          </p>
        </div>

        <div class="md:col-span-3 md:flex md:justify-end">
          <span class="font-mono-tech text-[11px] uppercase tracking-[0.11em] text-[#bfdfff]">
            3D Twin · Trace · Recipes · Forecast
          </span>
        </div>
      </header>

      <!-- 6 Crisp Screen Tabs -->
      <div
        class="col-span-4 mt-10 flex flex-wrap items-center gap-2 md:col-span-12"
        role="tablist"
        aria-label="Live TraceApp UI screens"
      >
        ${VIEWS.map(
          (v, idx) => `
          <button
            type="button"
            role="tab"
            aria-selected="${idx === 0 ? 'true' : 'false'}"
            data-twin-tab="${v.id}"
            class="twin-tab rounded-full px-4 py-2.5 font-mono-tech text-[11px] uppercase tracking-[0.1em] transition-all duration-300 hover:-translate-y-0.5 ${
              idx === 0
                ? 'bg-[#0095ff] text-white shadow-[0_12px_28px_-10px_rgba(0,149,255,0.75)]'
                : 'border border-white/15 bg-white/5 text-white/75 hover:bg-white/15 hover:text-white'
            }"
          >
            ${v.tab}
          </button>`,
        ).join('')}
      </div>

      <!-- Main Grainy-Frost Showcase Stage -->
      <div class="glass-frost-dark noise-strong col-span-4 mt-6 grid grid-cols-1 gap-6 rounded-[30px] p-4 sm:p-6 md:col-span-12 lg:grid-cols-12 lg:items-center lg:gap-10">
        <!-- Crisp White App-Window Screenshot Frame (Zero Black Letterbox Bars) -->
        <div class="relative z-[2] lg:col-span-7">
          <button
            type="button"
            id="twin-expand-trigger"
            data-twin-expand
            aria-label="Open screenshot in fullscreen lightbox"
            class="group relative block w-full overflow-hidden rounded-[22px] border border-white/25 bg-white p-2 text-left shadow-2xl transition-transform duration-500 hover:scale-[1.008] focus-visible:ring-2 focus-visible:ring-[#3e97ff] sm:p-3"
          >
            <img
              id="twin-img"
              src="${first.img}"
              alt="${first.alt}"
              class="block aspect-[4/3] w-full rounded-[14px] bg-white object-contain object-center"
              loading="lazy"
            />
            <span
              class="glass-frost-dark bottom-4 right-4 z-10 inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 font-mono-tech text-[10px] uppercase tracking-[0.11em] text-white transition-transform duration-300 group-hover:scale-105"
              style="position:absolute"
            >
              <i data-lucide="maximize-2" class="relative z-[2] h-3.5 w-3.5"></i>
              <span class="relative z-[2]">Fullscreen</span>
            </span>
          </button>
        </div>

        <!-- Roomy Contextual Specs -->
        <div class="relative z-[2] flex flex-col justify-between gap-6 lg:col-span-5">
          <div>
            <span id="twin-badge" class="mono-pill mono-pill--glass text-[10px]">${first.badge}</span>
            <h3 id="twin-title" class="h3-editorial mt-4 font-light text-white">${first.title}</h3>
            <p id="twin-copy" class="mt-3 text-[14.5px] leading-relaxed text-white/75">${first.copy}</p>
          </div>

          <div id="twin-metrics" class="space-y-2.5 border-t border-white/10 pt-5">
            ${first.metrics
              .map(
                (m) => `
              <div class="flex items-center justify-between gap-3 rounded-xl bg-white/[0.06] px-3.5 py-2.5">
                <span class="font-mono-tech text-[10px] uppercase tracking-[0.1em] text-white/60">${m.label}</span>
                <span class="text-right text-[13px] font-medium text-[#bfdfff]">${m.value}</span>
              </div>`,
              )
              .join('')}
          </div>
        </div>
      </div>
    </div>

    <!-- Fullscreen Lightbox Modal -->
    <div
      id="twin-lightbox"
      role="dialog"
      aria-modal="true"
      aria-hidden="true"
      aria-labelledby="twin-lb-title"
      class="inset-0 z-[120] hidden items-center justify-center bg-[#07101f]/88 p-4 backdrop-blur-xl sm:p-8"
      style="position:fixed"
    >
      <div
        class="glass-frost-dark noise-strong relative flex max-h-[94vh] w-full max-w-[1440px] flex-col overflow-hidden rounded-[26px] border border-white/20 p-4 shadow-2xl sm:p-6"
      >
        <!-- Top Modal Bar -->
        <div class="relative z-[2] flex flex-wrap items-center justify-between gap-3 pb-4">
          <div class="flex flex-wrap items-center gap-3">
            <span id="twin-lb-badge" class="mono-pill mono-pill--glass text-[10px]">${first.badge}</span>
            <h4 id="twin-lb-title" class="font-serif-display text-[1.25rem] font-light text-white sm:text-[1.45rem]">
              ${first.title}
            </h4>
          </div>

          <div class="flex items-center gap-2">
            <span id="twin-lb-counter" class="mr-2 font-mono-tech text-[11px] uppercase tracking-[0.12em] text-[#bfdfff]">01 / 06</span>
            <button
              type="button"
              id="twin-lb-prev"
              aria-label="Previous screen"
              class="grid h-9 w-9 place-items-center rounded-full border border-white/20 bg-white/10 text-white transition-colors hover:bg-white/20"
            >
              <i data-lucide="chevron-left" class="h-4 w-4"></i>
            </button>
            <button
              type="button"
              id="twin-lb-next"
              aria-label="Next screen"
              class="grid h-9 w-9 place-items-center rounded-full border border-white/20 bg-white/10 text-white transition-colors hover:bg-white/20"
            >
              <i data-lucide="chevron-right" class="h-4 w-4"></i>
            </button>
            <button
              type="button"
              id="twin-lb-close"
              aria-label="Close fullscreen preview"
              class="ml-1 grid h-9 w-9 place-items-center rounded-full bg-white text-[#0f1b2d] transition-transform hover:scale-105"
            >
              <i data-lucide="x" class="h-4 w-4"></i>
            </button>
          </div>
        </div>

        <!-- Full-Resolution Uncropped Screenshot -->
        <div class="relative z-[2] flex min-h-0 flex-1 items-center justify-center overflow-hidden rounded-[18px] border border-white/10 bg-white/95 p-2">
          <img
            id="twin-lb-img"
            src="${first.img}"
            alt="${first.alt}"
            class="max-h-[78vh] w-full rounded-[12px] object-contain"
          />
        </div>
      </div>
    </div>
  </section>`;
}

export function initWarehouseTwin(gsap, ScrollTrigger) {
  const section = document.getElementById('warehouse-twin');
  if (!section) return;

  const tabs = Array.from(section.querySelectorAll('[data-twin-tab]'));
  const imgEl = document.getElementById('twin-img');
  const badgeEl = document.getElementById('twin-badge');
  const titleEl = document.getElementById('twin-title');
  const copyEl = document.getElementById('twin-copy');
  const metricsEl = document.getElementById('twin-metrics');

  const expandBtn = document.getElementById('twin-expand-trigger');
  const lightbox = document.getElementById('twin-lightbox');
  const lbImg = document.getElementById('twin-lb-img');
  const lbBadge = document.getElementById('twin-lb-badge');
  const lbTitle = document.getElementById('twin-lb-title');
  const lbCounter = document.getElementById('twin-lb-counter');
  const lbPrev = document.getElementById('twin-lb-prev');
  const lbNext = document.getElementById('twin-lb-next');
  const lbClose = document.getElementById('twin-lb-close');

  let activeIndex = 0;
  let isLightboxOpen = false;

  function syncLightbox() {
    const view = VIEWS[activeIndex];
    if (!view) return;
    if (lbImg) {
      lbImg.src = view.img;
      lbImg.alt = view.alt;
    }
    if (lbBadge) lbBadge.textContent = view.badge;
    if (lbTitle) lbTitle.textContent = view.title;
    if (lbCounter) lbCounter.textContent = `${String(activeIndex + 1).padStart(2, '0')} / ${String(VIEWS.length).padStart(2, '0')}`;
  }

  function selectView(index) {
    const nextIdx = (index + VIEWS.length) % VIEWS.length;
    const view = VIEWS[nextIdx];
    if (!view) return;
    activeIndex = nextIdx;

    tabs.forEach((t, idx) => {
      const active = idx === activeIndex;
      t.setAttribute('aria-selected', active ? 'true' : 'false');
      t.className = `twin-tab rounded-full px-4 py-2.5 font-mono-tech text-[11px] uppercase tracking-[0.1em] transition-all duration-300 hover:-translate-y-0.5 ${
        active
          ? 'bg-[#0095ff] text-white shadow-[0_12px_28px_-10px_rgba(0,149,255,0.75)]'
          : 'border border-white/15 bg-white/5 text-white/75 hover:bg-white/15 hover:text-white'
      }`;
    });

    if (imgEl) {
      imgEl.src = view.img;
      imgEl.alt = view.alt;
      if (gsap) {
        gsap.fromTo(imgEl, { opacity: 0.45, scale: 1.012 }, { opacity: 1, scale: 1, duration: 0.4, ease: 'power2.out' });
      }
    }
    if (badgeEl) badgeEl.textContent = view.badge;
    if (titleEl) titleEl.textContent = view.title;
    if (copyEl) copyEl.textContent = view.copy;
    if (metricsEl) {
      metricsEl.innerHTML = view.metrics
        .map(
          (m) => `
          <div class="flex items-center justify-between gap-3 rounded-xl bg-white/[0.06] px-3.5 py-2.5">
            <span class="font-mono-tech text-[10px] uppercase tracking-[0.1em] text-white/60">${m.label}</span>
            <span class="text-right text-[13px] font-medium text-[#bfdfff]">${m.value}</span>
          </div>`,
        )
        .join('');
    }

    if (isLightboxOpen) syncLightbox();
  }

  function openLightbox() {
    if (!lightbox) return;
    syncLightbox();
    isLightboxOpen = true;
    lightbox.classList.remove('hidden');
    lightbox.classList.add('flex');
    lightbox.setAttribute('aria-hidden', 'false');
    document.documentElement.style.overflow = 'hidden';
    if (gsap) {
      gsap.fromTo(lightbox, { opacity: 0 }, { opacity: 1, duration: 0.25, ease: 'power2.out' });
    }
    if (lbClose) lbClose.focus();
  }

  function closeLightbox() {
    if (!lightbox || !isLightboxOpen) return;
    isLightboxOpen = false;
    lightbox.classList.add('hidden');
    lightbox.classList.remove('flex');
    lightbox.setAttribute('aria-hidden', 'true');
    document.documentElement.style.overflow = '';
    if (expandBtn) expandBtn.focus();
  }

  tabs.forEach((tab, idx) => {
    tab.addEventListener('click', () => selectView(idx));
  });

  if (expandBtn) expandBtn.addEventListener('click', openLightbox);
  if (lbClose) lbClose.addEventListener('click', closeLightbox);
  if (lbPrev) lbPrev.addEventListener('click', () => selectView(activeIndex - 1));
  if (lbNext) lbNext.addEventListener('click', () => selectView(activeIndex + 1));

  if (lightbox) {
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLightbox();
    });
  }

  window.addEventListener('keydown', (e) => {
    if (!isLightboxOpen) return;
    if (e.key === 'Escape') {
      e.preventDefault();
      e.stopPropagation();
      closeLightbox();
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      e.stopPropagation();
      selectView(activeIndex + 1);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      e.stopPropagation();
      selectView(activeIndex - 1);
    }
  });

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!reduced && gsap && ScrollTrigger) {
    gsap.from(section.querySelectorAll('.twin-reveal > *'), {
      y: 24,
      opacity: 0,
      duration: 0.85,
      stagger: 0.08,
      ease: 'power3.out',
      scrollTrigger: { trigger: section, start: 'top 80%', once: true },
    });
  }
}
