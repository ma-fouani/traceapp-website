const CHAPTERS = [
  {
    num: 1,
    id: 'overview',
    title: 'Hero & Halal Manifesto',
    cueHeadline: 'Beat 1 (2 min) · Open with Relief, Speed & Halal Trust',
    cues: [
      'Frame their current system respectfully as something a growing Halal operation has simply outgrown.',
      'Speak to all 3 lenses: Floor Operator (zero confusion), QA/Warehouse (FEFO & Halal proof), Executive (live lot margin).',
      'Scroll gently once so the dark grainy frost expands and reveals the Halal chain-of-custody thesis word by word.',
    ],
  },
  {
    num: 2,
    id: 'difference',
    title: 'The TraceApp Difference',
    cueHeadline: 'Beat 2 (2 min) · Scroll Slide-by-Slide Through 4 Core Safeguards',
    cues: [
      'PO Number = Lot Number & Kill Date expiry basis — matches real meat biology instead of generic ERP workarounds.',
      'Receiving blocks warm deliveries (> 4.0°C fresh / -18.0°C frozen) automatically at the dock.',
      'Zero keyboard re-typing on the floor: scale listeners + ZPL thermal printing cut transcription errors to zero.',
    ],
  },
  {
    num: 3,
    id: 'how-it-works',
    title: '5-Step Plant Workflow',
    cueHeadline: 'Beat 3 (3 min) · Walk a Real Shift End-to-End',
    cues: [
      'Operator lens: 4-Stage Progressive Wizard with rolling 2-step tracking stops tired night-shift workers from logging into the wrong lot.',
      'QA lens: Recipe Versioning lets them refine spice mixes without corrupting historical Halal batch audits.',
      'Climax preview: Step 04 introduces the Three.js 3D Warehouse Digital Twin & FEFO quarantine locking.',
    ],
  },
  {
    num: 4,
    id: 'smart-floor',
    title: 'Inside the Live UI',
    cueHeadline: 'Beat 4 (2 min) · Click Real Screens & Spotlight the 3D Warehouse Twin',
    cues: [
      'Click "3D Warehouse Digital Twin" or "1-Click Traceability Tree" to zoom fullscreen during Q&A.',
      'Point out the Cost & Profit Breakdown (+32.4% margin) and live yield KPIs — true batch margins while the shift is still running.',
      'Highlight Light & Dark floor modes and paperless Digital iForms with e-signatures.',
    ],
  },
  {
    num: 5,
    id: 'before-after',
    title: 'Legacy vs. TraceApp',
    cueHeadline: 'Beat 5 (2 min) · The Silent Visual Contrast — Drag & Pause 5 Seconds',
    cues: [
      'Point to the Stopwatch Contrast cards first (25+ clicks → 4-stage wizard; hours in PDFs → 0.8s live tree).',
      'Drag the curtain slowly from Legacy Desktop to TraceApp — PAUSE 5 FULL SECONDS in silence and let the clarity land.',
      'Switch tabs to "Scale & Printers" (18 cryptic checkboxes) and "Traceability & Profit" (flat monochrome PDF vs live profit tree).',
    ],
  },
  {
    num: 6,
    id: 'scale-demo',
    title: 'Live Scale-to-GS1 Lab',
    cueHeadline: 'Beat 6 (2 min) · Click Weigh & Press SEND + Hand Over Physical Label',
    cues: [
      'Pick the product closest to their main line (Chicken Breast, AAA Ribeye, or Shawarma Cone) and click "Weigh & Press SEND" live.',
      'PHYSICAL PROOF MOVE: If presenting in person, hand a real TraceApp-printed GS1-128 thermal label across the table right now.',
      'Explain TraceApp.ScalesListener runs 24/7 as a .NET Windows Service so IIS recycling never drops a COM/TCP scale.',
    ],
  },
  {
    num: 7,
    id: 'halal-ready',
    title: 'Halal Standard & Roadmap',
    cueHeadline: 'Beat 7 (1 min) · HMA / ISNA / HQC Peace of Mind + Road Ahead',
    cues: [
      'Built exclusively for Halal beef, lamb, and poultry operations with dedicated HMA, ISNA & HQC cert tracking.',
      'Call out Purchasing Profiles (1-click weekly meat POs) and Bilingual EN/FR support for Quebec/North America.',
      'Close with the roadmap note: structured TraceApp data unlocks invoice OCR & private offline executive AI whenever they are ready.',
    ],
  },
  {
    num: 8,
    id: 'contact',
    title: 'Plant Walkthrough CTA',
    cueHeadline: 'Beat 8 (1 min) · Low-Friction Deployment Around Existing Hardware',
    cues: [
      'Deploys around existing Zebra/TSC printers and RS-232/TCP floor scales without disrupting daily shifts.',
      'Click "Book a Live Plant Walkthrough" or press Esc to return to normal web browse mode.',
    ],
  },
];

const STORAGE_KEY = 'traceapp_ceo_presenter_mode';

export function initPresenterMode(lenis, gsap) {
  let active = sessionStorage.getItem(STORAGE_KEY) === 'true';
  let cuesOpen = false;
  let currentChapter = 1;

  // Build floating CEO Presentation Bar + Cues Drawer
  const root = document.createElement('div');
  root.id = 'ceo-presenter-root';
  root.innerHTML = `
    <!-- Collapsible Speaker Cues Drawer (N key) -->
    <aside
      id="ceo-cues-drawer"
      aria-label="CEO Speaker Cues"
      class="glass-frost-dark noise-strong fixed bottom-24 left-1/2 z-[75] hidden w-[min(92vw,34rem)] -translate-x-1/2 rounded-[26px] p-5 text-white shadow-2xl"
    >
      <div class="relative z-[2]">
        <div class="flex items-center justify-between gap-3">
          <span class="font-mono-tech text-[10.5px] uppercase tracking-[0.12em] text-[#ebab66]">CEO Speaker Cues · Shortcut [N]</span>
          <button type="button" id="ceo-cues-close" class="grid h-7 w-7 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20" aria-label="Close speaker cues">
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
      aria-label="CEO Presentation Controls"
      class="glass-frost-dark noise-strong fixed bottom-4 left-1/2 z-[75] hidden -translate-x-1/2 items-center gap-2 rounded-full px-3 py-2 text-white shadow-2xl sm:gap-3 sm:px-4"
    >
      <div class="relative z-[2] flex items-center gap-2 sm:gap-3">
        <button
          type="button"
          id="ceo-prev-btn"
          title="Previous chapter (Up / Left Arrow)"
          aria-label="Previous chapter"
          class="grid h-8 w-8 place-items-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/25"
        >
          <i data-lucide="arrow-up" class="h-3.5 w-3.5"></i>
        </button>

        <div class="flex items-center gap-2 px-1">
          <span class="amber-dot" style="width:7px;height:7px"></span>
          <span id="ceo-chapter-label" class="whitespace-nowrap font-mono-tech text-[10.5px] uppercase tracking-[0.11em]">
            01 / 07 · Hero &amp; Halal Manifesto
          </span>
        </div>

        <div class="hidden items-center gap-1.5 md:flex" id="ceo-dots">
          ${CHAPTERS.map(
            (ch) => `
            <button
              type="button"
              data-ceo-jump="${ch.num}"
              title="Chapter 0${ch.num}: ${ch.title}"
              aria-label="Jump to Chapter ${ch.num}: ${ch.title}"
              class="h-2 w-2 rounded-full bg-white/30 transition-all hover:bg-white/80"
            ></button>`,
          ).join('')}
        </div>

        <button
          type="button"
          id="ceo-next-btn"
          title="Next chapter (Down / Right Arrow / Space)"
          aria-label="Next chapter"
          class="grid h-8 w-8 place-items-center rounded-full bg-white text-[#201f1a] transition-transform hover:scale-105 hover:bg-[#ebab66]"
        >
          <i data-lucide="arrow-down" class="h-3.5 w-3.5"></i>
        </button>

        <button
          type="button"
          id="ceo-cues-btn"
          title="Toggle CEO Speaker Cues (N)"
          class="rounded-full border border-white/20 bg-white/10 px-3 py-1 font-mono-tech text-[10px] uppercase tracking-[0.1em] text-white hover:bg-white/20"
        >
          Cues (N)
        </button>

        <button
          type="button"
          id="ceo-exit-btn"
          title="Exit Presentation Mode (Esc)"
          class="grid h-8 w-8 place-items-center rounded-full bg-white/10 text-white/80 hover:bg-white/20 hover:text-white"
          aria-label="Exit presentation mode"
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
          ? 'h-2.5 w-5 rounded-full bg-[#ebab66] transition-all'
          : 'h-2 w-2 rounded-full bg-white/35 transition-all hover:bg-white/80';
    });

    if (cueTitle) cueTitle.textContent = ch.cueHeadline;
    if (cueList) {
      cueList.innerHTML = ch.cues
        .map(
          (line) => `
          <li class="flex items-start gap-2.5">
            <span class="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#c7d2ac]"></span>
            <span>${line}</span>
          </li>`,
        )
        .join('');
    }

    // Update header toggle labels
    document.querySelectorAll('[data-presenter-label]').forEach((el) => {
      el.textContent = active ? 'Presenting' : 'Present (P)';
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

  const jumpToChapter = (num) => {
    const clamped = Math.max(1, Math.min(CHAPTERS.length, num));
    currentChapter = clamped;
    updateUI();
    const target = document.querySelector(`[data-chapter="${clamped}"]`);
    if (!target) return;

    if (lenis && typeof lenis.scrollTo === 'function') {
      lenis.scrollTo(target, { offset: 0, duration: 1.25 });
    } else if (gsap?.plugins?.scrollTo) {
      gsap.to(window, { duration: 1.1, ease: 'power2.inOut', scrollTo: target });
    } else {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Track visible chapter passively on scroll
  const chapterEls = Array.from(document.querySelectorAll('[data-chapter]'));
  const syncFromScroll = () => {
    const midY = window.innerHeight * 0.4;
    for (let i = chapterEls.length - 1; i >= 0; i--) {
      const rect = chapterEls[i].getBoundingClientRect();
      if (rect.top <= midY) {
        const n = Number(chapterEls[i].getAttribute('data-chapter'));
        if (n && n !== currentChapter) {
          currentChapter = n;
          updateUI();
        }
        break;
      }
    }
  };
  window.addEventListener('scroll', syncFromScroll, { passive: true });

  // Button wiring
  document.querySelectorAll('[data-presenter-toggle]').forEach((btn) => {
    btn.addEventListener('click', () => setActiveMode(!active));
  });
  document.querySelectorAll('[data-presenter-start]').forEach((btn) => {
    btn.addEventListener('click', () => {
      setActiveMode(true);
      jumpToChapter(2);
    });
  });
  document.querySelectorAll('[data-presenter-restart]').forEach((btn) => {
    btn.addEventListener('click', () => {
      setActiveMode(true);
      jumpToChapter(1);
    });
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

  // Keyboard shortcuts
  document.addEventListener('keydown', (e) => {
    const tag = (e.target?.tagName || '').toLowerCase();
    if (tag === 'input' || tag === 'textarea' || tag === 'select' || e.target?.isContentEditable) return;
    if (document.body.dataset.modalOpen === 'true') return;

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
