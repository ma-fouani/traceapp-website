import { MEDIA } from '../data/media.js';

export function renderFooter() {
  return `
  <section
    id="contact"
    data-chapter="8"
    data-chapter-title="Walkthrough & Footer"
    class="noise-overlay noise-strong relative overflow-hidden pt-20 pb-8 text-white lg:pt-28 lg:pb-10"
    style="background: radial-gradient(120% 90% at 18% 15%, #bfdfff 0%, #5b6d85 38%, #182942 72%, #0f1b2d 100%);"
  >
    <!-- Soft atmospheric color clouds (traced.life pre-footer inspiration) -->
    <div
      class="frost-abs pointer-events-none left-[-10%] top-[8%] h-[420px] w-[420px] rounded-full bg-[#e8f3ff]/30 blur-[110px]"
      aria-hidden="true"
    ></div>
    <div
      class="frost-abs pointer-events-none right-[-8%] top-[18%] h-[380px] w-[380px] rounded-full bg-[#3e97ff]/25 blur-[120px]"
      aria-hidden="true"
    ></div>

    <!-- Echoing Horizontal Halal Traceability Timeline -->
    <div class="relative z-[2] flex items-center" aria-hidden="true">
      <div class="h-px flex-1 bg-white/30"></div>
      <div class="glass-frost-dark mx-4 inline-flex items-center gap-3 rounded-full px-4 py-2 text-white">
        <span class="amber-dot relative z-[2]" style="width:7px;height:7px"></span>
        <span class="relative z-[2] font-mono-tech text-[10.5px] uppercase tracking-[0.12em]">
          SLAUGHTER · COLD CHAIN · HALAL CERTIFIED · AUDIT READY
        </span>
      </div>
      <div class="h-px flex-1 bg-white/30"></div>
    </div>

    <!-- Pre-footer Conversion Block -->
    <div class="site-container relative z-[2] py-16 text-center lg:py-24">
      <span class="mono-pill mono-pill--glass">DEPLOY IN YOUR FACILITY</span>
      <h2 class="h1-editorial mx-auto mt-6 max-w-[16ch] text-white">
        Run your plant with total clarity.
      </h2>
      <p class="mx-auto mt-5 max-w-[50ch] text-[16px] leading-relaxed text-white/85">
        Visual traceability, live production costing, 3D cold storage, FEFO allocation, and demand forecasting — unified in one browser workspace.
      </p>

      <div class="mt-9 flex flex-wrap items-center justify-center gap-3.5">
        <button type="button" id="open-demo-modal-btn" class="btn-pill shadow-2xl">
          <span>Schedule a Walkthrough</span>
          <i data-lucide="arrow-right" class="h-4 w-4"></i>
        </button>

        <button
          type="button"
          data-presenter-restart
          class="btn-pill btn-pill--ghost border-white/40 bg-white/10 text-white backdrop-blur-md hover:bg-white/20 hover:text-white"
        >
          <i data-lucide="rotate-ccw" class="h-4 w-4"></i>
          <span>Back to Top</span>
        </button>
      </div>
    </div>

    <!-- Inset Rounded White Footer Card (signature traced.life footer) -->
    <footer class="site-container relative z-[2]">
      <div class="rounded-[28px] bg-white p-7 text-[#182942] shadow-2xl sm:p-10 lg:rounded-[36px] lg:p-12">
        <div class="grid gap-10 lg:grid-cols-12">
          <!-- Brand Column -->
          <div class="lg:col-span-4">
            <div class="flex items-center gap-3">
              <img src="${MEDIA.screenshots.logo}" alt="TraceApp" class="h-8 w-8 rounded-full object-contain" />
              <span class="font-sans-ui text-xl font-bold tracking-tight text-[#0f1b2d]">TraceApp</span>
            </div>
            <p class="mt-4 max-w-[30ch] font-serif-display text-2xl leading-snug text-[#0f1b2d]">
              Clarity on the floor. Proof in every carton.
            </p>
            <p class="mt-3 text-[13px] text-[#475569]">
              Multi-level traceability, seamless production tracking, 3D inventory intelligence, and smart forecasting built for Halal meat &amp; poultry plants.
            </p>
          </div>

          <!-- 3 Navigation Columns -->
          <div class="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-6">
            <div>
              <div class="font-mono-tech text-[10.5px] uppercase tracking-[0.12em] text-[#5b6d85]">Platform</div>
              <ul class="mt-3.5 space-y-2.5 text-[14px] font-medium">
                <li><a href="#overview" data-nav-jump="#overview" class="hover:text-[#0095ff]">Overview</a></li>
                <li><a href="#difference" data-nav-jump="#difference" class="hover:text-[#0095ff]">The Difference</a></li>
                <li><a href="#how-it-works" data-nav-jump="#how-it-works" class="hover:text-[#0095ff]">Capabilities</a></li>
              </ul>
            </div>

            <div>
              <div class="font-mono-tech text-[10.5px] uppercase tracking-[0.12em] text-[#5b6d85]">Capabilities</div>
              <ul class="mt-3.5 space-y-2.5 text-[14px] font-medium">
                <li><a href="#before-after" data-nav-jump="#before-after" class="hover:text-[#0095ff]">Legacy vs. TraceApp</a></li>
                <li><a href="#warehouse-twin" data-nav-jump="#warehouse-twin" class="hover:text-[#0095ff]">3D Twin &amp; Live UI</a></li>
                <li><a href="#halal-ready" data-nav-jump="#halal-ready" class="hover:text-[#0095ff]">Halal Standard</a></li>
              </ul>
            </div>

            <div>
              <div class="font-mono-tech text-[10.5px] uppercase tracking-[0.12em] text-[#5b6d85]">Executive</div>
              <ul class="mt-3.5 space-y-2.5 text-[14px] font-medium">
                <li><a href="#halal-ready" data-nav-jump="#halal-ready" class="hover:text-[#0095ff]">HMA · ISNA · HQC</a></li>
                <li>
                  <button type="button" data-presenter-toggle class="text-left hover:text-[#0095ff]">
                    Guided Slide Mode (P)
                  </button>
                </li>
                <li>
                  <button type="button" id="footer-demo-link" class="text-left hover:text-[#0095ff]">
                    Schedule Plant Audit
                  </button>
                </li>
              </ul>
            </div>
          </div>

          <!-- Right Executive Domain & Quick Links -->
          <div class="flex flex-col justify-between lg:col-span-2 lg:items-end">
            <div class="flex items-center gap-2">
              <span class="mono-pill mono-pill--sage">Bilingual EN / FR</span>
            </div>
            <div class="mt-6 text-left lg:text-right">
              <div class="font-mono-tech text-[10px] uppercase tracking-[0.1em] text-[#5b6d85]">Enterprise Ready</div>
              <div class="mt-1 text-[13.5px] font-semibold text-[#0f1b2d]">Multi-Branch · RBAC · SQL</div>
            </div>
          </div>
        </div>

        <!-- Bottom Divider Row -->
        <div class="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-[#182942]/15 pt-6 text-[12.5px] text-[#475569]">
          <div>© 2026 TraceApp (MiTrace). All rights reserved.</div>
          <div class="mono-pill mono-pill--sage">3D Warehouse · FEFO · Forecasting · .NET 10</div>
          <div>HMA · ISNA · HQC Ready · HACCP &amp; ISO 22000</div>
        </div>
      </div>
    </footer>

    <!-- Below-Card Disclaimer -->
    <p class="site-container relative z-[2] mt-5 text-center font-mono-tech text-[10.5px] uppercase tracking-[0.09em] text-white/75">
      Built exclusively for Halal livestock abattoirs, cutting facilities, and further processors — 100% certified beef, lamb, and poultry architecture.
    </p>

    <!-- Lightweight Grainy Frost Demo Walkthrough Modal -->
    <div
      id="demo-request-modal"
      role="dialog"
      aria-modal="true"
      aria-labelledby="demo-modal-title"
      class="glass-frost-dark noise-strong fixed inset-0 z-[85] hidden items-center justify-center p-4"
      style="position:fixed"
    >
      <div class="glass-frost relative z-[2] w-full max-w-lg rounded-[28px] p-6 text-[#0f1b2d] shadow-2xl sm:p-8">
        <div class="relative z-[2]">
          <div class="flex items-start justify-between gap-4">
            <div>
              <span class="mono-pill mono-pill--dark">Live Facility Walkthrough</span>
              <h3 id="demo-modal-title" class="h3-editorial mt-3 text-[#0f1b2d]">Schedule your plant demo.</h3>
            </div>
            <button type="button" id="close-demo-modal-btn" aria-label="Close modal" class="grid h-9 w-9 place-items-center rounded-full bg-white text-[#0f1b2d] shadow-sm hover:bg-[#3e97ff] hover:text-white">
              <i data-lucide="x" class="h-4 w-4"></i>
            </button>
          </div>

          <form id="demo-request-form" class="mt-6 space-y-4">
            <div>
              <label for="demo-company" class="block font-mono-tech text-[10.5px] uppercase tracking-[0.1em] text-[#182942]">Plant / Company Name</label>
              <input id="demo-company" required type="text" placeholder="e.g. Al-Noor Halal Poultry Processing" class="mt-1.5 w-full rounded-xl border border-[#182942]/20 bg-white/85 px-4 py-2.5 text-[14px] text-[#0f1b2d] focus:border-[#0f1b2d] focus:outline-none" />
            </div>
            <div class="grid gap-4 sm:grid-cols-2">
              <div>
                <label for="demo-email" class="block font-mono-tech text-[10.5px] uppercase tracking-[0.1em] text-[#182942]">Work Email</label>
                <input id="demo-email" required type="email" placeholder="ops@yourplant.com" class="mt-1.5 w-full rounded-xl border border-[#182942]/20 bg-white/85 px-4 py-2.5 text-[14px] text-[#0f1b2d] focus:border-[#0f1b2d] focus:outline-none" />
              </div>
              <div>
                <label for="demo-cert" class="block font-mono-tech text-[10.5px] uppercase tracking-[0.1em] text-[#182942]">Halal Body</label>
                <select id="demo-cert" class="mt-1.5 w-full rounded-xl border border-[#182942]/20 bg-white/85 px-4 py-2.5 text-[14px] text-[#0f1b2d] focus:border-[#0f1b2d] focus:outline-none">
                  <option>HMA (Halal Monitoring Authority)</option>
                  <option>ISNA Halal Certification</option>
                  <option>HQC / Regional Certifier</option>
                </select>
              </div>
            </div>
            <button type="submit" class="btn-pill btn-pill--dark w-full justify-center py-3.5">
              <span>Request Facility Walkthrough</span>
              <i data-lucide="check" class="h-4 w-4"></i>
            </button>
          </form>

          <div id="demo-success-state" class="mt-6 hidden rounded-2xl bg-white/85 p-5 text-center">
            <span class="mono-pill mono-pill--sage">Request Prepared</span>
            <p class="mt-3 font-serif-display text-2xl text-[#0f1b2d]">Thank you — your facility profile is queued.</p>
            <p class="mt-1.5 text-[13.5px] text-[#475569]">Our team will reach out with a tailored production, 3D warehouse, and forecasting walkthrough.</p>
          </div>
        </div>
      </div>
    </div>
  </section>`;
}

export function initFooter(gsap, ScrollTrigger) {
  const section = document.getElementById('contact');
  const modal = document.getElementById('demo-request-modal');
  const openBtn = document.getElementById('open-demo-modal-btn');
  const footerLink = document.getElementById('footer-demo-link');
  const closeBtn = document.getElementById('close-demo-modal-btn');
  const form = document.getElementById('demo-request-form');
  const success = document.getElementById('demo-success-state');

  const openModal = () => {
    if (!modal) return;
    modal.classList.remove('hidden');
    modal.classList.add('flex');
    document.body.dataset.modalOpen = 'true';
    document.documentElement.style.overflow = 'hidden';
  };

  const closeModal = () => {
    if (!modal) return;
    modal.classList.add('hidden');
    modal.classList.remove('flex');
    delete document.body.dataset.modalOpen;
    document.documentElement.style.overflow = '';
  };

  openBtn?.addEventListener('click', openModal);
  footerLink?.addEventListener('click', openModal);
  closeBtn?.addEventListener('click', closeModal);
  modal?.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal && !modal.classList.contains('hidden')) {
      e.stopPropagation();
      closeModal();
    }
  });

  form?.addEventListener('submit', (e) => {
    e.preventDefault();
    form.classList.add('hidden');
    success?.classList.remove('hidden');
  });

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!reduced && gsap && ScrollTrigger && section) {
    gsap.from(section.querySelector('footer'), {
      y: 36,
      opacity: 0,
      duration: 0.9,
      ease: 'power3.out',
      scrollTrigger: { trigger: section.querySelector('footer'), start: 'top 90%', once: true },
    });
  }
}
