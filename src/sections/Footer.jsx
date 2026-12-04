import { CalendarCheck, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { CLINIC_INFO, buildWhatsAppUrl } from '../data/clinicData';

export default function Footer({ onOpenBooking }) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative border-t border-indigo-900/15 bg-slate-950 text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-600 via-violet-600 to-sky-500 text-white">
                <svg viewBox="0 0 32 32" className="h-5 w-5" fill="currentColor" aria-hidden="true">
                  <path d="M11.3 6.5C8 6.5 5.8 9.2 5.8 12.7c0 3.5 2 6.6 3.1 10.5.6 2 2 2.8 3.1 2.5 1.1-.3 1.9-2.4 2.7-4.9.6-1.9 1.3-2.6 2.3-2.6s1.7.7 2.3 2.6c.8 2.5 1.6 4.6 2.7 4.9 1.1.3 2.5-.5 3.1-2.5 1.1-3.9 3.1-7 3.1-10.5 0-3.5-2.2-6.2-5.5-6.2-2.1 0-3.7 1.1-5.7 1.1s-3.6-1.1-5.7-1.1Z" />
                </svg>
              </span>
              <span className="font-[family-name:var(--font-display)] text-lg font-bold text-white">
                {CLINIC_INFO.name}
              </span>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-slate-400">
              {CLINIC_INFO.tagline} Modern cosmetic, implant, and family dentistry built around your
              comfort.
            </p>
            <button
              type="button"
              onClick={() => onOpenBooking()}
              className="mt-5 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-indigo-600 to-violet-600 px-4 py-2 text-xs font-bold text-white transition hover:brightness-110"
            >
              <CalendarCheck className="h-4 w-4" aria-hidden="true" />
              Book Appointment
            </button>
          </div>

          {/* Quick Links */}
          <div>
            <h2 className="text-xs font-bold tracking-wider text-white uppercase">Clinic Menu</h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li><a href="#home" className="transition hover:text-violet-300">Home</a></li>
              <li><a href="#about" className="transition hover:text-violet-300">About the Clinic</a></li>
              <li><a href="#treatments" className="transition hover:text-violet-300">Treatments &amp; Services</a></li>
              <li><a href="#doctors" className="transition hover:text-violet-300">Our Doctors</a></li>
              <li><a href="#book-appointment" className="transition hover:text-violet-300">Book Appointment</a></li>
              <li><a href="#contact" className="transition hover:text-violet-300">Contact &amp; Directions</a></li>
            </ul>
          </div>

          {/* Clinic Hours */}
          <div>
            <h2 className="text-xs font-bold tracking-wider text-white uppercase">Opening Hours</h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {CLINIC_INFO.hours.map((row) => (
                <li key={row.days} className="flex justify-between gap-3 border-b border-slate-800/80 pb-2">
                  <span className="text-slate-400">{row.days}</span>
                  <span className="font-semibold text-white">{row.time}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Direct Contact */}
          <div>
            <h2 className="text-xs font-bold tracking-wider text-white uppercase">Reach Us</h2>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-violet-400" aria-hidden="true" />
                <span>
                  {CLINIC_INFO.address.street}, {CLINIC_INFO.address.cityStateZip}
                </span>
              </li>
              <li>
                <a href={CLINIC_INFO.phoneHref} className="inline-flex items-center gap-2.5 hover:text-violet-300">
                  <Phone className="h-4 w-4 text-violet-400" aria-hidden="true" />
                  <span>{CLINIC_INFO.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a href={`mailto:${CLINIC_INFO.email}`} className="inline-flex items-center gap-2.5 hover:text-violet-300">
                  <Mail className="h-4 w-4 text-violet-400" aria-hidden="true" />
                  <span>{CLINIC_INFO.email}</span>
                </a>
              </li>
              <li className="pt-1">
                <a
                  href={buildWhatsAppUrl(`Hello ${CLINIC_INFO.name}! I'd like to book a visit.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#25D366]/15 px-3.5 py-2 text-xs font-bold text-[#4ade80] transition hover:bg-[#25D366]/25"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  WhatsApp Reception
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-slate-800 pt-6 text-xs text-slate-500 sm:flex-row">
          <p>
            © {currentYear} {CLINIC_INFO.name}. All rights reserved.
          </p>
          <p>Crafted for modern dental practices • Mobile-ready &amp; SEO-configured</p>
        </div>
      </div>
    </footer>
  );
}
