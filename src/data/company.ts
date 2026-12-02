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
    wordmark: "/logos/turbotune-wordmark-clean.webp",
    emblem: "/logos/turbotune-emblem.webp",
  },
  contact: {
    phone: null, // e.g. "+971 4 000 0000"
    whatsapp: null, // e.g. "+971 50 000 0000"
    email: null, // e.g. "info@turbotune.com"
    address: null, // e.g. "Al Quoz Industrial Area, Dubai, UAE"
    workingHours: null, // e.g. "Mon – Sat: 8:30 AM – 7:00 PM"
    googleMapsUrl: null, // e.g. "https://maps.google.com/?q=..."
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
    label: "Contact Us",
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
  subheading: "Auto Service and Spare Parts LLC",
  description:
    "At TurboTune, we are committed to providing reliable and high-quality automotive services with the support of skilled and experienced technicians. Our goal is to deliver the best service, quality workmanship, and customer satisfaction.",
  ctaLabel: "Learn More",
  ctaHref: "#commitment",
  image: "/images/about/about-technician-cutout-hd.webp",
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
