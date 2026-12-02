import { ResilientImage } from '../components/ResilientImage';
import { useStudio } from '../context/StudioContext';
import { IMAGES, PRESS_FEATURES } from '../data/initialData';

export function TrophiesPage() {
  const { trophies, setSelectedPress, setContactModalOpen } = useStudio();

  const extraTrophies = trophies.filter(
    (t) => t.id !== 'douala-health-hack' && t.id !== 'aybf-fellowship'
  );

  return (
    <div className="flex flex-col w-full">
      <div className="w-full max-w-[1280px] mx-auto px-gutter py-space-lg flex flex-col gap-space-xl">
        {/* Hero Showcase Header & Quick Metrics */}
        <section className="flex flex-col gap-space-md pt-space-sm relative">
          <div className="flex flex-wrap items-center justify-between gap-space-sm">
            <div className="inline-flex items-center gap-space-xs bg-tertiary-fixed text-on-tertiary-fixed px-space-md py-space-xs rounded-full shadow-[0_2px_0_rgba(189,135,0,0.4)]">
              <span
                className="material-symbols-outlined text-[1.125rem]"
                style={{ fontVariationSettings: "'FILL' 1" }}
              >
                emoji_events
              </span>
              <span className="font-label-caps text-label-caps uppercase tracking-wider">
                🏆 HONORS &amp; RECOGNITION
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-space-xs">
              <span className="font-label-caps text-label-caps uppercase text-secondary bg-surface-container-high px-space-sm py-1 rounded-full font-bold">
                Douala • Buea • Silicon Mountain
              </span>
              <span className="font-label-caps text-label-caps uppercase bg-primary-container text-on-primary px-space-sm py-1 rounded-full font-bold">
                Age 16 Trailblazer
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-lg items-end">
            <div className="lg:col-span-8 flex flex-col gap-space-xs">
              <h1 className="font-display-hero text-headline-lg lg:text-display-hero text-on-surface tracking-tight leading-tight text-balance">
                Recognitions, Hackathons &amp; Grassroots Impact.
              </h1>
              <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl">
                Proof of high-energy building, winning on stage at 16, and giving back to the
                community across Cameroon with unrelenting kinetic ambition.
              </p>
            </div>

            <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-space-sm">
              <div className="flex-1 bg-surface-container-lowest p-space-md rounded-xl shadow-[0_4px_20px_-2px_rgba(23,28,38,0.05)] flex items-center justify-between">
                <div>
                  <span className="font-label-caps text-label-caps text-on-surface-variant uppercase tracking-widest block">
                    Silicon Mountain 2026
                  </span>
                  <span className="font-headline-md text-headline-md text-primary font-bold tabular-nums">
                    {trophies.length} Trophies
                  </span>
                </div>
                <div className="w-12 h-12 rounded-full bg-primary-fixed flex items-center justify-center text-primary">
                  <span className="material-symbols-outlined text-2xl">military_tech</span>
                </div>
              </div>

              <div className="flex-1 bg-surface-container-lowest p-space-md rounded-xl shadow-[0_4px_20px_-2px_rgba(23,28,38,0.05)] flex items-center justify-between">
                <div>
                  <span className="font-label-caps text-label-caps text-on-surface-variant uppercase tracking-widest block">
                    Adult Literacy Impact
                  </span>
                  <span className="font-headline-md text-headline-md text-secondary font-bold tabular-nums">
                    50+ Learners
                  </span>
                </div>
                <div className="w-12 h-12 rounded-full bg-secondary-container flex items-center justify-center text-on-secondary-container">
                  <span className="material-symbols-outlined text-2xl">volunteer_activism</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SMCon 2026 Double Victory Feature Spotlight */}
        <section className="bg-surface-container-lowest rounded-xl p-space-lg lg:p-space-xl shadow-[0_8px_32px_-4px_rgba(23,28,38,0.08)] relative overflow-hidden">
          <div className="absolute -right-24 -bottom-24 w-96 h-96 bg-primary-container/10 rounded-full blur-3xl pointer-events-none"></div>
          <div className="flex flex-col lg:flex-row items-center gap-space-xl relative z-10">
            <div className="w-full lg:w-5/12 flex flex-col items-center">
              <div className="relative w-full max-w-md rounded-xl overflow-hidden shadow-[0_12px_28px_-6px_rgba(176,47,0,0.2)] bg-surface-container-high group">
                <ResilientImage
                  src={IMAGES.crystalTrophies}
                  alt="SMCon 2026 Crystal Trophies - 1st Place Startup Pitch Contest and 3rd Place Hackathon"
                  className="w-full h-auto object-cover transition-transform duration-300 group-hover:scale-105"
                  fallbackLabel="SMCon 2026 Crystal Hardware"
                />
                <div className="absolute top-space-sm left-space-sm bg-inverse-surface/90 backdrop-blur-md text-inverse-on-surface px-space-sm py-1 rounded-full text-label-caps font-label-caps uppercase flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-secondary-container animate-ping"></span>
                  Live Crystal Hardware
                </div>
              </div>
              <span className="font-label-caps text-label-caps text-on-surface-variant uppercase tracking-widest mt-space-xs">
                Silicon Mountain Conference 2026 • Buea, Cameroon
              </span>
            </div>

            <div className="w-full lg:w-7/12 flex flex-col gap-space-md">
              <div className="flex items-center gap-space-xs">
                <span className="bg-primary-container text-on-primary font-label-caps text-label-caps uppercase px-space-sm py-0.5 rounded-full tracking-wider font-bold">
                  Historic Double Podium
                </span>
                <span className="text-on-surface-variant font-label-md text-label-md">
                  • SMCon &apos;26 Milestone
                </span>
              </div>
              <h2 className="font-headline-lg text-headline-md lg:text-headline-lg text-on-surface leading-tight">
                The Silicon Mountain Double Victory
              </h2>
              <p className="font-body-md text-body-md text-on-surface-variant">
                Two podium finishes in one weekend on Cameroon’s biggest technology and venture
                stage. Competing against seasoned founders and senior engineering teams, nanoLabs
                and ByteCraft took the spotlight through sheer technical execution and clear-eyed
                problem solving.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-space-md mt-space-xs">
                <div className="bg-surface-container-low p-space-md rounded-xl shadow-[0_3px_0_#ff5722] flex flex-col justify-between gap-space-sm">
                  <div className="flex flex-col gap-space-xs">
                    <div className="flex items-center justify-between">
                      <span className="font-label-caps text-label-caps uppercase bg-primary text-on-primary px-space-xs py-0.5 rounded-full font-bold">
                        🏆 1st Place Champion
                      </span>
                      <span className="material-symbols-outlined text-primary-container text-2xl">
                        rocket_launch
                      </span>
                    </div>
                    <h3 className="font-headline-sm text-headline-sm text-on-surface">
                      Startup Pitch Contest
                    </h3>
                    <p className="font-body-sm text-body-sm text-on-surface-variant">
                      Awarded to <strong>nanoLabs</strong> for{' '}
                      <em>&quot;Innovating for a Smarter Africa&quot;</em>. Pitching rapid clinical
                      AI triage and diagnostic software built for African regional clinics.
                    </p>
                  </div>
                  <div className="pt-space-xs flex items-center gap-space-xs text-primary font-label-md text-label-md font-bold">
                    <span>Solo Founder Pitch</span>
                    <span className="material-symbols-outlined text-base">arrow_forward</span>
                  </div>
                </div>

                <div className="bg-surface-container-low p-space-md rounded-xl shadow-[0_3px_0_#006e2a] flex flex-col justify-between gap-space-sm">
                  <div className="flex flex-col gap-space-xs">
                    <div className="flex items-center justify-between">
                      <span className="font-label-caps text-label-caps uppercase bg-secondary text-on-secondary px-space-xs py-0.5 rounded-full font-bold">
                        🥉 3rd Place Podium
                      </span>
                      <span className="material-symbols-outlined text-secondary text-2xl">
                        terminal
                      </span>
                    </div>
                    <h3 className="font-headline-sm text-headline-sm text-on-surface">
                      SMCon &apos;26 Hackathon
                    </h3>
                    <p className="font-body-sm text-body-sm text-on-surface-variant">
                      Awarded to <strong>ByteCraft</strong> (
                      <em>Mangi Lerine Laslie Jr. &amp; Mangi Marvelous</em>). Engineered an
                      autonomous decentralized logistics coordinator during a relentless 48-hour
                      sprint.
                    </p>
                  </div>
                  <div className="pt-space-xs flex items-center gap-space-xs text-secondary font-label-md text-label-md font-bold">
                    <span>&quot;Build • Innovate • Impact&quot;</span>
                    <span className="material-symbols-outlined text-base">check_circle</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Newly Added Studio Honors (if added via Admin Studio) */}
        {extraTrophies.length > 0 && (
          <section className="flex flex-col gap-space-md">
            <div className="flex items-center gap-space-xs">
              <span className="material-symbols-outlined text-primary-container text-2xl">
                workspace_premium
              </span>
              <h2 className="font-headline-md text-headline-md text-on-surface">
                Recently Verified Registry Honors
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-space-md">
              {extraTrophies.map((item) => (
                <div
                  key={item.id}
                  className="bg-surface-container-lowest p-space-md rounded-xl shadow-[0_4px_20px_-2px_rgba(23,28,38,0.05)] flex flex-col justify-between gap-3"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-label-caps text-label-caps uppercase bg-primary-fixed text-on-primary-fixed px-2.5 py-0.5 rounded-full font-bold">
                        {item.badgeText} · {item.year}
                      </span>
                      <span className="font-label-caps text-label-caps text-secondary font-bold">
                        Verified
                      </span>
                    </div>
                    <h3 className="font-headline-sm text-headline-sm text-on-surface mt-2">
                      {item.title}
                    </h3>
                    <p className="font-body-sm text-body-sm text-on-surface-variant mt-1">
                      {item.subtitle}
                    </p>
                  </div>
                  <span className="font-label-caps text-label-caps text-outline uppercase">
                    {item.category}
                  </span>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Keynote Speaking & Stage Engagements */}
        <section className="flex flex-col gap-space-md">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-space-xs">
            <div>
              <span className="font-label-caps text-label-caps uppercase tracking-wider text-primary font-bold">
                Microphone &amp; Mindset
              </span>
              <h2 className="font-headline-lg text-headline-md lg:text-headline-lg text-on-surface">
                Keynote Speaking &amp; Stage Presence
              </h2>
            </div>
            <p className="font-body-sm text-body-sm text-on-surface-variant max-w-md">
              Commanding rooms with high energy, actionable blueprints, and an uncompromising vision
              for youth-driven African tech sovereignty.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-space-lg">
            {/* Stage Card 1 */}
            <div className="bg-surface-container-lowest rounded-xl overflow-hidden shadow-[0_4px_20px_-2px_rgba(23,28,38,0.06)] flex flex-col group hover:shadow-[0_12px_32px_-4px_rgba(255,87,34,0.12)] transition-all duration-300">
              <div className="relative h-72 sm:h-80 overflow-hidden bg-surface-container">
                <ResilientImage
                  src={IMAGES.keynoteStage}
                  alt="Mangi Lerine Laslie Jr. delivering keynote at CITS 2026"
                  className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                  fallbackLabel="CITS 2026 Keynote Stage"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-inverse-surface/80 via-transparent to-transparent"></div>
                <div className="absolute bottom-space-md left-space-md right-space-md flex items-center justify-between text-inverse-on-surface">
                  <span className="font-label-caps text-label-caps uppercase bg-primary-container text-on-primary px-space-sm py-0.5 rounded-full font-bold">
                    Keynote Speaker • CITS 2026
                  </span>
                  <span className="font-label-md text-label-md opacity-90">
                    UNDP Hackathon Stage
                  </span>
                </div>
              </div>

              <div className="p-space-lg flex flex-col gap-space-xs flex-1 justify-between">
                <div className="flex flex-col gap-space-xs">
                  <h3 className="font-headline-md text-headline-md text-on-surface font-bold">
                    &quot;Building Tech for Cameroon: Lessons from a 16-Year-Old Health-Tech
                    Founder&quot;
                  </h3>
                  <p className="font-body-md text-body-md text-on-surface-variant">
                    Addressed hundreds of aspiring software developers, academics, and UNDP
                    delegates. Broke down the architecture behind lightweight diagnostic systems in
                    bandwidth-constrained hospitals, urging African youth to build resilient local
                    infrastructure.
                  </p>
                </div>
                <div className="pt-space-md flex flex-wrap items-center gap-space-xs text-on-surface-variant font-label-md text-label-md">
                  <span className="bg-surface-container px-space-sm py-1 rounded-full">
                    Audience: 400+ Developers
                  </span>
                  <span className="bg-surface-container px-space-sm py-1 rounded-full">
                    Topic: HealthTech &amp; AI
                  </span>
                  <span className="bg-surface-container px-space-sm py-1 rounded-full">
                    Format: Live Keynote + Q&amp;A
                  </span>
                </div>
              </div>
            </div>

            {/* Stage Card 2: Panelist & Youth Voice */}
            <div className="bg-surface-container-lowest rounded-xl overflow-hidden shadow-[0_4px_20px_-2px_rgba(23,28,38,0.06)] flex flex-col group hover:shadow-[0_12px_32px_-4px_rgba(0,110,42,0.12)] transition-all duration-300">
              <div className="relative h-72 sm:h-80 overflow-hidden bg-surface-container">
                <ResilientImage
                  src={IMAGES.panelistStage}
                  alt="Mangi Lerine Laslie Jr. seated on thought-leadership panel at Africa Blockchain Festival"
                  className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                  fallbackLabel="Africa Blockchain Festival Panel"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-inverse-surface/80 via-transparent to-transparent"></div>
                <div className="absolute bottom-space-md left-space-md right-space-md flex items-center justify-between text-inverse-on-surface">
                  <span className="font-label-caps text-label-caps uppercase bg-secondary text-on-secondary px-space-sm py-0.5 rounded-full font-bold">
                    Panelist &amp; Youth Voice
                  </span>
                  <span className="font-label-md text-label-md opacity-90">
                    Africa Blockchain Festival
                  </span>
                </div>
              </div>

              <div className="p-space-lg flex flex-col gap-space-xs flex-1 justify-between">
                <div className="flex flex-col gap-space-xs">
                  <h3 className="font-headline-md text-headline-md text-on-surface font-bold">
                    &quot;Decentralized Transparency &amp; Grassroots Financial Inclusion&quot;
                  </h3>
                  <p className="font-body-md text-body-md text-on-surface-variant">
                    Joined industry executives to debate how distributed consensus protocols can
                    democratize financial access for small informal vendors across West and Central
                    Africa without requiring expensive banking hardware.
                  </p>
                </div>
                <div className="pt-space-md flex flex-wrap items-center gap-space-xs text-on-surface-variant font-label-md text-label-md">
                  <span className="bg-surface-container px-space-sm py-1 rounded-full">
                    Partners: Web3 Bridge &amp; MTN
                  </span>
                  <span className="bg-surface-container px-space-sm py-1 rounded-full">
                    Topic: Web3 &amp; Inclusion
                  </span>
                  <span className="bg-surface-container px-space-sm py-1 rounded-full">
                    Format: Executive Panel
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Bento Section: Academic Excellence & National Distinctions */}
        <section className="flex flex-col gap-space-md">
          <div className="flex items-center gap-space-xs">
            <span className="material-symbols-outlined text-primary text-2xl">school</span>
            <h2 className="font-headline-lg text-headline-md lg:text-headline-lg text-on-surface">
              Academic Honors &amp; National Distinctions
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-space-md">
            <div className="bg-surface-container-lowest p-space-lg rounded-xl shadow-[0_4px_20px_-2px_rgba(23,28,38,0.05)] flex flex-col justify-between gap-space-md">
              <div className="flex flex-col gap-space-xs">
                <div className="w-10 h-10 rounded-full bg-primary-fixed flex items-center justify-center text-primary">
                  <span className="material-symbols-outlined text-xl">award_star</span>
                </div>
                <span className="font-label-caps text-label-caps text-primary uppercase tracking-widest font-bold">
                  State Level Honor
                </span>
                <h3 className="font-headline-sm text-headline-sm text-on-surface">
                  Minister&apos;s Scholarship 2024
                </h3>
                <p className="font-body-sm text-body-sm text-on-surface-variant">
                  Awarded for extraordinary academic excellence at the GCE Ordinary Level across
                  Cameroon.
                </p>
              </div>
              <span className="font-label-caps text-label-caps text-on-surface bg-surface-container px-space-sm py-1 rounded-full self-start">
                National Merit
              </span>
            </div>

            <div className="bg-surface-container-lowest p-space-lg rounded-xl shadow-[0_4px_20px_-2px_rgba(23,28,38,0.05)] flex flex-col justify-between gap-space-md">
              <div className="flex flex-col gap-space-xs">
                <div className="w-10 h-10 rounded-full bg-secondary-container flex items-center justify-center text-secondary">
                  <span className="material-symbols-outlined text-xl">grade</span>
                </div>
                <span className="font-label-caps text-label-caps text-secondary uppercase tracking-widest font-bold">
                  Ordinary Level
                </span>
                <h3 className="font-headline-sm text-headline-sm text-on-surface">
                  Grade A in Computer Science
                </h3>
                <p className="font-body-sm text-body-sm text-on-surface-variant">
                  Permanent induction into School Honour Roll with maximum grade distinctions in
                  computing, algorithms, and logical structures.
                </p>
              </div>
              <span className="font-label-caps text-label-caps text-on-surface bg-surface-container px-space-sm py-1 rounded-full self-start">
                Perfect Score Record
              </span>
            </div>

            <div className="bg-surface-container-lowest p-space-lg rounded-xl shadow-[0_4px_20px_-2px_rgba(23,28,38,0.05)] flex flex-col justify-between gap-space-md">
              <div className="flex flex-col gap-space-xs">
                <div className="w-10 h-10 rounded-full bg-tertiary-fixed flex items-center justify-center text-tertiary">
                  <span className="material-symbols-outlined text-xl">functions</span>
                </div>
                <span className="font-label-caps text-label-caps text-tertiary uppercase tracking-widest font-bold">
                  2026 Rigor Track
                </span>
                <h3 className="font-headline-sm text-headline-sm text-on-surface">
                  GCE Advanced Level
                </h3>
                <p className="font-body-sm text-body-sm text-on-surface-variant">
                  Preparing with intensive focus in Mathematics, Further Mathematics, Physics,
                  Chemistry &amp; Computer Science.
                </p>
              </div>
              <span className="font-label-caps text-label-caps text-on-surface bg-surface-container px-space-sm py-1 rounded-full self-start">
                STEM Quintet
              </span>
            </div>

            <div className="bg-surface-container-lowest p-space-lg rounded-xl shadow-[0_4px_20px_-2px_rgba(23,28,38,0.05)] flex flex-col justify-between gap-space-md">
              <div className="flex flex-col gap-space-xs">
                <div className="w-10 h-10 rounded-full bg-primary-fixed-dim flex items-center justify-center text-primary-container">
                  <span className="material-symbols-outlined text-xl">code</span>
                </div>
                <span className="font-label-caps text-label-caps text-primary uppercase tracking-widest font-bold">
                  Youth Coding Arena
                </span>
                <h3 className="font-headline-sm text-headline-sm text-on-surface">
                  Seven Kids Code Summer Camp
                </h3>
                <p className="font-body-sm text-body-sm text-on-surface-variant">
                  Clinched 2nd Place out of competitive junior builders across Cameroon, building
                  interactive educational micro-tools.
                </p>
              </div>
              <span className="font-label-caps text-label-caps text-on-surface bg-surface-container px-space-sm py-1 rounded-full self-start">
                2nd Place Runner-Up
              </span>
            </div>
          </div>
        </section>

        {/* Community & Civic Impact Grid */}
        <section className="bg-surface-container rounded-xl p-space-lg lg:p-space-xl shadow-inner flex flex-col gap-space-lg">
          <div className="flex flex-col gap-space-xs">
            <div className="inline-flex items-center gap-space-xs">
              <span className="material-symbols-outlined text-secondary text-2xl">favorite</span>
              <span className="font-label-caps text-label-caps uppercase tracking-wider text-secondary font-bold">
                Heartbeat of Douala
              </span>
            </div>
            <h2 className="font-headline-lg text-headline-md lg:text-headline-lg text-on-surface">
              Community &amp; Civic Impact
            </h2>
            <p className="font-body-md text-body-md text-on-surface-variant max-w-2xl">
              True engineering greatness begins when technology empowers the elders, inspires
              younger peers, and enriches neighborhood life.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-space-md">
            <div className="bg-surface-container-lowest rounded-xl p-space-lg shadow-[0_4px_20px_-2px_rgba(23,28,38,0.05)] flex flex-col justify-between gap-space-md">
              <div className="flex flex-col gap-space-sm">
                <div className="flex items-center justify-between">
                  <span className="font-label-caps text-label-caps bg-secondary-container text-on-secondary-container px-space-xs py-0.5 rounded-full font-bold">
                    Co-Founder
                  </span>
                  <span className="material-symbols-outlined text-secondary text-2xl">
                    menu_book
                  </span>
                </div>
                <h3 className="font-headline-sm text-headline-sm text-on-surface">
                  Aunty Bea Learning
                </h3>
                <p className="font-body-md text-body-md text-on-surface-variant">
                  Co-founded an adult literacy initiative alongside his beloved grandmother. Designed
                  simplified visual curriculums and uploaded bite-sized YouTube lessons teaching
                  reading, mobile money safety, and basic digital typing.
                </p>
              </div>
              <div className="bg-surface-container-low p-space-sm rounded-lg flex items-center justify-between">
                <span className="font-body-sm text-body-sm font-semibold text-on-surface">
                  50+ Adults Trained
                </span>
                <span className="material-symbols-outlined text-secondary text-xl">verified</span>
              </div>
            </div>

            <div className="bg-surface-container-lowest rounded-xl p-space-lg shadow-[0_4px_20px_-2px_rgba(23,28,38,0.05)] flex flex-col justify-between gap-space-md">
              <div className="flex flex-col gap-space-sm">
                <div className="flex items-center justify-between">
                  <span className="font-label-caps text-label-caps bg-primary-fixed text-primary px-space-xs py-0.5 rounded-full font-bold">
                    President &amp; Founder
                  </span>
                  <span className="material-symbols-outlined text-primary text-2xl">edit_note</span>
                </div>
                <h3 className="font-headline-sm text-headline-sm text-on-surface">
                  School Reading &amp; Writing Club
                </h3>
                <p className="font-body-md text-body-md text-on-surface-variant">
                  Initiated and led a student-led literary community promoting creative essays,
                  scientific debate, and technical whitepaper analysis to prepare young students for
                  international scholarship essays.
                </p>
              </div>
              <div className="bg-surface-container-low p-space-sm rounded-lg flex items-center justify-between">
                <span className="font-body-sm text-body-sm font-semibold text-on-surface">
                  Weekly Workshops
                </span>
                <span className="material-symbols-outlined text-primary text-xl">
                  auto_stories
                </span>
              </div>
            </div>

            <div className="bg-surface-container-lowest rounded-xl p-space-lg shadow-[0_4px_20px_-2px_rgba(23,28,38,0.05)] flex flex-col justify-between gap-space-md">
              <div className="flex flex-col gap-space-sm">
                <div className="flex items-center justify-between">
                  <span className="font-label-caps text-label-caps bg-tertiary-fixed text-tertiary px-space-xs py-0.5 rounded-full font-bold">
                    Youth Volunteer
                  </span>
                  <span className="material-symbols-outlined text-tertiary text-2xl">groups</span>
                </div>
                <h3 className="font-headline-sm text-headline-sm text-on-surface">
                  Child Evangelism Fellowship
                </h3>
                <p className="font-body-md text-body-md text-on-surface-variant">
                  Dedicated weekend volunteer mentoring kids in underserved districts, conducting
                  peer-to-peer mentorship, organizing sports days, and distributing educational
                  materials.
                </p>
              </div>
              <div className="bg-surface-container-low p-space-sm rounded-lg flex items-center justify-between">
                <span className="font-body-sm text-body-sm font-semibold text-on-surface">
                  Active Outreach
                </span>
                <span className="material-symbols-outlined text-tertiary text-xl">
                  sentiment_satisfied
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Press Features & Media Spotlights */}
        <section className="flex flex-col gap-space-md">
          <div className="flex items-center justify-between">
            <div>
              <span className="font-label-caps text-label-caps uppercase tracking-wider text-primary font-bold">
                In The News
              </span>
              <h2 className="font-headline-lg text-headline-md lg:text-headline-lg text-on-surface">
                Media &amp; Editorial Coverage
              </h2>
            </div>
            <span className="font-label-caps text-label-caps uppercase bg-surface-container-high px-space-sm py-1 rounded-full text-on-surface-variant">
              Verified Spotlights
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-space-lg">
            {PRESS_FEATURES.map((press) => (
              <div
                key={press.id}
                className="bg-surface-container-lowest rounded-xl p-space-lg shadow-[0_4px_20px_-2px_rgba(23,28,38,0.05)] flex flex-col justify-between gap-space-md hover:shadow-[0_8px_24px_-4px_rgba(23,28,38,0.1)] transition-all"
              >
                <div className="flex flex-col gap-space-xs">
                  <div className="flex items-center justify-between">
                    <span
                      className={`font-label-caps text-label-caps uppercase font-bold tracking-wider ${
                        press.accent === 'primary' ? 'text-primary' : 'text-secondary'
                      }`}
                    >
                      {press.outlet}
                    </span>
                    <span className="material-symbols-outlined text-on-surface-variant">
                      {press.icon}
                    </span>
                  </div>
                  <h3 className="font-headline-sm text-headline-sm text-on-surface font-bold">
                    {press.headline}
                  </h3>
                  <p className="font-body-md text-body-md text-on-surface-variant">
                    {press.summary}
                  </p>
                </div>
                <div className="flex items-center justify-between pt-space-xs">
                  <span className="font-label-md text-label-md text-on-surface-variant font-medium">
                    {press.metaLeft}
                  </span>
                  <button
                    type="button"
                    onClick={() => setSelectedPress(press)}
                    className={`inline-flex items-center gap-1 font-label-md text-label-md font-bold hover:underline cursor-pointer ${
                      press.accent === 'primary' ? 'text-primary' : 'text-secondary'
                    }`}
                  >
                    {press.ctaLabel}{' '}
                    <span className="material-symbols-outlined text-sm">open_in_new</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Bottom Creed / Kinetic Stamp Banner */}
        <section className="bg-inverse-surface rounded-xl p-space-lg lg:p-space-xl text-inverse-on-surface flex flex-col md:flex-row items-center justify-between gap-space-md shadow-[0_12px_32px_-4px_rgba(23,28,38,0.15)] relative overflow-hidden">
          <div className="flex flex-col gap-space-xs max-w-xl">
            <span className="font-label-caps text-label-caps text-primary-fixed uppercase tracking-widest font-bold">
              Relentless Momentum
            </span>
            <h3 className="font-headline-md text-headline-md font-bold text-inverse-on-surface">
              &quot;Awards are milestones; our purpose is tangible impact.&quot;
            </h3>
            <p className="font-body-sm text-body-sm text-inverse-on-surface/80">
              Have a hackathon, youth keynote, or health-tech challenge in Cameroon or across Africa?
              Let’s connect and dare together.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-space-sm shrink-0">
            <button
              type="button"
              onClick={() => setContactModalOpen(true)}
              className="bg-primary-container text-on-primary font-label-md text-label-md px-space-md py-space-sm rounded-full shadow-[0_4px_0_#b02f00] hover:bg-primary active:translate-y-0.5 active:shadow-[0_1px_0_#b02f00] transition-all flex items-center gap-space-xs cursor-pointer"
            >
              <span className="material-symbols-outlined text-lg">mail</span>
              <span>Invite Mangi to Speak</span>
            </button>
          </div>
        </section>
      </div>
    </div>
  );
}
