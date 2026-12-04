import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CalendarCheck, Menu, Pause, Phone, Play, X } from 'lucide-react';
import { CLINIC_INFO } from '../data/clinicData';
import { useMotionControl } from '../context/MotionControlContext';

const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'treatments', label: 'Treatments' },
  { id: 'doctors', label: 'Doctors' },
  { id: 'book-appointment', label: 'Book Visit' },
  { id: 'contact', label: 'Contact' },
];

export default function Navbar({ onOpenBooking }) {
  const [activeSection, setActiveSection] = useState('home');
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { isMotionPaused, toggleMotion } = useMotionControl();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Track which section is currently in view for the animated nav pill
  useEffect(() => {
    const sections = NAV_LINKS.map((link) => document.getElementById(link.id)).filter(Boolean);
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: 0.01 }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  // Close mobile drawer on Escape
  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileMenuOpen]);

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-300 ${
        isScrolled
          ? 'border-b border-indigo-900/10 bg-white/80 shadow-sm backdrop-blur-xl'
          : 'bg-white/40 backdrop-blur-md'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        {/* Brand Logo */}
        <a
          href="#home"
          className="group flex items-center gap-2.5 rounded-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-indigo-600"
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-700 via-violet-600 to-sky-500 shadow-md shadow-indigo-600/20 transition-transform duration-500 group-hover:scale-105">
            <svg viewBox="0 0 32 32" className="h-6 w-6 text-white" fill="currentColor" aria-hidden="true">
              <path d="M11.3 6.5C8 6.5 5.8 9.2 5.8 12.7c0 3.5 2 6.6 3.1 10.5.6 2 2 2.8 3.1 2.5 1.1-.3 1.9-2.4 2.7-4.9.6-1.9 1.3-2.6 2.3-2.6s1.7.7 2.3 2.6c.8 2.5 1.6 4.6 2.7 4.9 1.1.3 2.5-.5 3.1-2.5 1.1-3.9 3.1-7 3.1-10.5 0-3.5-2.2-6.2-5.5-6.2-2.1 0-3.7 1.1-5.7 1.1s-3.6-1.1-5.7-1.1Z" />
            </svg>
          </span>
          <div>
            <span className="block font-[family-name:var(--font-display)] text-lg font-bold leading-tight text-slate-900">
              {CLINIC_INFO.shortName}
            </span>
            <span className="block text-[11px] font-semibold tracking-wider text-indigo-700 uppercase">
              Dental Studio
            </span>
          </div>
        </a>

        {/* Desktop Navigation */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => setActiveSection(item.id)}
                className={`relative rounded-full px-3.5 py-2 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 ${
                  isActive ? 'text-indigo-950' : 'text-slate-600 hover:text-indigo-800'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-active-pill"
                    transition={{ type: 'spring', stiffness: 220, damping: 28 }}
                    className="absolute inset-0 -z-10 rounded-full bg-indigo-100/85"
                  />
                )}
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* WCAG 2.2.2 Pause / Play ambient background motion control */}
          {/* <button
            type="button"
            onClick={toggleMotion}
            aria-label={isMotionPaused ? 'Play background animation' : 'Pause background animation'}
            title={isMotionPaused ? 'Play background animation' : 'Pause background animation'}
            className="inline-flex h-9 items-center gap-1.5 rounded-full border border-slate-200/90 bg-white/80 px-3 text-xs font-semibold text-slate-700 transition hover:border-indigo-300 hover:text-indigo-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
          >
            {isMotionPaused ? <Play className="h-3.5 w-3.5" aria-hidden="true" /> : <Pause className="h-3.5 w-3.5" aria-hidden="true" />}
            <span className="hidden xl:inline">{isMotionPaused ? 'Play Motion' : 'Pause Motion'}</span>
          </button> */}

          <a
            href={CLINIC_INFO.phoneHref}
            className="hidden items-center gap-1.5 rounded-full border border-indigo-200 bg-indigo-50/80 px-3.5 py-2 text-xs font-semibold text-indigo-800 transition hover:bg-indigo-100 md:inline-flex"
          >
            <Phone className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{CLINIC_INFO.phoneDisplay}</span>
          </a>

          <button
            type="button"
            onClick={() => onOpenBooking()}
            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-indigo-700 via-violet-600 to-sky-600 px-4 py-2 text-sm font-semibold text-white shadow-md shadow-indigo-700/20 transition duration-300 hover:brightness-110 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
          >
            <CalendarCheck className="h-4 w-4" aria-hidden="true" />
            <span className="hidden sm:inline">Book Appointment</span>
            <span className="sm:hidden">Book</span>
          </button>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white/85 text-slate-700 lg:hidden"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-slate-200/80 bg-white/95 backdrop-blur-xl lg:hidden"
          >
            <nav aria-label="Mobile navigation" className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-4">
              {NAV_LINKS.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => {
                    setActiveSection(item.id);
                    setMobileMenuOpen(false);
                  }}
                  className={`rounded-xl px-4 py-2.5 text-sm font-semibold transition ${
                    activeSection === item.id
                      ? 'bg-indigo-50 text-indigo-800'
                      : 'text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  {item.label}
                </a>
              ))}
              <div className="mt-3 flex flex-col gap-2 border-t border-slate-100 pt-3">
                <a
                  href={CLINIC_INFO.phoneHref}
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-indigo-200 bg-indigo-50 px-4 py-2.5 text-sm font-semibold text-indigo-800"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  Call {CLINIC_INFO.phoneDisplay}
                </a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
