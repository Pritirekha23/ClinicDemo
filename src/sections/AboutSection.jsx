import { useRef, useState } from 'react';
import { AnimatePresence, motion, useInView, useScroll, useTransform } from 'framer-motion';
import { CheckCircle2, HeartHandshake, ScanLine, ShieldCheck, Sparkles } from 'lucide-react';
import { CLINIC_INFO, CLINIC_PILLARS } from '../data/clinicData';
import { CountUpStat, RevealBlock, SectionHeader } from '../components/MotionPrimitives';
import { useMotionControl } from '../context/MotionControlContext';

const EASE_SLOW = [0.22, 1, 0.36, 1];

const VISIT_JOURNEY = [
  {
    step: '01',
    icon: ScanLine,
    label: 'Warm Arrival & 3D Scan',
    headline: 'Digital Precision Without Messy Trays',
    detail:
      'Skip gagging putty molds. Our wireless 3D intraoral scanner captures a high-definition model of your teeth in 90 seconds so you can see every detail chairside.',
    metric: '90-Sec 3D Scan',
  },
  {
    step: '02',
    icon: HeartHandshake,
    label: 'Honest Co-Planning',
    headline: 'Clear Options & Upfront Estimates',
    detail:
      'We show your scans side-by-side on screen, walk through every gentle option without pressure, and hand you a transparent written care plan before any procedure.',
    metric: 'Zero Hidden Fees',
  },
  {
    step: '03',
    icon: ShieldCheck,
    label: 'Calm Comfort Treatment',
    headline: 'Buffered Numbing & Hospital Hygiene',
    detail:
      'Topical desensitizing gel, quiet rotary instruments, noise-canceling acoustics, and 7-step Class-B autoclave sterilization ensure every visit feels reassuringly calm.',
    metric: '100% Class-B Sterile',
  },
];

const MARQUEE_ITEMS = [
  '3D Digital Smile Design',
  'Class-B Autoclave Sterilization',
  'Pain-Free Laser Dentistry',
  'Zero-Pressure Consultations',
  'Ultra-Low-Dose Digital X-Rays',
  'Same-Day Emergency Relief',
];

export default function AboutSection() {
  const [activeStepIndex, setActiveStepIndex] = useState(0);
  const { isMotionPaused } = useMotionControl();
  const sectionRef = useRef(null);
  const ringRef = useRef(null);
  const ringInView = useInView(ringRef, { once: true, margin: '-80px' });

  // Scroll-synchronized scale & gentle tilt on the showcase frame
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const frameScale = useTransform(scrollYProgress, [0, 0.45, 1], [0.94, 1.02, 0.98]);
  const frameRotate = useTransform(scrollYProgress, [0, 0.5, 1], [-1.5, 0, 1.2]);
  const hudCardY = useTransform(scrollYProgress, [0, 1], [28, -28]);

  const activeJourney = VISIT_JOURNEY[activeStepIndex];
  const ActiveIcon = activeJourney.icon;

  return (
    <section
      id="about"
      ref={sectionRef}
      aria-labelledby="about-heading"
      className="relative overflow-hidden py-20 sm:py-28"
    >
      {/* Slow-Motion Continuous Clinical Standards Marquee */}
      <div
        aria-hidden="true"
        className="mb-16 overflow-hidden border-y border-indigo-200/60 bg-white/55 py-3.5 backdrop-blur-md"
      >
        <motion.div
          animate={isMotionPaused ? {} : { x: ['0%', '-50%'] }}
          transition={{ duration: 36, repeat: Infinity, ease: 'linear' }}
          className="flex w-max items-center gap-8 pr-8 will-change-transform"
        >
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
            <span
              key={`${item}-${idx}`}
              className="inline-flex items-center gap-3 text-xs font-bold tracking-widest text-indigo-900/80 uppercase"
            >
              <Sparkles className="h-3.5 w-3.5 text-violet-500" />
              {item}
            </span>
          ))}
        </motion.div>
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Top Centered Header */}
        <SectionHeader
          eyebrow="About The Clinic"
          title="Dentistry Designed Around Your Comfort & Clarity"
          highlight="Comfort"
          headingId="about-heading"
          description="We built Lumina Dental Studio for patients who value unhurried conversations, visual clarity, and gentle precision instead of rushed waiting rooms."
        />

        {/* Interactive Architectural Showcase Grid */}
        <div className="mt-14 grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column (5 cols): Interactive 3-Step Patient Journey Switcher */}
          <div className="space-y-4 lg:col-span-5">
            <div role="tablist" aria-label="Inside your dental visit" className="space-y-3">
              {VISIT_JOURNEY.map((item, index) => {
                const selected = activeStepIndex === index;
                const StepIcon = item.icon;
                return (
                  <button
                    key={item.step}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setActiveStepIndex(index)}
                    className={`relative w-full overflow-hidden rounded-2xl border p-4 text-left transition duration-500 ${
                      selected
                        ? 'border-indigo-300/90 bg-white/95 shadow-lg shadow-indigo-950/5'
                        : 'border-white/80 bg-white/65 hover:border-indigo-200 hover:bg-white/85'
                    }`}
                  >
                    {selected && (
                      <motion.span
                        layoutId="about-active-accent"
                        transition={{ type: 'spring', stiffness: 180, damping: 26 }}
                        className="absolute inset-y-2 left-0 w-1 rounded-r-full bg-gradient-to-b from-indigo-600 via-violet-500 to-rose-400"
                      />
                    )}
                    <div className="flex items-center justify-between gap-3 pl-2">
                      <div className="flex items-center gap-3">
                        <span
                          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition ${
                            selected
                              ? 'bg-gradient-to-br from-indigo-700 to-violet-600 text-white shadow-sm'
                              : 'bg-indigo-50 text-indigo-700'
                          }`}
                        >
                          <StepIcon className="h-4 w-4" aria-hidden="true" />
                        </span>
                        <div>
                          <span className="block text-[11px] font-bold tracking-wider text-violet-700 uppercase">
                            Step {item.step}
                          </span>
                          <span className="font-[family-name:var(--font-display)] text-base font-semibold text-slate-900">
                            {item.label}
                          </span>
                        </div>
                      </div>
                      <span className="rounded-full bg-indigo-50 px-2.5 py-1 text-[11px] font-bold text-indigo-800">
                        {item.metric}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Animated Detail Panel synced to Active Tab */}
            <div className="overflow-hidden rounded-3xl border border-indigo-100/90 bg-gradient-to-br from-white/90 via-indigo-50/45 to-violet-50/55 p-6 shadow-sm backdrop-blur-xl">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeJourney.step}
                  initial={isMotionPaused ? false : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={isMotionPaused ? undefined : { opacity: 0, y: -10 }}
                  transition={{ duration: 0.55, ease: EASE_SLOW }}
                >
                  <div className="flex items-center gap-2 text-xs font-bold tracking-wide text-indigo-700 uppercase">
                    <ActiveIcon className="h-4 w-4" aria-hidden="true" />
                    <span>{activeJourney.metric}</span>
                  </div>
                  <h3 className="mt-2 font-[family-name:var(--font-display)] text-xl font-semibold text-slate-900">
                    {activeJourney.headline}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {activeJourney.detail}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Right Column (7 cols): Scroll-Synchronized Dual-Frame Studio Showcase */}
          <div className="relative lg:col-span-7">
            <motion.div
              style={isMotionPaused ? undefined : { scale: frameScale, rotate: frameRotate }}
              className="relative will-change-transform"
            >
              {/* Animated Ambient Halo */}
              <motion.div
                aria-hidden="true"
                animate={isMotionPaused ? {} : { scale: [1, 1.06, 1], opacity: [0.5, 0.75, 0.5] }}
                transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -inset-5 -z-10 rounded-[2.75rem] bg-gradient-to-br from-violet-300/45 via-sky-200/45 to-rose-200/50 blur-2xl"
              />

              <div className="overflow-hidden rounded-[2.25rem] border border-white/90 bg-white/80 p-2.5 shadow-2xl shadow-indigo-950/10 backdrop-blur-md">
                <div className="overflow-hidden rounded-[1.75rem]">
                  <motion.img
                    src="/images/about-suite.jpg"
                    alt="Digital 3D dental treatment suite with ergonomic chair at Lumina Dental Studio"
                    width={1200}
                    height={800}
                    loading="lazy"
                    animate={isMotionPaused ? {} : { scale: [1.04, 1, 1.04] }}
                    transition={{ duration: 26, repeat: Infinity, ease: 'easeInOut' }}
                    className="aspect-[16/11] w-full object-cover will-change-transform"
                  />
                </div>
              </div>
            </motion.div>

            {/* Floating Scroll-Parallax SVG Sterilization Ring Gauge Card */}
            <motion.div
              ref={ringRef}
              style={isMotionPaused ? undefined : { y: hudCardY }}
              className="mt-4 flex items-center gap-4 rounded-2xl border border-white/95 bg-white/90 p-4 shadow-xl shadow-indigo-950/10 backdrop-blur-xl sm:absolute sm:-bottom-6 sm:left-6 sm:mt-0 sm:max-w-xs"
            >
              <div className="relative flex h-14 w-14 shrink-0 items-center justify-center">
                <svg viewBox="0 0 64 64" className="h-14 w-14 -rotate-90" aria-hidden="true">
                  <circle
                    cx="32"
                    cy="32"
                    r="26"
                    fill="none"
                    stroke="#e0e7ff"
                    strokeWidth="5"
                  />
                  <motion.circle
                    cx="32"
                    cy="32"
                    r="26"
                    fill="none"
                    stroke="url(#sterileGaugeGrad)"
                    strokeWidth="5"
                    strokeLinecap="round"
                    initial={isMotionPaused ? { pathLength: 1 } : { pathLength: 0 }}
                    animate={ringInView || isMotionPaused ? { pathLength: 1 } : {}}
                    transition={{ duration: 1.8, ease: EASE_SLOW }}
                  />
                  <defs>
                    <linearGradient id="sterileGaugeGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#4f46e5" />
                      <stop offset="100%" stopColor="#ec4899" />
                    </linearGradient>
                  </defs>
                </svg>
                <span className="absolute text-xs font-extrabold text-indigo-900">100%</span>
              </div>
              <div>
                <p className="text-xs font-bold tracking-wide text-violet-700 uppercase">
                  Safety Protocol
                </p>
                <p className="text-sm font-bold text-slate-900">7-Step Sterilization</p>
                <p className="text-xs text-slate-600">Class-B Autoclave Cycle Verified</p>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Bottom Core Pillars Horizontal Trio */}
        <div className="mt-16 grid gap-5 md:grid-cols-3">
          {CLINIC_PILLARS.map((pillar, index) => (
            <RevealBlock key={pillar.title} delay={0.12 * (index + 1)}>
              <motion.div
                whileHover={isMotionPaused ? undefined : { y: -5 }}
                transition={{ duration: 0.4, ease: EASE_SLOW }}
                className="group relative h-full overflow-hidden rounded-3xl border border-white/90 bg-white/80 p-6 shadow-sm backdrop-blur-xl transition-shadow hover:border-indigo-200 hover:shadow-xl hover:shadow-indigo-900/5"
              >
                <span
                  className={`inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br ${pillar.accent} text-white shadow-sm`}
                >
                  <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="mt-4 font-[family-name:var(--font-display)] text-lg font-semibold text-slate-900">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {pillar.description}
                </p>
              </motion.div>
            </RevealBlock>
          ))}
        </div>

        {/* Animated Clinic Stats Row */}
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {CLINIC_INFO.stats.map((stat, idx) => (
            <RevealBlock key={stat.label} delay={idx * 0.1}>
              <CountUpStat
                value={stat.value}
                suffix={stat.suffix}
                decimals={stat.decimals || 0}
                label={stat.label}
              />
            </RevealBlock>
          ))}
        </div>
      </div>
    </section>
  );
}
