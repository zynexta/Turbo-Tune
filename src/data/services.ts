import type { ServiceCategory } from "@/types";

export interface ServiceHighlight {
  id: string;
  title: string;
  description: string;
  icon:
    | "engine"
    | "repair"
    | "maintenance"
    | "troubleshoot"
    | "electrical-diag"
    | "battery"
    | "wiring"
    | "electrical-system"
    | "ac-inspection"
    | "ac-gas"
    | "ac-cooling"
    | "ac-repairs"
    | "oil-replace"
    | "oil-filter"
    | "oil-maintenance"
    | "oil-care";
}

export interface ServiceShowcaseData {
  id: string;
  eyebrow?: string;
  titlePrimary: string;
  titleAccent: string;
  description: string;
  image: string;
  imageAlt: string;
  ctaText: string;
  href: string;
  imagePosition: "left" | "right";
  highlights: ServiceHighlight[];
}

export const mechanicalWorksShowcase: ServiceShowcaseData = {
  id: "mechanical-works",
  eyebrow: "OUR SERVICES",
  titlePrimary: "Mechanical",
  titleAccent: "Works",
  description:
    "Comprehensive mechanical services to keep your vehicle performing at its best — safe, reliable and road-ready. Our skilled technicians provide general mechanical repairs, engine inspection, vehicle maintenance and troubleshooting.",
  image: "/images/services/mechanical-works-v2.webp",
  imageAlt:
    "Technician wearing black gloves performing mechanical repairs inside a vehicle engine bay",
  ctaText: "Explore Mechanical Works",
  href: "/services/mechanical-works",
  imagePosition: "right",
  highlights: [
    {
      id: "engine-repair-inspection",
      title: "Engine Repair & Inspection",
      description:
        "Diagnose mechanical issues and maintain engine performance.",
      icon: "engine",
    },
    {
      id: "general-mechanical-repairs",
      title: "General Mechanical Repairs",
      description: "Identify and resolve vehicle mechanical problems.",
      icon: "repair",
    },
    {
      id: "vehicle-maintenance",
      title: "Vehicle Maintenance",
      description: "Routine maintenance to keep your vehicle running smoothly.",
      icon: "maintenance",
    },
    {
      id: "mechanical-troubleshooting",
      title: "Mechanical Troubleshooting",
      description: "Inspect and identify underlying mechanical issues.",
      icon: "troubleshoot",
    },
  ],
};

export const electricalWorksShowcase: ServiceShowcaseData = {
  id: "electrical-works",
  titlePrimary: "Electrical",
  titleAccent: "Works",
  description:
    "Professional automotive electrical diagnostics and repairs to keep your vehicle operating reliably. Our skilled technicians identify and resolve electrical issues, including wiring faults, battery problems and electrical system malfunctions.",
  image: "/images/services/electrical-works-v2.webp",
  imageAlt:
    "Automotive technician wearing black gloves using a red digital multimeter and testing probes on engine bay electrical components",
  ctaText: "Explore Electrical Works",
  href: "/services/electrical-works",
  imagePosition: "left",
  highlights: [
    {
      id: "electrical-diagnostics",
      title: "Electrical Diagnostics",
      description:
        "Identify faults within your vehicle's electrical systems.",
      icon: "electrical-diag",
    },
    {
      id: "battery-service",
      title: "Battery Service",
      description:
        "Inspect battery condition and diagnose battery-related issues.",
      icon: "battery",
    },
    {
      id: "wiring-repairs",
      title: "Wiring Repairs",
      description:
        "Identify and repair damaged or faulty electrical wiring.",
      icon: "wiring",
    },
    {
      id: "electrical-system-repairs",
      title: "Electrical System Repairs",
      description:
        "Resolve electrical system problems for reliable vehicle operation.",
      icon: "electrical-system",
    },
  ],
};

export const acWorksShowcase: ServiceShowcaseData = {
  id: "ac-works",
  titlePrimary: "AC",
  titleAccent: "Works",
  description:
    "Keep your vehicle cool and comfortable with professional automotive AC services. Our skilled technicians provide AC inspections, gas refilling, cooling system diagnostics and repairs to maintain reliable air conditioning performance.",
  image: "/images/services/ac-works-v2.webp",
  imageAlt:
    "Automotive AC technician wearing black gloves inspecting blue and red refrigerant pressure gauges with service hoses in a dark workshop",
  ctaText: "Explore AC Works",
  href: "/services/ac-works",
  imagePosition: "right",
  highlights: [
    {
      id: "ac-inspection",
      title: "AC Inspection",
      description:
        "Inspect your vehicle's air conditioning system and identify performance issues.",
      icon: "ac-inspection",
    },
    {
      id: "ac-gas-refilling",
      title: "AC Gas Refilling",
      description: "Check refrigerant levels and refill when required.",
      icon: "ac-gas",
    },
    {
      id: "cooling-system-diagnostics",
      title: "Cooling System Diagnostics",
      description:
        "Identify faults affecting air conditioning and cooling performance.",
      icon: "ac-cooling",
    },
    {
      id: "ac-repairs",
      title: "AC Repairs",
      description:
        "Resolve air conditioning system issues to restore comfortable driving.",
      icon: "ac-repairs",
    },
  ],
};

export const oilChangeShowcase: ServiceShowcaseData = {
  id: "oil-change",
  titlePrimary: "Oil",
  titleAccent: "Change",
  description:
    "Keep your engine running smoothly with professional oil change and routine maintenance services. Our skilled technicians provide engine oil replacement and oil filter replacement to help maintain reliable engine performance.",
  image: "/images/services/oil-change-v2.webp",
  imageAlt:
    "Technician wearing black gloves pouring golden engine oil from a dark container into a vehicle engine opening",
  ctaText: "Explore Oil Change",
  href: "/services/oil-change",
  imagePosition: "left",
  highlights: [
    {
      id: "engine-oil-replacement",
      title: "Engine Oil Replacement",
      description:
        "Replace used engine oil to maintain proper engine lubrication.",
      icon: "oil-replace",
    },
    {
      id: "oil-filter-replacement",
      title: "Oil Filter Replacement",
      description: "Replace the oil filter to help keep engine oil clean.",
      icon: "oil-filter",
    },
    {
      id: "routine-maintenance",
      title: "Routine Maintenance",
      description:
        "Provide regular maintenance to support reliable vehicle operation.",
      icon: "oil-maintenance",
    },
    {
      id: "engine-care",
      title: "Engine Care",
      description:
        "Support smooth engine performance through timely oil and filter changes.",
      icon: "oil-care",
    },
  ],
};

export const servicesSectionContent = {
  eyebrow: "OUR SERVICES",
  heading: "Complete Automotive Services",
} as const;

export const serviceCategories: ServiceCategory[] = [
  {
    id: "mechanical-works",
    title: "Mechanical Works",
    description:
      "General mechanical repairs, engine inspection, vehicle maintenance and troubleshooting.",
    image: "/images/services/mechanical-works-v2.webp",
    imageAlt:
      "Mechanic wearing black gloves working on a vehicle engine inside a dark automotive workshop",
    enquirySubject: "Mechanical Works",
  },
  {
    id: "electrical-works",
    title: "Electrical Works",
    description:
      "Vehicle electrical diagnosis, wiring, battery and electrical system repairs.",
    image: "/images/services/electrical-works-v2.webp",
    imageAlt:
      "Automotive electrical diagnostics using a red digital multimeter and test cables in a dark engine bay",
    enquirySubject: "Electrical Works",
  },
  {
    id: "ac-works",
    title: "AC Works",
    description:
      "Car AC inspection, gas refilling, cooling system diagnosis and AC repairs.",
    image: "/images/services/ac-works-v2.webp",
    imageAlt:
      "Close-up of red and blue automotive AC pressure gauges with brass fittings in a dark workshop",
    enquirySubject: "AC Works",
  },
  {
    id: "oil-change",
    title: "Oil Change",
    description:
      "Engine oil replacement, oil filter replacement and routine maintenance.",
    image: "/images/services/oil-change-v2.webp",
    imageAlt:
      "Golden engine oil being poured from a dark oil container into a vehicle engine opening",
    enquirySubject: "Oil Change",
  },
];
