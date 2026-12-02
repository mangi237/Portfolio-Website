import { useState } from 'react';
import { ResilientImage } from '../components/ResilientImage';
import { useStudio } from '../context/StudioContext';
import { IMAGES } from '../data/initialData';

type PositionKey = 'rb' | 'winger';

const POSITION_DATA: Record<
  PositionKey,
  {
    badge: string;
    badgeClasses: string;
    number: string;
    title: string;
    desc: string;
    instruction: string;
    ovr: string;
    stats: { label: string; value: number; barColor: string; textColor: string }[];
  }
> = {
  rb: {
    badge: 'PRIMARY ROLE',
    badgeClasses:
      'px-space-sm py-1 rounded-full bg-primary-container text-on-primary font-label-caps text-label-caps uppercase tracking-wider font-bold',
    number: '#2 Right Back',
    title: 'The Modern Inverted / Overlapping Fullback',
    desc: 'Defensive solidity, tracking inverted wingers, bombing forward into open half-spaces to overload defensive lines, and providing whipped low-cut crosses into the box.',
    instruction:
      '“Hold width when building up from the back. When the inside forward cuts central, execute a full-speed blindside overlap run to break the opponent’s low-block.”',
    ovr: 'OVR 95.8',
    stats: [
      {
        label: 'Flank Sprint Pace (Velocity)',
        value: 95,
        barColor: 'bg-primary-container',
        textColor: 'text-primary-container',
      },
      {
        label: 'Overlapping Stamina (Recovery Engine)',
        value: 98,
        barColor: 'bg-secondary',
        textColor: 'text-secondary',
      },
      {
        label: 'Pitch Vision & Spatial Geometry',
        value: 92,
        barColor: 'bg-tertiary-container',
        textColor: 'text-tertiary-container',
      },
      {
        label: 'Crossing Delivery & Whipped Cutbacks',
        value: 91,
        barColor: 'bg-primary',
        textColor: 'text-primary',
      },
      {
        label: 'Grassroots Grit & 50/50 Duels',
        value: 99,
        barColor: 'bg-secondary-fixed-dim',
        textColor: 'text-secondary',
      },
    ],
  },
  winger: {
    badge: 'SECONDARY ROLE',
    badgeClasses:
      'px-space-sm py-1 rounded-full bg-secondary text-on-secondary font-label-caps text-label-caps uppercase tracking-wider font-bold',
    number: '#7 / #11 Dynamic Winger',
    title: 'Flank Explosiveness & 1v1 Directness',
    desc: 'High-octane touchline acceleration, cutting inside on the weak-foot defender, crossing into the corridor of uncertainty, and triggering high-press counter-recoveries.',
    instruction:
      '“Isolate the opposing full-back one-on-one. Use change of pace to hit the byline or cut inside onto the shooting lane with no hesitation.”',
    ovr: 'OVR 94.6',
    stats: [
      {
        label: 'Flank Sprint Pace (Velocity)',
        value: 97,
        barColor: 'bg-primary-container',
        textColor: 'text-primary-container',
      },
      {
        label: '1v1 Take-On Dribbling',
        value: 94,
        barColor: 'bg-secondary',
        textColor: 'text-secondary',
      },
      {
        label: 'Inside Cut & Shot Selection',
        value: 90,
        barColor: 'bg-tertiary-container',
        textColor: 'text-tertiary-container',
      },
      {
        label: 'Byline Cutback Precision',
        value: 93,
        barColor: 'bg-primary',
        textColor: 'text-primary',
      },
      {
        label: 'Counter-Press Triggers',
        value: 96,
        barColor: 'bg-secondary-fixed-dim',
        textColor: 'text-secondary',
      },
    ],
  },
};

export function FootballPage() {
  const { pitchTelemetry } = useStudio();
  const [activePos, setActivePos] = useState<PositionKey>('rb');

  // Penalty Shootout Game State
  const [goals, setGoals] = useState(0);
  const [attempts, setAttempts] = useState(0);
  const [shooting, setShooting] = useState(false);
  const [keeperTransform, setKeeperTransform] = useState('translateX(0px) translateY(0px)');
  const [ballTransform, setBallTransform] = useState('translateX(0px) translateY(0px) scale(1)');
  const [feedback, setFeedback] = useState<{
    text: string;
    isGoal: boolean;
    visible: boolean;
  }>({ text: 'GOAL!', isGoal: true, visible: false });

  const posInfo = POSITION_DATA[activePos];

  const takeShot = (style: 'top-right' | 'low-left' | 'chip') => {
    if (shooting) return;
    setShooting(true);
    setAttempts((a) => a + 1);

    const keeperDives: Array<'left' | 'center' | 'right'> = ['left', 'center', 'right'];
    const keeperChoice = keeperDives[Math.floor(Math.random() * keeperDives.length)];

    if (keeperChoice === 'left') {
      setKeeperTransform('translateX(-110px) translateY(-10px)');
    } else if (keeperChoice === 'right') {
      setKeeperTransform('translateX(110px) translateY(-10px)');
    } else {
      setKeeperTransform('translateY(-20px)');
    }

    let isGoal = false;
    if (style === 'top-right') {
      setBallTransform('translateX(120px) translateY(-110px) scale(0.65)');
      isGoal = keeperChoice !== 'right';
    } else if (style === 'low-left') {
      setBallTransform('translateX(-120px) translateY(-40px) scale(0.7)');
      isGoal = keeperChoice !== 'left';
    } else {
      setBallTransform('translateY(-120px) scale(0.5)');
      isGoal = keeperChoice !== 'center';
    }

    window.setTimeout(() => {
      if (isGoal) {
        setGoals((g) => g + 1);
      }
      setFeedback({
        text: isGoal ? '⚽ GOLAZO! TOP BINS!' : '🧤 SAVED BY THE KEEPER!',
        isGoal,
        visible: true,
      });

      window.setTimeout(() => {
        setFeedback((f) => ({ ...f, visible: false }));
        setBallTransform('translateX(0px) translateY(0px) scale(1)');
        setKeeperTransform('translateX(0px) translateY(0px)');
        setShooting(false);
      }, 1200);
    }, 450);
  };

  return (
    <div className="flex flex-col w-full">
      {/* Top Matchday Atmosphere Banner */}
      <section className="w-full max-w-[1280px] mx-auto px-gutter pt-space-lg pb-space-md">
        <div className="flex flex-wrap items-center justify-between gap-space-sm pb-space-sm border-b border-surface-container-high/60">
          <div className="flex flex-wrap items-center gap-space-xs">
            <span className="inline-flex items-center gap-1.5 px-space-sm py-1 rounded-full bg-secondary-container text-on-secondary-container font-label-caps text-label-caps uppercase tracking-wider">
              <span className="w-2 h-2 rounded-full bg-secondary animate-pulse"></span>
              Matchday Active · #2 Flank Dynamo
            </span>
            <span className="text-outline text-label-caps font-label-caps">|</span>
            <span className="font-label-caps text-label-caps uppercase text-on-surface-variant tracking-wider">
              Douala Pitch Turf 🇨🇲 ⚡ nanoLabs Flank
            </span>
          </div>
          <div className="flex items-center gap-space-sm font-label-caps text-label-caps uppercase tracking-widest text-outline">
            <span>Formation: 4-3-3 Kinetic Overload</span>
            <span>•</span>
            <span className="text-primary-container font-bold">Jersey #2</span>
          </div>
        </div>
      </section>

      {/* Hero Section: Pitch & Code Duality */}
      <section className="w-full max-w-[1280px] mx-auto px-gutter pb-space-xl">
        <div className="relative bg-surface-container-lowest rounded-xl p-space-md md:p-space-xl shadow-[0_4px_24px_-4px_rgba(23,28,38,0.06)] overflow-hidden">
          <div className="absolute -right-20 -bottom-20 w-96 h-96 rounded-full bg-secondary-fixed/30 blur-3xl pointer-events-none"></div>
          <div className="absolute right-1/4 -top-24 w-80 h-80 rounded-full bg-primary-fixed/40 blur-3xl pointer-events-none"></div>

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-space-lg items-center">
            <div className="lg:col-span-8 flex flex-col gap-space-md">
              <div className="inline-flex items-center gap-space-xs self-start bg-surface-container-high px-space-sm py-1 rounded-full text-primary font-label-caps text-label-caps uppercase tracking-widest">
                <span className="material-symbols-outlined text-base">sports_soccer</span>
                ⚽ MATCHDAY VIBE · PITCH &amp; CODE DUALITY
              </div>
              <h1 className="font-headline-lg text-headline-md lg:text-headline-lg text-on-surface tracking-tight leading-tight text-balance">
                “Cause what am I without football? <br className="hidden md:inline" />
                <span className="text-primary-container italic font-semibold">You understand!”</span>
              </h1>
              <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl leading-relaxed">
                On the pitch, sprinting along the touchline at{' '}
                <span className="font-semibold text-on-surface">Right Back</span> or breaking into
                the box as a <span className="font-semibold text-on-surface">Winger</span> gives me
                the exact same rush as shipping a zero-bug frontend build at 2:00 AM. Velocity,
                discipline, geometry, and heart.
              </p>

              {/* Quick Telemetry Strip */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-space-sm pt-space-xs">
                <div className="bg-surface-container-low rounded-lg p-space-sm shadow-[0_2px_0_rgba(23,28,38,0.04)]">
                  <span className="font-label-caps text-label-caps uppercase text-on-surface-variant block">
                    Primary Slot
                  </span>
                  <span className="font-headline-sm text-headline-sm text-primary-container font-bold">
                    #2 RB
                  </span>
                  <p className="font-body-sm text-body-sm text-on-surface-variant text-xs mt-0.5">
                    Inverted &amp; Overlap
                  </p>
                </div>
                <div className="bg-surface-container-low rounded-lg p-space-sm shadow-[0_2px_0_rgba(23,28,38,0.04)]">
                  <span className="font-label-caps text-label-caps uppercase text-on-surface-variant block">
                    Secondary Slot
                  </span>
                  <span className="font-headline-sm text-headline-sm text-secondary font-bold">
                    RW / LW
                  </span>
                  <p className="font-body-sm text-body-sm text-on-surface-variant text-xs mt-0.5">
                    Explosive 1v1 Flank
                  </p>
                </div>
                <div className="bg-surface-container-low rounded-lg p-space-sm shadow-[0_2px_0_rgba(23,28,38,0.04)]">
                  <span className="font-label-caps text-label-caps uppercase text-on-surface-variant block">
                    Top Sprint Pace
                  </span>
                  <span className="font-headline-sm text-headline-sm text-on-surface font-bold tabular-nums">
                    {pitchTelemetry.topSprintKmh}{' '}
                    <span className="text-label-md font-normal">km/h</span>
                  </span>
                  <p className="font-body-sm text-body-sm text-on-surface-variant text-xs mt-0.5">
                    {pitchTelemetry.derbyLabel}
                  </p>
                </div>
                <div className="bg-surface-container-low rounded-lg p-space-sm shadow-[0_2px_0_rgba(23,28,38,0.04)]">
                  <span className="font-label-caps text-label-caps uppercase text-on-surface-variant block">
                    Season Record
                  </span>
                  <span className="font-headline-sm text-headline-sm text-tertiary-container font-bold tabular-nums">
                    {pitchTelemetry.appearances} Apps · {pitchTelemetry.assists}A
                  </span>
                  <p className="font-body-sm text-body-sm text-on-surface-variant text-xs mt-0.5">
                    {pitchTelemetry.cleanSheets} Clean Sheets
                  </p>
                </div>
              </div>
            </div>

            {/* Athletic Persona Pill Poster */}
            <div className="lg:col-span-4 flex flex-col items-center">
              <div className="w-full max-w-sm bg-gradient-to-b from-secondary to-on-secondary-fixed text-on-secondary rounded-xl p-space-md shadow-[0_12px_32px_-4px_rgba(0,110,42,0.25)] relative overflow-hidden flex flex-col items-center text-center">
                <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:12px_12px]"></div>
                <div className="relative z-10 flex items-center justify-between w-full pb-space-sm border-b border-on-secondary/15">
                  <span className="font-label-caps text-label-caps uppercase tracking-widest text-secondary-fixed">
                    DOUALA ROSTER
                  </span>
                  <span className="px-space-xs py-0.5 rounded-full bg-secondary-fixed text-on-secondary-fixed font-label-caps text-label-caps font-bold">
                    SQUAD #2
                  </span>
                </div>
                <div className="relative z-10 py-space-md flex flex-col items-center w-full">
                  <div className="w-28 h-28 rounded-full overflow-hidden shadow-lg mb-space-sm ring-4 ring-secondary-container bg-surface-container-lowest">
                    <ResilientImage
                      src={IMAGES.pitchAction}
                      alt="Mangi Jr. on the pitch in matchday kit"
                      className="w-full h-full object-cover object-top"
                      fallbackLabel="#2"
                    />
                  </div>
                  <h2 className="font-headline-md text-headline-md text-on-secondary tracking-tight">
                    Mangi Jr.
                  </h2>
                  <span className="font-label-md text-label-md text-secondary-fixed font-medium mt-0.5">
                    Flank Engine &amp; Wing-Back
                  </span>
                </div>
                <div className="relative z-10 w-full bg-on-secondary-fixed/50 backdrop-blur-md rounded-lg p-space-sm flex items-center justify-around text-center">
                  <div>
                    <span className="font-label-caps text-label-caps block text-surface-variant uppercase">
                      Style
                    </span>
                    <span className="font-label-md text-label-md font-bold text-on-secondary">
                      Inverted Engine
                    </span>
                  </div>
                  <div className="w-px h-6 bg-on-secondary/20"></div>
                  <div>
                    <span className="font-label-caps text-label-caps block text-surface-variant uppercase">
                      Weapon
                    </span>
                    <span className="font-label-md text-label-md font-bold text-secondary-fixed">
                      Whip Cross &amp; Press
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Tactical Board Section */}
      <section className="w-full max-w-[1280px] mx-auto px-gutter pb-space-xl">
        <div className="flex flex-col gap-space-xs mb-space-md">
          <span className="font-label-caps text-label-caps uppercase tracking-widest text-primary-container font-bold">
            Tactical Blueprint
          </span>
          <h2 className="font-headline-lg text-headline-md lg:text-headline-lg text-on-surface tracking-tight">
            Interactive Pitch Tactical Board
          </h2>
          <p className="font-body-md text-body-md text-on-surface-variant">
            Click on position nodes (#2 RB or #7 Wing) to examine match roles, overlapping trigger
            zones, and athletic technical metrics.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-lg items-start">
          {/* Pitch Canvas */}
          <div className="lg:col-span-7 bg-[#0b4d24] rounded-xl p-space-md md:p-space-lg text-on-secondary shadow-[0_12px_32px_-6px_rgba(0,110,42,0.3)] relative overflow-hidden">
            <div className="relative w-full aspect-[4/3] rounded-lg bg-[#0e5c2b] shadow-inner p-space-sm flex items-center justify-center overflow-hidden">
              <svg
                className="absolute inset-0 w-full h-full stroke-white/40 fill-none"
                preserveAspectRatio="none"
                strokeWidth="2"
                viewBox="0 0 800 600"
              >
                <rect height="560" rx="8" width="760" x="20" y="20" />
                <line x1="400" x2="400" y1="20" y2="580" />
                <circle cx="400" cy="300" r="70" />
                <circle cx="400" cy="300" fill="white" fillOpacity="0.6" r="4" />
                <rect height="300" width="130" x="20" y="150" />
                <rect height="180" width="45" x="20" y="210" />
                <circle cx="110" cy="300" fill="white" fillOpacity="0.6" r="3" />
                <rect height="300" width="130" x="650" y="150" />
                <rect height="180" width="45" x="735" y="210" />
                <circle cx="690" cy="300" fill="white" fillOpacity="0.6" r="3" />
                <path d="M 20 40 A 20 20 0 0 0 40 20" />
                <path d="M 20 560 A 20 20 0 0 1 40 580" />
                <path d="M 780 40 A 20 20 0 0 1 760 20" />
                <path d="M 780 560 A 20 20 0 0 0 760 580" />
                <path
                  className="animate-pulse"
                  d="M 330 495 L 670 495 L 720 440"
                  fill="none"
                  stroke="#ff5722"
                  strokeDasharray="6,6"
                  strokeWidth="4"
                />
                <polygon fill="#ff5722" points="725,435 715,445 710,430" />
              </svg>

              {/* Static Team Formation Nodes */}
              <div className="absolute left-[6%] top-1/2 -translate-y-1/2 flex flex-col items-center">
                <span className="w-7 h-7 rounded-full bg-white/20 backdrop-blur-sm text-white flex items-center justify-center font-label-caps text-label-caps border border-white/40">
                  GK
                </span>
              </div>
              {[
                { left: '26%', top: '18%', num: '#3', role: 'LB' },
                { left: '24%', top: '38%', num: '#4', role: 'CB' },
                { left: '24%', top: '58%', num: '#5', role: 'CB' },
                { left: '48%', top: '34%', num: '#8', role: 'CM' },
                { left: '44%', top: '52%', num: '#6', role: 'DM' },
                { left: '54%', top: '68%', num: '#10', role: 'AM' },
                { left: '72%', top: '18%', num: '#11', role: 'LW' },
                { left: '78%', top: '48%', num: '#9', role: 'CF' },
              ].map((n) => (
                <div
                  key={n.num}
                  style={{ left: n.left, top: n.top }}
                  className="absolute flex flex-col items-center"
                >
                  <span className="w-8 h-8 rounded-full bg-white/30 backdrop-blur-sm text-white flex items-center justify-center font-label-caps text-label-caps">
                    {n.num}
                  </span>
                  <span className="font-label-caps text-[10px] text-white/80 mt-1 uppercase">
                    {n.role}
                  </span>
                </div>
              ))}

              {/* Interactive #2 Right Back Node */}
              <button
                type="button"
                onClick={() => setActivePos('rb')}
                className={`absolute left-[34%] top-[80%] -translate-x-1/2 -translate-y-1/2 focus:outline-none transition-transform cursor-pointer ${
                  activePos === 'rb' ? 'scale-110' : 'hover:scale-105 opacity-85'
                }`}
              >
                <span className="relative flex items-center justify-center">
                  {activePos === 'rb' && (
                    <span className="animate-ping absolute inline-flex h-12 w-12 rounded-full bg-primary-container opacity-60"></span>
                  )}
                  <span className="w-11 h-11 rounded-full bg-primary-container text-on-primary flex items-center justify-center font-headline-sm text-headline-sm font-bold shadow-[0_4px_12px_rgba(255,87,34,0.6)] ring-4 ring-white">
                    #2
                  </span>
                </span>
                <span className="mt-1 inline-block px-2 py-0.5 rounded-full bg-inverse-surface text-inverse-on-surface font-label-caps text-label-caps uppercase tracking-wider font-bold shadow whitespace-nowrap">
                  Primary: RB
                </span>
              </button>

              {/* Interactive #7 Winger Node */}
              <button
                type="button"
                onClick={() => setActivePos('winger')}
                className={`absolute left-[74%] top-[80%] -translate-x-1/2 -translate-y-1/2 focus:outline-none transition-transform cursor-pointer ${
                  activePos === 'winger' ? 'scale-110' : 'hover:scale-105 opacity-85'
                }`}
              >
                <span className="relative flex items-center justify-center">
                  {activePos === 'winger' && (
                    <span className="animate-ping absolute inline-flex h-10 w-10 rounded-full bg-secondary-container opacity-60"></span>
                  )}
                  <span className="w-11 h-11 rounded-full bg-secondary-fixed text-on-secondary-fixed flex items-center justify-center font-headline-sm text-headline-sm font-bold shadow-[0_4px_12px_rgba(60,227,106,0.5)] ring-4 ring-white">
                    #7
                  </span>
                </span>
                <span className="mt-1 inline-block px-2 py-0.5 rounded-full bg-on-secondary-fixed text-secondary-fixed font-label-caps text-label-caps uppercase tracking-wider font-bold shadow whitespace-nowrap">
                  Secondary: Wing
                </span>
              </button>
            </div>

            <div className="mt-space-md flex flex-wrap items-center justify-between text-on-secondary/80 font-body-sm text-body-sm gap-space-xs">
              <div className="flex items-center gap-space-xs">
                <span className="w-3 h-3 rounded-full bg-primary-container"></span>
                <span>Right Back Zone (Overlap &amp; Intercept)</span>
              </div>
              <div className="flex items-center gap-space-xs">
                <span className="w-3 h-3 rounded-full bg-secondary-fixed"></span>
                <span>Winger Flank Channel (1v1 Cutbacks)</span>
              </div>
              <div className="text-xs text-secondary-fixed uppercase tracking-widest font-label-caps">
                Tactical Map ⚡ Douala Match
              </div>
            </div>
          </div>

          {/* Right Column: Position Focus & Dynamic Attribute Bars */}
          <div className="lg:col-span-5 flex flex-col gap-space-md">
            <div className="bg-surface-container-lowest rounded-xl p-space-md shadow-[0_4px_20px_-2px_rgba(20,25,35,0.05)] transition-all">
              <div className="flex items-center justify-between pb-space-sm border-b border-surface-container-high gap-2">
                <div className="flex flex-wrap items-center gap-space-xs">
                  <span className={posInfo.badgeClasses}>{posInfo.badge}</span>
                  <span className="font-headline-sm text-headline-sm text-on-surface font-bold">
                    {posInfo.number}
                  </span>
                </div>
                <div className="flex items-center gap-1 shrink-0">
                  <button
                    type="button"
                    onClick={() => setActivePos('rb')}
                    className={`px-2.5 py-1 rounded-md text-xs font-label-md font-semibold transition-colors cursor-pointer ${
                      activePos === 'rb'
                        ? 'bg-primary-container text-on-primary'
                        : 'bg-surface-container text-on-surface hover:bg-primary-fixed'
                    }`}
                  >
                    RB
                  </button>
                  <button
                    type="button"
                    onClick={() => setActivePos('winger')}
                    className={`px-2.5 py-1 rounded-md text-xs font-label-md font-semibold transition-colors cursor-pointer ${
                      activePos === 'winger'
                        ? 'bg-secondary text-on-secondary'
                        : 'bg-surface-container text-on-surface hover:bg-secondary-fixed'
                    }`}
                  >
                    Winger
                  </button>
                </div>
              </div>

              <div className="pt-space-md flex flex-col gap-space-sm">
                <h3 className="font-headline-sm text-headline-sm text-on-surface">{posInfo.title}</h3>
                <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
                  {posInfo.desc}
                </p>
                <div className="bg-surface-container-low rounded-lg p-space-sm flex flex-col gap-1.5 mt-space-xs">
                  <span className="font-label-caps text-label-caps uppercase text-outline tracking-wider">
                    Tactical Instruction
                  </span>
                  <p className="font-body-sm text-body-sm text-on-surface font-semibold">
                    {posInfo.instruction}
                  </p>
                </div>
              </div>
            </div>

            {/* Telemetry Attributes Progress Bars */}
            <div className="bg-surface-container-lowest rounded-xl p-space-md shadow-[0_4px_20px_-2px_rgba(20,25,35,0.05)] flex flex-col gap-space-sm">
              <div className="flex items-center justify-between pb-space-xs">
                <span className="font-label-caps text-label-caps uppercase tracking-widest text-on-surface-variant">
                  Player Performance Attributes
                </span>
                <span className="font-label-caps text-label-caps text-secondary font-bold tabular-nums">
                  {posInfo.ovr}
                </span>
              </div>

              {posInfo.stats.map((stat) => (
                <div key={stat.label} className="flex flex-col gap-1">
                  <div className="flex justify-between items-center text-xs font-label-md">
                    <span className="text-on-surface font-semibold">{stat.label}</span>
                    <span className={`${stat.textColor} font-bold tabular-nums`}>{stat.value}%</span>
                  </div>
                  <div className="w-full h-2.5 bg-surface-container rounded-full overflow-hidden">
                    <div
                      className={`h-full ${stat.barColor} rounded-full transition-all duration-300`}
                      style={{ width: `${stat.value}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* The 4 Touchline Engineering Laws */}
      <section className="w-full max-w-[1280px] mx-auto px-gutter pb-space-xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-space-sm mb-space-lg">
          <div className="flex flex-col gap-1">
            <span className="font-label-caps text-label-caps uppercase tracking-widest text-primary-container font-bold">
              Mental Models
            </span>
            <h2 className="font-headline-lg text-headline-md lg:text-headline-lg text-on-surface tracking-tight">
              The 4 Touchline Engineering Laws
            </h2>
          </div>
          <p className="font-body-md text-body-md text-on-surface-variant max-w-md">
            How 90 minutes of right-back defending and wing-play translate directly into clean
            production code.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-space-md">
          {[
            {
              num: '01',
              badge: 'Right Back #2',
              numStyle: 'bg-primary-fixed text-on-primary-fixed',
              hoverText: 'group-hover:text-primary-container',
              title: 'Overlapping Runs = Asynchronous Architecture',
              desc: 'You don’t sprint into traffic before the midfielder receives the pass. You time the run off the ball so that by the millisecond the pass is triggered, you hit top speed without blocking the pipeline.',
              footer: 'Parallel Execution',
              footerColor: 'text-primary',
            },
            {
              num: '02',
              badge: 'Winger #7',
              numStyle: 'bg-secondary-fixed text-on-secondary-fixed',
              hoverText: 'group-hover:text-secondary',
              title: '1v1 Winger Dribbling = Agile Problem Solving',
              desc: 'When an unexpected defender doubles up on your flank, you don’t stop playing. You shift your hips, adapt the angle, feint left, cut inside, and create an entirely new path forward in real time.',
              footer: 'Dynamic Re-routing',
              footerColor: 'text-secondary',
            },
            {
              num: '03',
              badge: 'Defensive Anchor',
              numStyle: 'bg-tertiary-fixed text-on-tertiary-fixed',
              hoverText: 'group-hover:text-tertiary',
              title: 'Defensive Recovery = Bulletproof QA Testing',
              desc: 'Sprinting 60 meters back after an attack to slide-tackle a counter-attack is non-negotiable. You never let any rogue bugs or opposing wingers slip past your flank unmonitored.',
              footer: 'Zero-Bug Clean Sheet',
              footerColor: 'text-tertiary',
            },
            {
              num: '04',
              badge: 'Extra Time',
              numStyle: 'bg-inverse-surface text-inverse-on-surface',
              hoverText: 'group-hover:text-primary-container',
              title: 'Full 90-Minute Grit = Passionate Founder Mindset',
              desc: 'From the red-dirt grassroots pitches in Douala under the equatorial sun to 72-hour international silicon hackathons. When your legs cramp up in minute 88, pure passion pulls you into the box.',
              footer: 'Relentless Tenacity',
              footerColor: 'text-primary-container',
            },
          ].map((law) => (
            <div
              key={law.num}
              className="bg-surface-container-lowest rounded-xl p-space-md shadow-[0_4px_20px_-2px_rgba(20,25,35,0.05)] hover:-translate-y-1 transition-all duration-200 flex flex-col justify-between group"
            >
              <div className="flex flex-col gap-space-sm">
                <div className="flex items-center justify-between">
                  <span
                    className={`w-10 h-10 rounded-lg ${law.numStyle} flex items-center justify-center font-headline-sm font-bold`}
                  >
                    {law.num}
                  </span>
                  <span className="font-label-caps text-label-caps uppercase bg-surface-container px-2 py-0.5 rounded-full text-outline font-bold">
                    {law.badge}
                  </span>
                </div>
                <h3
                  className={`font-headline-sm text-headline-sm text-on-surface ${law.hoverText} transition-colors`}
                >
                  {law.title}
                </h3>
                <p className="font-body-sm text-body-sm text-on-surface-variant leading-relaxed">
                  {law.desc}
                </p>
              </div>
              <div className="pt-space-md mt-space-sm border-t border-surface-container">
                <span
                  className={`font-label-caps text-label-caps ${law.footerColor} uppercase font-bold tracking-wider`}
                >
                  {law.footer}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Sideline Energy & Late Night Code */}
      <section className="w-full max-w-[1280px] mx-auto px-gutter pb-space-xl">
        <div className="bg-inverse-surface text-inverse-on-surface rounded-xl overflow-hidden shadow-[0_16px_40px_-8px_rgba(23,28,38,0.3)]">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center">
            <div className="lg:col-span-6 p-space-md md:p-space-xl flex flex-col gap-space-md">
              <div className="flex items-center gap-space-xs">
                <span className="w-2.5 h-2.5 rounded-full bg-primary-container"></span>
                <span className="font-label-caps text-label-caps uppercase tracking-widest text-primary-fixed">
                  Sideline Energy &amp; Late Night Code
                </span>
              </div>
              <h2 className="font-headline-lg text-headline-md lg:text-headline-lg text-inverse-on-surface tracking-tight">
                Boots untied on the floor. <br />
                Laptop glowing neon in the dark.
              </h2>
              <p className="font-body-md text-body-md text-surface-variant leading-relaxed">
                The sweat from 90 minutes of sprinting down the right flank doesn&apos;t shut down
                your brain—it hypercharges it. Returning home to the setup, throwing on lo-fi
                frequencies, looking up at the desk display reminding you:{' '}
                <span className="text-primary-fixed font-bold">“TO BE LOVED BY GRACE”</span>.
              </p>
              <div className="bg-surface-container-highest/10 p-space-sm rounded-lg border border-white/10">
                <p className="font-body-sm text-body-sm italic text-inverse-on-surface">
                  “Every tactical decision I make under defensive pressure on the grass prepares me
                  for the ruthless focus needed when architecting high-scale distributed systems.”
                </p>
                <span className="font-label-caps text-label-caps text-primary-fixed block mt-1 uppercase font-bold">
                  — Mangi Jr. (nanoLabs Founder &amp; #2 Fullback)
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-space-xs pt-space-xs">
                {['#GrassToCode', '#RightBackDiscipline', '#DoualaGrit'].map((tag) => (
                  <span
                    key={tag}
                    className="px-space-sm py-1 rounded-full bg-surface-container-highest/20 text-inverse-on-surface font-label-caps text-label-caps uppercase"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6 h-full min-h-[380px] lg:min-h-[520px] relative p-space-md flex items-center justify-center">
              <div className="relative w-full h-full rounded-lg overflow-hidden shadow-2xl group">
                <ResilientImage
                  src={IMAGES.midnightDesk}
                  alt="Mangi Jr. late night coding workstation with monitor displaying TO BE LOVED BY GRACE behind laptop running code"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  fallbackLabel="Desk Setup • 2:14 AM Deploy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-inverse-surface/90 via-transparent to-transparent"></div>
                <div className="absolute bottom-space-md left-space-md right-space-md flex items-center justify-between text-xs text-inverse-on-surface/90 font-label-caps">
                  <span className="bg-inverse-surface/80 backdrop-blur-md px-space-sm py-1 rounded">
                    DESK SETUP: DOUALA LAB
                  </span>
                  <span className="text-primary-fixed font-bold">2:14 AM DEPLOY TIME</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Mini Penalty / Shootout Game Widget */}
      <section className="w-full max-w-[1280px] mx-auto px-gutter pb-space-xl">
        <div className="bg-surface-container-lowest rounded-xl p-space-md md:p-space-lg shadow-[0_4px_24px_-4px_rgba(23,28,38,0.06)] border border-surface-container-high/40">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-space-sm pb-space-md border-b border-surface-container-high">
            <div>
              <span className="font-label-caps text-label-caps uppercase tracking-widest text-primary-container font-bold">
                Mini Challenge
              </span>
              <h2 className="font-headline-md text-headline-md text-on-surface tracking-tight">
                Touchline Penalty Shootout 🎯
              </h2>
              <p className="font-body-sm text-body-sm text-on-surface-variant">
                Step up to the spot. Pick your placement against the keeper and test your flank
                finishing!
              </p>
            </div>

            <div className="flex items-center gap-space-sm self-start sm:self-center">
              <div className="flex items-center gap-space-sm bg-surface-container-low px-space-md py-space-xs rounded-xl shadow-inner">
                <div className="text-center">
                  <span className="font-label-caps text-label-caps uppercase text-on-surface-variant block">
                    Goals
                  </span>
                  <span className="font-headline-sm text-headline-sm text-secondary font-black tabular-nums">
                    {goals}
                  </span>
                </div>
                <div className="font-headline-sm text-headline-sm text-outline">:</div>
                <div className="text-center">
                  <span className="font-label-caps text-label-caps uppercase text-on-surface-variant block">
                    Shots
                  </span>
                  <span className="font-headline-sm text-headline-sm text-on-surface font-black tabular-nums">
                    {attempts}
                  </span>
                </div>
              </div>
              {attempts > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    setGoals(0);
                    setAttempts(0);
                  }}
                  className="px-3 py-2 rounded-xl bg-surface-container text-on-surface-variant font-label-caps text-label-caps uppercase hover:bg-surface-container-high transition-colors cursor-pointer"
                >
                  Reset
                </button>
              )}
            </div>
          </div>

          <div className="py-space-md flex flex-col items-center">
            <div className="relative w-full max-w-xl h-44 sm:h-52 bg-gradient-to-b from-[#1a3826] to-[#0d5929] rounded-xl flex items-center justify-center p-4 shadow-inner overflow-hidden">
              <div className="absolute inset-x-8 top-4 bottom-0 border-t-8 border-x-8 border-white/90 rounded-t-sm shadow-[0_0_15px_rgba(255,255,255,0.3)]">
                <div className="w-full h-full opacity-20 bg-[linear-gradient(45deg,#ffffff_1px,transparent_1px),linear-gradient(-45deg,#ffffff_1px,transparent_1px)] [background-size:16px_16px]"></div>
              </div>

              {/* Goalkeeper */}
              <div
                className="absolute bottom-0 text-center transition-all duration-300 transform"
                style={{ transform: keeperTransform }}
              >
                <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-tertiary-fixed-dim text-on-tertiary flex items-center justify-center shadow-lg ring-2 ring-white">
                  <span className="material-symbols-outlined text-2xl">sports_handball</span>
                </div>
                <span className="font-label-caps text-[9px] uppercase tracking-wider bg-black/60 text-white px-1.5 py-0.5 rounded-full mt-1 inline-block">
                  Keeper
                </span>
              </div>

              {/* Ball */}
              <div
                className="absolute bottom-2 text-2xl transition-all duration-500"
                style={{ transform: ballTransform }}
              >
                ⚽
              </div>

              {/* Result Feedback */}
              <div
                className={`absolute top-8 px-4 py-1.5 rounded-full font-headline-sm text-headline-sm font-bold shadow-lg transition-opacity ${
                  feedback.visible ? 'opacity-100' : 'opacity-0 pointer-events-none'
                } ${
                  feedback.isGoal
                    ? 'bg-secondary-container text-on-secondary-container'
                    : 'bg-error-container text-on-error-container'
                }`}
              >
                {feedback.text}
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-space-sm mt-space-md">
              <button
                type="button"
                disabled={shooting}
                onClick={() => takeShot('top-right')}
                className="bg-primary-container text-on-primary font-label-md text-label-md px-space-md py-space-sm rounded-full shadow-[0_3px_0_#b02f00] active:translate-y-0.5 active:shadow-[0_1px_0_#b02f00] hover:bg-primary transition-all flex items-center gap-1.5 cursor-pointer disabled:opacity-60"
              >
                <span>Aim Top Right Corner 🚀</span>
              </button>
              <button
                type="button"
                disabled={shooting}
                onClick={() => takeShot('low-left')}
                className="bg-secondary text-on-secondary font-label-md text-label-md px-space-md py-space-sm rounded-full shadow-[0_3px_0_#00531e] active:translate-y-0.5 active:shadow-[0_1px_0_#00531e] hover:bg-on-secondary-fixed-variant transition-all flex items-center gap-1.5 cursor-pointer disabled:opacity-60"
              >
                <span>Drill Low Left ⚡</span>
              </button>
              <button
                type="button"
                disabled={shooting}
                onClick={() => takeShot('chip')}
                className="bg-surface-container-high text-on-surface font-label-md text-label-md px-space-md py-space-sm rounded-full shadow-[0_3px_0_rgba(23,28,38,0.1)] active:translate-y-0.5 active:shadow-[0_1px_0_rgba(23,28,38,0.1)] hover:bg-surface-container-highest transition-all flex items-center gap-1.5 cursor-pointer disabled:opacity-60"
              >
                <span>Chip the Goalkeeper 🎯</span>
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
