import { Award, CalendarPlus, Globe2, GraduationCap } from 'lucide-react';
import { DOCTORS } from '../data/clinicData';
import { RevealBlock, SectionHeader } from '../components/MotionPrimitives';

export default function DoctorsSection({ onBookDoctor }) {
  return (
    <section
      id="doctors"
      aria-labelledby="doctors-heading"
      className="relative py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Our Specialists"
          title="Meet the Dentists Behind Your Smile"
          highlight="Specialists"
          headingId="doctors-heading"
          description="Our board-certified clinicians combine specialist training in cosmetic artistry, oral implantology, and gentle orthodontics with unhurried personal attention."
        />

        <div className="mt-14 grid gap-8 lg:grid-cols-3">
          {DOCTORS.map((doc, idx) => (
            <RevealBlock key={doc.id} delay={idx * 0.12}>
              <article className="group flex h-full flex-col overflow-hidden rounded-[2rem] border border-white/90 bg-white/80 shadow-sm backdrop-blur-xl transition-all duration-500 hover:-translate-y-1.5 hover:border-indigo-200 hover:shadow-xl">
                {/* Portrait */}
                <div className="relative overflow-hidden bg-slate-100">
                  <img
                    src={doc.image}
                    alt={`${doc.name}, ${doc.role}`}
                    width={600}
                    height={800}
                    loading="lazy"
                    className="aspect-[4/4.3] w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                  <div className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-slate-950/75 px-3 py-1 text-xs font-semibold text-white backdrop-blur-md">
                    <Award className="h-3.5 w-3.5 text-amber-300" aria-hidden="true" />
                    <span>{doc.experience}</span>
                  </div>
                </div>

                {/* Details */}
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <h3 className="font-[family-name:var(--font-display)] text-xl font-semibold text-slate-900">
                      {doc.name}
                    </h3>
                    <p className="mt-0.5 text-sm font-bold text-indigo-700">{doc.role}</p>

                    <div className="mt-3 space-y-1.5 text-xs text-slate-600">
                      <p className="flex items-center gap-1.5">
                        <GraduationCap className="h-4 w-4 shrink-0 text-violet-600" aria-hidden="true" />
                        <span>{doc.education}</span>
                      </p>
                      <p className="flex items-center gap-1.5">
                        <Globe2 className="h-4 w-4 shrink-0 text-violet-600" aria-hidden="true" />
                        <span>Speaks: {doc.languages.join(', ')}</span>
                      </p>
                    </div>

                    <p className="mt-4 text-sm leading-relaxed text-slate-600">{doc.bio}</p>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {doc.specialties.map((spec) => (
                        <span
                          key={spec}
                          className="rounded-full border border-indigo-200/80 bg-indigo-50/80 px-2.5 py-1 text-[11px] font-semibold text-indigo-800"
                        >
                          {spec}
                        </span>
                      ))}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => onBookDoctor(doc.name)}
                    className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-indigo-700 to-violet-600 px-4 py-3 text-xs font-bold text-white transition duration-300 hover:brightness-110"
                  >
                    <CalendarPlus className="h-4 w-4" aria-hidden="true" />
                    <span>Book with {doc.name.split(',')[0]}</span>
                  </button>
                </div>
              </article>
            </RevealBlock>
          ))}
        </div>
      </div>
    </section>
  );
}
