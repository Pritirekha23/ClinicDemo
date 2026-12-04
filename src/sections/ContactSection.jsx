import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  CheckCircle2,
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import { CLINIC_INFO, buildWhatsAppUrl } from '../data/clinicData';
import { RevealBlock, SectionHeader } from '../components/MotionPrimitives';

export default function ContactSection() {
  const [contactData, setContactData] = useState({
    name: '',
    contact: '',
    topic: 'General Enquiry',
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    const nextErrors = {};
    if (!contactData.name.trim()) nextErrors.name = 'Please enter your name.';
    if (!contactData.contact.trim()) {
      nextErrors.contact = 'Please provide your phone number or email.';
    }
    if (!contactData.message.trim()) {
      nextErrors.message = 'Please enter a short message.';
    }
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;
    setSubmitted(true);
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Visit & Contact Us"
          title="Easy to Reach, Easier to Visit"
          highlight="Easy"
          headingId="contact-heading"
          description="Send us a message, chat directly on WhatsApp, or follow Google Maps straight to our clinic with free patient parking."
        />

        <div className="mt-14 grid gap-8 lg:grid-cols-12">
          {/* Left Column: Contact Form */}
          <RevealBlock className="lg:col-span-6">
            <div className="h-full rounded-[2rem] border border-white/90 bg-white/85 p-6 shadow-sm backdrop-blur-xl sm:p-8">
              <h3 className="font-[family-name:var(--font-display)] text-2xl font-semibold text-slate-900">
                Send an Enquiry
              </h3>
              <p className="mt-1 text-sm text-slate-600">
                Questions about treatment costs, insurance, or kids&rsquo; visits? Write to us below.
              </p>

              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="mt-6 rounded-2xl border border-emerald-200 bg-emerald-50/80 p-6 text-center"
                >
                  <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-600" aria-hidden="true" />
                  <h4 className="mt-3 text-lg font-bold text-slate-900">
                    Thank you, {contactData.name}!
                  </h4>
                  <p className="mt-1 text-sm text-slate-600">
                    Your message has been logged for our front desk. Want an even faster reply?
                  </p>
                  <div className="mt-5 flex flex-col justify-center gap-3 sm:flex-row">
                    <a
                      href={buildWhatsAppUrl(
                        `Hello ${CLINIC_INFO.name}! (${contactData.topic}) From ${contactData.name} (${contactData.contact}): ${contactData.message}`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-5 py-2.5 text-xs font-bold text-slate-950"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      Send on WhatsApp
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setContactData({ name: '', contact: '', topic: 'General Enquiry', message: '' });
                      }}
                      className="rounded-full border border-slate-300 bg-white px-5 py-2.5 text-xs font-semibold text-slate-700"
                    >
                      New Message
                    </button>
                  </div>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="contact-name" className="mb-1.5 block text-xs font-bold tracking-wide text-slate-700 uppercase">
                        Your Name *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        autoComplete="name"
                        placeholder="Jane Doe"
                        value={contactData.name}
                        onChange={(e) => setContactData({ ...contactData, name: e.target.value })}
                        className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 focus:outline-none"
                      />
                      {errors.name && <p className="mt-1 text-xs font-medium text-rose-600">{errors.name}</p>}
                    </div>

                    <div>
                      <label htmlFor="contact-info" className="mb-1.5 block text-xs font-bold tracking-wide text-slate-700 uppercase">
                        Phone or Email *
                      </label>
                      <input
                        id="contact-info"
                        type="text"
                        autoComplete="tel"
                        placeholder="+1 555-019-2834 or email"
                        value={contactData.contact}
                        onChange={(e) => setContactData({ ...contactData, contact: e.target.value })}
                        className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 focus:outline-none"
                      />
                      {errors.contact && (
                        <p className="mt-1 text-xs font-medium text-rose-600">{errors.contact}</p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-topic" className="mb-1.5 block text-xs font-bold tracking-wide text-slate-700 uppercase">
                      Enquiry Topic
                    </label>
                    <select
                      id="contact-topic"
                      value={contactData.topic}
                      onChange={(e) => setContactData({ ...contactData, topic: e.target.value })}
                      className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm font-medium text-slate-900 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 focus:outline-none"
                    >
                      <option value="General Enquiry">General Enquiry</option>
                      <option value="Treatment Cost & Insurance">Treatment Cost &amp; Insurance</option>
                      <option value="Cosmetic Smile Consultation">Cosmetic Smile Consultation</option>
                      <option value="Pediatric / Family Care">Pediatric / Family Care</option>
                      <option value="Emergency Dental Pain">Emergency Dental Pain</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="contact-message" className="mb-1.5 block text-xs font-bold tracking-wide text-slate-700 uppercase">
                      Your Message *
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      placeholder="How can our dental care team help you?"
                      value={contactData.message}
                      onChange={(e) => setContactData({ ...contactData, message: e.target.value })}
                      className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 focus:outline-none"
                    />
                    {errors.message && (
                      <p className="mt-1 text-xs font-medium text-rose-600">{errors.message}</p>
                    )}
                  </div>

                  <div className="flex flex-col gap-3 pt-1 sm:flex-row">
                    <button
                      type="submit"
                      className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-indigo-700 to-violet-600 px-6 py-3.5 text-sm font-bold text-white transition hover:brightness-110"
                    >
                      <Send className="h-4 w-4" aria-hidden="true" />
                      Send Message
                    </button>
                    <a
                      href={buildWhatsAppUrl(
                        `Hello ${CLINIC_INFO.name}! I have an enquiry regarding ${contactData.topic}.`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 rounded-full border border-emerald-300 bg-emerald-50 px-5 py-3.5 text-sm font-bold text-emerald-900 transition hover:bg-emerald-100"
                    >
                      <MessageCircle className="h-4 w-4 text-emerald-600" aria-hidden="true" />
                      Chat on WhatsApp
                    </a>
                  </div>
                </form>
              )}
            </div>
          </RevealBlock>

          {/* Right Column: Clinic Details + Google Maps Embed */}
          <RevealBlock delay={0.12} className="lg:col-span-6">
            <div className="flex h-full flex-col gap-6">
              {/* Contact Info Cards */}
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-white/90 bg-white/85 p-5 shadow-xs backdrop-blur-xl">
                  <div className="flex items-center gap-2 text-xs font-bold tracking-wide text-indigo-700 uppercase">
                    <MapPin className="h-4 w-4" aria-hidden="true" />
                    <span>Clinic Location</span>
                  </div>
                  <p className="mt-2 text-sm font-bold text-slate-900">{CLINIC_INFO.address.street}</p>
                  <p className="text-sm text-slate-600">{CLINIC_INFO.address.cityStateZip}</p>
                  <p className="mt-1 text-xs text-slate-500">{CLINIC_INFO.address.landmark}</p>
                  <a
                    href={CLINIC_INFO.address.googleMapsDirectionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-indigo-700 hover:text-indigo-900"
                  >
                    <span>Get Directions</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>

                <div className="rounded-2xl border border-white/90 bg-white/85 p-5 shadow-xs backdrop-blur-xl">
                  <div className="flex items-center gap-2 text-xs font-bold tracking-wide text-indigo-700 uppercase">
                    <Clock className="h-4 w-4" aria-hidden="true" />
                    <span>Opening Hours &amp; Direct Line</span>
                  </div>
                  <ul className="mt-2 space-y-1 text-xs text-slate-700">
                    {CLINIC_INFO.hours.map((row) => (
                      <li key={row.days} className="flex justify-between gap-2">
                        <span className="font-semibold">{row.days}</span>
                        <span>{row.time}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-3 flex flex-col gap-1 border-t border-slate-100 pt-2.5 text-xs">
                    <a href={CLINIC_INFO.phoneHref} className="inline-flex items-center gap-1.5 font-bold text-slate-900 hover:text-indigo-700">
                      <Phone className="h-3.5 w-3.5 text-indigo-600" aria-hidden="true" />
                      {CLINIC_INFO.phoneDisplay}
                    </a>
                    <a href={`mailto:${CLINIC_INFO.email}`} className="inline-flex items-center gap-1.5 font-medium text-slate-600 hover:text-indigo-700">
                      <Mail className="h-3.5 w-3.5 text-indigo-600" aria-hidden="true" />
                      {CLINIC_INFO.email}
                    </a>
                  </div>
                </div>
              </div>

              {/* Embedded Google Map */}
              <div className="flex-1 overflow-hidden rounded-[2rem] border border-white/90 bg-white/85 p-2 shadow-sm backdrop-blur-xl">
                <iframe
                  title={`Google Map location for ${CLINIC_INFO.name}`}
                  src={CLINIC_INFO.address.googleMapsEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-72 w-full rounded-[1.5rem] border-0 sm:h-80 lg:h-full lg:min-h-[18rem]"
                  allowFullScreen
                />
              </div>
            </div>
          </RevealBlock>
        </div>
      </div>
    </section>
  );
}
