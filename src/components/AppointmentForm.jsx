import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Calendar,
  CheckCircle2,
  Clock,
  MessageCircle,
  Sparkles,
  Stethoscope,
  User,
} from 'lucide-react';
import {
  CLINIC_INFO,
  DOCTORS,
  TIME_SLOTS,
  TREATMENTS,
  buildWhatsAppUrl,
} from '../data/clinicData';

function getTodayIsoDate() {
  const today = new Date();
  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, '0');
  const day = String(today.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

/**
 * AppointmentForm
 * ---------------
 * Shared booking form rendered both inside the dedicated Book Appointment section
 * and inside the Quick Book Modal. Supports pre-selected treatment/doctor,
 * interactive time slots, validation, and instant WhatsApp confirmation.
 */
export default function AppointmentForm({
  initialTreatment = '',
  initialDoctor = '',
  compact = false,
  onSuccess,
}) {
  const todayIso = getTodayIsoDate();

  const [formData, setFormData] = useState({
    treatment: initialTreatment || TREATMENTS[0].title,
    doctor: initialDoctor || 'First Available Specialist',
    date: todayIso,
    timeSlot: TIME_SLOTS[1],
    patientName: '',
    phone: '',
    email: '',
    notes: '',
  });

  const [errors, setErrors] = useState({});
  const [confirmation, setConfirmation] = useState(null);

  // Sync prefilled selection when opened from a specific Treatment or Doctor card
  useEffect(() => {
    setFormData((prev) => ({
      ...prev,
      treatment: initialTreatment || prev.treatment,
      doctor: initialDoctor || prev.doctor,
    }));
  }, [initialTreatment, initialDoctor]);

  const validate = () => {
    const nextErrors = {};
    if (!formData.patientName.trim()) {
      nextErrors.patientName = 'Please enter your full name.';
    }
    if (!formData.phone.trim() || formData.phone.replace(/\D/g, '').length < 7) {
      nextErrors.phone = 'Please enter a valid phone or WhatsApp number.';
    }
    if (formData.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!formData.date) {
      nextErrors.date = 'Please pick a preferred appointment date.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    const bookingRef = `LUM-${Math.floor(1000 + Math.random() * 9000)}`;
    const confirmedDetails = { ...formData, bookingRef };
    setConfirmation(confirmedDetails);
    if (onSuccess) onSuccess(confirmedDetails);
  };

  if (confirmation) {
    const whatsappMessage = [
      `Hello ${CLINIC_INFO.name}!`,
      `I just requested an appointment (Ref: ${confirmation.bookingRef}):`,
      `• Patient: ${confirmation.patientName}`,
      `• Phone: ${confirmation.phone}`,
      `• Treatment: ${confirmation.treatment}`,
      `• Dentist: ${confirmation.doctor}`,
      `• Date & Time: ${confirmation.date} at ${confirmation.timeSlot}`,
      confirmation.notes ? `• Notes: ${confirmation.notes}` : null,
    ]
      .filter(Boolean)
      .join('\n');

    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        className="rounded-2xl border border-emerald-200 bg-gradient-to-br from-emerald-50/90 via-white to-teal-50/80 p-6 text-center shadow-sm sm:p-8"
      >
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-700">
          <CheckCircle2 className="h-8 w-8" aria-hidden="true" />
        </div>
        <span className="mt-4 inline-block rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold tracking-wider text-emerald-800 uppercase">
          Request Received • {confirmation.bookingRef}
        </span>
        <h3 className="mt-3 font-[family-name:var(--font-display)] text-2xl font-semibold text-slate-900">
          We look forward to seeing you, {confirmation.patientName}!
        </h3>
        <p className="mt-2 text-sm text-slate-600">
          Our care coordinator will confirm your exact chair slot shortly via phone or WhatsApp.
        </p>

        <dl className="mt-5 grid gap-2 rounded-xl border border-slate-200/80 bg-white/90 p-4 text-left text-sm sm:grid-cols-2">
          <div>
            <dt className="text-xs font-semibold text-slate-500 uppercase">Treatment</dt>
            <dd className="font-semibold text-slate-900">{confirmation.treatment}</dd>
          </div>
          <div>
            <dt className="text-xs font-semibold text-slate-500 uppercase">Dentist</dt>
            <dd className="font-semibold text-slate-900">{confirmation.doctor}</dd>
          </div>
          <div>
            <dt className="text-xs font-semibold text-slate-500 uppercase">Preferred Date</dt>
            <dd className="font-semibold text-slate-900">{confirmation.date}</dd>
          </div>
          <div>
            <dt className="text-xs font-semibold text-slate-500 uppercase">Preferred Slot</dt>
            <dd className="font-semibold text-slate-900">{confirmation.timeSlot}</dd>
          </div>
        </dl>

        <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
          <a
            href={buildWhatsAppUrl(whatsappMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-5 py-3 text-sm font-bold text-slate-950 shadow-md shadow-emerald-500/20 transition hover:brightness-105"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            Send Instant Confirmation on WhatsApp
          </a>
          <button
            type="button"
            onClick={() => setConfirmation(null)}
            className="inline-flex items-center justify-center rounded-full border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
          >
            Book Another Visit
          </button>
        </div>
      </motion.div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      <div className={`grid gap-4 ${compact ? 'sm:grid-cols-2' : 'md:grid-cols-2'}`}>
        {/* Treatment Select */}
        <div>
          <label htmlFor={`treatment-${compact ? 'modal' : 'page'}`} className="mb-1.5 flex items-center gap-1.5 text-xs font-bold tracking-wide text-slate-700 uppercase">
            <Sparkles className="h-3.5 w-3.5 text-violet-600" aria-hidden="true" />
            Treatment / Service
          </label>
          <select
            id={`treatment-${compact ? 'modal' : 'page'}`}
            value={formData.treatment}
            onChange={(e) => setFormData({ ...formData, treatment: e.target.value })}
            className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm font-medium text-slate-900 shadow-xs transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 focus:outline-none"
          >
            {TREATMENTS.map((t) => (
              <option key={t.id} value={t.title}>
                {t.title} ({t.duration})
              </option>
            ))}
            <option value="Urgent Dental Pain / Emergency">Urgent Dental Pain / Emergency</option>
            <option value="General Consultation & Second Opinion">General Consultation &amp; Second Opinion</option>
          </select>
        </div>

        {/* Doctor Select */}
        <div>
          <label htmlFor={`doctor-${compact ? 'modal' : 'page'}`} className="mb-1.5 flex items-center gap-1.5 text-xs font-bold tracking-wide text-slate-700 uppercase">
            <Stethoscope className="h-3.5 w-3.5 text-violet-600" aria-hidden="true" />
            Preferred Dentist
          </label>
          <select
            id={`doctor-${compact ? 'modal' : 'page'}`}
            value={formData.doctor}
            onChange={(e) => setFormData({ ...formData, doctor: e.target.value })}
            className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm font-medium text-slate-900 shadow-xs transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 focus:outline-none"
          >
            <option value="First Available Specialist">First Available Specialist</option>
            {DOCTORS.map((doc) => (
              <option key={doc.id} value={doc.name}>
                {doc.name} — {doc.role}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Date & Time Slots */}
      <div className="grid gap-4 sm:grid-cols-12">
        <div className="sm:col-span-5">
          <label htmlFor={`date-${compact ? 'modal' : 'page'}`} className="mb-1.5 flex items-center gap-1.5 text-xs font-bold tracking-wide text-slate-700 uppercase">
            <Calendar className="h-3.5 w-3.5 text-violet-600" aria-hidden="true" />
            Preferred Date
          </label>
          <input
            id={`date-${compact ? 'modal' : 'page'}`}
            type="date"
            min={todayIso}
            value={formData.date}
            onChange={(e) => setFormData({ ...formData, date: e.target.value })}
            className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm font-medium text-slate-900 shadow-xs transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 focus:outline-none"
          />
          {errors.date && <p className="mt-1 text-xs font-medium text-rose-600">{errors.date}</p>}
        </div>

        <div className="sm:col-span-7">
          <span className="mb-1.5 flex items-center gap-1.5 text-xs font-bold tracking-wide text-slate-700 uppercase">
            <Clock className="h-3.5 w-3.5 text-violet-600" aria-hidden="true" />
            Preferred Time Slot
          </span>
          <div className="flex flex-wrap gap-2" role="group" aria-label="Preferred time slots">
            {TIME_SLOTS.map((slot) => {
              const selected = formData.timeSlot === slot;
              return (
                <button
                  key={slot}
                  type="button"
                  onClick={() => setFormData({ ...formData, timeSlot: slot })}
                  className={`rounded-lg px-2.5 py-1.5 text-xs font-semibold transition ${
                    selected
                      ? 'bg-indigo-700 text-white shadow-sm'
                      : 'border border-slate-200 bg-white text-slate-700 hover:border-indigo-300 hover:bg-indigo-50/70'
                  }`}
                >
                  {slot}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Patient Details */}
      <div className="grid gap-4 sm:grid-cols-3">
        <div>
          <label htmlFor={`name-${compact ? 'modal' : 'page'}`} className="mb-1.5 flex items-center gap-1.5 text-xs font-bold tracking-wide text-slate-700 uppercase">
            <User className="h-3.5 w-3.5 text-violet-600" aria-hidden="true" />
            Full Name *
          </label>
          <input
            id={`name-${compact ? 'modal' : 'page'}`}
            type="text"
            autoComplete="name"
            placeholder="Alex Johnson"
            value={formData.patientName}
            onChange={(e) => setFormData({ ...formData, patientName: e.target.value })}
            className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 shadow-xs transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 focus:outline-none"
          />
          {errors.patientName && (
            <p className="mt-1 text-xs font-medium text-rose-600">{errors.patientName}</p>
          )}
        </div>

        <div>
          <label htmlFor={`phone-${compact ? 'modal' : 'page'}`} className="mb-1.5 block text-xs font-bold tracking-wide text-slate-700 uppercase">
            Phone / WhatsApp *
          </label>
          <input
            id={`phone-${compact ? 'modal' : 'page'}`}
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            placeholder="+1 (555) 019-2834"
            value={formData.phone}
            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 shadow-xs transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 focus:outline-none"
          />
          {errors.phone && (
            <p className="mt-1 text-xs font-medium text-rose-600">{errors.phone}</p>
          )}
        </div>

        <div>
          <label htmlFor={`email-${compact ? 'modal' : 'page'}`} className="mb-1.5 block text-xs font-bold tracking-wide text-slate-700 uppercase">
            Email (Optional)
          </label>
          <input
            id={`email-${compact ? 'modal' : 'page'}`}
            type="email"
            inputMode="email"
            autoComplete="email"
            placeholder="alex@example.com"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 shadow-xs transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 focus:outline-none"
          />
          {errors.email && (
            <p className="mt-1 text-xs font-medium text-rose-600">{errors.email}</p>
          )}
        </div>
      </div>

      <div>
        <label htmlFor={`notes-${compact ? 'modal' : 'page'}`} className="mb-1.5 block text-xs font-bold tracking-wide text-slate-700 uppercase">
          Symptoms or Special Requests (Optional)
        </label>
        <textarea
          id={`notes-${compact ? 'modal' : 'page'}`}
          rows={compact ? 2 : 3}
          placeholder="Tell us if you have tooth sensitivity, dental anxiety, or insurance questions..."
          value={formData.notes}
          onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
          className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 shadow-xs transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 focus:outline-none"
        />
      </div>

      <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center">
        <button
          type="submit"
          className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-indigo-700 via-violet-600 to-sky-600 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-indigo-700/25 transition duration-300 hover:brightness-110 active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
        >
          Confirm Appointment Request
        </button>

        <a
          href={buildWhatsAppUrl(
            `Hi ${CLINIC_INFO.name}, I'd like to book ${formData.treatment} with ${formData.doctor} on ${formData.date} around ${formData.timeSlot}.`
          )}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 rounded-full border border-emerald-300 bg-emerald-50 px-5 py-3.5 text-sm font-bold text-emerald-900 transition hover:bg-emerald-100"
        >
          <MessageCircle className="h-4 w-4 text-emerald-600" aria-hidden="true" />
          Book via WhatsApp
        </a>
      </div>
    </form>
  );
}
