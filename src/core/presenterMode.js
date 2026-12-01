const CHAPTERS = [
  {
    num: 1,
    id: 'overview',
    heroBeat: 'intro',
    title: 'Overview',
    cueHeadline: 'Beat 1 (1 min) · Clarity on the Floor, Proof in Every Carton',
    cues: [
      'Open with the operational truth: TraceApp connects abattoir intake, chilled storage, split runs, sibling beef primals (Ribeye / Striploin / Chuck Roll), and dispatch in one full lot flow.',
      'Speak to all 3 lenses: Floor Operator (standard recipes & branching), Warehouse/QA (3D rack visibility & FEFO allocation), Executive (live shift costing & purchasing).',
      'Press Next (→) to expand the frosted navy curtain into the unbroken Halal timeline.',
    ],
  },
  {
    num: 2,
    id: 'overview',
    heroBeat: 'manifesto',
    title: 'Halal Chain Thesis',
    cueHeadline: 'Beat 2 (1 min) · Intake Through Dispatch as One Unbroken Timeline',
    cues: [
      'Let the thesis land: from abattoir intake and chilled storage to split production runs, sibling cuts, and final dispatch — every recipe, yield, and Halal record moves together.',
      'Highlight how physical plant realities replace disconnected spreadsheets without slowing down the line.',
    ],
  },
  {
    num: 3,
    id: 'difference',
    title: 'The Difference',
    cueHeadline: 'Beat 3 (2 min) · TraceApp Runs the Floor',
    cues: [
      'Every cut remembers where it came from: move backward to the supplier, sideways to sibling cuts from the same carcass, and forward to every delivered pallet.',
      'Split a batch mid-shift without starting over: divert an active run into parallel cuts or marinades while keeping labor, recipes, and lot history intact.',
      'FEFO allocation picks soonest-to-expire stock before the knife moves, while open orders resolve tomorrow’s shortages today.',
    ],
  },
  {
    num: 4,
    id: 'how-it-works',
    title: 'How It Works',
    cueHeadline: 'Beat 4 (3 min) · One System, From Intake to Forecast',
    cues: [
      'Traceability & Production: follow beef primal cuts (Ribeye / Striploin / Chuck Roll) alongside standard recipes where labor, trim waste, and yield update live.',
      'Branching & 3D Inventory: split active lots mid-shift with zero lost history, and model coolers, freezers, and racks once in 3D to locate any pallet on sight.',
      'Smart FEFO & Forecast: rank cold-room Beef Chuck Roll lots by shelf life before a run starts, then turn open orders into scheduled runs and ingredient POs.',
    ],
  },
  {
    num: 5,
    id: 'before-after',
    title: 'Legacy vs. TraceApp',
    cueHeadline: 'Beat 5 (2 min) · Leave Legacy Popups Behind',
    cues: [
      'Contrast twenty-year-old desktop grids, empty $0.0000 labor cells, and flat monochrome PDFs directly against TraceApp.',
      'Drag the curtain slowly from Legacy Desktop to TraceApp — PAUSE 5 FULL SECONDS in silence and let the clarity land.',
      'Point out live lot branching, full lot traceability with true batch margin, and automated purchase forecasting.',
    ],
  },
  {
    num: 6,
    id: 'warehouse-twin',
    title: 'The Workspace',
    cueHeadline: 'Beat 6 (2 min) · Every Corner of the Plant, in One View',
    cues: [
      'Start with 3D Warehouse Map and 3D Inventory Viewer — locate any pallet down to its exact aisle, rack, and shelf in seconds.',
      'Open Traceability & Profit and Full Lot Flow fullscreen to inspect suppliers, mixes, steps, sibling cuts, customers, and true batch margin.',
      'Close the tour on Recipes & Cuts and Demand Forecast (shortages flagged early, production runs launched, optimal ingredient POs calculated).',
    ],
  },
  {
    num: 7,
    id: 'halal-ready',
    title: 'Halal Standard',
    cueHeadline: 'Beat 7 (1 min) · Built for HMA, ISNA & HQC Standards at Plant Speed',
    cues: [
      'Auditable Halal provenance from intake through final delivery — no clipboards on the cutting line or loading dock.',
      'Call out Digital iForms with e-signatures, live yield & waste variance, and Bilingual EN/FR support.',
      'Close with Next Horizon: structured plant data prepares the operation for supplier invoice OCR and private, offline operational AI.',
    ],
  },
  {
    num: 8,
    id: 'contact',
    title: 'Plant Walkthrough',
    cueHeadline: 'Beat 8 (1 min) · Run Your Plant With Total Clarity',
    cues: [
      'Unified browser workspace across chilled storage, cutting rooms, and executive offices with zero heavy desktop installs.',
      'Click "Schedule a Walkthrough" or press Esc to return to normal browse mode.',
    ],
  },
];

const STORAGE_KEY = 'traceapp_guided_mode';

export function initPresenterMode(gsap, ScrollTrigger) {
  let active = sessionStorage.getItem(STORAGE_KEY) === 'true';
  let cuesOpen = false;
  let currentChapter = 1;

  const root = document.createElement('div');
  root.id = 'ceo-presenter-root';
  root.innerHTML = `
    <!-- Collapsible Slide Notes Drawer (N key) -->
    <aside
      id="ceo-cues-drawer"
      aria-label="Slide Notes"
      class="glass-frost-dark noise-strong fixed bottom-24 left-1/2 z-[75] hidden w-[min(92vw,34rem)] -translate-x-1/2 rounded-[26px] p-5 text-white shadow-2xl"
      style="position:fixed"
    >
      <div class="relative z-[2]">
        <div class="flex items-center justify-between gap-3">
          <span class="font-mono-tech text-[10.5px] uppercase tracking-[0.12em] text-[#3e97ff]">Slide Notes · Shortcut [N]</span>
          <button type="button" id="ceo-cues-close" class="grid h-7 w-7 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20" aria-label="Close slide notes">
            <i data-lucide="x" class="h-3.5 w-3.5"></i>
          </button>
        </div>
        <h4 id="ceo-cue-title" class="font-serif-display mt-2 text-2xl text-white"></h4>
        <ul id="ceo-cue-list" class="mt-3 space-y-2 text-[13.5px] leading-relaxed text-white/85"></ul>
      </div>
    </aside>

    <!-- Bottom-center Chapter Control Pill -->
    <div
      id="ceo-presenter-bar"
      role="region"
      aria-label="Guided Navigation Controls"
      class="glass-frost-dark noise-strong fixed bottom-4 left-1/2 z-[75] hidden -translate-x-1/2 items-center gap-2 rounded-full px-3 py-2 text-white shadow-2xl sm:gap-3 sm:px-4"
      style="position:fixed"
    >
      <div class="relative z-[2] flex items-center gap-2 sm:gap-3">
        <button
          type="button"
          id="ceo-prev-btn"
          title="Previous section (Up / Left Arrow)"
          aria-label="Previous section"
          class="grid h-8 w-8 place-items-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/25"
        >
          <i data-lucide="arrow-up" class="h-3.5 w-3.5"></i>
        </button>

        <div class="flex items-center gap-2 px-1">
          <span class="amber-dot" style="width:7px;height:7px"></span>
          <span id="ceo-chapter-label" class="whitespace-nowrap font-mono-tech text-[10.5px] uppercase tracking-[0.11em]">
            01 / 08 · Overview
          </span>
        </div>

        <div class="hidden items-center gap-1.5 md:flex" id="ceo-dots">
          ${CHAPTERS.map(
            (ch) => `
            <button
              type="button"
              data-ceo-jump="${ch.num}"
              title="0${ch.num}: ${ch.title}"
              aria-label="Jump to section ${ch.num}: ${ch.title}"
              class="h-2 w-2 rounded-full bg-white/30 transition-all hover:bg-white/80"
            ></button>`,
          ).join('')}
        </div>

        <button
          type="button"
          id="ceo-next-btn"
          title="Next section (Down / Right Arrow / Space)"
          aria-label="Next section"
          class="grid h-8 w-8 place-items-center rounded-full bg-[#0095ff] text-white transition-transform hover:scale-105 hover:bg-[#3e97ff]"
        >
          <i data-lucide="arrow-down" class="h-3.5 w-3.5"></i>
        </button>

        <button
          type="button"
          id="ceo-cues-btn"
          title="Toggle Slide Notes (N)"
          class="rounded-full border border-white/20 bg-white/10 px-3 py-1 font-mono-tech text-[10px] uppercase tracking-[0.1em] text-white hover:bg-white/20"
        >
          Notes (N)
        </button>

        <button
          type="button"
          id="ceo-exit-btn"
          title="Exit Guided Mode (Esc)"
          class="grid h-8 w-8 place-items-center rounded-full bg-white/10 text-white/80 hover:bg-white/20 hover:text-white"
          aria-label="Exit guided mode"
        >
          <i data-lucide="x" class="h-3.5 w-3.5"></i>
        </button>
      </div>
    </div>`;

  document.body.appendChild(root);

  const bar = document.getElementById('ceo-presenter-bar');
  const cuesDrawer = document.getElementById('ceo-cues-drawer');
  const cueTitle = document.getElementById('ceo-cue-title');
  const cueList = document.getElementById('ceo-cue-list');
  const chapterLabel = document.getElementById('ceo-chapter-label');
  const dots = Array.from(root.querySelectorAll('[data-ceo-jump]'));

  const updateUI = () => {
    const ch = CHAPTERS[currentChapter - 1] || CHAPTERS[0];
    if (chapterLabel) {
      chapterLabel.textContent = `0${ch.num} / 0${CHAPTERS.length} · ${ch.title}`;
    }

    dots.forEach((dot) => {
      const n = Number(dot.getAttribute('data-ceo-jump'));
      dot.className =
        n === currentChapter
          ? 'h-2.5 w-5 rounded-full bg-[#3e97ff] transition-all'
          : 'h-2 w-2 rounded-full bg-white/35 transition-all hover:bg-white/80';
    });

    if (cueTitle) cueTitle.textContent = ch.cueHeadline;
    if (cueList) {
      cueList.innerHTML = ch.cues
        .map(
          (line) => `
          <li class="flex items-start gap-2.5">
            <span class="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#bfdfff]"></span>
            <span>${line}</span>
          </li>`,
        )
        .join('');
    }

    document.querySelectorAll('[data-presenter-label]').forEach((el) => {
      el.textContent = active ? 'Guided On' : 'Guided Mode';
    });

    if (bar) {
      bar.classList.toggle('hidden', !active);
      bar.classList.toggle('flex', active);
    }

    if (cuesDrawer) {
      cuesDrawer.classList.toggle('hidden', !(active && cuesOpen));
    }
  };

  const setActiveMode = (next) => {
    active = Boolean(next);
    sessionStorage.setItem(STORAGE_KEY, String(active));
    if (!active) cuesOpen = false;
    updateUI();
  };

  const getHeroPinTrigger = () => {
    const stApi = ScrollTrigger || window.ScrollTrigger;
    if (!stApi || typeof stApi.getAll !== 'function') return null;
    return stApi.getAll().find((t) => t.trigger && t.trigger.id === 'overview') || null;
  };

  const jumpToChapter = (num) => {
    const clamped = Math.max(1, Math.min(CHAPTERS.length, num));
    currentChapter = clamped;
    updateUI();

    const ch = CHAPTERS[clamped - 1];
    if (!ch) return;

    let scrollDest = null;
    if (ch.heroBeat === 'intro') {
      scrollDest = 0;
    } else if (ch.heroBeat === 'manifesto') {
      const heroSt = getHeroPinTrigger();
      if (heroSt && heroSt.end > heroSt.start) {
        scrollDest = Math.round(heroSt.start + (heroSt.end - heroSt.start) * 0.92);
      } else {
        scrollDest = 1350;
      }
    } else {
      scrollDest = document.getElementById(ch.id);
    }

    if (scrollDest === null) return;

    const g = gsap || window.gsap;
    if (g && typeof g.to === 'function') {
      try {
        g.to(window, {
          duration: 1.0,
          ease: 'power2.inOut',
          scrollTo: scrollDest,
          autoKill: true,
        });
        return;
      } catch {
        // Fallback to native smooth scroll if ScrollToPlugin is unavailable
      }
    }

    if (typeof scrollDest === 'number') {
      window.scrollTo({ top: scrollDest, behavior: 'smooth' });
    } else {
      scrollDest.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const syncFromScroll = () => {
    const heroSt = getHeroPinTrigger();
    const scrollY = window.scrollY || document.documentElement.scrollTop || 0;

    if (heroSt && scrollY < heroSt.end - 40) {
      const progress = heroSt.end > heroSt.start ? (scrollY - heroSt.start) / (heroSt.end - heroSt.start) : 0;
      const next = progress >= 0.35 ? 2 : 1;
      if (next !== currentChapter) {
        currentChapter = next;
        updateUI();
      }
      return;
    }

    const midY = window.innerHeight * 0.4;
    for (let i = CHAPTERS.length - 1; i >= 2; i--) {
      const el = document.getElementById(CHAPTERS[i].id);
      if (!el) continue;
      if (el.getBoundingClientRect().top <= midY) {
        const n = CHAPTERS[i].num;
        if (n !== currentChapter) {
          currentChapter = n;
          updateUI();
        }
        break;
      }
    }
  };
  window.addEventListener('scroll', syncFromScroll, { passive: true });

  document.querySelectorAll('[data-presenter-toggle]').forEach((btn) => {
    btn.addEventListener('click', () => setActiveMode(!active));
  });
  document.querySelectorAll('[data-presenter-start]').forEach((btn) => {
    btn.addEventListener('click', () => {
      setActiveMode(true);
      jumpToChapter(1);
    });
  });
  document.querySelectorAll('[data-presenter-restart]').forEach((btn) => {
    btn.addEventListener('click', () => jumpToChapter(1));
  });

  document.getElementById('ceo-prev-btn')?.addEventListener('click', () => jumpToChapter(currentChapter - 1));
  document.getElementById('ceo-next-btn')?.addEventListener('click', () => jumpToChapter(currentChapter + 1));
  document.getElementById('ceo-cues-btn')?.addEventListener('click', () => {
    cuesOpen = !cuesOpen;
    updateUI();
  });
  document.getElementById('ceo-cues-close')?.addEventListener('click', () => {
    cuesOpen = false;
    updateUI();
  });
  document.getElementById('ceo-exit-btn')?.addEventListener('click', () => setActiveMode(false));

  dots.forEach((dot) => {
    dot.addEventListener('click', () => {
      const n = Number(dot.getAttribute('data-ceo-jump'));
      jumpToChapter(n);
    });
  });

  document.addEventListener('keydown', (e) => {
    const tag = (e.target?.tagName || '').toLowerCase();
    if (tag === 'input' || tag === 'textarea' || tag === 'select' || e.target?.isContentEditable) return;
    if (
      document.body.dataset.modalOpen === 'true' ||
      document.getElementById('twin-lightbox')?.classList.contains('flex')
    ) {
      return;
    }

    if (e.key === 'p' || e.key === 'P') {
      e.preventDefault();
      setActiveMode(!active);
      return;
    }

    if (!active) return;

    if (e.key === 'ArrowDown' || e.key === 'ArrowRight' || e.key === ' ' || e.key === 'PageDown') {
      e.preventDefault();
      jumpToChapter(currentChapter + 1);
    } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft' || e.key === 'PageUp') {
      e.preventDefault();
      jumpToChapter(currentChapter - 1);
    } else if (e.key >= '1' && e.key <= String(CHAPTERS.length)) {
      e.preventDefault();
      jumpToChapter(Number(e.key));
    } else if (e.key === 'n' || e.key === 'N') {
      e.preventDefault();
      cuesOpen = !cuesOpen;
      updateUI();
    } else if (e.key === 'Escape') {
      setActiveMode(false);
    }
  });

  updateUI();
}
