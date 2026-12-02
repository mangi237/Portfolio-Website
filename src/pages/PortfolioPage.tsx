import { useState } from 'react';
import { ResilientImage } from '../components/ResilientImage';
import { useStudio } from '../context/StudioContext';
import { IMAGES, INITIAL_SKILLS } from '../data/initialData';

type SkillFilter = 'all' | 'languages' | 'frontend' | 'backend' | 'pitch';

const SKILL_TABS: { id: SkillFilter; label: string }[] = [
  { id: 'all', label: 'All Capabilities ⚡' },
  { id: 'languages', label: 'Languages 💻' },
  { id: 'frontend', label: 'Web & Mobile 📱' },
  { id: 'backend', label: 'Backend & Cloud ☁️' },
  { id: 'pitch', label: 'Athletic Pitch Skills ⚽' },
];

export function PortfolioPage() {
  const { navigate, status, setCvModalOpen, setContactModalOpen } = useStudio();
  const [skillFilter, setSkillFilter] = useState<SkillFilter>('all');

  const visibleSkills =
    skillFilter === 'all'
      ? INITIAL_SKILLS
      : INITIAL_SKILLS.filter((s) => s.categories.includes(skillFilter));

  const scrollToProducts = () => {
    const el = document.getElementById('flagship-products');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="flex flex-col w-full">
      {/* Top Hero & Profile Kinetic Stage */}
      <section className="w-full max-w-[1280px] mx-auto px-gutter py-space-lg lg:py-space-xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-lg items-center">
          {/* Left Column: Personal Ethos & Pitch Hooks */}
          <div className="lg:col-span-7 flex flex-col items-start gap-space-md">
            <div className="inline-flex flex-wrap items-center gap-2 bg-surface-container-high px-space-md py-space-xs rounded-full shadow-[0_2px_0_rgba(23,28,38,0.06)]">
              <span className="w-2.5 h-2.5 rounded-full bg-primary-container animate-pulse"></span>
              <span className="font-label-caps text-label-caps text-on-surface uppercase tracking-wider">
                ⚡ Youth Founder • QA &amp; Frontend Engineer • Athlete #2
              </span>
            </div>

            <h1 className="font-display-hero text-headline-lg lg:text-display-hero text-on-surface leading-[1.05] tracking-tight text-balance">
              “I dared to believe. Watch me take the{' '}
              <span className="text-primary-container underline decoration-secondary-container decoration-wavy decoration-2">
                boldest
              </span>{' '}
              step.”
            </h1>

            <p className="font-body-lg text-body-lg text-on-surface-variant max-w-[580px]">
              Building healthcare software for Africa, sprinting down the right wing as a relentless
              wing-back, and architecting resilient web platforms. Learning, shipping, and daring
              every single day from Douala to the world.
            </p>

            {/* Kinetic Action Row */}
            <div className="flex flex-wrap items-center gap-space-sm pt-space-xs">
              <button
                type="button"
                onClick={scrollToProducts}
                className="inline-flex items-center gap-space-xs bg-primary-container text-on-primary font-label-lg text-label-lg px-space-lg py-space-sm rounded-full shadow-[0_4px_0_#b02f00] hover:-translate-y-0.5 hover:shadow-[0_6px_0_#b02f00] active:translate-y-1 active:shadow-[0_1px_0_#b02f00] transition-all duration-150 cursor-pointer whitespace-nowrap"
              >
                <span>Explore Products</span>
                <span className="material-symbols-outlined text-lg">rocket_launch</span>
              </button>

              <button
                type="button"
                onClick={() => navigate('football')}
                className="inline-flex items-center gap-space-xs bg-secondary-fixed text-on-secondary-fixed font-label-lg text-label-lg px-space-md py-space-sm rounded-full shadow-[0_4px_0_#00531e] hover:bg-secondary-fixed-dim hover:-translate-y-0.5 hover:shadow-[0_6px_0_#00531e] active:translate-y-1 active:shadow-[0_1px_0_#00531e] transition-all duration-150 cursor-pointer whitespace-nowrap"
              >
                <span>Pitch Passion (#2)</span>
                <span className="material-symbols-outlined text-lg">sports_soccer</span>
              </button>

              <button
                type="button"
                onClick={() => setCvModalOpen(true)}
                className="inline-flex items-center gap-space-xs bg-surface-container-lowest text-on-surface font-label-md text-label-md px-space-md py-space-sm rounded-full shadow-[0_3px_0_rgba(23,28,38,0.12)] hover:bg-surface-container transition-all cursor-pointer whitespace-nowrap"
              >
                <span className="material-symbols-outlined text-base text-primary">download</span>
                <span>CV Dossier</span>
              </button>
            </div>

            {/* Live Contact & Status Strip */}
            <div className="flex flex-wrap items-center gap-y-2 gap-x-4 pt-space-sm text-on-surface-variant font-body-sm text-body-sm">
              <div className="flex items-center gap-1.5 bg-surface-container-lowest px-3 py-1.5 rounded-full shadow-sm">
                <span
                  className={`w-2 h-2 rounded-full ${
                    status.contractsActive ? 'bg-secondary' : 'bg-outline'
                  }`}
                ></span>
                <span
                  className={`font-label-caps text-label-caps uppercase font-bold ${
                    status.contractsActive ? 'text-secondary' : 'text-on-surface-variant'
                  }`}
                >
                  {status.contractsActive
                    ? 'Open for Impact & Contracts'
                    : 'Booked on Active Sprint'}
                </span>
              </div>
              <a
                href="tel:+237672638094"
                className="flex items-center gap-1.5 hover:text-primary transition-colors"
              >
                <span className="material-symbols-outlined text-sm text-outline">call</span>
                <span className="font-label-md text-label-md text-on-surface tabular-nums">
                  +237 672 638 094
                </span>
              </a>
              <a
                href="mailto:mangilerinelasliejr@gmail.com"
                className="flex items-center gap-1.5 hover:text-primary transition-colors"
              >
                <span className="material-symbols-outlined text-sm text-outline">mail</span>
                <span className="font-label-md text-label-md text-on-surface">
                  mangilerinelasliejr@gmail.com
                </span>
              </a>
            </div>
          </div>

          {/* Right Column: Bespoke Portrait Stage with Tactile Floating Pills */}
          <div className="lg:col-span-5 relative flex justify-center items-center">
            <div className="absolute w-72 h-72 bg-primary-fixed rounded-full blur-3xl opacity-60 -z-10 translate-y-6"></div>
            <div className="absolute w-60 h-60 bg-secondary-fixed rounded-full blur-2xl opacity-40 -z-10 -translate-x-12 -translate-y-8"></div>

            <div className="relative w-full max-w-[380px] bg-surface-container-lowest p-3 rounded-xl shadow-[0_12px_36px_-6px_rgba(23,28,38,0.12)]">
              <div className="relative w-full aspect-[4/5] rounded-lg overflow-hidden bg-surface-container">
                <ResilientImage
                  src={IMAGES.portrait}
                  alt="Mangi Lerine Laslie Jr."
                  className="w-full h-full object-cover object-top hover:scale-105 transition-transform duration-500 ease-out"
                  fallbackLabel="Mangi Lerine Laslie Jr."
                />
                <div className="absolute inset-0 bg-gradient-to-t from-inverse-surface/60 via-transparent to-transparent"></div>
                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-surface-container-lowest">
                  <span className="font-label-md text-label-md">Douala Tech Quarter</span>
                  <span className="font-label-caps text-label-caps bg-primary-container text-on-primary px-2 py-0.5 rounded-full uppercase font-bold">
                    Age 19
                  </span>
                </div>
              </div>

              {/* Badge 1: Founder @ nanoLabs */}
              <div className="absolute -top-4 -left-4 bg-surface-container-lowest text-on-surface px-space-sm py-1.5 rounded-full shadow-[0_4px_16px_rgba(23,28,38,0.14)] flex items-center gap-2 -rotate-3 hover:rotate-0 transition-transform">
                <span className="text-base">🧪</span>
                <span className="font-label-md text-label-md font-bold text-primary-container">
                  Founder @ nanoLabs
                </span>
              </div>

              {/* Badge 2: Right Back #2 & Winger */}
              <button
                type="button"
                onClick={() => navigate('football')}
                className="absolute top-1/2 -right-4 sm:-right-6 bg-inverse-surface text-inverse-on-surface px-space-sm py-1.5 rounded-full shadow-[0_6px_20px_rgba(23,28,38,0.2)] flex items-center gap-1.5 rotate-6 hover:rotate-0 transition-transform cursor-pointer"
              >
                <span className="text-secondary-fixed">⚽</span>
                <span className="font-label-caps text-label-caps uppercase text-secondary-fixed tracking-wider">
                  No. 2 Wing-Back
                </span>
              </button>

              {/* Badge 3: 10K+ Installs Metric */}
              <div className="absolute -bottom-4 right-6 bg-secondary-fixed text-on-secondary-fixed px-space-md py-1.5 rounded-full shadow-[0_4px_16px_rgba(0,110,42,0.2)] flex items-center gap-1.5 -rotate-1 hover:scale-105 transition-transform">
                <span className="material-symbols-outlined text-sm font-bold">verified</span>
                <span className="font-label-md text-label-md font-bold tabular-nums">
                  10,000+ App Installs
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Athletic Telemetry & Tech Metric Ribbon */}
      <section className="w-full max-w-[1280px] mx-auto px-gutter py-space-md">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-space-sm">
          <div className="bg-surface-container-lowest p-space-md rounded-xl shadow-[0_2px_12px_rgba(23,28,38,0.04)] flex flex-col">
            <span className="font-label-caps text-label-caps text-outline uppercase">
              Sprint Velocity
            </span>
            <div className="flex items-baseline gap-1 mt-1">
              <span className="font-display-hero text-headline-md lg:text-headline-lg font-bold text-secondary tabular-nums">
                32.4
              </span>
              <span className="font-label-md text-label-md text-on-surface-variant font-semibold">
                km/h
              </span>
            </div>
            <p className="font-body-sm text-body-sm text-on-surface-variant mt-1">
              Right flank rapid transition rate
            </p>
          </div>

          <div className="bg-surface-container-lowest p-space-md rounded-xl shadow-[0_2px_12px_rgba(23,28,38,0.04)] flex flex-col">
            <span className="font-label-caps text-label-caps text-outline uppercase">
              Software Ventures
            </span>
            <div className="flex items-baseline gap-1 mt-1">
              <span className="font-display-hero text-headline-md lg:text-headline-lg font-bold text-primary-container tabular-nums">
                05+
              </span>
              <span className="font-label-md text-label-md text-on-surface-variant font-semibold">
                Live
              </span>
            </div>
            <p className="font-body-sm text-body-sm text-on-surface-variant mt-1">
              Health, Transit, AdTech &amp; Retail
            </p>
          </div>

          <div className="bg-surface-container-lowest p-space-md rounded-xl shadow-[0_2px_12px_rgba(23,28,38,0.04)] flex flex-col">
            <span className="font-label-caps text-label-caps text-outline uppercase">
              Production Uptime
            </span>
            <div className="flex items-baseline gap-1 mt-1">
              <span className="font-display-hero text-headline-md lg:text-headline-lg font-bold text-on-surface tabular-nums">
                99.8%
              </span>
            </div>
            <p className="font-body-sm text-body-sm text-on-surface-variant mt-1">
              Clean QA pipelines &amp; test suites
            </p>
          </div>

          <div className="bg-surface-container-lowest p-space-md rounded-xl shadow-[0_2px_12px_rgba(23,28,38,0.04)] flex flex-col">
            <span className="font-label-caps text-label-caps text-outline uppercase">
              Daily Commitment
            </span>
            <div className="flex items-baseline gap-1 mt-1">
              <span className="font-display-hero text-headline-md lg:text-headline-lg font-bold text-tertiary tabular-nums">
                100%
              </span>
            </div>
            <p className="font-body-sm text-body-sm text-on-surface-variant mt-1">
              Faith, grit &amp; radical optimism
            </p>
          </div>
        </div>
      </section>

      {/* Section 2: Verified Products & Architecture Showcase */}
      <section className="w-full max-w-[1280px] mx-auto px-gutter py-space-xl" id="flagship-products">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-space-sm mb-space-lg">
          <div className="flex flex-col gap-1">
            <div className="inline-flex items-center gap-2">
              <span className="w-3 h-1 bg-primary-container rounded-full"></span>
              <span className="font-label-caps text-label-caps uppercase text-primary font-bold tracking-widest">
                Lab Inventions &amp; Shipped Code
              </span>
            </div>
            <h2 className="font-headline-lg text-headline-md lg:text-headline-lg text-on-surface tracking-tight">
              Engineered for Real Human Needs
            </h2>
          </div>
          <p className="font-body-md text-body-md text-on-surface-variant max-w-[420px]">
            From clinics in Douala to thousands using daily transit and viral status monetization.
            Every line tested and deployed.
          </p>
        </div>

        {/* Product Grid: Asymmetric Bento arrangement */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-space-md">
          {/* CARD 1: FLAGSHIP nanoLabs Healthcare */}
          <div className="lg:col-span-2 bg-surface-container-lowest rounded-xl p-space-lg shadow-[0_4px_24px_rgba(23,28,38,0.06)] hover:shadow-[0_12px_32px_-4px_rgba(255,87,34,0.12)] transition-all duration-300 flex flex-col justify-between group">
            <div className="flex flex-col gap-space-sm">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-space-xs">
                  <span className="bg-primary-fixed text-on-primary-fixed px-space-sm py-0.5 rounded-full font-label-caps text-label-caps uppercase font-bold">
                    Flagship Project 🧬
                  </span>
                  <span className="bg-secondary-fixed text-on-secondary-fixed px-space-xs py-0.5 rounded-full font-label-caps text-label-caps uppercase font-bold">
                    Production Live
                  </span>
                </div>
                <a
                  className="inline-flex items-center gap-1 font-label-md text-label-md text-primary-container hover:text-primary font-bold"
                  href="https://nano-labs.vercel.app"
                  rel="noreferrer"
                  target="_blank"
                >
                  <span>nano-labs.vercel.app</span>
                  <span className="material-symbols-outlined text-sm">open_in_new</span>
                </a>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center gap-4 pt-1">
                <div className="w-40 h-16 rounded-lg overflow-hidden bg-[#0a0e1a] shrink-0 shadow-sm flex items-center justify-center">
                  <ResilientImage
                    src={IMAGES.nanolabsLogo}
                    alt="nanoLabs Official Logo"
                    className="w-full h-full object-contain p-1.5"
                    fallbackLabel="nanoLabs"
                  />
                </div>
                <h3 className="font-headline-md text-headline-md text-on-surface group-hover:text-primary-container transition-colors">
                  nanoLabs Healthcare &amp; LIMS Diagnostic Hub
                </h3>
              </div>
              <p className="font-body-md text-body-md text-on-surface-variant">
                Full-stack laboratory information management system (LIMS) and B2B2C clinic discovery
                platform. Solves critical patient sample turnaround times, booking transparency, and
                lab test verification across Central Africa.
              </p>

              <div className="flex flex-wrap gap-1.5 pt-2">
                {['Next.js 14', 'TypeScript', 'Supabase PG', 'TailwindCSS', 'Node.js Engine'].map(
                  (tech) => (
                    <span
                      key={tech}
                      className="bg-surface-container px-2.5 py-1 rounded-full font-label-caps text-label-caps text-on-surface"
                    >
                      {tech}
                    </span>
                  )
                )}
              </div>
            </div>

            <div className="mt-space-md pt-space-md bg-surface-container-low rounded-lg p-space-md flex flex-wrap items-center justify-between gap-space-sm">
              <div className="flex items-center gap-3">
                <span className="material-symbols-outlined text-primary-container text-2xl">
                  vital_signs
                </span>
                <div>
                  <p className="font-label-lg text-label-lg text-on-surface">
                    Integrated Patient Flow
                  </p>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">
                    Real-time SMS verification &amp; sample barcodes
                  </p>
                </div>
              </div>
              <a
                className="bg-primary-container text-on-primary font-label-md text-label-md px-space-md py-1.5 rounded-full shadow-[0_2px_0_#b02f00] hover:bg-primary transition-all"
                href="https://nano-labs.vercel.app"
                rel="noreferrer"
                target="_blank"
              >
                Launch Demo 🚀
              </a>
            </div>
          </div>

          {/* CARD 2: Eneza AdTech Network */}
          <div className="bg-surface-container-lowest rounded-xl p-space-lg shadow-[0_4px_24px_rgba(23,28,38,0.06)] hover:shadow-[0_12px_32px_-4px_rgba(0,110,42,0.12)] transition-all duration-300 flex flex-col justify-between group">
            <div className="flex flex-col gap-space-sm">
              <div className="flex items-center justify-between">
                <span className="bg-secondary-fixed text-on-secondary-fixed px-space-sm py-0.5 rounded-full font-label-caps text-label-caps uppercase font-bold">
                  Viral AdTech 📲
                </span>
                <span className="font-label-caps text-label-caps text-secondary font-bold">
                  10k+ Downloads
                </span>
              </div>
              <h3 className="font-headline-sm text-headline-sm text-on-surface group-hover:text-secondary transition-colors">
                Eneza AdTech Network
              </h3>
              <p className="font-body-sm text-body-sm text-on-surface-variant">
                Pioneering peer-to-peer WhatsApp status advertising in Cameroon. Everyday users
                monetize their organic viewer impressions with instant mobile money micropayments.
              </p>
              <div className="flex flex-wrap gap-1.5 pt-2">
                {['Flutter', 'Firebase RT', 'MTN MoMo API'].map((t) => (
                  <span
                    key={t}
                    className="bg-surface-container px-2 py-0.5 rounded-full font-label-caps text-label-caps text-on-surface"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
            <div className="mt-space-md pt-space-sm flex items-center justify-between text-outline">
              <span className="font-body-sm text-body-sm">Android Production</span>
              <span className="material-symbols-outlined text-secondary">trending_up</span>
            </div>
          </div>

          {/* CARD 3: Bamzu & Yebo Ecosystem */}
          <div className="bg-surface-container-lowest rounded-xl p-space-lg shadow-[0_4px_24px_rgba(23,28,38,0.06)] hover:shadow-[0_8px_24px_rgba(23,28,38,0.1)] transition-all duration-300 flex flex-col justify-between group">
            <div className="flex flex-col gap-space-sm">
              <div className="flex items-center justify-between">
                <span className="bg-tertiary-fixed text-on-tertiary-fixed px-space-sm py-0.5 rounded-full font-label-caps text-label-caps uppercase font-bold">
                  Commerce &amp; EdTech 🛍️
                </span>
              </div>
              <h3 className="font-headline-sm text-headline-sm text-on-surface group-hover:text-tertiary transition-colors">
                Bamzu &amp; Yebo Ecosystem
              </h3>
              <p className="font-body-sm text-body-sm text-on-surface-variant">
                Multi-tenant e-commerce platform and school tuition ledger. Powers student enrollment
                rosters, fee receipts, and verified merchant storefronts across regional hubs.
              </p>
              <div className="flex flex-wrap gap-1.5 pt-2">
                {['React', 'Node.js', 'PostgreSQL'].map((t) => (
                  <span
                    key={t}
                    className="bg-surface-container px-2 py-0.5 rounded-full font-label-caps text-label-caps text-on-surface"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
            <div className="mt-space-md pt-space-sm flex items-center justify-between text-outline">
              <span className="font-body-sm text-body-sm">Fintech &amp; Commerce</span>
              <span className="material-symbols-outlined text-tertiary">storefront</span>
            </div>
          </div>

          {/* CARD 4: Bookaam & FindAm Rentals */}
          <div className="bg-surface-container-lowest rounded-xl p-space-lg shadow-[0_4px_24px_rgba(23,28,38,0.06)] hover:shadow-[0_8px_24px_rgba(23,28,38,0.1)] transition-all duration-300 flex flex-col justify-between group">
            <div className="flex flex-col gap-space-sm">
              <div className="flex items-center justify-between">
                <span className="bg-surface-container-high text-on-surface px-space-sm py-0.5 rounded-full font-label-caps text-label-caps uppercase font-bold">
                  Mobility &amp; Housing 🚌
                </span>
              </div>
              <h3 className="font-headline-sm text-headline-sm text-on-surface group-hover:text-primary-container transition-colors">
                Bookaam &amp; FindAm Rentals
              </h3>
              <p className="font-body-sm text-body-sm text-on-surface-variant">
                Express intercity bus seat reservation matrix coupled with a verified student
                apartment rental directory tailored for Douala and Yaoundé commuters.
              </p>
              <div className="flex flex-wrap gap-1.5 pt-2">
                {['React Native', 'Mapbox', 'Express'].map((t) => (
                  <span
                    key={t}
                    className="bg-surface-container px-2 py-0.5 rounded-full font-label-caps text-label-caps text-on-surface"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
            <div className="mt-space-md pt-space-sm flex items-center justify-between text-outline">
              <span className="font-body-sm text-body-sm">Travel Logistics</span>
              <span className="material-symbols-outlined text-primary-container">
                directions_bus
              </span>
            </div>
          </div>

          {/* CARD 5: OmeVision QA Architecture */}
          <div className="bg-surface-container-lowest rounded-xl p-space-lg shadow-[0_4px_24px_rgba(23,28,38,0.06)] hover:shadow-[0_8px_24px_rgba(23,28,38,0.1)] transition-all duration-300 flex flex-col justify-between group">
            <div className="flex flex-col gap-space-sm">
              <div className="flex items-center justify-between">
                <span className="bg-surface-variant text-on-surface-variant px-space-sm py-0.5 rounded-full font-label-caps text-label-caps uppercase font-bold">
                  QA &amp; Release Engineering 🛡️
                </span>
                <span className="font-label-caps text-label-caps text-secondary font-bold">
                  Zero Regression
                </span>
              </div>
              <h3 className="font-headline-sm text-headline-sm text-on-surface group-hover:text-secondary transition-colors">
                OmeVision QA Architecture
              </h3>
              <p className="font-body-sm text-body-sm text-on-surface-variant">
                Automated test harnesses, API contract fuzzing, and manual exploratory matrices
                ensuring bulletproof mission-critical client software releases without runtime
                crashes.
              </p>
              <div className="flex flex-wrap gap-1.5 pt-2">
                {['Cypress', 'Jest', 'Postman CLI', 'CI/CD Actions'].map((t) => (
                  <span
                    key={t}
                    className="bg-surface-container px-2 py-0.5 rounded-full font-label-caps text-label-caps text-on-surface"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
            <div className="mt-space-md pt-space-sm flex items-center justify-between text-outline">
              <span className="font-body-sm text-body-sm">Reliability Engineering</span>
              <span className="material-symbols-outlined text-secondary">bug_report</span>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: The Midnight Studio & African Prodigy Mindset */}
      <section className="w-full max-w-[1280px] mx-auto px-gutter py-space-lg">
        <div className="bg-inverse-surface text-inverse-on-surface rounded-xl p-space-lg lg:p-space-xl relative overflow-hidden shadow-[0_12px_36px_rgba(23,28,38,0.18)]">
          <div className="absolute -right-20 -top-20 w-96 h-96 bg-primary-container/20 rounded-full blur-3xl pointer-events-none"></div>
          <div className="absolute -left-20 -bottom-20 w-96 h-96 bg-secondary/20 rounded-full blur-3xl pointer-events-none"></div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-lg items-center relative z-10">
            <div className="lg:col-span-6 flex flex-col gap-space-sm">
              <span className="font-label-caps text-label-caps uppercase tracking-widest text-primary-fixed-dim">
                The Studio Doctrine • Late Night Shifts in Douala
              </span>
              <h2 className="font-headline-lg text-headline-md lg:text-headline-lg text-inverse-on-surface">
                “To Be Loved By Grace.”
              </h2>
              <p className="font-body-lg text-body-lg text-surface-variant">
                When the neon lights click on at 1:00 AM, the VS Code editor turns into our
                personal arena. We do not wait for Silicon Valley validation. We build African
                software with world-class velocity, uncompromising rigor, and sheer joy.
              </p>
              <div className="flex flex-wrap items-center gap-space-sm pt-space-xs">
                <div className="flex items-center gap-2 bg-inverse-surface/80 px-3 py-1.5 rounded-full">
                  <span className="w-2 h-2 rounded-full bg-secondary-fixed"></span>
                  <span className="font-label-md text-label-md text-inverse-on-surface">
                    Focus: Health Diagnostic Speed
                  </span>
                </div>
                <div className="flex items-center gap-2 bg-inverse-surface/80 px-3 py-1.5 rounded-full">
                  <span className="w-2 h-2 rounded-full bg-primary-fixed"></span>
                  <span className="font-label-md text-label-md text-inverse-on-surface tabular-nums">
                    Tackles Won: 89%
                  </span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 flex justify-center">
              <div className="relative w-full max-w-[460px] rounded-lg overflow-hidden shadow-2xl bg-surface-container-highest">
                <ResilientImage
                  src={IMAGES.midnightDesk}
                  alt="Late night coding workstation in Douala running code editor with notebook and glasses"
                  className="w-full aspect-[16/10] object-cover"
                  fallbackLabel="Midnight Compiler • Douala Lab"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-inverse-surface via-transparent to-transparent"></div>
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-inverse-on-surface">
                  <span className="font-label-caps text-label-caps uppercase bg-primary-container text-on-primary px-2.5 py-1 rounded-full font-bold">
                    Midnight Compiler
                  </span>
                  <span className="font-label-md text-label-md text-secondary-fixed font-bold">
                    nanoLabs Core
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 4: Playful Interactive Skills Playground */}
      <section className="w-full max-w-[1280px] mx-auto px-gutter py-space-xl">
        <div className="text-center max-w-[640px] mx-auto mb-space-lg flex flex-col items-center gap-2">
          <span className="font-label-caps text-label-caps uppercase font-bold tracking-widest bg-secondary-container/40 text-on-secondary-container px-3 py-1 rounded-full">
            Stack &amp; Arsenal
          </span>
          <h2 className="font-headline-lg text-headline-md lg:text-headline-lg text-on-surface">
            Every Tool We Mastered to Ship
          </h2>
          <p className="font-body-md text-body-md text-on-surface-variant">
            Click between domains to explore our primary engineering weapons and match-fit
            capabilities.
          </p>
        </div>

        <div className="bg-surface-container-lowest p-space-lg lg:p-space-xl rounded-xl shadow-[0_4px_24px_rgba(23,28,38,0.05)]">
          <div className="flex flex-wrap items-center justify-center gap-space-xs mb-space-lg">
            {SKILL_TABS.map((tab) => {
              const active = skillFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setSkillFilter(tab.id)}
                  className={`font-label-md text-label-md px-space-md py-space-xs rounded-full transition-all cursor-pointer whitespace-nowrap ${
                    active
                      ? 'bg-primary-container text-on-primary shadow-[0_2px_0_#b02f00]'
                      : 'bg-surface-container text-on-surface hover:bg-surface-container-high'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-space-sm">
            {visibleSkills.map((skill) => (
              <div
                key={skill.id}
                className="bg-surface-container-low p-space-md rounded-lg flex flex-col items-center text-center gap-2 hover:-translate-y-0.5 transition-transform"
              >
                <span className={`font-headline-sm text-headline-sm font-bold ${skill.colorClass}`}>
                  {skill.abbr}
                </span>
                <span className="font-label-md text-label-md text-on-surface font-semibold">
                  {skill.name}
                </span>
                <span className="font-label-caps text-label-caps text-outline">
                  {skill.subtitle}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 5: Direct Action Callout Banner */}
      <section className="w-full max-w-[1280px] mx-auto px-gutter pb-space-lg">
        <div className="bg-surface-container p-space-lg lg:p-space-xl rounded-xl flex flex-col md:flex-row items-center justify-between gap-space-lg shadow-[0_4px_20px_rgba(23,28,38,0.04)]">
          <div className="flex flex-col gap-2 max-w-[620px]">
            <span className="font-label-caps text-label-caps uppercase text-primary-container font-bold tracking-widest">
              Always Learning • Ready for Impact
            </span>
            <h3 className="font-headline-md text-headline-md text-on-surface">
              Have an idea or need an engineering engine for your venture?
            </h3>
            <p className="font-body-md text-body-md text-on-surface-variant">
              Whether you want to partner on nanoLabs, deploy cross-platform apps, or recruit a
              hungry wing-back who codes with the same intensity as he sprints, let&apos;s connect.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row items-center gap-space-sm shrink-0">
            <button
              type="button"
              onClick={() => setContactModalOpen(true)}
              className="w-full sm:w-auto text-center bg-primary-container text-on-primary font-label-lg text-label-lg px-space-lg py-space-sm rounded-full shadow-[0_4px_0_#b02f00] hover:bg-primary transition-all cursor-pointer whitespace-nowrap"
            >
              Send a Message ⚡
            </button>
            <button
              type="button"
              onClick={() => navigate('stories')}
              className="w-full sm:w-auto text-center bg-surface-container-lowest text-on-surface font-label-lg text-label-lg px-space-md py-space-sm rounded-full shadow-[0_2px_0_rgba(23,28,38,0.08)] hover:bg-surface-container-high transition-all cursor-pointer whitespace-nowrap"
            >
              Read My Journal 📖
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
