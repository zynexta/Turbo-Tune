import Image from "next/image";
import { ArrowLeftCircle, ArrowRight, ArrowRightCircle } from "lucide-react";
import { MotorsportStripes } from "@/components/ui/MotorsportStripes";
import { Reveal } from "@/components/ui/Reveal";
import { companyInfo } from "@/data/company";
import { getWhatsAppHref } from "@/lib/contact";

export function SpareParts() {
  const whatsappHref = getWhatsAppHref(
    companyInfo.contact.whatsapp,
    "Hello TurboTune, I would like to enquire about Auto Spare Parts."
  );
  const ctaHref = whatsappHref ?? "#contact";
  const isExternal = Boolean(whatsappHref);

  return (
    <section
      id="spare-parts"
      className="relative overflow-hidden border-t border-[#E5E7EB] bg-white py-8 sm:py-10 lg:py-10"
    >
      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 lg:px-[6%]">
        <div className="grid grid-cols-1 items-center gap-4 lg:grid-cols-[46fr_54fr] lg:gap-10 xl:gap-10">
          {/* Left Column (46%): Compact Content & Enquiry CTA */}
          <Reveal>
            <div className="mb-2.5 flex items-center gap-3 text-xs font-extrabold italic tracking-[0.12em] text-[#080C0F] uppercase sm:text-sm">
              <div className="inline-flex shrink-0 items-center gap-2.5">
                <MotorsportStripes size="sm" />
                <span>AUTOMOTIVE SPARE PARTS</span>
              </div>
              <span
                aria-hidden="true"
                className="hidden h-px max-w-[180px] flex-1 bg-[#E5E7EB] sm:block"
              />
            </div>

            <h2 className="font-extrabold italic tracking-[-0.03em] leading-[1.04] text-[clamp(1.85rem,7.5vw,2.25rem)] lg:text-[clamp(2.2rem,2.8vw,2.75rem)]">
              <span className="block text-[#080C0F]">Complete Range of</span>
              <span className="block text-[#B6F500]">Auto Spare Parts</span>
            </h2>

            <p className="mt-3 max-w-lg text-sm leading-[1.6] text-[#333333] sm:text-[15px]">
              A wide selection of automotive spare parts to support your
              vehicle&rsquo;s maintenance, repair and long-term performance.
            </p>

            {/* Enquiry CTA Pill */}
            {/* <div className="mt-5 lg:mt-5">
              <a
                href={ctaHref}
                target={isExternal ? "_blank" : undefined}
                rel={isExternal ? "noopener noreferrer" : undefined}
                className="group inline-flex h-11 w-full items-center justify-center gap-2.5 rounded-full border-2 border-[#B6F500] bg-[#080C0F] px-6 text-sm font-bold italic text-white transition-all duration-300 hover:bg-[#B6F500] hover:text-[#080C0F] sm:w-auto"
              >
                <span>Enquire About Spare Parts</span>
                <ArrowRightCircle className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </a>
            </div> */}
          </Reveal>

          {/* Right Column (54%): Compact Automotive Spare Parts Visual */}
          <Reveal delay={0.08}>
            <div className="relative mx-auto aspect-[3/2] w-full max-w-[480px] overflow-hidden lg:mx-0 lg:h-[290px] xl:h-[315px]">
              <Image
                src="/images/spare-parts/auto-spare-parts-hd.webp"
                alt="Complete range of automotive spare parts including brake rotors, shock absorbers, pistons, filters, oil, and engine components"
                fill
                quality={100}
                sizes="(max-width: 1024px) 100vw, 480px"
                className="object-contain object-center"
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
