import { CalendarCheck2, Clock3, ShieldCheck, Sparkles } from 'lucide-react';
import AppointmentForm from '../components/AppointmentForm';
import { RevealBlock, SectionHeader } from '../components/MotionPrimitives';

const BOOKING_BENEFITS = [
  {
    icon: Clock3,
    title: 'Zero Waiting Room Delays',
    text: 'Reserved chair times with digital pre-check-in.',
  },
  {
    icon: ShieldCheck,
    title: 'No Prepayment Required',
    text: 'Pay comfortably at the clinic after your consultation.',
  },
  {
    icon: Sparkles,
    title: 'Instant WhatsApp Sync',
    text: 'Receive immediate slot confirmation & directions on your phone.',
  },
];

export default function BookingSection({ preselectedTreatment, preselectedDoctor }) {
  return (
    <section
      id="book-appointment"
      aria-labelledby="booking-heading"
      className="relative py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-[2.5rem] border border-white/90 bg-white/80 p-6 shadow-2xl shadow-indigo-950/5 backdrop-blur-2xl sm:p-10 lg:p-14">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
            {/* Left Info Column */}
            <div className="lg:col-span-5">
              <SectionHeader
                eyebrow="Book Appointment"
                title="Schedule Your Visit in Seconds"
                highlight="Schedule"
                centered={false}
                headingId="booking-heading"
                description="Choose your treatment, select a specialist, and pick a convenient time slot. We welcome new patients, families, and same-day dental emergencies."
              />

              <div className="mt-8 space-y-4">
                {BOOKING_BENEFITS.map((item, idx) => {
                  const Icon = item.icon;
                  return (
                    <RevealBlock key={item.title} delay={0.1 * (idx + 1)}>
                      <div className="flex items-start gap-3.5 rounded-2xl border border-indigo-100 bg-indigo-50/55 p-4">
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-700 to-violet-600 text-white">
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </span>
                        <div>
                          <h3 className="text-sm font-bold text-slate-900">{item.title}</h3>
                          <p className="mt-0.5 text-xs leading-relaxed text-slate-600">{item.text}</p>
                        </div>
                      </div>
                    </RevealBlock>
                  );
                })}
              </div>

              <RevealBlock delay={0.35}>
                <div className="mt-6 flex items-center gap-3 rounded-2xl border border-amber-200/80 bg-amber-50/70 px-4 py-3 text-xs font-medium text-amber-950">
                  <CalendarCheck2 className="h-5 w-5 shrink-0 text-amber-600" aria-hidden="true" />
                  <span>
                    <strong>Emergency Dental Care?</strong> Select &ldquo;Urgent Dental Pain&rdquo; or
                    tap WhatsApp for priority same-day triage.
                  </span>
                </div>
              </RevealBlock>
            </div>

            {/* Right Interactive Booking Form */}
            <RevealBlock delay={0.15} className="lg:col-span-7">
              <div className="rounded-3xl border border-slate-200/80 bg-white/95 p-5 shadow-sm sm:p-8">
                <AppointmentForm
                  initialTreatment={preselectedTreatment}
                  initialDoctor={preselectedDoctor}
                />
              </div>
            </RevealBlock>
          </div>
        </div>
      </div>
    </section>
  );
}
