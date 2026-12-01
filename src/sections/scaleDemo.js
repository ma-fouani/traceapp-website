const PRESETS = [
  {
    id: 'chicken-breast',
    name: 'Halal Boneless Chicken Breast (15kg Case)',
    gtin: '00628100045128',
    lot: '22034.01',
    tare: 0.45,
    defaultGross: 15.25,
    minGross: 12.0,
    maxGross: 18.5,
    expiryDate: '261205',
    expiryHuman: '2026-12-05',
    basis: 'Kill Date + 7d',
    cert: 'HMA CERTIFIED',
    station: 'Scale #1 · Serial COM3 → Zebra ZT411 :9100',
  },
  {
    id: 'ribeye-primal',
    name: 'Halal AAA Beef Ribeye Primal (22kg Box)',
    gtin: '00628100089214',
    lot: '22041.02',
    tare: 0.6,
    defaultGross: 22.4,
    minGross: 18.0,
    maxGross: 26.0,
    expiryDate: '261219',
    expiryHuman: '2026-12-19',
    basis: 'Kill Date + 21d',
    cert: 'ISNA HALAL',
    station: 'Scale #2 · Ethernet TCP → Zebra ZT411 :9100',
  },
  {
    id: 'shawarma-cone',
    name: 'Halal Beef & Lamb Shawarma Cone (18kg)',
    gtin: '00628100093401',
    lot: '22055.04',
    tare: 0.35,
    defaultGross: 18.1,
    minGross: 15.0,
    maxGross: 21.5,
    expiryDate: '261212',
    expiryHuman: '2026-12-12',
    basis: 'Production + 14d',
    cert: 'HQC HALAL',
    station: 'Scale #3 · MT-SICS TCP → TSC MH241 :9100',
  },
];

function formatGs1Weight(netKg) {
  return String(Math.round(netKg * 100)).padStart(6, '0');
}

function buildGs1String(preset, netKg, unitIndex) {
  const serial = String(unitIndex).padStart(4, '0');
  const w6 = formatGs1Weight(netKg);
  return `(01)${preset.gtin}(3102)${w6}(15)${preset.expiryDate}(10)${preset.lot}(21)${serial}`;
}

function renderSvgBarcode(seedText) {
  const bars = [];
  let x = 4;
  for (let i = 0; i < 48; i++) {
    const code = seedText.charCodeAt(i % seedText.length);
    const width = ((code + i) % 3) + 1;
    const gap = ((code * 3 + i) % 2) + 1.5;
    bars.push(`<rect x="${x.toFixed(1)}" y="0" width="${width}" height="46" fill="#201f1a" />`);
    x += width + gap;
    if (x > 252) break;
  }
  return `
    <svg viewBox="0 0 260 46" class="h-12 w-full" preserveAspectRatio="none" aria-hidden="true">
      ${bars.join('')}
    </svg>`;
}

export function renderScaleDemo() {
  const initial = PRESETS[0];
  const initialNet = Math.max(0.1, initial.defaultGross - initial.tare);
  const initialGs1 = buildGs1String(initial, initialNet, 1);

  return `
  <section
    id="scale-demo"
    data-chapter="6"
    data-chapter-title="Live Scale Simulator"
    class="relative overflow-hidden bg-[#201f1a] py-24 text-white lg:py-32"
  >
    <!-- Subtle warm radial glow behind simulator -->
    <div
      class="pointer-events-none absolute -left-24 top-1/4 h-[520px] w-[520px] rounded-full bg-[#c7d2ac]/10 blur-[120px]"
      aria-hidden="true"
    ></div>
    <div
      class="pointer-events-none absolute -right-24 bottom-0 h-[460px] w-[460px] rounded-full bg-[#ebab66]/10 blur-[120px]"
      aria-hidden="true"
    ></div>

    <div class="site-grid relative z-10">
      <!-- Header -->
      <header class="scale-reveal col-span-4 grid grid-cols-1 gap-6 md:col-span-12 md:grid-cols-12 md:items-end">
        <div class="md:col-span-3">
          <span class="mono-pill mono-pill--glass">
            <span class="amber-dot" style="width:6px;height:6px"></span>
            Live Factory Simulator
          </span>
        </div>
        <div class="md:col-span-6">
          <h2 class="h2-editorial text-white">
            Weigh a box. Watch the GS1-128 label print in 174 ms.
          </h2>
          <p class="mt-4 max-w-[54ch] text-[16px] leading-relaxed text-white/75">
            Powered in production by our dedicated <code class="rounded bg-white/10 px-1.5 py-0.5 font-mono-tech text-[13px] text-[#ebab66]">TraceApp.ScalesListener</code> .NET Worker Service. Click <strong class="text-white">Weigh &amp; Press SEND</strong> below to simulate a live factory floor cycle.
          </p>
        </div>
        <div class="md:col-span-3 md:flex md:justify-end">
          <span class="font-mono-tech text-[11px] uppercase tracking-[0.1em] text-[#c7d2ac]">
            TCP :9100 · ZPL II / TSPL
          </span>
        </div>
      </header>

      <!-- Left Controls + Scale Indicator -->
      <div class="glass-frost-dark noise-strong col-span-4 mt-12 rounded-[30px] p-6 sm:p-8 md:col-span-6">
        <div class="relative z-[2] flex flex-col gap-6">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <span class="font-mono-tech text-[11px] uppercase tracking-[0.12em] text-[#ebab66]">1 · Select Halal Line Product</span>
            <span id="sim-station" class="font-mono-tech text-[10px] uppercase tracking-[0.1em] text-white/65">${initial.station}</span>
          </div>

          <div class="grid gap-2.5" id="sim-presets">
            ${PRESETS.map(
              (p, idx) => `
              <button
                type="button"
                data-sim-preset="${p.id}"
                class="sim-preset-btn flex items-center justify-between gap-3 rounded-2xl border px-4 py-3 text-left transition-all ${
                  idx === 0
                    ? 'border-[#ebab66] bg-white/15 text-white'
                    : 'border-white/10 bg-white/5 text-white/75 hover:bg-white/10 hover:text-white'
                }"
              >
                <div>
                  <div class="text-[14px] font-semibold">${p.name}</div>
                  <div class="mt-0.5 font-mono-tech text-[10px] uppercase tracking-[0.09em] text-white/60">
                    LOT ${p.lot} · TARE ${p.tare.toFixed(2)} KG · ${p.basis}
                  </div>
                </div>
                <span class="mono-pill mono-pill--glass shrink-0 text-[10px]">${p.cert}</span>
              </button>`,
            ).join('')}
          </div>

          <!-- Digital Scale Readout & Weight Slider -->
          <div class="rounded-2xl border border-white/15 bg-[#161512]/80 p-5">
            <div class="flex flex-wrap items-baseline justify-between gap-4">
              <div>
                <div class="font-mono-tech text-[10px] uppercase tracking-[0.12em] text-white/55">Scale Indicator LCD (Gross)</div>
                <div class="mt-1 flex items-baseline gap-2">
                  <span id="sim-gross-readout" class="font-mono-tech text-4xl font-semibold tracking-tight text-[#ebab66] sm:text-5xl">${initial.defaultGross.toFixed(2)}</span>
                  <span class="font-mono-tech text-sm uppercase text-white/60">KG</span>
                </div>
              </div>
              <div class="text-right font-mono-tech text-[11px] text-white/75">
                <div>TARE: <span id="sim-tare-readout" class="text-white">${initial.tare.toFixed(2)}</span> KG</div>
                <div class="mt-1 text-[#c7d2ac]">NET: <span id="sim-net-readout" class="font-semibold">${initialNet.toFixed(2)}</span> KG</div>
              </div>
            </div>

            <div class="mt-5">
              <label for="sim-weight-slider" class="sr-only">Adjust catch weight in kilograms</label>
              <input
                id="sim-weight-slider"
                type="range"
                step="0.05"
                min="${initial.minGross}"
                max="${initial.maxGross}"
                value="${initial.defaultGross}"
                class="w-full accent-[#ebab66]"
              />
              <div class="mt-3 flex flex-wrap gap-2">
                <button type="button" data-sim-quick="14.80" class="rounded-full border border-white/15 bg-white/5 px-3 py-1 font-mono-tech text-[10.5px] text-white/80 hover:bg-white/15">14.80 kg</button>
                <button type="button" data-sim-quick="15.25" class="rounded-full border border-white/15 bg-white/5 px-3 py-1 font-mono-tech text-[10.5px] text-white/80 hover:bg-white/15">15.25 kg</button>
                <button type="button" id="sim-random-btn" class="rounded-full border border-white/15 bg-white/5 px-3 py-1 font-mono-tech text-[10.5px] text-[#c7d2ac] hover:bg-white/15">Random Catch Weight</button>
              </div>
            </div>
          </div>

          <!-- Send Trigger -->
          <button
            type="button"
            id="sim-send-btn"
            class="btn-pill w-full justify-center py-4 text-[15px] shadow-xl"
          >
            <span class="amber-dot" style="width:8px;height:8px"></span>
            <span>Weigh &amp; Press SEND</span>
            <i data-lucide="printer" class="h-4 w-4"></i>
          </button>

          <!-- 4-step pipeline status -->
          <div class="grid grid-cols-2 gap-2 sm:grid-cols-4" id="sim-pipeline">
            <div data-pipe="0" class="sim-pipe-step rounded-xl border border-white/10 bg-white/5 px-3 py-2 font-mono-tech text-[10px] uppercase tracking-[0.07em] text-white/60 transition-colors">1. Serial Frame</div>
            <div data-pipe="1" class="sim-pipe-step rounded-xl border border-white/10 bg-white/5 px-3 py-2 font-mono-tech text-[10px] uppercase tracking-[0.07em] text-white/60 transition-colors">2. Debounce OK</div>
            <div data-pipe="2" class="sim-pipe-step rounded-xl border border-white/10 bg-white/5 px-3 py-2 font-mono-tech text-[10px] uppercase tracking-[0.07em] text-white/60 transition-colors">3. Unit Saved</div>
            <div data-pipe="3" class="sim-pipe-step rounded-xl border border-white/10 bg-white/5 px-3 py-2 font-mono-tech text-[10px] uppercase tracking-[0.07em] text-white/60 transition-colors">4. ZPL :9100</div>
          </div>
        </div>
      </div>

      <!-- Right Thermal Label Output + Audit Log -->
      <div class="col-span-4 mt-12 flex flex-col gap-5 md:col-span-6">
        <div class="glass-frost-dark rounded-[30px] p-6 sm:p-8">
          <div class="relative z-[2] flex items-center justify-between gap-2">
            <span class="font-mono-tech text-[11px] uppercase tracking-[0.12em] text-[#c7d2ac]">2 · 4" × 3" Zebra Thermal Output</span>
            <span id="sim-latency-badge" class="mono-pill mono-pill--glass text-[10px]">Ready · 174 ms avg</span>
          </div>

          <!-- Realistic Thermal Label Preview -->
          <div id="sim-label-card" class="relative z-[2] mt-5 overflow-hidden rounded-2xl bg-[#fbfaf6] p-5 text-[#201f1a] shadow-2xl">
            <div class="flex items-start justify-between gap-3 border-b-2 border-[#201f1a] pb-3">
              <div>
                <div class="font-mono-tech text-[10px] font-semibold uppercase tracking-[0.12em] text-[#413f32]">TraceApp Certified Facility</div>
                <div id="lbl-product" class="mt-0.5 text-[17px] font-bold leading-tight text-[#201f1a]">${initial.name}</div>
              </div>
              <span id="lbl-cert" class="rounded-md border-2 border-[#201f1a] px-2 py-0.5 font-mono-tech text-[10px] font-bold uppercase tracking-[0.1em]">${initial.cert}</span>
            </div>

            <div class="mt-3 grid grid-cols-3 gap-3 border-b border-[#201f1a]/25 pb-3 font-mono-tech text-[11px]">
              <div>
                <div class="text-[9px] uppercase text-[#6d6c64]">Lot / Batch</div>
                <div id="lbl-lot" class="text-[13px] font-bold">${initial.lot}</div>
              </div>
              <div>
                <div class="text-[9px] uppercase text-[#6d6c64]">Best Before</div>
                <div id="lbl-expiry" class="text-[13px] font-bold">${initial.expiryHuman}</div>
              </div>
              <div class="text-right">
                <div class="text-[9px] uppercase text-[#6d6c64]">Net Weight</div>
                <div id="lbl-net" class="text-[16px] font-bold">${initialNet.toFixed(2)} KG</div>
              </div>
            </div>

            <div class="mt-3" id="lbl-barcode-bars">${renderSvgBarcode(initialGs1)}</div>
            <div id="lbl-gs1-text" class="mt-1.5 break-all text-center font-mono-tech text-[10.5px] font-semibold tracking-tight text-[#201f1a]">
              ${initialGs1}
            </div>
          </div>
        </div>

        <!-- Live ScaleWeighingLogs Feed -->
        <div class="glass-frost-dark rounded-[26px] p-5">
          <div class="relative z-[2] flex items-center justify-between">
            <span class="font-mono-tech text-[10.5px] uppercase tracking-[0.12em] text-white/75">ScaleWeighingLogs · Live Audit Stream</span>
            <span id="sim-log-count" class="font-mono-tech text-[10px] text-[#ebab66]">1 BOX LOGGED</span>
          </div>
          <ul id="sim-log-list" data-lenis-prevent class="scroll-thin relative z-[2] mt-3 max-h-40 space-y-2 overflow-y-auto pr-1 font-mono-tech text-[11px]">
            <li class="flex items-center justify-between gap-2 rounded-xl bg-white/5 px-3 py-2 text-white/85">
              <span>#0001 · LOT ${initial.lot} · ${initialNet.toFixed(2)} kg</span>
              <span class="text-[#c7d2ac]">ZPL OK · 174 ms</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  </section>`;
}

export function initScaleDemo(gsap, ScrollTrigger) {
  const section = document.getElementById('scale-demo');
  if (!section) return;

  const presetBtns = Array.from(section.querySelectorAll('[data-sim-preset]'));
  const slider = document.getElementById('sim-weight-slider');
  const grossEl = document.getElementById('sim-gross-readout');
  const tareEl = document.getElementById('sim-tare-readout');
  const netEl = document.getElementById('sim-net-readout');
  const stationEl = document.getElementById('sim-station');
  const sendBtn = document.getElementById('sim-send-btn');
  const randomBtn = document.getElementById('sim-random-btn');
  const quickBtns = Array.from(section.querySelectorAll('[data-sim-quick]'));
  const pipeSteps = Array.from(section.querySelectorAll('[data-pipe]'));

  const labelCard = document.getElementById('sim-label-card');
  const latencyBadge = document.getElementById('sim-latency-badge');
  const lblProduct = document.getElementById('lbl-product');
  const lblCert = document.getElementById('lbl-cert');
  const lblLot = document.getElementById('lbl-lot');
  const lblExpiry = document.getElementById('lbl-expiry');
  const lblNet = document.getElementById('lbl-net');
  const lblBars = document.getElementById('lbl-barcode-bars');
  const lblGs1 = document.getElementById('lbl-gs1-text');
  const logList = document.getElementById('sim-log-list');
  const logCount = document.getElementById('sim-log-count');

  let activePreset = PRESETS[0];
  let serialCounter = 1;

  const syncReadout = () => {
    const gross = Number(slider?.value || activePreset.defaultGross);
    const net = Math.max(0.1, gross - activePreset.tare);
    if (grossEl) grossEl.textContent = gross.toFixed(2);
    if (tareEl) tareEl.textContent = activePreset.tare.toFixed(2);
    if (netEl) netEl.textContent = net.toFixed(2);
    return { gross, net };
  };

  presetBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-sim-preset');
      const found = PRESETS.find((p) => p.id === id);
      if (!found) return;
      activePreset = found;

      presetBtns.forEach((b) => {
        const isSel = b === btn;
        b.className = `sim-preset-btn flex items-center justify-between gap-3 rounded-2xl border px-4 py-3 text-left transition-all ${
          isSel
            ? 'border-[#ebab66] bg-white/15 text-white'
            : 'border-white/10 bg-white/5 text-white/75 hover:bg-white/10 hover:text-white'
        }`;
      });

      if (slider) {
        slider.min = String(found.minGross);
        slider.max = String(found.maxGross);
        slider.value = String(found.defaultGross);
      }
      if (stationEl) stationEl.textContent = found.station;
      syncReadout();
    });
  });

  slider?.addEventListener('input', syncReadout);

  quickBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      if (!slider) return;
      const val = Number(btn.getAttribute('data-sim-quick'));
      const clamped = Math.min(activePreset.maxGross, Math.max(activePreset.minGross, val));
      slider.value = clamped.toFixed(2);
      syncReadout();
    });
  });

  randomBtn?.addEventListener('click', () => {
    if (!slider) return;
    const span = activePreset.maxGross - activePreset.minGross;
    const rand = activePreset.minGross + Math.random() * span;
    slider.value = (Math.round(rand * 20) / 20).toFixed(2);
    syncReadout();
  });

  sendBtn?.addEventListener('click', () => {
    serialCounter += 1;
    const { net } = syncReadout();
    const gs1 = buildGs1String(activePreset, net, serialCounter);
    const latency = 158 + ((serialCounter * 13) % 34);
    const serialPad = String(serialCounter).padStart(4, '0');

    // Animate 4 pipeline steps cleanly
    pipeSteps.forEach((el, idx) => {
      el.classList.remove('border-[#ebab66]', 'bg-[#ebab66]/20', 'text-white');
      setTimeout(() => {
        el.classList.add('border-[#ebab66]', 'bg-[#ebab66]/20', 'text-white');
      }, idx * 45);
    });

    // Update Thermal Label
    if (lblProduct) lblProduct.textContent = activePreset.name;
    if (lblCert) lblCert.textContent = activePreset.cert;
    if (lblLot) lblLot.textContent = activePreset.lot;
    if (lblExpiry) lblExpiry.textContent = activePreset.expiryHuman;
    if (lblNet) lblNet.textContent = `${net.toFixed(2)} KG`;
    if (lblBars) lblBars.innerHTML = renderSvgBarcode(gs1);
    if (lblGs1) lblGs1.textContent = gs1;
    if (latencyBadge) latencyBadge.textContent = `Printed · ${latency} ms · :9100`;

    if (gsap && labelCard) {
      gsap.fromTo(
        labelCard,
        { y: -14, opacity: 0.5, scale: 0.98 },
        { y: 0, opacity: 1, scale: 1, duration: 0.45, ease: 'power3.out' },
      );
    }

    if (logList) {
      const li = document.createElement('li');
      li.className = 'flex items-center justify-between gap-2 rounded-xl bg-[#ebab66]/15 px-3 py-2 text-white';
      li.innerHTML = `<span>#${serialPad} · LOT ${activePreset.lot} · ${net.toFixed(2)} kg</span><span class="text-[#c7d2ac]">ZPL OK · ${latency} ms</span>`;
      logList.prepend(li);
    }
    if (logCount) {
      logCount.textContent = `${serialCounter} BOXES LOGGED`;
    }
  });

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!reduced && gsap && ScrollTrigger) {
    gsap.from(section.querySelectorAll('.scale-reveal > *'), {
      y: 24,
      opacity: 0,
      duration: 0.85,
      stagger: 0.1,
      ease: 'power3.out',
      scrollTrigger: { trigger: section, start: 'top 80%', once: true },
    });
  }
}
