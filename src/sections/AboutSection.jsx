import { CheckCircle2 } from 'lucide-react';
import { CLINIC_INFO, CLINIC_PILLARS } from '../data/clinicData';
import { CountUpStat, RevealBlock, SectionHeader } from '../components/MotionPrimitives';

export default function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Visual Suite Showcase */}
          <RevealBlock direction="right" className="lg:col-span-6">
            <div className="relative">
              <div
                aria-hidden="true"
                className="absolute -inset-4 -z-10 rounded-[2.5rem] bg-gradient-to-br from-emerald-200/50 via-teal-100/40 to-amber-100/50 blur-2xl"
              />
              <div className="overflow-hidden rounded-[2rem] border border-white/85 bg-white/75 p-2 shadow-xl backdrop-blur-md">
                <img
                  src="/images/about-suite.jpg"
                  alt="Digital 3D dental treatment suite with ergonomic chair at Lumina Dental Studio"
                  width={1200}
                  height={800}
                  loading="lazy"
                  className="aspect-[4/3] w-full rounded-[1.5rem] object-cover"
                />
              </div>
            </div>
          </RevealBlock>

          {/* Right Narrative & Clinical Pillars */}
          <div className="lg:col-span-6">
            <SectionHeader
              eyebrow="About The Clinic"
              title="Dentistry Designed Around Your Comfort & Clarity"
              highlight="Comfort"
              centered={false}
              headingId="about-heading"
              description="We built Lumina Dental Studio for patients who value unhurried conversations, transparent treatment options, and gentle precision instead of rushed appointments."
            />

            <div className="mt-8 space-y-4">
              {CLINIC_PILLARS.map((pillar, index) => (
                <RevealBlock key={pillar.title} delay={0.1 * (index + 1)}>
                  <div className="group flex gap-4 rounded-2xl border border-white/80 bg-white/75 p-4 shadow-xs backdrop-blur-md transition duration-300 hover:border-teal-200 hover:bg-white/95 hover:shadow-md">
                    <span
                      className={`mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${pillar.accent} text-white shadow-sm`}
                    >
                      <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="text-base font-bold text-slate-900">{pillar.title}</h3>
                      <p className="mt-1 text-sm leading-relaxed text-slate-600">
                        {pillar.description}
                      </p>
                    </div>
                  </div>
                </RevealBlock>
              ))}
            </div>
          </div>
        </div>

        {/* Animated Clinic Stats Row */}
        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {CLINIC_INFO.stats.map((stat, idx) => (
            <RevealBlock key={stat.label} delay={idx * 0.08}>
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
