import { MEDIA } from '../data/media.js';

const STOPWATCH_METRICS = [
  {
    label: 'Lot Traceability',
    before: 'Hours in static PDFs',
    after: 'All Levels + Siblings Live',
  },
  {
    label: 'Production Tracking',
    before: 'Empty $0.0000 labor cells',
    after: 'Live Recipes, Labor & Yield',
  },
  {
    label: 'Mid-Run Changes',
    before: 'Cancel & re-enter lots',
    after: 'Instant Lot Branching',
  },
  {
    label: 'Stock & Purchasing',
    before: 'Blind picking & guesswork',
    after: 'Smart FEFO + Auto Forecast',
  },
];

const COMPARE_PAIRS = [
  {
    id: 'production',
    tab: 'Production & Branching',
    legacyLabel: 'Legacy Desktop · Nested Popups & $0.0000 Labor',
    modernLabel: 'TraceApp · Guided Lots, Recipes & Branching',
    legacyImg: MEDIA.legacy.productionLot,
    modernImg: MEDIA.screenshots.productionLots,
    legacyAlt: 'Legacy stacked Windows desktop production lot popups with empty labor fields',
    modernAlt: 'TraceApp modern Production Lots interface with guided recipes and branching',
    roles: {
      operator: 'Run predefined recipes and split active lots mid-run without restarting.',
      qa: 'Smart FEFO suggests soonest-to-expire ingredients before every production run.',
      margin: 'Track live step labor cost, waste kilograms, and real-time yield.',
    },
  },
  {
    id: 'traceability',
    tab: 'Visual Traceability',
    legacyLabel: 'Legacy Output · Static Monochrome PDF',
    modernLabel: 'TraceApp · Full Lot Trace & Live Profit',
    legacyImg: MEDIA.legacy.traceabilityReport,
    modernImg: MEDIA.screenshots.traceabilityTree,
    legacyAlt: 'Legacy static black-and-white lot consumption PDF dump',
    modernAlt: 'TraceApp interactive full-lot traceability tree with live profit breakdown',
    roles: {
      operator: 'Follow suppliers, cold storage, lots, sibling SKUs, and customers together.',
      qa: 'Trigger instant recall across every sibling cut from one graph.',
      margin: 'See 99.1% actual yield and +32.4% live batch profit immediately.',
    },
  },
  {
    id: 'forecast',
    tab: 'Forecast & Smart POs',
    legacyLabel: 'Legacy Desktop · 10 Tabs & Manual Guesswork',
    modernLabel: 'TraceApp · Production & Purchase Forecast',
    legacyImg: MEDIA.legacy.masterData,
    modernImg: MEDIA.screenshots.demandForecast,
    legacyAlt: 'Legacy desktop split grid with 10 cramped tabs',
    modernAlt: 'TraceApp Production and Purchase Forecast screen with smart order calculations',
    roles: {
      operator: 'Turn upcoming sales shortages into scheduled production runs in one click.',
      qa: 'Smart FEFO balances expiring cold-room stock before triggering new buys.',
      margin: 'Calculate exact ingredient quantities needed and generate optimal smart POs.',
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
    class="overflow-x-clip relative bg-gradient-to-b from-[#f5f8fa] via-[#f1f7fe] to-[#e8f3ff] py-24 text-[#0f1b2d] lg:py-32"
  >
    <style>
      #before-after .ba-handle-orb {
        transition: transform 260ms cubic-bezier(0.16, 1, 0.3, 1), box-shadow 260ms ease;
      }
      #before-after #ba-stage:hover .ba-handle-orb,
      #before-after #ba-stage.is-dragging .ba-handle-orb {
        transform: scale(1.1);
        box-shadow: 0 0 0 6px rgba(62, 151, 255, 0.22), 0 18px 40px -10px rgba(15, 27, 45, 0.7);
      }
    </style>

    <div class="site-grid">
      <!-- Concise 3-zone header -->
      <header class="ba-reveal col-span-4 grid grid-cols-1 gap-6 md:col-span-12 md:grid-cols-12 md:items-end">
        <div class="md:col-span-3">
          <span class="mono-pill mono-pill--dark">
            <span class="amber-dot" style="width:6px;height:6px"></span>
            THE CONTRAST
          </span>
        </div>

        <div class="md:col-span-6">
          <h2 class="h2-editorial font-light text-[#0f1b2d]">
            Leave legacy popups behind.
          </h2>
          <p class="mt-3 max-w-[52ch] text-[15px] leading-relaxed text-[#182942]/75">
            Compare twenty-year-old desktop screens directly against TraceApp — same floor operations, without the friction.
          </p>
        </div>

        <div class="md:col-span-3 md:flex md:justify-end">
          <span class="font-mono-tech text-[11px] uppercase tracking-[0.11em] text-[#182942]/55">
            LIVE FLOOR COMPARISON
          </span>
        </div>
      </header>

      <!-- Stopwatch Contrast Strip -->
      <div class="ba-reveal col-span-4 mt-10 grid grid-cols-1 gap-3.5 sm:grid-cols-2 md:col-span-12 lg:grid-cols-4">
        ${STOPWATCH_METRICS.map(
          (m) => `
          <div class="card-white flex flex-col justify-between p-5 transition-transform duration-300 hover:-translate-y-0.5">
            <div class="font-mono-tech text-[10px] uppercase tracking-[0.11em] text-[#5b6d85]">${m.label}</div>
            <div class="mt-2.5 text-[12.5px] text-[#5b6d85] line-through decoration-[#3e97ff]/70">${m.before}</div>
            <div class="mt-1 font-serif-display text-[1.4rem] font-light leading-tight text-[#0f1b2d]">${m.after}</div>
          </div>`,
        ).join('')}
      </div>

      <!-- Centered Comparison Column (Tabs + Stage + Takeaways) -->
      <div class="col-span-4 mx-auto mt-10 w-full max-w-[980px] md:col-span-12">
        <!-- Pair Switcher Tabs + Quick Curtain Presets -->
        <div class="flex flex-wrap items-center justify-between gap-3">
          <div class="flex flex-wrap items-center gap-2" role="tablist" aria-label="Compare Legacy vs TraceApp screens">
            ${COMPARE_PAIRS.map(
              (pair, idx) => `
              <button
                type="button"
                role="tab"
                aria-selected="${idx === 0 ? 'true' : 'false'}"
                data-ba-tab="${pair.id}"
                class="ba-tab rounded-full px-4 py-2 font-mono-tech text-[11px] uppercase tracking-[0.1em] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md ${
                  idx === 0
                    ? 'bg-[#0f1b2d] text-white shadow-md'
                    : 'border border-[#182942]/15 bg-white/90 text-[#182942] hover:bg-[#bfdfff]/45'
                }"
              >
                ${pair.tab}
              </button>`,
            ).join('')}
          </div>

          <div class="flex items-center gap-1.5">
            <button type="button" data-ba-preset="88" class="rounded-full border border-[#182942]/15 bg-white/85 px-3 py-1.5 font-mono-tech text-[10px] uppercase tracking-[0.09em] text-[#182942] transition-all duration-200 hover:-translate-y-0.5 hover:bg-white">Legacy</button>
            <button type="button" data-ba-preset="50" class="rounded-full border border-[#182942]/15 bg-white/85 px-3 py-1.5 font-mono-tech text-[10px] uppercase tracking-[0.09em] text-[#182942] transition-all duration-200 hover:-translate-y-0.5 hover:bg-white">50 / 50</button>
            <button type="button" data-ba-preset="10" class="rounded-full bg-[#0f1b2d] px-3 py-1.5 font-mono-tech text-[10px] uppercase tracking-[0.09em] text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#182942]">TraceApp</button>
          </div>
        </div>

        <!-- Interactive Draggable Curtain Stage -->
        <div class="mt-5">
          <div
            id="ba-stage"
            style="--ba-split: 50%;"
            class="relative aspect-[16/10] max-h-[560px] w-full select-none overflow-hidden rounded-[24px] border border-white/80 bg-[#f8fbfe] shadow-[0_32px_70px_-34px_rgba(15,27,45,0.45)]"
          >
            <!-- Right / Full-width Modern TraceApp Layer -->
            <img
              id="ba-modern-img"
              src="${first.modernImg}"
              alt="${first.modernAlt}"
              class="pointer-events-none absolute inset-0 h-full w-full object-cover object-top"
              draggable="false"
            />

            <!-- Left Clipped Legacy Desktop Layer -->
            <div
              id="ba-legacy-layer"
              class="pointer-events-none absolute inset-0 overflow-hidden bg-[#1b1f27]"
              style="clip-path: inset(0 calc(100% - var(--ba-split)) 0 0);"
            >
              <img
                id="ba-legacy-img"
                src="${first.legacyImg}"
                alt="${first.legacyAlt}"
                class="h-full w-full object-contain object-center"
                draggable="false"
              />
            </div>

            <!-- Top-left Legacy badge -->
            <div
              class="glass-frost-dark pointer-events-none left-4 top-4 z-20 inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-white"
              style="position:absolute"
            >
              <span class="relative z-[2] h-2 w-2 rounded-full bg-[#8ea0b8]"></span>
              <span id="ba-legacy-label" class="relative z-[2] font-mono-tech text-[10px] uppercase tracking-[0.1em]">${first.legacyLabel}</span>
            </div>

            <!-- Top-right TraceApp badge -->
            <div
              class="glass-frost pointer-events-none right-4 top-4 z-20 inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-[#0f1b2d]"
              style="position:absolute"
            >
              <span class="amber-dot relative z-[2]" style="width:7px;height:7px"></span>
              <span id="ba-modern-label" class="relative z-[2] font-mono-tech text-[10px] uppercase tracking-[0.1em]">${first.modernLabel}</span>
            </div>

            <!-- Vertical Divider + Centered Grainy Frost Drag Handle -->
            <div
              id="ba-divider"
              class="pointer-events-none absolute inset-y-0 z-30 -ml-[1px] flex w-[2px] items-center justify-center bg-white/95 shadow-[0_0_24px_rgba(15,27,45,0.65)]"
              style="left: var(--ba-split);"
            >
              <div class="glass-frost-dark ba-handle-orb flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/50 text-white shadow-2xl">
                <i data-lucide="move-horizontal" class="relative z-[2] h-5 w-5"></i>
              </div>
            </div>

            <!-- Accessible Full-Stage Range Input -->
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

        <!-- 3 Clean Single-Line Scannable Takeaways -->
        <div class="mt-5 grid grid-cols-1 gap-3 md:grid-cols-3">
          <div class="glass-frost flex items-baseline gap-3 rounded-[18px] px-4 py-3.5">
            <span class="shrink-0 font-mono-tech text-[10px] uppercase tracking-[0.11em] text-[#0095ff]">Operator</span>
            <p id="ba-role-operator" class="text-[13.5px] leading-snug text-[#0f1b2d]">${first.roles.operator}</p>
          </div>
          <div class="glass-frost flex items-baseline gap-3 rounded-[18px] px-4 py-3.5">
            <span class="shrink-0 font-mono-tech text-[10px] uppercase tracking-[0.11em] text-[#0095ff]">Warehouse &amp; QA</span>
            <p id="ba-role-qa" class="text-[13.5px] leading-snug text-[#0f1b2d]">${first.roles.qa}</p>
          </div>
          <div class="glass-frost flex items-baseline gap-3 rounded-[18px] px-4 py-3.5">
            <span class="shrink-0 font-mono-tech text-[10px] uppercase tracking-[0.11em] text-[#0095ff]">Margin</span>
            <p id="ba-role-margin" class="text-[13.5px] leading-snug text-[#0f1b2d]">${first.roles.margin}</p>
          </div>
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
  const roleMargin = document.getElementById('ba-role-margin');
  if (!section || !stage || !range) return;

  const tabs = Array.from(section.querySelectorAll('[data-ba-tab]'));
  const presetBtns = Array.from(section.querySelectorAll('[data-ba-preset]'));

  const setSplit = (pct) => {
    const clamped = Math.max(4, Math.min(96, Number(pct)));
    stage.style.setProperty('--ba-split', `${clamped}%`);
    range.value = String(Math.round(clamped));
  };

  range.addEventListener('input', () => setSplit(range.value));
  range.addEventListener('pointerdown', () => stage.classList.add('is-dragging'));
  window.addEventListener('pointerup', () => stage.classList.remove('is-dragging'));

  presetBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = Number(btn.getAttribute('data-ba-preset') || 50);
      if (gsap) {
        const state = { val: Number(range.value) };
        gsap.to(state, {
          val: target,
          duration: 0.65,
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
        t.className = `ba-tab rounded-full px-4 py-2 font-mono-tech text-[11px] uppercase tracking-[0.1em] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md ${
          active
            ? 'bg-[#0f1b2d] text-white shadow-md'
            : 'border border-[#182942]/15 bg-white/90 text-[#182942] hover:bg-[#bfdfff]/45'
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
      if (roleMargin) roleMargin.textContent = pair.roles.margin;

      setSplit(50);
    });
  });

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!reduced && gsap && ScrollTrigger) {
    gsap.from(section.querySelectorAll('.ba-reveal > *'), {
      y: 24,
      opacity: 0,
      duration: 0.85,
      stagger: 0.08,
      ease: 'power3.out',
      scrollTrigger: { trigger: section, start: 'top 80%', once: true },
    });
  }
}
