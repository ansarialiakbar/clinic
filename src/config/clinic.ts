/**
 * CENTRAL CLINIC CONFIGURATION
 * ---------------------------------------------------------------------------
 * Edit ONLY this file to rebrand and customize the entire dental clinic site
 * for a new client: clinic details, doctor profile, services, reviews, FAQs,
 * colors, SEO metadata, and all section copy live here.
 *
 * NOTE: All data below is fictional sample data for "SmileCare Dental Clinic"
 * intended strictly for client demonstrations.
 */

export type ClinicIconName =
  | "sparkles"
  | "shield-check"
  | "smile"
  | "stethoscope"
  | "heart-handshake"
  | "clock"
  | "award"
  | "microscope"
  | "scan"
  | "calendar-check"
  | "check-circle"
  | "phone-call"
  | "users"
  | "map-pin"
  | "instagram"
  | "facebook"
  | "youtube"
  | "star";

export interface ClinicService {
  id: string;
  title: string;
  description: string;
  icon: ClinicIconName;
  duration?: string;
}

export interface WhyChooseUsPoint {
  title: string;
  description: string;
  icon: ClinicIconName;
}

export interface HowItWorksStep {
  step: string;
  title: string;
  description: string;
}

export interface ClinicFaq {
  question: string;
  answer: string;
}

export interface ClinicTestimonial {
  name: string;
  treatment: string;
  location: string;
  rating: number;
  quote: string;
  /** Keep true for demo reviews so a subtle "Sample review" badge is displayed. */
  sample: boolean;
}

export interface WorkingHourRow {
  days: string;
  hours: string;
}

export interface SocialLink {
  platform: "instagram" | "facebook" | "youtube" | "google";
  label: string;
  url: string;
  icon: ClinicIconName;
}

export interface NavItem {
  label: string;
  href: string;
}

export interface ClinicConfig {
  // Core Business Identity
  clinicName: string;
  shortName: string;
  tagline: string;
  siteUrl: string;

  // Lead Doctor Details
  doctorName: string;
  doctorQualifications: string;
  doctorRole: string;
  doctorBio: string;
  doctorHighlights: string[];
  doctorImage: {
    src: string;
    alt: string;
  };
  yearsOfExperience: string;
  patientsTreated: string;

  // Contact & Location
  phone: string;
  phoneDisplay: string;
  /** WhatsApp number with country code and NO '+' sign (e.g., "919820451230"). */
  whatsappNumber: string;
  whatsappDefaultMessage: string;
  email: string;
  address: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
  googleMapsEmbedUrl: string;
  directionsUrl: string;
  workingHours: WorkingHourRow[];
  priceRange: string;

  // Brand Theme Colors (applied via CSS variables in layout.tsx)
  colors: {
    /** Main brand color (buttons, headings accents, active states). */
    primary: string;
    /** Dark hover/shade of primary for accessible contrast. */
    primaryDark: string;
    /** Soft tinted background derived from primary. */
    primarySoft: string;
    /** Secondary brand color (supporting badges, subtle gradients, secondary accents). */
    secondary: string;
    /** Soft background derived from secondary. */
    secondarySoft: string;
    /** Accent color (highlights, star ratings, callouts). */
    accent: string;
  };

  // Navigation & Global CTAs
  navigation: NavItem[];
  ctas: {
    callLabel: string;
    whatsappLabel: string;
    bookLabel: string;
    directionsLabel: string;
    floatingWhatsappAriaLabel: string;
  };

  // Hero Section
  hero: {
    badge: string;
    headline: string;
    subheading: string;
    primaryCta: string;
    secondaryCta: string;
    highlights: string[];
    image: {
      src: string;
      alt: string;
    };
  };

  // Trust Strip (4 key stats)
  trustStats: Array<{
    value: string;
    label: string;
    icon: ClinicIconName;
  }>;

  // Services Section (6 services)
  servicesSection: {
    eyebrow: string;
    title: string;
    subtitle: string;
  };
  services: ClinicService[];

  // About Doctor Section
  aboutDoctorSection: {
    eyebrow: string;
    title: string;
    experienceBadgeLabel: string;
  };

  // Why Choose Us (4 points)
  whyChooseUsSection: {
    eyebrow: string;
    title: string;
    subtitle: string;
  };
  whyChooseUs: WhyChooseUsPoint[];

  // How It Works (3 steps)
  howItWorksSection: {
    eyebrow: string;
    title: string;
    subtitle: string;
  };
  howItWorks: HowItWorksStep[];

  // Testimonials
  testimonialsSection: {
    eyebrow: string;
    title: string;
    subtitle: string;
    sampleBadgeLabel: string;
  };
  testimonials: ClinicTestimonial[];

  // FAQ
  faqSection: {
    eyebrow: string;
    title: string;
    subtitle: string;
  };
  faqs: ClinicFaq[];

  // Appointment Form
  appointmentSection: {
    eyebrow: string;
    title: string;
    subtitle: string;
    reassurancePoints: string[];
    formLabels: {
      name: string;
      namePlaceholder: string;
      phone: string;
      phonePlaceholder: string;
      preferredDate: string;
      service: string;
      servicePlaceholder: string;
      message: string;
      messagePlaceholder: string;
      submitButton: string;
    };
    validationMessages: {
      nameRequired: string;
      phoneInvalid: string;
      dateRequired: string;
      serviceRequired: string;
    };
    successState: {
      title: string;
      description: string;
      reopenButton: string;
      resetButton: string;
    };
  };

  // Location & Hours Section
  locationSection: {
    eyebrow: string;
    title: string;
    subtitle: string;
    addressHeading: string;
    hoursHeading: string;
    contactHeading: string;
    mapTitle: string;
  };

  // Footer & Socials
  socialLinks: SocialLink[];
  footer: {
    description: string;
    quickLinksHeading: string;
    contactHeading: string;
    hoursSummary: string;
    copyrightText: string;
    demoDisclaimer: string;
  };

  // SEO & Open Graph
  seo: {
    title: string;
    description: string;
    keywords: string[];
    ogImage: string;
  };
}

export const clinicConfig: ClinicConfig = {
  clinicName: "SmileCare Dental Clinic",
  shortName: "SmileCare",
  tagline: "Gentle, Modern Dental Care for Every Smile",
  siteUrl: "https://smilecare-dental-demo.vercel.app",

  doctorName: "Dr. Ananya Deshmukh",
  doctorQualifications: "BDS, MDS (Conservative Dentistry & Endodontics)",
  doctorRole: "Chief Dental Surgeon & Founder",
  doctorBio:
    "Dr. Ananya Deshmukh brings over 12 years of clinical experience in pain-minimized root canal therapy, cosmetic smile design, and family dentistry. Known for her calm chairside manner and clear treatment explanations, she ensures every patient feels comfortable, informed, and cared for.",
  doctorHighlights: [
    "Registered Member, Indian Dental Association (IDA)",
    "Specialist in Microscopic & Single-Sitting Endodontics",
    "Strict 6-Step Autoclave & Sterilization Protocols",
    "Transparent Treatment Plans with Upfront Fee Estimates",
  ],
  doctorImage: {
    src: "/images/doctor-placeholder.svg",
    alt: "Dr. Ananya Deshmukh — Chief Dental Surgeon at SmileCare Dental Clinic",
  },
  yearsOfExperience: "12+ Years",
  patientsTreated: "8,500+",

  phone: "+919820451230",
  phoneDisplay: "+91 98204 51230",
  whatsappNumber: "919820451230",
  whatsappDefaultMessage:
    "Hello SmileCare Dental Clinic, I would like to enquire about a dental appointment.",
  email: "care@smilecaredemo.in",
  address: "204, Emerald Arcade, 100 Feet Road, Indiranagar",
  city: "Bengaluru",
  state: "Karnataka",
  postalCode: "560038",
  country: "IN",
  googleMapsEmbedUrl:
    "https://www.google.com/maps?q=Indiranagar%20100%20Feet%20Road%20Bengaluru&output=embed",
  directionsUrl:
    "https://www.google.com/maps/search/?api=1&query=Indiranagar+100+Feet+Road+Bengaluru",
  workingHours: [
    { days: "Monday – Saturday", hours: "9:30 AM – 8:00 PM" },
    { days: "Sunday", hours: "10:00 AM – 2:00 PM (By Appointment)" },
  ],
  priceRange: "₹₹",

  colors: {
    primary: "#0F766E",
    primaryDark: "#115E59",
    primarySoft: "#F0FDFA",
    secondary: "#0284C7",
    secondarySoft: "#F0F9FF",
    accent: "#F59E0B",
  },

  navigation: [
    { label: "Services", href: "#services" },
    { label: "Doctor", href: "#doctor" },
    { label: "Why Us", href: "#why-choose-us" },
    { label: "Reviews", href: "#reviews" },
    { label: "FAQs", href: "#faq" },
    { label: "Location", href: "#location" },
  ],

  ctas: {
    callLabel: "Call Now",
    whatsappLabel: "WhatsApp",
    bookLabel: "Book Appointment",
    directionsLabel: "Get Directions",
    floatingWhatsappAriaLabel: "Chat with SmileCare Dental Clinic on WhatsApp",
  },

  hero: {
    badge: "Trusted Family & Cosmetic Dentistry • Indiranagar, Bengaluru",
    headline: "Gentle, Pain-Minimized Dental Care You Can Actually Look Forward To",
    subheading:
      "From routine cleanings and painless root canals to dental implants and invisible aligners — experience ethical, modern care with transparent pricing.",
    primaryCta: "Book Appointment",
    secondaryCta: "Chat on WhatsApp",
    highlights: [
      "Same-day emergency slots",
      "Digital X-rays (low radiation)",
      "Transparent upfront pricing",
    ],
    image: {
      src: "/images/hero-dental.svg",
      alt: "Clean modern dental care illustration for SmileCare Dental Clinic",
    },
  },

  trustStats: [
    {
      value: "12+ Years",
      label: "Clinical Experience",
      icon: "award",
    },
    {
      value: "8,500+",
      label: "Happy Patients Treated",
      icon: "users",
    },
    {
      value: "4.9 / 5",
      label: "Patient Satisfaction",
      icon: "star",
    },
    {
      value: "100%",
      label: "Autoclave Sterilization",
      icon: "shield-check",
    },
  ],

  servicesSection: {
    eyebrow: "Our Dental Services",
    title: "Comprehensive Care Under One Roof",
    subtitle:
      "Evidence-based treatments tailored for children, adults, and seniors using digital diagnostics and gentle techniques.",
  },
  services: [
    {
      id: "checkup-scaling",
      title: "Dental Checkup & Scaling",
      description:
        "Thorough oral examination, ultrasonic plaque & tartar removal, and stain polishing to keep gums healthy.",
      icon: "stethoscope",
      duration: "30 mins",
    },
    {
      id: "painless-rct",
      title: "Single-Sitting Root Canal",
      description:
        "Digital apex-guided, pain-minimized root canal therapy with precision rotary instruments to save natural teeth.",
      icon: "microscope",
      duration: "45–60 mins",
    },
    {
      id: "dental-implants",
      title: "Dental Implants & Crowns",
      description:
        "Biocompatible titanium implants and natural-looking zirconia crowns that restore strength and confidence.",
      icon: "shield-check",
      duration: "Custom Plan",
    },
    {
      id: "clear-aligners",
      title: "Clear Aligners & Braces",
      description:
        "Discreet removable aligners and modern orthodontic braces designed for teens and working professionals.",
      icon: "smile",
      duration: "6–14 months",
    },
    {
      id: "teeth-whitening",
      title: "Teeth Whitening & Veneers",
      description:
        "Enamel-safe in-clinic whitening and ultra-thin porcelain veneers for bright, natural smile makeovers.",
      icon: "sparkles",
      duration: "45 mins",
    },
    {
      id: "kids-dentistry",
      title: "Kids & Preventive Dentistry",
      description:
        "Gentle cavity checks, fluoride protection, and pit-and-fissure sealants in a friendly, anxiety-free setting.",
      icon: "heart-handshake",
      duration: "30 mins",
    },
  ],

  aboutDoctorSection: {
    eyebrow: "Meet Your Dentist",
    title: "Experienced Hands. Honest Advice.",
    experienceBadgeLabel: "Clinical Excellence",
  },

  whyChooseUsSection: {
    eyebrow: "Why Patients Choose Us",
    title: "Designed Around Your Comfort & Trust",
    subtitle:
      "We focus on clarity, strict hygiene, and conservative dentistry — recommending only what your teeth genuinely need.",
  },
  whyChooseUs: [
    {
      title: "Pain-Minimized Protocols",
      description:
        "Topical numbing gels, gentle local anesthesia, and calm pacing so even anxious patients feel at ease.",
      icon: "heart-handshake",
    },
    {
      title: "Hospital-Grade Hygiene",
      description:
        "Class-B autoclave sterilization and sealed, single-use pouches opened right in front of every patient.",
      icon: "shield-check",
    },
    {
      title: "Digital Diagnostics",
      description:
        "Low-radiation digital X-rays and intraoral cameras so you can see exactly what the doctor sees on screen.",
      icon: "scan",
    },
    {
      title: "Zero-Surprise Pricing",
      description:
        "Clear written estimates before any procedure starts, with no hidden charges or unnecessary add-ons.",
      icon: "check-circle",
    },
  ],

  howItWorksSection: {
    eyebrow: "Simple 3-Step Visit",
    title: "How Your Appointment Works",
    subtitle:
      "Book in under a minute on WhatsApp or phone — no long waiting room delays.",
  },
  howItWorks: [
    {
      step: "01",
      title: "Request Your Slot",
      description:
        "Pick a preferred date and treatment below or message us directly on WhatsApp for instant slot confirmation.",
    },
    {
      step: "02",
      title: "Digital Checkup & Plan",
      description:
        "Meet Dr. Ananya for a relaxed consultation, digital X-ray if needed, and a clear step-by-step care plan.",
    },
    {
      step: "03",
      title: "Gentle Care & Follow-Up",
      description:
        "Receive comfortable treatment with post-visit care tips and timely WhatsApp check-ins for smooth recovery.",
    },
  ],

  testimonialsSection: {
    eyebrow: "Patient Stories",
    title: "What Our Patients Say",
    subtitle:
      "Kind words from families across Indiranagar and East Bengaluru who trust us with their smiles.",
    sampleBadgeLabel: "Sample review",
  },
  testimonials: [
    {
      name: "Rohan Kulkarni",
      treatment: "Single-Sitting Root Canal",
      location: "Indiranagar",
      rating: 5,
      quote:
        "I had put off my root canal for months out of fear. Dr. Ananya explained every step calmly and the procedure was virtually painless. Done in one visit.",
      sample: true,
    },
    {
      name: "Meera Nair",
      treatment: "Scaling & Teeth Whitening",
      location: "Domlur",
      rating: 5,
      quote:
        "Spotless clinic, zero waiting time, and no pushy upselling. They showed me my teeth on the screen and gave honest advice on how to maintain my gums.",
      sample: true,
    },
    {
      name: "Karthik & Priya Sharma",
      treatment: "Pediatric Dental Checkup",
      location: "HAL 2nd Stage",
      rating: 5,
      quote:
        "Our 7-year-old was terrified of dentists earlier, but she actually enjoyed her visit here. Booking and rescheduling via WhatsApp is super convenient.",
      sample: true,
    },
  ],

  faqSection: {
    eyebrow: "Common Questions",
    title: "Frequently Asked Questions",
    subtitle:
      "Helpful answers before your first visit. Still unsure? Message us on WhatsApp anytime.",
  },
  faqs: [
    {
      question: "Is a root canal treatment painful?",
      answer:
        "With modern topical numbing gel and effective local anesthesia, most patients feel only mild pressure — similar to getting a routine filling. Many uncomplicated cases are completed comfortably in a single sitting.",
    },
    {
      question: "How much does a routine dental consultation and cleaning cost?",
      answer:
        "We share exact consultation and scaling charges transparently on WhatsApp before you book, and provide a written estimate before starting any additional treatment.",
    },
    {
      question: "Do you accept walk-ins or dental emergencies?",
      answer:
        "Yes. We keep dedicated daily slots for sudden toothaches, broken fillings, or swelling. Call or WhatsApp us first so we can prioritize you with minimal waiting.",
    },
    {
      question: "How do you sterilize dental instruments?",
      answer:
        "Every reusable instrument goes through ultrasonic cleaning, individual pouch sealing, and Class-B vacuum autoclave sterilization. Disposable gloves, masks, and suction tips are discarded after each patient.",
    },
    {
      question: "Are weekend or evening appointments available?",
      answer:
        "Yes, we are open Monday to Saturday until 8:00 PM and on Sunday mornings (10:00 AM – 2:00 PM) by prior appointment for working professionals and students.",
    },
  ],

  appointmentSection: {
    eyebrow: "Book Your Visit",
    title: "Schedule an Appointment via WhatsApp",
    subtitle:
      "Fill in your details below and we will open WhatsApp with your prefilled booking request for quick confirmation.",
    reassurancePoints: [
      "Instant confirmation during clinic hours",
      "No advance payment required to request a slot",
      "Easy rescheduling over WhatsApp or phone",
    ],
    formLabels: {
      name: "Full Name",
      namePlaceholder: "e.g., Aarav Mehta",
      phone: "Mobile Number",
      phonePlaceholder: "e.g., 98204 51230",
      preferredDate: "Preferred Date",
      service: "Treatment / Service",
      servicePlaceholder: "Select a service",
      message: "Notes or Symptoms (Optional)",
      messagePlaceholder:
        "Share any toothache, preferred time slot (morning/evening), or questions...",
      submitButton: "Send Request on WhatsApp",
    },
    validationMessages: {
      nameRequired: "Please enter your name (at least 2 characters).",
      phoneInvalid: "Please enter a valid 10-digit Indian mobile number.",
      dateRequired: "Please select a preferred appointment date.",
      serviceRequired: "Please select the service you need.",
    },
    successState: {
      title: "WhatsApp Message Ready!",
      description:
        "We opened WhatsApp with your appointment request. Just hit Send in WhatsApp and our reception team will confirm your slot shortly.",
      reopenButton: "Open WhatsApp Again",
      resetButton: "Book Another Slot",
    },
  },

  locationSection: {
    eyebrow: "Visit The Clinic",
    title: "Conveniently Located in Indiranagar",
    subtitle:
      "Easy ground-floor / lift access with two-wheeler and car parking nearby, 5 minutes from Indiranagar Metro Station.",
    addressHeading: "Clinic Address",
    hoursHeading: "Clinic Hours",
    contactHeading: "Direct Contact",
    mapTitle: "Google Map showing SmileCare Dental Clinic location",
  },

  socialLinks: [
    {
      platform: "instagram",
      label: "Instagram",
      url: "https://instagram.com",
      icon: "instagram",
    },
    {
      platform: "facebook",
      label: "Facebook",
      url: "https://facebook.com",
      icon: "facebook",
    },
    {
      platform: "youtube",
      label: "YouTube",
      url: "https://youtube.com",
      icon: "youtube",
    },
  ],

  footer: {
    description:
      "Gentle, ethical dental care for families in Bengaluru. Modern equipment, transparent pricing, and comfortable visits.",
    quickLinksHeading: "Quick Links",
    contactHeading: "Contact & Hours",
    hoursSummary: "Mon–Sat: 9:30 AM – 8:00 PM | Sun: 10 AM – 2 PM",
    copyrightText: "SmileCare Dental Clinic. All rights reserved.",
    demoDisclaimer:
      "Demo template featuring fictional sample data. Replace details in src/config/clinic.ts.",
  },

  seo: {
    title: "SmileCare Dental Clinic | Gentle Dentist in Indiranagar, Bengaluru",
    description:
      "Pain-minimized root canals, dental implants, clear aligners, kids dentistry, and routine checkups at SmileCare Dental Clinic, Bengaluru. Book easily via WhatsApp.",
    keywords: [
      "dental clinic Bengaluru",
      "dentist Indiranagar",
      "painless root canal",
      "dental implants",
      "clear aligners",
      "SmileCare Dental Clinic",
    ],
    ogImage: "/images/og-placeholder.svg",
  },
};
