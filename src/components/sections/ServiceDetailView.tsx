import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpRight,
  BatteryCharging,
  Cable,
  CalendarCheck,
  ClipboardCheck,
  Cpu,
  Droplets,
  Filter,
  Gauge,
  SearchCheck,
  Settings,
  ShieldCheck,
  Snowflake,
  Wind,
  Wrench,
  Zap,
} from "lucide-react";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { MotorsportStripes } from "@/components/ui/MotorsportStripes";
import { companyInfo } from "@/data/company";
import type { ServiceHighlight, ServiceShowcaseData } from "@/data/services";
import { getPhoneHref, getWhatsAppHref } from "@/lib/contact";

const iconMap: Record<ServiceHighlight["icon"], typeof Settings> = {
  engine: Settings,
  repair: Wrench,
  maintenance: ClipboardCheck,
  troubleshoot: SearchCheck,
  "electrical-diag": Zap,
  battery: BatteryCharging,
  wiring: Cable,
  "electrical-system": Cpu,
  "ac-inspection": Gauge,
  "ac-gas": Droplets,
  "ac-cooling": Snowflake,
  "ac-repairs": Wind,
  "oil-replace": Droplets,
  "oil-filter": Filter,
  "oil-maintenance": CalendarCheck,
  "oil-care": ShieldCheck,
};

interface ServiceDetailViewProps {
  service: ServiceShowcaseData;
}

export function ServiceDetailView({ service }: ServiceDetailViewProps) {
  const whatsappHref = getWhatsAppHref(
    companyInfo.contact.whatsapp,
    `Hello TurboTune, I would like to enquire about ${service.titlePrimary} ${service.titleAccent}.`
  );
  const phoneHref = getPhoneHref(companyInfo.contact.phone);
  const bannerImage = service.detailImage ?? service.image;

  return (
    <>
      <Navbar />
      <main className="flex-1">
        {/* Full-Width Background Image Hero Band */}
        <section className="relative flex min-h-[460px] items-center overflow-hidden bg-[#080C0F] pt-24 pb-14 text-white sm:min-h-[500px] sm:pt-28 sm:pb-16 lg:min-h-[540px] lg:pt-32 lg:pb-20">
          {/* Full-Bleed Background Image */}
          <div className="absolute inset-0">
            <Image
              src={bannerImage}
              alt={service.imageAlt}
              fill
              priority
              quality={100}
              sizes="100vw"
              className="object-cover object-right"
            />
          </div>

          {/* Left-to-Right Dark Readability Gradient */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[#080C0F]/75 md:bg-transparent"
          />
          <div
            aria-hidden="true"
            style={{
              background:
                "linear-gradient(90deg, rgba(8,12,15,0.97) 0%, rgba(8,12,15,0.88) 32%, rgba(8,12,15,0.55) 55%, rgba(8,12,15,0.18) 78%, rgba(8,12,15,0.08) 100%)",
            }}
            className="pointer-events-none absolute inset-0 hidden md:block"
          />

          <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 lg:px-[6%]">
            <div className="max-w-[600px]">
              <Link
                href="/#services"
                className="inline-flex items-center gap-2 text-xs font-semibold tracking-wide text-[#B8B8B8] transition-colors hover:text-[#B6F500] sm:text-sm"
              >
                <ArrowLeft className="h-10 w-" />
                <span>Back to Our Services</span>
              </Link>

              <div className="mt-6 mb-3 flex items-center gap-2.5 text-xs font-bold tracking-[0.14em] text-white/90 uppercase">
                <MotorsportStripes size="sm" />
                <span>OUR SERVICES</span>
              </div>

              <h1 className="font-extrabold italic tracking-[-0.03em] leading-[1.04] text-[clamp(2.125rem,8vw,2.75rem)] lg:text-[clamp(2.85rem,3.6vw,3.5rem)]">
                <span className="text-white">{service.titlePrimary} </span>
                <span className="text-[#B6F500]">{service.titleAccent}</span>
              </h1>

              <p className="mt-4 max-w-xl text-sm leading-[1.65] text-[#D1D5DB] sm:text-base lg:text-[17px]">
                {service.detailDescription ?? service.description}
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                {whatsappHref ? (
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-[#B6F500] px-6 text-sm font-semibold text-[#080C0F] transition-colors hover:bg-[#a6e000]"
                  >
                    <span>Enquire on WhatsApp</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                ) : (
                  <Link
                    href="/#contact"
                    className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-[#B6F500] px-6 text-sm font-semibold text-[#080C0F] transition-colors hover:bg-[#a6e000]"
                  >
                    <span>Contact Us</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                )}

                {phoneHref && (
                  <a
                    href={phoneHref}
                    className="inline-flex h-11 items-center justify-center rounded-full border border-white/30 bg-transparent px-6 text-sm font-medium text-white transition-colors hover:border-white hover:bg-white/10"
                  >
                    <span>Call Now</span>
                  </a>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Light Grey Service Highlights Band */}
        <section className="bg-[#F4F5F6] py-12 sm:py-16">
          <div className="mx-auto w-full max-w-[1440px] px-5 lg:px-[6%]">
            <div className="mb-8 flex items-center gap-3">
              <MotorsportStripes size="sm" />
              <h2 className="text-lg font-semibold italic tracking-tight text-[#080C0F] sm:text-xl">
                Key Service Highlights
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {service.highlights.map((item) => {
                const Icon = iconMap[item.icon];
                return (
                  <div
                    key={item.id}
                    className="rounded-[14px] border border-[#E5E7EB] bg-white p-6 shadow-[0_1px_4px_rgba(8,12,15,0.03)]"
                  >
                    <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#ffff] text-[#B6F500]">
                      <Icon className="h-5 w-5" strokeWidth={2} />
                    </span>
                    <h3 className="mt-4 text-base font-semibold text-[#080C0F]">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#555555]">
                      {item.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
