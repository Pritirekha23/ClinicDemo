import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { MessageCircle, Send, X } from 'lucide-react';
import {
  CLINIC_INFO,
  WHATSAPP_QUICK_TOPICS,
  buildWhatsAppUrl,
} from '../data/clinicData';
import { useMotionControl } from '../context/MotionControlContext';

/**
 * FloatingWhatsApp
 * ----------------
 * Persistent, mobile-friendly WhatsApp enquiry launcher with quick-topic presets
 * and a custom message composer so patients can reach reception in one tap.
 */
export default function FloatingWhatsApp() {
  const [isOpen, setIsOpen] = useState(false);
  const [customMsg, setCustomMsg] = useState('');
  const { isMotionPaused } = useMotionControl();

  const handleSendCustom = (e) => {
    e.preventDefault();
    const text =
      customMsg.trim() ||
      `Hello ${CLINIC_INFO.name}! I have a question about dental treatments.`;
    window.open(buildWhatsAppUrl(text), '_blank', 'noopener,noreferrer');
    setCustomMsg('');
  };

  return (
    <div className="fixed right-4 bottom-4 z-40 flex flex-col items-end gap-3 sm:right-6 sm:bottom-6">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="w-[min(90vw,21rem)] overflow-hidden rounded-3xl border border-indigo-200/80 bg-white/95 shadow-2xl backdrop-blur-xl"
            role="region"
            aria-label="WhatsApp Clinic Enquiry"
          >
            <div className="flex items-center justify-between bg-gradient-to-r from-indigo-700 via-violet-600 to-emerald-600 px-4 py-3.5 text-white">
              <div className="flex items-center gap-2.5">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/20">
                  <MessageCircle className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-sm font-bold leading-tight">{CLINIC_INFO.shortName} Desk</p>
                  <p className="text-[11px] text-emerald-100">Typically replies in 5 mins</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Close WhatsApp enquiry box"
                className="rounded-full p-1 text-white/80 transition hover:bg-white/15 hover:text-white"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="space-y-2 p-4">
              <p className="text-xs font-semibold text-slate-500 uppercase">
                Quick WhatsApp Topics
              </p>
              <div className="flex flex-col gap-1.5">
                {WHATSAPP_QUICK_TOPICS.map((topic) => (
                  <a
                    key={topic.label}
                    href={buildWhatsAppUrl(topic.message)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-xl border border-slate-200 bg-slate-50/80 px-3 py-2 text-left text-xs font-semibold text-slate-800 transition hover:border-emerald-300 hover:bg-emerald-50 hover:text-emerald-900"
                  >
                    {topic.label} →
                  </a>
                ))}
              </div>

              <form onSubmit={handleSendCustom} className="mt-3 flex gap-2 pt-2 border-t border-slate-100">
                <label htmlFor="wa-quick-input" className="sr-only">
                  Write a WhatsApp message
                </label>
                <input
                  id="wa-quick-input"
                  type="text"
                  value={customMsg}
                  onChange={(e) => setCustomMsg(e.target.value)}
                  placeholder="Type your question..."
                  className="min-w-0 flex-1 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs text-slate-900 placeholder:text-slate-400 focus:border-emerald-500 focus:outline-none"
                />
                <button
                  type="submit"
                  aria-label="Send message on WhatsApp"
                  className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#25D366] text-slate-950 transition hover:brightness-105"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                </button>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        aria-label="WhatsApp Enquiry"
        className="group relative inline-flex items-center gap-2.5 rounded-full bg-[#25D366] px-4 py-3 text-sm font-bold text-slate-950 shadow-xl shadow-emerald-600/30 transition hover:scale-105 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600"
      >
        {!isMotionPaused && !isOpen && (
          <span
            aria-hidden="true"
            className="absolute inset-0 -z-10 animate-ping rounded-full bg-[#25D366]/35 [animation-duration:2.8s]"
          />
        )}
        <MessageCircle className="h-5 w-5" aria-hidden="true" />
        <span className="hidden sm:inline">WhatsApp Enquiry</span>
      </button>
    </div>
  );
}
