import { useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { MotionControlProvider } from './context/MotionControlContext';
import AnimatedDentalBackground from './components/AnimatedDentalBackground';
import Navbar from './components/Navbar';
import AppointmentModal from './components/AppointmentModal';
import FloatingWhatsApp from './components/FloatingWhatsApp';
import HeroSection from './sections/HeroSection';
import AboutSection from './sections/AboutSection';
import TreatmentsSection from './sections/TreatmentsSection';
import DoctorsSection from './sections/DoctorsSection';
import BookingSection from './sections/BookingSection';
import TestimonialsAndFaqSection from './sections/TestimonialsAndFaqSection';
import ContactSection from './sections/ContactSection';
import Footer from './sections/Footer';

export default function App() {
  const [bookingModalOpen, setBookingModalOpen] = useState(false);
  const [selectedTreatment, setSelectedTreatment] = useState('');
  const [selectedDoctor, setSelectedDoctor] = useState('');

  const handleOpenBooking = ({ treatment = '', doctor = '' } = {}) => {
    if (treatment) setSelectedTreatment(treatment);
    if (doctor) setSelectedDoctor(doctor);
    setBookingModalOpen(true);
  };

  return (
    <MotionConfig reducedMotion="user">
      <MotionControlProvider>
        <div className="relative min-h-screen overflow-x-clip">
          {/* Synchronized Scroll-Driven & Blended Color Background */}
          <AnimatedDentalBackground />

          {/* Skip Link for Keyboard Accessibility */}
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:bg-indigo-700 focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-white"
          >
            Skip to main content
          </a>

          <Navbar onOpenBooking={() => handleOpenBooking()} />

          <main id="main-content">
            <HeroSection onOpenBooking={() => handleOpenBooking()} />
            <AboutSection />
            <TreatmentsSection
              onBookTreatment={(treatment) => handleOpenBooking({ treatment })}
            />
            <DoctorsSection
              onBookDoctor={(doctor) => handleOpenBooking({ doctor })}
            />
            <BookingSection
              preselectedTreatment={selectedTreatment}
              preselectedDoctor={selectedDoctor}
            />
            <TestimonialsAndFaqSection />
            <ContactSection />
          </main>

          <Footer onOpenBooking={() => handleOpenBooking()} />

          {/* Native <dialog> Modal for Instant Appointment Booking */}
          <AppointmentModal
            isOpen={bookingModalOpen}
            onClose={() => setBookingModalOpen(false)}
            selectedTreatment={selectedTreatment}
            selectedDoctor={selectedDoctor}
          />

          {/* Floating WhatsApp Enquiry Assistant */}
          <FloatingWhatsApp />
        </div>
      </MotionControlProvider>
    </MotionConfig>
  );
}
