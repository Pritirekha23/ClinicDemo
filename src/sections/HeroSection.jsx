import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import {
  ArrowRight,
  CalendarCheck,
  MessageCircle,
  ShieldCheck,
  Sparkles,
  Star,
} from 'lucide-react';
import { CLINIC_INFO, buildWhatsAppUrl } from '../data/clinicData';
import { AnimatedHeading, RevealBlock } from '../components/MotionPrimitives';
import { useMotionControl } from '../context/MotionControlContext';

export default function HeroSection({ onOpenBooking }) {
  const heroRef = useRef(null);
  const { isMotionPaused } = useMotionControl();

  // Scroll-linked parallax between hero text column and clinic showcase image
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const imageParallaxY = useTransform(scrollYProgress, [0, 1], [0, 56]);
  const cardFloatY = useTransform(scrollYProgress, [0, 1], [0, -34]);

  return (
    <section
      id="home"
      ref={heroRef}
      aria-labelledby="hero-heading"
      className="relative overflow-hidden pt-10 pb-16 sm:pt-14 sm:pb-24 lg:pt-20 lg:pb-28"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
        {/* Left Column: Choreographed Editorial Copy */}
        <div className="lg:col-span-6">
          <RevealBlock>
            <div className="inline-flex items-center gap-2 rounded-full border border-indigo-200/90 bg-white/80 px-4 py-1.5 text-xs font-semibold text-indigo-950 shadow-xs backdrop-blur-md">
              <Sparkles className="h-3.5 w-3.5 text-rose-500" aria-hidden="true" />
              <span>{CLINIC_INFO.heroBadge}</span>
            </div>
          </RevealBlock>

          <AnimatedHeading
            as="h1"
            highlight="Radiant"
            delay={0.08}
            className="mt-6 font-[family-name:var(--font-display)] text-4xl font-semibold tracking-tight text-slate-900 sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08]"
          >
            Gentle Precision Dentistry for Radiant Confidence.
          </AnimatedHeading>
          <span id="hero-heading" className="sr-only">
            {CLINIC_INFO.name} — {CLINIC_INFO.tagline}
          </span>

          <RevealBlock delay={0.22}>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
              Welcome to <strong className="font-semibold text-slate-800">{CLINIC_INFO.name}</strong>—a
              calm, technology-forward dental studio where pain-free digital scans, cosmetic smile
              artistry, and compassionate family care come together under one sunlit roof.
            </p>
          </RevealBlock>

          {/* Primary CTAs */}
          <RevealBlock delay={0.32}>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <button
                type="button"
                onClick={() => onOpenBooking()}
                className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-indigo-700 via-violet-600 to-sky-600 px-7 py-4 text-sm font-bold text-white shadow-xl shadow-indigo-700/25 transition duration-300 hover:brightness-110 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
              >
                <CalendarCheck className="h-4 w-4" aria-hidden="true" />
                <span>Book Appointment</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </button>

              <a
                href={buildWhatsAppUrl(
                  `Hello ${CLINIC_INFO.name}! I'd like to enquire about booking a dental visit.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-emerald-300/90 bg-white/85 px-6 py-4 text-sm font-bold text-emerald-900 shadow-sm backdrop-blur-md transition hover:border-emerald-400 hover:bg-emerald-50"
              >
                <MessageCircle className="h-4 w-4 text-emerald-600" aria-hidden="true" />
                <span>WhatsApp Enquiry</span>
              </a>
            </div>
          </RevealBlock>

          {/* Trust Micro-Bar */}
          <RevealBlock delay={0.4}>
            <div className="mt-10 flex flex-wrap items-center gap-6 border-t border-slate-200/80 pt-6 text-sm text-slate-600">
              <div className="flex items-center gap-2">
                <div className="flex text-amber-400" aria-label="Rated 4.9 out of 5 stars">
                  {[...Array(5)].map((_, idx) => (
                    <Star key={idx} className="h-4 w-4 fill-current" aria-hidden="true" />
                  ))}
                </div>
                <span className="font-semibold text-slate-800">4.9/5</span>
                <span>(640+ Google Reviews)</span>
              </div>

              <div className="flex items-center gap-2">
                <ShieldCheck className="h-5 w-5 text-indigo-600" aria-hidden="true" />
                <span className="font-medium text-slate-700">3D Digital X-Rays &amp; Pain-Free Care</span>
              </div>
            </div>
          </RevealBlock>
        </div>

        {/* Right Column: Hero Clinic Visual with Scroll-Linked Depth */}
        <div className="relative lg:col-span-6">
          <motion.div
            style={isMotionPaused ? undefined : { y: imageParallaxY }}
            initial={isMotionPaused ? false : { opacity: 0, scale: 0.94, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 1.25, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
          >
            {/* Blended Aura Ring Behind Image */}
            <div
              aria-hidden="true"
              className="absolute -inset-4 -z-10 rounded-[2.5rem] bg-gradient-to-tr from-indigo-300/45 via-violet-200/45 to-rose-200/45 blur-2xl"
            />

            <div className="overflow-hidden rounded-[2rem] border border-white/80 bg-white/70 p-2 shadow-2xl shadow-indigo-950/10 backdrop-blur-md">
              <img
                src="/images/hero-clinic.jpg"
                alt="Sunlit modern reception and patient lounge at Lumina Dental Studio"
                width={1280}
                height={720}
                fetchpriority="high"
                className="aspect-[16/11] w-full rounded-[1.5rem] object-cover"
              />
            </div>

            {/* Floating Glassmorphic Info Card */}
            <motion.div
              style={isMotionPaused ? undefined : { y: cardFloatY }}
              className="animate-float-slow mt-4 rounded-2xl border border-white/90 bg-white/90 p-4 shadow-xl backdrop-blur-xl sm:absolute sm:-bottom-6 sm:left-6 sm:mt-0 sm:max-w-xs"
            >
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-bold tracking-wider text-indigo-700 uppercase">
                    Same-Week Slots
                  </p>
                  <p className="mt-0.5 text-sm font-bold text-slate-900">
                    Open Mon–Sat Until 7 PM
                  </p>
                  <p className="mt-0.5 text-xs text-slate-600">
                    {CLINIC_INFO.address.landmark}
                  </p>
                </div>
                <a
                  href="#book-appointment"
                  className="shrink-0 rounded-xl bg-indigo-700 px-3 py-2 text-xs font-bold text-white transition hover:bg-indigo-800"
                >
                  Slots →
                </a>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
