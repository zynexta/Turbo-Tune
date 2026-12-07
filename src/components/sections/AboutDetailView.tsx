import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpRight,
  Handshake,
  Phone,
  Settings,
  UserCog,
} from "lucide-react";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { MotorsportStripes } from "@/components/ui/MotorsportStripes";
import { aboutContent, commitmentItems, companyInfo } from "@/data/company";
import { getPhoneHref, getWhatsAppHref } from "@/lib/contact";
import type { CommitmentIconName } from "@/types";

const iconMap: Record<CommitmentIconName, typeof UserCog> = {
  technician: UserCog,
  workmanship: Settings,
  customer: Handshake,
};

const fullAboutParagraphs = [
  "At TurboTune Auto Service & Spare Parts, we believe your vehicle deserves more than just a repair — it deserves expert attention and exceptional care.",
  "We are your trusted destination for complete automotive care, offering a comprehensive range of Mechanical, Electrical, AC Repairs & Maintenance, Oil Changes, and quality spare parts — all under one roof.",
  "Powered by skilled and experienced mechanics, we combine technical expertise, quality workmanship, and attention to detail to keep your vehicle performing at its best. From routine maintenance to complex repairs, we treat every vehicle with the care and precision it deserves.",
];

const serviceLinks = [
  { label: "Mechanical Works", href: "/services/mechanical-works" },
  { label: "Electrical Works", href: "/services/electrical-works" },
  { label: "AC Works", href: "/services/ac-works" },
  { label: "Oil Change", href: "/services/oil-change" },
] as const;

export function AboutDetailView() {
  const whatsappHref = getWhatsAppHref(
    companyInfo.contact.whatsapp,
    "Hello TurboTune, I would like to book an appointment or enquire about your automotive services."
  );
  const phoneHref = getPhoneHref(companyInfo.contact.phone);

  return (
    <>
      <Navbar />
      <main className="flex-1 bg-[#080808] text-white">
        {/* Hero Band */}
        <section className="relative overflow-hidden bg-[#080808] pt-24 pb-10 sm:pt-28 sm:pb-12 lg:pt-32 lg:pb-14">
          {/* Subtle Diagonal Lime Background Patterns */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
          >
            <div className="absolute -top-10 right-[6%] h-72 w-14 -skew-x-[28deg] bg-gradient-to-b from-[#B6FF00]/12 via-[#B6FF00]/4 to-transparent sm:w-20" />
            <div className="absolute -bottom-10 right-[16%] h-64 w-12 -skew-x-[28deg] bg-gradient-to-t from-[#B6FF00]/10 via-[#B6FF00]/3 to-transparent sm:w-16" />
          </div>

          <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 lg:px-[6%]">
            <Link
              href="/#about"
              className="inline-flex items-center gap-2 text-xs font-semibold tracking-wide text-[#B0B0B0] transition-colors hover:text-[#B6FF00] sm:text-sm"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Back to Home</span>
            </Link>

            <div className="mt-6 grid grid-cols-1 items-center gap-8 lg:grid-cols-[58fr_42fr] lg:gap-12">
              {/* Left: Complete About Us Story */}
              <div>
                <div className="mb-3 flex items-center gap-3 text-xs font-bold tracking-[0.14em] text-white/90 uppercase">
                  <MotorsportStripes size="sm" />
                  <span>{aboutContent.eyebrow}</span>
                  <span
                    aria-hidden="true"
                    className="h-px max-w-[180px] flex-1 bg-[#292929]"
                  />
                </div>

                <h1 className="font-extrabold italic tracking-[-0.03em] leading-[1.03] text-[clamp(2.25rem,8vw,2.75rem)] lg:text-[clamp(3rem,3.8vw,3.75rem)]">
                  <span className="text-white">{aboutContent.heading} </span>
                  <span className="block text-[clamp(1.25rem,4vw,1.65rem)] text-[#B6FF00] lg:text-[clamp(1.5rem,2vw,2rem)]">
                    {aboutContent.subheading}
                  </span>
                </h1>

                <p className="mt-3 text-base font-semibold italic tracking-tight text-white/95 sm:text-lg">
                  {aboutContent.tagline}
                </p>

                <div className="mt-4 max-w-2xl space-y-3.5 text-sm leading-[1.7] text-[#B0B0B0] sm:text-base">
                  {fullAboutParagraphs.map((paragraph, idx) => (
                    <p key={idx}>{paragraph}</p>
                  ))}
                </div>

                <div className="mt-5 max-w-2xl border-l-2 border-[#B6FF00] pl-4">
                  <p className="text-sm font-semibold text-white/95">
                    Our commitment is simple: {aboutContent.commitmentLine}
                  </p>
                  <p className="mt-1 text-sm font-semibold italic text-[#B6FF00]">
                    {aboutContent.closingLine}
                  </p>
                </div>

                <div className="mt-7 flex flex-wrap items-center gap-3">
                  {whatsappHref && (
                    <a
                      href={whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-[#B6FF00] px-6 text-sm font-semibold text-[#080808] transition-colors hover:bg-[#a3e600]"
                    >
                      <span>Book Appointment</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  )}

                  {phoneHref && (
                    <a
                      href={phoneHref}
                      className="inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-[#B6FF00]/60 bg-transparent px-6 text-sm font-medium text-white transition-colors hover:border-[#B6FF00] hover:bg-[#B6FF00]/10 hover:text-[#B6FF00]"
                    >
                      <Phone className="h-4 w-4 text-[#B6FF00]" />
                      <span>Call Us</span>
                    </a>
                  )}
                </div>
              </div>

              {/* Right: Unique Dark Workshop Visual */}
              <div className="relative mx-auto aspect-[4/3] w-full max-w-[460px] overflow-hidden rounded-[20px] border border-[#292929] bg-[#161616] shadow-[0_12px_36px_rgba(0,0,0,0.45)] lg:max-w-[520px]">
                <Image
                  src="/images/about/about-page-workshop.webp"
                  alt="TurboTune technicians inspecting a luxury SUV on a hydraulic lift inside a modern dark automotive workshop"
                  fill
                  priority
                  quality={100}
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover object-center"
                />

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#080808]/75 to-transparent"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Commitment & Services Overview Band */}
        <section className=" py-12 sm:py-16">
          <div className="mx-auto w-full max-w-[1440px] px-5 lg:px-[6%]">
            <div className="mb-8 flex items-center gap-3">
              <MotorsportStripes size="sm" />
              <h2 className="text-lg font-semibold italic tracking-tight text-white sm:text-xl">
                Our Commitment &amp; Services Under One Roof
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
              {commitmentItems.map((item) => {
                const Icon = iconMap[item.iconName];
                return (
                  <div
                    key={item.id}
                    className="rounded-[14px] border border-[#292929] bg-[#161616] p-6 transition-colors duration-200 hover:border-[#B6FF00]/50"
                  >
                    <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#292929] bg-[#101010] text-[#B6FF00]">
                      <Icon className="h-5 w-5" strokeWidth={2} />
                    </span>
                    <h3 className="mt-4 text-base font-semibold text-white">
                      {item.title}
                    </h3>
                  </div>
                );
              })}
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              {serviceLinks.map((service) => (
                <Link
                  key={service.href}
                  href={service.href}
                  className="inline-flex items-center gap-2 rounded-full border border-[#292929] bg-[#161616] px-4 py-2 text-xs font-semibold text-[#B0B0B0] transition-colors hover:border-[#B6FF00] hover:text-[#B6FF00] sm:text-sm"
                >
                  <span>{service.label}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
