import type { CommitmentItem, CompanyInfo } from "@/types";

/**
 * Centralized company & contact configuration.
 * Replace null values with verified client details before production launch.
 */
export const companyInfo: CompanyInfo = {
  brandName: "TurboTune",
  legalName: "TurboTune Auto Service and Spare Parts LLC",
  tagline: "The Complete Automotive Solutions",
  siteUrl: null, // Set to verified production domain e.g. "https://turbotune.com"
  sparePartsDestination: "/#spare-parts",
  logos: {
    wordmark: "/logos/turbotune-logo.webp",
    emblem: "/logos/turbotune-emblem.webp",
  },
  contact: {
    phone: "+971 58 287 9189",
    secondaryPhone: "+971 58 849 1070",
    whatsapp: "+971 58 287 9189",
    email: null, // Add verified email address when available
    address: "Musaffah M23, Abu Dhabi, UAE",
    workingHours: "Sat – Thu: 8 AM – 1 PM · 3 PM – 8 PM\nFriday: Closed",
    googleMapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Musaffah+M23+Abu+Dhabi",
  },
  socialLinks: [
    // Add verified social media profiles only when provided by the client.
  ],
};

export const heroContent = {
  eyebrow: "AUTO SERVICE AND SPARE PARTS",
  headlineLine1: "Driven by Quality.",
  headlineLine2: "Built for Performance.",
  tagline: "The Complete Automotive Solutions",
  primaryCta: {
    label: "Explore Services",
    href: "#services",
  },
  secondaryCta: {
    label: "Book Appointment",
    href: "#contact",
  },
  images: {
    desktop: "/images/hero/enhanced.webp",
    desktopAlt:
      "TurboTune automotive technician in black and lime green uniform servicing a vehicle engine in a modern workshop",
    mobile: "/images/hero/enhanced-mobile.webp",
    mobileAlt:
      "TurboTune automotive technician servicing a vehicle engine in a modern workshop",
  },
} as const;

export const aboutContent = {
  eyebrow: "ABOUT US",
  heading: "TurboTune",
  subheading: "Auto Service & Spare Parts LLC",
  tagline: "Precision in Every Repair. Passion in Every Drive.",
  paragraphs: [
    "Your vehicle deserves more than a repair — it deserves expert care. We are your one-stop destination for Mechanical, Electrical, AC Repairs & Maintenance, Oil Changes, and quality spare parts.",
    "Powered by skilled mechanics, we deliver quality workmanship and precision from routine maintenance to complex repairs — keeping your vehicle performing at its best.",
  ],
  commitmentLine:
    "Reliable Service. Quality Solutions. Complete Customer Satisfaction.",
  closingLine:
    "At TurboTune, we don’t just service cars — we keep you moving with confidence.",
  ctaLabel: "Learn More",
  ctaHref: "/about",
  image: "/images/about/about-technician-transparent.webp",
  imageAlt:
    "TurboTune automotive technician standing with folded arms in a branded black and lime green uniform inside a modern workshop",
} as const;

export const commitmentContent = {
  eyebrow: "OUR COMMITMENT",
  headingLine1: "Professional Automotive Care.",
  headingLine2: "You Can Trust.",
  description:
    "We provide professional automotive care with skilled technicians, quality workmanship and customer-focused service.",
} as const;

export const commitmentItems: CommitmentItem[] = [
  {
    id: "skilled-technicians",
    title: "Skilled Technicians",
    iconName: "technician",
  },
  {
    id: "quality-workmanship",
    title: "Quality Workmanship",
    iconName: "workmanship",
  },
  {
    id: "customer-focused-service",
    title: "Customer-Focused Service",
    iconName: "customer",
  },
];

export const contactSectionContent = {
  eyebrow: "GET IN TOUCH",
  headingLine1: "Let's Get Your Vehicle",
  headingLine2: "Back to Its Best.",
  description:
    "Contact TurboTune for reliable automotive service and spare parts enquiries.",
  panelHeading: "CONTACT INFORMATION",
  image: "/images/contact/contact-background.webp",
  imageAlt:
    "Black sports car in a dark industrial automotive workshop with floor reflections",
} as const;
