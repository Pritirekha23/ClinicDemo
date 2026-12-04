import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Check, Clock, Sparkles } from 'lucide-react';
import { TREATMENT_CATEGORIES, TREATMENTS } from '../data/clinicData';
import { RevealBlock, SectionHeader } from '../components/MotionPrimitives';

const ACCENT_MAP = {
  teal: 'from-teal-500/15 to-cyan-500/15 text-teal-800 border-teal-200/80',
  sky: 'from-sky-500/15 to-indigo-500/15 text-sky-800 border-sky-200/80',
  indigo: 'from-indigo-500/15 to-violet-500/15 text-indigo-800 border-indigo-200/80',
  emerald: 'from-emerald-500/15 to-teal-500/15 text-emerald-800 border-emerald-200/80',
  cyan: 'from-cyan-500/15 to-sky-500/15 text-cyan-800 border-cyan-200/80',
  amber: 'from-amber-500/15 to-orange-500/15 text-amber-900 border-amber-200/80',
  rose: 'from-rose-500/15 to-pink-500/15 text-rose-800 border-rose-200/80',
};

export default function TreatmentsSection({ onBookTreatment }) {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredTreatments =
    selectedCategory === 'All'
      ? TREATMENTS
      : TREATMENTS.filter((item) => item.category === selectedCategory);

  return (
    <section
      id="treatments"
      aria-labelledby="treatments-heading"
      className="relative py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Treatments & Services"
          title="Comprehensive Dental Care Under One Roof"
          highlight="Comprehensive"
          headingId="treatments-heading"
          description="From routine ultrasonic cleanings and pediatric checkups to 3D-guided implants and custom porcelain veneers—every treatment is tailored to your smile."
        />

        {/* Category Filter Tabs */}
        <RevealBlock delay={0.15}>
          <div
            role="tablist"
            aria-label="Filter dental treatments by specialty"
            className="mt-10 flex flex-wrap justify-center gap-2"
          >
            {TREATMENT_CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(category)}
                  className={`relative rounded-full px-4 py-2 text-sm font-semibold transition ${
                    active
                      ? 'text-white'
                      : 'border border-white/80 bg-white/75 text-slate-700 backdrop-blur-md hover:border-indigo-200 hover:text-indigo-800'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="treatment-filter-pill"
                      transition={{ type: 'spring', stiffness: 220, damping: 28 }}
                      className="absolute inset-0 -z-10 rounded-full bg-gradient-to-r from-indigo-700 via-violet-600 to-sky-600 shadow-md"
                    />
                  )}
                  {category}
                </button>
              );
            })}
          </div>
        </RevealBlock>

        {/* Animated Treatment Cards Grid */}
        <motion.div layout className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filteredTreatments.map((item) => {
              const badgeStyles = ACCENT_MAP[item.color] || ACCENT_MAP.teal;
              return (
                <motion.article
                  key={item.id}
                  layout
                  initial={{ opacity: 0, y: 20, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                  className="group flex flex-col justify-between rounded-3xl border border-white/90 bg-white/80 p-6 shadow-sm backdrop-blur-xl transition-all duration-500 hover:-translate-y-1.5 hover:border-indigo-200 hover:shadow-xl hover:shadow-indigo-900/5"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`inline-flex items-center gap-1 rounded-full border bg-gradient-to-r px-3 py-1 text-xs font-bold ${badgeStyles}`}
                      >
                        <Sparkles className="h-3 w-3" aria-hidden="true" />
                        {item.badge}
                      </span>
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500">
                        <Clock className="h-3.5 w-3.5 text-violet-600" aria-hidden="true" />
                        {item.duration}
                      </span>
                    </div>

                    <h3 className="mt-4 font-[family-name:var(--font-display)] text-xl font-semibold text-slate-900">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {item.description}
                    </p>

                    <ul className="mt-4 space-y-2 border-t border-slate-100 pt-4">
                      {item.highlights.map((point) => (
                        <li key={point} className="flex items-center gap-2 text-xs font-medium text-slate-700">
                          <Check className="h-4 w-4 shrink-0 text-indigo-600" aria-hidden="true" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4">
                    <div>
                      <span className="block text-[11px] font-semibold tracking-wide text-slate-400 uppercase">
                        Guide Fee
                      </span>
                      <span className="text-sm font-bold text-slate-900">{item.priceHint}</span>
                    </div>

                    <button
                      type="button"
                      onClick={() => onBookTreatment(item.title)}
                      className="inline-flex items-center gap-1.5 rounded-full bg-slate-900 px-4 py-2 text-xs font-bold text-white transition duration-300 group-hover:bg-indigo-700"
                    >
                      <span>Book Treatment</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
