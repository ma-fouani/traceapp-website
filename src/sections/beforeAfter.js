import { MEDIA } from '../data/media.js';

const STOPWATCH_METRICS = [
  {
    label: 'Clicks Per Production Lot',
    before: '25+ clicks across popups',
    after: '1 Guided 4-Stage Wizard',
  },
  {
    label: 'Compliant GS1 Label Print',
    before: '30–60s manual re-typing',
    after: '< 200ms Auto ZPL Print',
  },
  {
    label: 'Halal Audit & Mock Recall',
    before: 'Hours in PDFs & binders',
    after: '0.8s Interactive Tree',
  },
  {
    label: 'New Operator Onboarding',
    before: 'Weeks shadowing veterans',
    after: 'Hours (2-Step Floor UI)',
  },
];

const COMPARE_PAIRS = [
  {
    id: 'production',
    tab: 'Production Lots',
    legacyLabel: 'Legacy Desktop · Nested MDI Popups',
    modernLabel: 'TraceApp · 4-Stage Guided Wizard',
    legacyImg: MEDIA.legacy.productionLot,
    modernImg: MEDIA.screenshots.productionLots,
    legacyAlt: 'Legacy stacked Windows desktop production lot popups',
    modernAlt: 'TraceApp modern Production Lots interface',
    roles: {
      operator: 'Rolling 2-step floor tracking shows only what matters right now — tired end-of-shift operators stop logging weights into the wrong lot.',
      qa: 'Recipe Versioning lets QA refine spice & marination specs without ever corrupting historical Halal batch audits.',
      executive: 'Eliminates empty $0.0000 labor cells — live dynamic labor costing exposes true batch margin while the shift is still running.',
    },
  },
  {
    id: 'scales',
    tab: 'Scale & Printers',
    legacyLabel: 'Legacy Desktop · 18 Cryptic Checkboxes',
    modernLabel: 'TraceApp · Live TCP/COM Scale Hub',
    legacyImg: MEDIA.legacy.scaleSetup,
    modernImg: MEDIA.screenshots.scaleBindings,
    legacyAlt: 'Legacy production line configuration with 18 cryptic checkboxes',
    modernAlt: 'TraceApp Scale and Printer Bindings control panel',
    roles: {
      operator: 'Zero keyboard re-typing: place carton on scale, press SEND, and a crisp GS1-128 label prints in under 200ms.',
      qa: '2000ms debounce filter & locked tare weights stop double-counted boxes and mislabeled catch weights.',
      executive: 'Dedicated 24/7 .NET Windows Service replaces fragile UNC printer shares so IIS recycles never halt the packing line.',
    },
  },
  {
    id: 'traceability',
    tab: 'Traceability & Profit',
    legacyLabel: 'Legacy Output · Static Monochrome PDF',
    modernLabel: 'TraceApp · Live Genealogy & Margin',
    legacyImg: MEDIA.legacy.traceabilityReport,
    modernImg: MEDIA.screenshots.traceabilityTree,
    legacyAlt: 'Legacy static black-and-white lot consumption PDF dump',
    modernAlt: 'TraceApp interactive genealogy tree with live profit breakdown',
    roles: {
      operator: 'Scan any single UCC-128 box barcode to pull the complete lot history without hunting through paper folders.',
      qa: 'One click walks backward to the abattoir kill date & forward to every customer pallet, locking quarantine bins immediately.',
      executive: 'Replaces flat 8pt PDF dumps with instant Yield KPIs (99.1%) and real-time Cost & Profit Breakdown (+32.4% margin).',
    },
  },
  {
    id: 'master',
    tab: 'Master Data & UI',
    legacyLabel: 'Legacy Desktop · 10 Crammed Tabs',
    modernLabel: 'TraceApp · Browser + 3D Warehouse Twin',
    legacyImg: MEDIA.legacy.masterData,
    modernImg: MEDIA.screenshots.dashboard,
    legacyAlt: 'Legacy desktop split grid with 10 cramped tabs',
    modernAlt: 'TraceApp Operations Dashboard in modern browser UI',
    roles: {
      operator: 'Zero-install browser UI with Light & Dark floor modes — runs cleanly on cold-room tablets, desktops, and supervisor stations.',
      qa: 'Built-in allergen declarations, HMA/ISNA/HQC Halal certifications, and FEFO cold-room alerts right at the top of every shift.',
      executive: 'Live shift output, supplier delay alerts, and 3D Warehouse Digital Twin spatial visibility from any desk.',
    },
  },
];

export function renderBeforeAfter() {
  const first = COMPARE_PAIRS[0];

  return `
  <section
    id="before-after"
    data-chapter="5"
    data-chapter-title="Legacy vs. TraceApp"
    class="relative overflow-hidden bg-gradient-to-b from-[#f5f5f5] via-[#eef1e6] to-[#e3e9d5] py-24 text-[#201f1a] lg:py-32"
  >
    <div class="site-grid">
      <!-- 3-zone header -->
      <header class="ba-reveal col-span-4 grid grid-cols-1 gap-6 md:col-span-12 md:grid-cols-12 md:items-end">
        <div class="md:col-span-3">
          <span class="mono-pill mono-pill--dark">
            <span class="amber-dot" style="width:6px;height:6px"></span>
            The Silent Contrast
          </span>
        </div>

        <div class="md:col-span-6">
          <h2 class="h2-editorial text-[#201f1a]">
            Your operation outgrew 2005 desktop popups. Drag to see the leap.
          </h2>
          <p class="mt-4 max-w-[56ch] text-[15.5px] leading-relaxed text-[#413f32]/80">
            Slide the curtain across anonymized legacy screens versus TraceApp — watch cluttered checkboxes, empty labor cells, and flat PDFs collapse into one calm, guided platform.
          </p>
        </div>

        <div class="md:col-span-3 md:flex md:justify-end">
          <a href="#scale-demo" data-nav-jump="#scale-demo" class="cta-dots text-[#201f1a]">
            <span>Test live scale print</span>
            <i data-lucide="arrow-right" class="cta-arrow"></i>
          </a>
        </div>
      </header>

      <!-- Stopwatch Contrast Strip -->
      <div class="ba-reveal col-span-4 mt-10 grid grid-cols-1 gap-3.5 sm:grid-cols-2 md:col-span-12 lg:grid-cols-4">
        ${STOPWATCH_METRICS.map(
          (m) => `
          <div class="card-white flex flex-col justify-between p-5">
            <div class="font-mono-tech text-[10px] uppercase tracking-[0.11em] text-[#7a7970]">${m.label}</div>
            <div class="mt-3 text-[13px] text-[#7a7970] line-through decoration-[#ebab66]/70">${m.before}</div>
            <div class="mt-1 font-serif-display text-[1.45rem] leading-tight text-[#201f1a]">${m.after}</div>
          </div>`,
        ).join('')}
      </div>

      <!-- Pair Switcher Tabs + Quick Curtain Presets -->
      <div class="col-span-4 mt-10 flex flex-wrap items-center justify-between gap-3 md:col-span-12">
        <div class="flex flex-wrap items-center gap-2" role="tablist" aria-label="Compare Legacy vs TraceApp screens">
          ${COMPARE_PAIRS.map(
            (pair, idx) => `
            <button
              type="button"
              role="tab"
              aria-selected="${idx === 0 ? 'true' : 'false'}"
              data-ba-tab="${pair.id}"
              class="ba-tab rounded-full px-4 py-2 font-mono-tech text-[11px] uppercase tracking-[0.1em] transition-all duration-300 ${
                idx === 0
                  ? 'bg-[#201f1a] text-white shadow-md'
                  : 'border border-[#413f32]/15 bg-white text-[#413f32] hover:bg-[#c7d2ac]/40'
              }"
            >
              ${pair.tab}
            </button>`,
          ).join('')}
        </div>

        <div class="flex items-center gap-1.5">
          <button type="button" data-ba-preset="88" class="rounded-full border border-[#413f32]/15 bg-white/80 px-3 py-1.5 font-mono-tech text-[10px] uppercase tracking-[0.09em] text-[#413f32] hover:bg-white">Show Legacy</button>
          <button type="button" data-ba-preset="50" class="rounded-full border border-[#413f32]/15 bg-white/80 px-3 py-1.5 font-mono-tech text-[10px] uppercase tracking-[0.09em] text-[#413f32] hover:bg-white">50 / 50</button>
          <button type="button" data-ba-preset="10" class="rounded-full bg-[#201f1a] px-3 py-1.5 font-mono-tech text-[10px] uppercase tracking-[0.09em] text-white hover:bg-[#413f32]">Reveal TraceApp</button>
        </div>
      </div>

      <!-- Interactive Draggable Curtain Stage -->
      <div class="col-span-4 mt-5 md:col-span-12">
        <div
          id="ba-stage"
          style="--ba-split: 50%;"
          class="relative aspect-[16/10] w-full select-none overflow-hidden rounded-[28px] border border-white/80 bg-[#201f1a] shadow-[0_36px_80px_-38px_rgba(32,31,26,0.55)] lg:aspect-[16/9]"
        >
          <!-- Right / Full-width Modern TraceApp Layer -->
          <img
            id="ba-modern-img"
            src="${first.modernImg}"
            alt="${first.modernAlt}"
            class="pointer-events-none absolute inset-0 h-full w-full object-cover object-left-top"
            draggable="false"
          />

          <!-- Left Clipped Legacy Desktop Layer -->
          <div
            id="ba-legacy-layer"
            class="pointer-events-none absolute inset-0 overflow-hidden bg-[#1e2024]"
            style="clip-path: inset(0 calc(100% - var(--ba-split)) 0 0);"
          >
            <img
              id="ba-legacy-img"
              src="${first.legacyImg}"
              alt="${first.legacyAlt}"
              class="h-full w-full object-contain object-center bg-[#f0f2f5]"
              draggable="false"
            />
          </div>

          <!-- Top-left Legacy badge -->
          <div class="glass-frost-dark pointer-events-none absolute left-4 top-4 z-20 inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-white">
            <span class="h-2 w-2 rounded-full bg-[#a09f98]"></span>
            <span id="ba-legacy-label" class="relative z-[2] font-mono-tech text-[10px] uppercase tracking-[0.1em]">${first.legacyLabel}</span>
          </div>

          <!-- Top-right TraceApp badge -->
          <div class="glass-frost pointer-events-none absolute right-4 top-4 z-20 inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-[#201f1a]">
            <span class="amber-dot relative z-[2]" style="width:7px;height:7px"></span>
            <span id="ba-modern-label" class="relative z-[2] font-mono-tech text-[10px] uppercase tracking-[0.1em]">${first.modernLabel}</span>
          </div>

          <!-- Vertical Divider + Grainy Frost Drag Handle -->
          <div
            id="ba-divider"
            class="pointer-events-none absolute inset-y-0 z-30 w-[2px] -translate-x-1/2 bg-white shadow-[0_0_24px_rgba(32,31,26,0.7)]"
            style="left: var(--ba-split);"
          >
            <div class="glass-frost-dark absolute left-1/2 top-1/2 grid h-12 w-12 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-white/40 text-white shadow-2xl">
              <i data-lucide="move-horizontal" class="relative z-[2] h-5 w-5"></i>
            </div>
          </div>

          <!-- Accessible Full-Stage Range Input for Smooth Mouse / Touch / Keyboard Drag -->
          <label for="ba-range" class="sr-only">Drag to compare Legacy screen with TraceApp</label>
          <input
            id="ba-range"
            type="range"
            min="4"
            max="96"
            value="50"
            aria-label="Comparison split percentage"
            class="absolute inset-0 z-40 h-full w-full cursor-ew-resize opacity-0"
          />
        </div>
      </div>

      <!-- 3-Role Buyer Lens Takeaways (Operator · Warehouse/QA · Executive) -->
      <div class="col-span-4 mt-6 grid grid-cols-1 gap-4 md:col-span-12 md:grid-cols-3">
        <div class="glass-frost rounded-[22px] p-5">
          <span class="mono-pill mono-pill--dark">Floor Operator Relief</span>
          <p id="ba-role-operator" class="mt-3 text-[14px] leading-relaxed text-[#413f32]">${first.roles.operator}</p>
        </div>
        <div class="glass-frost rounded-[22px] p-5">
          <span class="mono-pill mono-pill--sage">Warehouse &amp; QA Lead</span>
          <p id="ba-role-qa" class="mt-3 text-[14px] leading-relaxed text-[#413f32]">${first.roles.qa}</p>
        </div>
        <div class="glass-frost rounded-[22px] p-5">
          <span class="mono-pill mono-pill--light">Executive Margin Control</span>
          <p id="ba-role-executive" class="mt-3 text-[14px] leading-relaxed text-[#413f32]">${first.roles.executive}</p>
        </div>
      </div>
    </div>
  </section>`;
}

export function initBeforeAfter(gsap, ScrollTrigger) {
  const section = document.getElementById('before-after');
  const stage = document.getElementById('ba-stage');
  const range = document.getElementById('ba-range');
  const legacyImg = document.getElementById('ba-legacy-img');
  const modernImg = document.getElementById('ba-modern-img');
  const legacyLabel = document.getElementById('ba-legacy-label');
  const modernLabel = document.getElementById('ba-modern-label');
  const roleOp = document.getElementById('ba-role-operator');
  const roleQa = document.getElementById('ba-role-qa');
  const roleExec = document.getElementById('ba-role-executive');
  if (!section || !stage || !range) return;

  const tabs = Array.from(section.querySelectorAll('[data-ba-tab]'));
  const presetBtns = Array.from(section.querySelectorAll('[data-ba-preset]'));

  const setSplit = (pct) => {
    const clamped = Math.max(4, Math.min(96, Number(pct)));
    stage.style.setProperty('--ba-split', `${clamped}%`);
    range.value = String(Math.round(clamped));
  };

  range.addEventListener('input', () => setSplit(range.value));

  presetBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = Number(btn.getAttribute('data-ba-preset') || 50);
      if (gsap) {
        const state = { val: Number(range.value) };
        gsap.to(state, {
          val: target,
          duration: 0.7,
          ease: 'power3.out',
          onUpdate: () => setSplit(state.val),
        });
      } else {
        setSplit(target);
      }
    });
  });

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const id = tab.getAttribute('data-ba-tab');
      const pair = COMPARE_PAIRS.find((p) => p.id === id);
      if (!pair) return;

      tabs.forEach((t) => {
        const active = t === tab;
        t.setAttribute('aria-selected', active ? 'true' : 'false');
        t.className = `ba-tab rounded-full px-4 py-2 font-mono-tech text-[11px] uppercase tracking-[0.1em] transition-all duration-300 ${
          active
            ? 'bg-[#201f1a] text-white shadow-md'
            : 'border border-[#413f32]/15 bg-white text-[#413f32] hover:bg-[#c7d2ac]/40'
        }`;
      });

      if (legacyImg) {
        legacyImg.src = pair.legacyImg;
        legacyImg.alt = pair.legacyAlt;
      }
      if (modernImg) {
        modernImg.src = pair.modernImg;
        modernImg.alt = pair.modernAlt;
      }
      if (legacyLabel) legacyLabel.textContent = pair.legacyLabel;
      if (modernLabel) modernLabel.textContent = pair.modernLabel;
      if (roleOp) roleOp.textContent = pair.roles.operator;
      if (roleQa) roleQa.textContent = pair.roles.qa;
      if (roleExec) roleExec.textContent = pair.roles.executive;

      setSplit(50);
    });
  });

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!reduced && gsap && ScrollTrigger) {
    gsap.from(section.querySelectorAll('.ba-reveal > *'), {
      y: 26,
      opacity: 0,
      duration: 0.85,
      stagger: 0.08,
      ease: 'power3.out',
      scrollTrigger: { trigger: section, start: 'top 80%', once: true },
    });
  }
}
