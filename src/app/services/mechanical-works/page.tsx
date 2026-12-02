import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpRight,
  ClipboardCheck,
  SearchCheck,
  Settings,
  Wrench,
} from "lucide-react";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { MotorsportStripes } from "@/components/ui/MotorsportStripes";
import { companyInfo } from "@/data/company";
import {
  mechanicalWorksShowcase,
  type ServiceHighlight,
} from "@/data/services";
import { getWhatsAppHref } from "@/lib/contact";

export const metadata: Metadata = {
  title: `Mechanical Works | ${companyInfo.legalName}`,
  description: mechanicalWorksShowcase.description,
};

const iconMap: Partial<Record<ServiceHighlight["icon"], typeof Settings>> = {
  engine: Settings,
  repair: Wrench,
  maintenance: ClipboardCheck,
  troubleshoot: SearchCheck,
};

export default function MechanicalWorksPage() {
  const whatsappHref = getWhatsAppHref(
    companyInfo.contact.whatsapp,
    "Hello TurboTune, I would like to enquire about Mechanical Works."
  );

  return (
    <>
      <Navbar />
      <main className="flex-1 bg-white pt-24 pb-16 lg:pt-28 lg:pb-24">
        <div className="mx-auto w-full max-w-[1440px] px-5 lg:px-[6%]">
          <Link
            href="/#services"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#555555] transition-colors hover:text-[#080C0F]"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Our Services</span>
          </Link>

          <div className="mt-8 grid grid-cols-1 items-center gap-10 lg:grid-cols-[48fr_52fr] lg:gap-14">
            <div>
              <div className="mb-3 inline-flex items-center gap-2.5 text-xs font-bold tracking-[0.12em] text-[#080C0F] uppercase">
                <MotorsportStripes size="sm" />
                <span>{mechanicalWorksShowcase.eyebrow}</span>
              </div>

              <h1 className="font-extrabold italic tracking-[-0.03em] leading-[1.04] text-[clamp(2.25rem,8vw,2.75rem)] lg:text-[clamp(3rem,3.6vw,3.5rem)]">
                <span className="text-[#080C0F]">
                  {mechanicalWorksShowcase.titlePrimary}{" "}
                </span>
                <span className="text-[#B6F500]">
                  {mechanicalWorksShowcase.titleAccent}
                </span>
              </h1>

              <p className="mt-5 max-w-xl text-base leading-[1.65] text-[#333333]">
                {mechanicalWorksShowcase.description}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                {whatsappHref ? (
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[#B6F500] px-7 text-sm font-semibold text-[#080C0F] transition-colors hover:bg-[#a6e000]"
                  >
                    <span>Enquire on WhatsApp</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                ) : (
                  <Link
                    href="/#contact"
                    className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[#B6F500] px-7 text-sm font-semibold text-[#080C0F] transition-colors hover:bg-[#a6e000]"
                  >
                    <span>Contact Us</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                )}
              </div>
            </div>

            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[16px] bg-[#080C0F]">
              <Image
                src={mechanicalWorksShowcase.image}
                alt={mechanicalWorksShowcase.imageAlt}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 52vw"
                className="object-cover object-center"
              />
            </div>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-6 border-t border-[#E5E7EB] pt-12 sm:grid-cols-2 lg:grid-cols-4">
            {mechanicalWorksShowcase.highlights.map((item) => {
              const Icon = iconMap[item.icon] ?? Settings;
              return (
                <div
                  key={item.id}
                  className="rounded-[14px] border border-[#E5E7EB] bg-[#F4F5F6] p-6"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-white text-[#B6F500]">
                    <Icon className="h-5 w-5" strokeWidth={2} />
                  </span>
                  <h2 className="mt-4 text-base font-bold text-[#080C0F]">
                    {item.title}
                  </h2>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#555555]">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
