import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import {
  ArrowRight,
  CalendarCheck,
  Clock,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  Sparkles,
  Star,
} from 'lucide-react';
import { CLINIC_INFO, DOCTORS, TREATMENTS, buildWhatsAppUrl } from '../data/clinicData';
import { AnimatedHeading, RevealBlock } from '../components/MotionPrimitives';
import { useMotionControl } from '../context/MotionControlContext';

const QUICK_HERO_TREATMENTS = [
  TREATMENTS[0].title,
  TREATMENTS[1].title,
  TREATMENTS[3].title,
];

const EASE_SLOW = [0.22, 1, 0.36, 1];

export default function HeroSection({ onOpenBooking }) {
  const heroRef = useRef(null);
  const { isMotionPaused } = useMotionControl();
  const leadDoctor = DOCTORS[0];

  // Staggered slow-motion scroll parallax across all hero layers
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const sideCardY = useTransform(scrollYProgress, [0, 1], [0, -38]);
  const centerCardY = useTransform(scrollYProgress, [0, 1], [0, 42]);
  const centerCardScale = useTransform(scrollYProgress, [0, 1], [1, 0.96]);
  const rightCardY = useTransform(scrollYProgress, [0, 1], [0, -26]);
  const badgeLeftY = useTransform(scrollYProgress, [0, 1], [0, -54]);
  const badgeRightY = useTransform(scrollYProgress, [0, 1], [0, -44]);

  return (
    <section
      id="home"
      ref={heroRef}
      aria-labelledby="hero-heading"
      className="relative overflow-hidden pt-10 pb-16 sm:pt-14 sm:pb-24 lg:pt-16 lg:pb-28"
    >
      {/* Slow-Rotating Decorative Orbital SVG Ring Behind Centered Headline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-4 left-1/2 -z-10 h-[34rem] w-[34rem] -translate-x-1/2 opacity-40 sm:h-[44rem] sm:w-[44rem]"
      >
        <motion.svg
          viewBox="0 0 600 600"
          fill="none"
          animate={isMotionPaused ? {} : { rotate: 360 }}
          transition={{ duration: 54, repeat: Infinity, ease: 'linear' }}
          className="h-full w-full"
        >
          <defs>
            <linearGradient id="heroOrbitGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#4f46e5" stopOpacity="0.32" />
              <stop offset="50%" stopColor="#8b5cf6" stopOpacity="0.22" />
              <stop offset="100%" stopColor="#f43f5e" stopOpacity="0.24" />
            </linearGradient>
          </defs>
          <circle
            cx="300"
            cy="300"
            r="240"
            stroke="url(#heroOrbitGrad)"
            strokeWidth="1.25"
            strokeDasharray="10 14"
          />
          <circle
            cx="300"
            cy="300"
            r="185"
            stroke="url(#heroOrbitGrad)"
            strokeWidth="1"
            strokeDasharray="4 10"
          />
          <circle cx="300" cy="60" r="5" fill="#6366f1" fillOpacity="0.55" />
          <circle cx="485" cy="300" r="4" fill="#ec4899" fillOpacity="0.45" />
        </motion.svg>
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Floating Peripheral Clinical Badges on Large Screens */}
        <motion.div
          aria-hidden="true"
          style={isMotionPaused ? undefined : { y: badgeLeftY }}
          animate={isMotionPaused ? {} : { y: [0, -8, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none absolute top-14 left-6 hidden items-center gap-2 rounded-2xl border border-white/90 bg-white/75 px-3.5 py-2 text-xs font-semibold text-indigo-900 shadow-lg shadow-indigo-900/5 backdrop-blur-md xl:inline-flex"
        >
          <span className="h-2 w-2 rounded-full bg-indigo-500" />
          3D Intraoral Scanning
        </motion.div>

        <motion.div
          aria-hidden="true"
          style={isMotionPaused ? undefined : { y: badgeRightY }}
          animate={isMotionPaused ? {} : { y: [0, 9, 0] }}
          transition={{ duration: 9.5, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none absolute top-20 right-6 hidden items-center gap-2 rounded-2xl border border-white/90 bg-white/75 px-3.5 py-2 text-xs font-semibold text-violet-900 shadow-lg shadow-violet-900/5 backdrop-blur-md xl:inline-flex"
        >
          <span className="h-2 w-2 rounded-full bg-rose-400" />
          Pain-Free Laser Care
        </motion.div>

        {/* Top Centered Editorial Stage */}
        <div className="mx-auto max-w-4xl text-center">
          <RevealBlock>
            <div className="inline-flex items-center gap-2.5 rounded-full border border-indigo-200/90 bg-white/80 px-4 py-1.5 text-xs font-semibold text-indigo-950 shadow-xs backdrop-blur-md">
              <span className="relative flex h-2 w-2" aria-hidden="true">
                {!isMotionPaused && (
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75 [animation-duration:2.6s]" />
                )}
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              <span>{CLINIC_INFO.heroBadge}</span>
            </div>
          </RevealBlock>

          <AnimatedHeading
            as="h1"
            highlight="Radiant"
            delay={0.08}
            className="mt-6 font-[family-name:var(--font-display)] text-4xl font-semibold tracking-tight text-slate-900 sm:text-5xl lg:text-[4.25rem] lg:leading-[1.06]"
          >
            Gentle Precision Dentistry for Radiant Confidence.
          </AnimatedHeading>
          <span id="hero-heading" className="sr-only">
            {CLINIC_INFO.name} — {CLINIC_INFO.tagline}
          </span>

          <RevealBlock delay={0.22}>
            <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
              Welcome to <strong className="font-semibold text-slate-800">{CLINIC_INFO.name}</strong>—a
              calm, technology-forward dental studio uniting pain-free 3D scans, bespoke smile
              artistry, and compassionate family care under one sunlit roof.
            </p>
          </RevealBlock>

          {/* Primary Action Bar */}
          <RevealBlock delay={0.32}>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <motion.button
                type="button"
                whileHover={isMotionPaused ? undefined : { scale: 1.03, y: -2 }}
                whileTap={isMotionPaused ? undefined : { scale: 0.98 }}
                transition={{ duration: 0.35, ease: EASE_SLOW }}
                onClick={() => onOpenBooking()}
                className="group relative inline-flex items-center justify-center gap-2.5 overflow-hidden rounded-full bg-gradient-to-r from-indigo-700 via-violet-600 to-sky-600 px-7 py-4 text-sm font-bold text-white shadow-xl shadow-indigo-700/25 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
              >
                <CalendarCheck className="h-4 w-4" aria-hidden="true" />
                <span>Book Appointment</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </motion.button>

              <motion.a
                whileHover={isMotionPaused ? undefined : { scale: 1.03, y: -2 }}
                transition={{ duration: 0.35, ease: EASE_SLOW }}
                href={buildWhatsAppUrl(
                  `Hello ${CLINIC_INFO.name}! I'd like to enquire about booking a dental visit.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-emerald-300/90 bg-white/85 px-6 py-4 text-sm font-bold text-emerald-900 shadow-sm backdrop-blur-md transition hover:border-emerald-400 hover:bg-emerald-50"
              >
                <MessageCircle className="h-4 w-4 text-emerald-600" aria-hidden="true" />
                <span>WhatsApp Enquiry</span>
              </motion.a>

              <motion.a
                whileHover={isMotionPaused ? undefined : { scale: 1.03, y: -2 }}
                transition={{ duration: 0.35, ease: EASE_SLOW }}
                href={CLINIC_INFO.phoneHref}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-indigo-200/80 bg-white/75 px-5 py-4 text-sm font-semibold text-slate-800 backdrop-blur-md transition hover:border-indigo-300 hover:bg-white"
              >
                <Phone className="h-4 w-4 text-indigo-600" aria-hidden="true" />
                <span>{CLINIC_INFO.phoneDisplay}</span>
              </motion.a>
            </div>
          </RevealBlock>
        </div>

        {/* Bottom 3-Column Architectural Bento Showcase */}
        <div className="mt-12 grid items-stretch gap-5 lg:mt-14 lg:grid-cols-12">
          {/* Left Bento Card: Quick Booking Topics & Rating */}
          <motion.div
            style={isMotionPaused ? undefined : { y: sideCardY }}
            initial={isMotionPaused ? false : { opacity: 0, y: 34, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            whileHover={isMotionPaused ? undefined : { y: -5 }}
            transition={{ duration: 1.2, delay: 0.25, ease: EASE_SLOW }}
            className="order-2 flex flex-col justify-between rounded-[2rem] border border-white/90 bg-white/80 p-6 shadow-lg shadow-indigo-950/5 backdrop-blur-xl sm:col-span-1 lg:order-1 lg:col-span-3"
          >
            <div>
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-50 px-3 py-1 text-[11px] font-bold tracking-wide text-indigo-700 uppercase">
                  <Sparkles className="h-3 w-3 text-violet-600" aria-hidden="true" />
                  Quick Reserve
                </span>
                <span className="text-xs font-semibold text-emerald-700">Open Today</span>
              </div>

              <h2 className="mt-4 font-[family-name:var(--font-display)] text-lg font-semibold text-slate-900">
                Select a Popular Visit
              </h2>
              <p className="mt-1 text-xs leading-relaxed text-slate-600">
                Tap any care pathway to pre-fill your slot in seconds.
              </p>

              <div className="mt-4 space-y-2">
                {QUICK_HERO_TREATMENTS.map((treatmentTitle) => (
                  <button
                    key={treatmentTitle}
                    type="button"
                    onClick={() => onOpenBooking({ treatment: treatmentTitle })}
                    className="group flex w-full items-center justify-between rounded-xl border border-indigo-100/90 bg-white/85 px-3 py-2.5 text-left text-xs font-semibold text-slate-800 transition duration-300 hover:border-indigo-300 hover:bg-indigo-50/75 hover:shadow-xs"
                  >
                    <span className="line-clamp-1 pr-2">{treatmentTitle}</span>
                    <ArrowRight
                      className="h-3.5 w-3.5 shrink-0 text-indigo-600 transition-transform duration-500 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-6 flex items-center gap-3 border-t border-slate-200/70 pt-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-50 text-amber-500">
                <Star className="h-5 w-5 fill-current" aria-hidden="true" />
              </div>
              <div>
                <p className="text-sm font-bold text-slate-900">4.9 / 5.0 Rating</p>
                <p className="text-xs text-slate-600">640+ Verified Patient Smiles</p>
              </div>
            </div>
          </motion.div>

          {/* Center Bento Card: Panoramic Sunlit Studio Window with Slow Ken Burns */}
          <motion.div
            style={isMotionPaused ? undefined : { y: centerCardY, scale: centerCardScale }}
            initial={isMotionPaused ? false : { opacity: 0, scale: 0.94, y: 28 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 1.35, delay: 0.15, ease: EASE_SLOW }}
            className="relative order-1 lg:order-2 lg:col-span-6"
          >
            {/* Slow-Breathing Blended Conic Aura Ring */}
            <motion.div
              aria-hidden="true"
              animate={
                isMotionPaused
                  ? {}
                  : { rotate: [0, 360], scale: [1, 1.04, 1] }
              }
              transition={{
                rotate: { duration: 36, repeat: Infinity, ease: 'linear' },
                scale: { duration: 14, repeat: Infinity, ease: 'easeInOut' },
              }}
              className="absolute -inset-4 -z-10 rounded-[2.75rem] bg-gradient-to-tr from-indigo-300/55 via-violet-200/45 to-rose-200/55 blur-2xl"
            />

            <div className="relative h-full overflow-hidden rounded-[2.25rem] border border-white/90 bg-white/75 p-2 shadow-2xl shadow-indigo-950/10 backdrop-blur-md">
              <div className="relative h-full overflow-hidden rounded-[1.75rem]">
                <motion.img
                  src="/images/hero-clinic.jpg"
                  alt="Sunlit modern reception and patient lounge at Lumina Dental Studio"
                  width={1280}
                  height={720}
                  fetchpriority="high"
                  animate={isMotionPaused ? {} : { scale: [1, 1.06, 1] }}
                  transition={{ duration: 24, repeat: Infinity, ease: 'easeInOut' }}
                  className="aspect-[16/11] h-full w-full object-cover will-change-transform lg:aspect-auto lg:min-h-[25rem]"
                />

                {/* Subtle Bottom Glass Info Strip */}
                <div className="absolute inset-x-3 bottom-3 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/30 bg-slate-950/65 px-4 py-3 text-white backdrop-blur-xl">
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs">
                    <span className="inline-flex items-center gap-1.5 font-medium">
                      <MapPin className="h-3.5 w-3.5 text-sky-300" aria-hidden="true" />
                      {CLINIC_INFO.address.cityStateZip}
                    </span>
                    <span className="inline-flex items-center gap-1.5 font-medium text-slate-200">
                      <Clock className="h-3.5 w-3.5 text-rose-300" aria-hidden="true" />
                      Mon–Sat • Until 7 PM
                    </span>
                  </div>
                  <a
                    href="#book-appointment"
                    className="rounded-full bg-white px-3.5 py-1.5 text-xs font-bold text-slate-900 transition hover:bg-indigo-100"
                  >
                    See Slots →
                  </a>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Bento Card: Lead Specialist & Digital Comfort */}
          <motion.div
            style={isMotionPaused ? undefined : { y: rightCardY }}
            initial={isMotionPaused ? false : { opacity: 0, y: 34, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            whileHover={isMotionPaused ? undefined : { y: -5 }}
            transition={{ duration: 1.2, delay: 0.35, ease: EASE_SLOW }}
            className="order-3 flex flex-col justify-between rounded-[2rem] border border-white/90 bg-white/80 p-6 shadow-lg shadow-indigo-950/5 backdrop-blur-xl lg:col-span-3"
          >
            <div>
              <div className="flex items-center gap-3">
                <img
                  src={leadDoctor.image}
                  alt={leadDoctor.name}
                  width={160}
                  height={160}
                  className="h-14 w-14 rounded-2xl object-cover object-top ring-2 ring-indigo-200"
                />
                <div>
                  <p className="text-[11px] font-bold tracking-wider text-violet-700 uppercase">
                    Lead Specialist
                  </p>
                  <p className="font-[family-name:var(--font-display)] text-base font-semibold text-slate-900">
                    {leadDoctor.name.split(',')[0]}
                  </p>
                  <p className="text-xs text-slate-600">{leadDoctor.experience}</p>
                </div>
              </div>

              <div className="mt-5 rounded-2xl border border-violet-100 bg-gradient-to-br from-indigo-50/80 via-violet-50/70 to-rose-50/70 p-4">
                <div className="flex items-center gap-2 text-xs font-bold text-indigo-900">
                  <ShieldCheck className="h-4 w-4 text-indigo-600" aria-hidden="true" />
                  <span>Pain-Free Digital Care</span>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                  3D intraoral scanning, digital smile previews, and Class-B hospital sterilization on
                  every visit.
                </p>
              </div>
            </div>

            <div className="mt-5 flex flex-col gap-2">
              <button
                type="button"
                onClick={() => onOpenBooking({ doctor: leadDoctor.name })}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-slate-900 px-4 py-2.5 text-xs font-bold text-white transition duration-300 hover:bg-indigo-700"
              >
                <span>Consult {leadDoctor.name.split(',')[0]}</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
              <a
                href="#doctors"
                className="text-center text-xs font-semibold text-indigo-700 transition hover:text-indigo-900"
              >
                Meet All 3 Specialists →
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
