/**
 * Centralized Clinic Configuration
 * ---------------------------------
 * Any dental clinic without a website can customize their entire site
 * by editing the values in this single file: clinic info, WhatsApp number,
 * Google Maps coordinates/embed, treatments, doctors, testimonials, and FAQs.
 */

export const CLINIC_INFO = {
  name: 'Lumina Dental Studio',
  shortName: 'Lumina Dental',
  tagline: 'Gentle Precision. Radiant Smiles.',
  heroBadge: 'Accepting New Patients • Same-Week Appointments',
  phoneDisplay: '+1 (555) 234-8910',
  phoneHref: 'tel:+15552348910',
  // Enter international digits only (no +, spaces, or dashes) for WhatsApp links
  whatsappNumber: '15552348910',
  email: 'care@luminadentalstudio.com',
  address: {
    street: '420 Wellness Boulevard, Suite 210',
    cityStateZip: 'Austin, TX 78701',
    landmark: 'Opposite Oakwood Medical Plaza • Free Patient Parking',
    googleMapsDirectionsUrl:
      'https://www.google.com/maps/search/?api=1&query=Austin+TX+78701+Dental+Clinic',
    // Standard Google Maps embed URL (works reliably without an API key)
    googleMapsEmbedUrl:
      'https://maps.google.com/maps?q=Austin,%20TX%2078701&t=&z=14&ie=UTF8&iwloc=&output=embed',
  },
  hours: [
    { days: 'Mon – Fri', time: '9:00 AM – 7:00 PM' },
    { days: 'Saturday', time: '9:30 AM – 4:00 PM' },
    { days: 'Sunday', time: 'Emergency On-Call' },
  ],
  stats: [
    { value: 15, suffix: '+', label: 'Years of Clinical Excellence' },
    { value: 14500, suffix: '+', label: 'Healthy Smiles Restored' },
    { value: 4.9, suffix: '★', label: 'Verified Patient Rating', decimals: 1 },
    { value: 100, suffix: '%', label: 'Hospital-Grade Sterilization' },
  ],
};

export const CLINIC_PILLARS = [
  {
    title: 'Pain-Free Digital Dentistry',
    description:
      '3D intraoral scanning, computer-guided anesthesia, and ultra-quiet lasers replace messy impressions and anxiety.',
    accent: 'from-indigo-600 to-violet-600',
  },
  {
    title: '7-Step Autoclave Sterilization',
    description:
      'Every instrument passes ultrasonic cleaning, medical-grade pouching, and Class-B vacuum sterilization before every visit.',
    accent: 'from-violet-600 to-rose-500',
  },
  {
    title: 'Transparent Care & Pricing',
    description:
      'Digital X-rays reviewed chairside with you, written treatment options, and zero surprise billing.',
    accent: 'from-sky-500 to-indigo-600',
  },
];

export const TREATMENT_CATEGORIES = [
  'All',
  'Preventive',
  'Cosmetic',
  'Implants',
  'Orthodontics',
  'Pediatric',
];

export const TREATMENTS = [
  {
    id: 'preventive-checkup',
    category: 'Preventive',
    title: 'Comprehensive Exam & Ultrasonic Cleaning',
    duration: '45 mins',
    priceHint: 'From $85',
    badge: 'Most Popular',
    description:
      'Gentle biofilm removal, digital cavity screening, gum health charting, and personalized preventive care plan.',
    highlights: ['Low-dose 3D digital X-ray', 'Pain-free Airflow polishing', 'Oral cancer screening'],
    color: 'teal',
  },
  {
    id: 'laser-whitening',
    category: 'Cosmetic',
    title: 'In-Clinic Laser Teeth Whitening',
    duration: '60 mins',
    priceHint: 'From $290',
    badge: 'Instant Glow',
    description:
      'Lift up to 6–8 shades in a single relaxing visit using enamel-safe desensitizing gel and cold-light activation.',
    highlights: ['Zero post-visit sensitivity', 'Includes take-home touch-up tray', 'Immediate visible results'],
    color: 'sky',
  },
  {
    id: 'porcelain-veneers',
    category: 'Cosmetic',
    title: 'Ultra-Thin Porcelain Veneers & Smile Design',
    duration: '2 Visits',
    priceHint: 'Custom Plan',
    badge: 'Digital Preview',
    description:
      'Hand-crafted ceramic veneers tailored to your facial proportions—preview your new smile in 3D before we begin.',
    highlights: ['Minimally invasive prep', 'Stain-resistant E-max ceramic', '3D smile simulation'],
    color: 'indigo',
  },
  {
    id: 'dental-implants',
    category: 'Implants',
    title: 'Guided Titanium & Zirconia Dental Implants',
    duration: '60–90 mins',
    priceHint: 'Flexible EMI',
    badge: 'Lifetime Solution',
    description:
      '3D-guided implant placement for missing teeth that look, feel, and chew just like natural roots.',
    highlights: ['CBCT 3D bone mapping', 'Biocompatible Swiss implants', 'Natural ceramic crown'],
    color: 'emerald',
  },
  {
    id: 'clear-aligners',
    category: 'Orthodontics',
    title: 'Invisible Clear Aligners',
    duration: '6–14 Months',
    priceHint: '0% Financing',
    badge: 'Discreet Fit',
    description:
      'Removable, virtually invisible aligners custom-printed from digital scans—no brackets, wires, or food restrictions.',
    highlights: ['3D outcome preview on Day 1', 'Fewer clinic check-ins', 'Includes post-care retainers'],
    color: 'cyan',
  },
  {
    id: 'microscopic-rct',
    category: 'Preventive',
    title: 'Single-Sitting Microscopic Root Canal',
    duration: '50 mins',
    priceHint: 'From $320',
    badge: 'Pain-Free',
    description:
      'Save infected natural teeth comfortably using rotary endodontics, apex locators, and local comfort numbing.',
    highlights: ['High-magnification precision', 'Often completed in 1 visit', 'Custom zirconia crown ready'],
    color: 'amber',
  },
  {
    id: 'pediatric-dentistry',
    category: 'Pediatric',
    title: 'Gentle Kids & Teen Dentistry',
    duration: '35 mins',
    priceHint: 'From $70',
    badge: 'Kid-Friendly',
    description:
      'Fear-free checkups, fluoride varnish, painless sealants, and habit counseling in a calm, cheerful setting.',
    highlights: ['Tell-Show-Do gentle approach', 'Protective molar sealants', 'Growth & bite monitoring'],
    color: 'rose',
  },
];

export const DOCTORS = [
  {
    id: 'dr-elena-rostova',
    name: 'Dr. Elena Rostova, DDS, MDS',
    role: 'Founder & Lead Cosmetic Dentist',
    experience: '15+ Years Experience',
    education: 'DDS, University of Michigan • Fellow in Aesthetic Dentistry',
    languages: ['English', 'Spanish'],
    image: '/images/doctor-1.jpg',
    specialties: ['Smile Makeovers', 'Porcelain Veneers', 'Laser Whitening'],
    bio: 'Known for her calm chairside manner and artistic eye, Dr. Rostova designs natural-looking smiles that preserve healthy tooth structure.',
  },
  {
    id: 'dr-marcus-chen',
    name: 'Dr. Marcus Chen, DMD, FICOI',
    role: 'Chief Implantologist & Oral Surgeon',
    experience: '12+ Years Experience',
    education: 'DMD, Boston University • Diplomate, Oral Implantology',
    languages: ['English', 'Mandarin'],
    image: '/images/doctor-2.jpg',
    specialties: ['3D Guided Implants', 'Wisdom Tooth Surgery', 'Full-Arch Rehab'],
    bio: 'Specializes in computer-guided implant placement and gentle extractions, helping nervous patients restore full chewing comfort.',
  },
  {
    id: 'dr-priya-nair',
    name: 'Dr. Priya Nair, BDS, MS',
    role: 'Orthodontist & Pediatric Specialist',
    experience: '10+ Years Experience',
    education: 'MS Orthodontics, NYU College of Dentistry',
    languages: ['English', 'Hindi'],
    image: '/images/doctor-3.jpg',
    specialties: ['Clear Aligners', 'Kids Dentistry', 'Early Bite Guidance'],
    bio: 'Creates joyful, tear-free dental visits for children while crafting balanced, healthy bites for teens and adults with clear aligners.',
  },
];

export const TIME_SLOTS = [
  '09:30 AM',
  '10:30 AM',
  '11:45 AM',
  '02:00 PM',
  '03:30 PM',
  '05:00 PM',
  '06:15 PM',
];

export const TESTIMONIALS = [
  {
    name: 'Sophia Martinez',
    treatment: 'Clear Aligners & Whitening',
    quote:
      'I avoided dentists for six years out of anxiety. Here, they walked me through my 3D scan on a screen, explained every step gently, and my aligner journey was effortless.',
    rating: 5,
  },
  {
    name: 'Daniel Brooks',
    treatment: 'Guided Dental Implant',
    quote:
      'Zero pain during my implant procedure and clear upfront pricing. Booking on WhatsApp took less than two minutes and they even checked on me the next morning.',
    rating: 5,
  },
  {
    name: 'Hannah & Leo Patel',
    treatment: 'Pediatric Checkup',
    quote:
      'My 6-year-old actually looks forward to going to the dentist now! Dr. Priya was so patient and kind, and the clinic feels like a calm boutique spa.',
    rating: 5,
  },
];

export const FAQS = [
  {
    question: 'Do you accept walk-ins or same-day dental emergencies?',
    answer:
      'Yes. We reserve daily emergency slots for severe toothaches, chipped teeth, or lost crowns. Call us directly or tap the WhatsApp button for priority same-day triage.',
  },
  {
    question: 'How does booking an appointment online or on WhatsApp work?',
    answer:
      'Select your preferred treatment, dentist, date, and time slot right on this page. You receive an instant reference confirmation and can optionally send your booking summary straight to our reception WhatsApp for instant confirmation.',
  },
  {
    question: 'Are dental X-rays safe and painful procedures truly painless?',
    answer:
      'We use ultra-low-dose digital sensors (up to 80% less radiation than traditional film) and apply topical numbing gel before buffered local anesthesia so most patients barely feel a pinch.',
  },
  {
    question: 'Do you offer flexible payment plans for implants or aligners?',
    answer:
      'Yes! We accept major dental insurance plans and provide 0% interest monthly installment options for clear aligners, veneers, and dental implants.',
  },
];

export const WHATSAPP_QUICK_TOPICS = [
  {
    label: 'Book a Dental Checkup',
    message: 'Hello Lumina Dental Studio! I would like to book a dental checkup and cleaning.',
  },
  {
    label: 'Urgent Toothache / Emergency',
    message: 'Hello! I have an urgent dental issue and need the earliest available appointment.',
  },
  {
    label: 'Implants / Aligners Cost',
    message: 'Hi! Could you share consultation details for dental implants or clear aligners?',
  },
  {
    label: 'Clinic Directions & Timings',
    message: 'Hello! Could you confirm today’s clinic hours and parking availability?',
  },
];

export function buildWhatsAppUrl(message) {
  return `https://wa.me/${CLINIC_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
