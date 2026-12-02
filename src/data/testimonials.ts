import type { TestimonialItem } from "@/types";

export const testimonialsSectionContent = {
  eyebrow: "WHAT DRIVES US",
  heading: "REAL EXPERIENCES",
} as const;

export const testimonials: TestimonialItem[] = [
  {
    id: "testimonial-1",
    name: "Ahmed R.",
    role: "BMW 5 Series · Mechanical Works",
    rating: 5,
    quote:
      "The service was excellent! My car runs smoother than ever after the suspension and engine tune-up. Highly recommend TurboTune!",
  },
  {
    id: "testimonial-2",
    name: "Sarah K.",
    role: "Mercedes-Benz C300 · Electrical",
    rating: 5,
    quote:
      "Professional, honest and reliable. They traced an intermittent sensor fault in under an hour and explained every step clearly.",
  },
  {
    id: "testimonial-3",
    name: "Michael T.",
    role: "Audi Q7 · AC & Cooling",
    rating: 5,
    quote:
      "Fast turnaround, genuine parts, and fair pricing. My AC is ice cold even in peak summer heat — definitely my go-to garage now!",
  },
  {
    id: "testimonial-4",
    name: "Faisal M.",
    role: "Range Rover · Oil & Maintenance",
    rating: 5,
    quote:
      "Clean workshop, transparent inspection report, and zero hidden charges. My scheduled oil and filter service was handled with real care.",
  },
  {
    id: "testimonial-5",
    name: "Nadia H.",
    role: "Porsche Cayenne · Brake Service",
    rating: 5,
    quote:
      "Replaced my brake pads and rotors with OEM-grade components the same day. Braking feels crisp, quiet, and completely confidence-inspiring.",
  },
  {
    id: "testimonial-6",
    name: "David L.",
    role: "Lexus RX · Full Diagnostics",
    rating: 5,
    quote:
      "Top-tier diagnostics and friendly technicians who actually listen. They solved a check-engine issue two other workshops missed.",
  },
];
