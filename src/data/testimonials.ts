import type { TestimonialItem } from "@/types";

/**
 * Customer Testimonials — Development mockup content matching the approved reference.
 * Replace with genuine client-approved reviews before production launch.
 */
export const testimonialsSectionContent = {
  eyebrow: "WHAT DRIVES US",
  heading: "REAL EXPERIENCES",
} as const;

export const testimonials: TestimonialItem[] = [
  {
    id: "testimonial-1",
    name: "Ahmed R.",
    role: "Customer",
    quote:
      "The service was excellent! My car runs smoother than ever. Highly recommend TurboTune!",
  },
  {
    id: "testimonial-2",
    name: "Sarah K.",
    role: "Customer",
    quote:
      "Professional, honest and reliable. The team really knows their work.",
  },
  {
    id: "testimonial-3",
    name: "Michael T.",
    role: "Customer",
    quote:
      "Fast service, great quality and fair prices. Definitely my go-to garage now!",
  },
];
