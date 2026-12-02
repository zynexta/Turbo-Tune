import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { MotorsportStripes } from "@/components/ui/MotorsportStripes";
import { Reveal } from "@/components/ui/Reveal";
import { aboutContent } from "@/data/company";

export function About() {
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-white"
    >
      {/* Subtle Diagonal Lime Background Patterns */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      >
        <div className="absolute -top-10 right-[6%] h-60 w-14 -skew-x-[28deg] bg-gradient-to-b from-[#B6F500]/14 via-[#B6F500]/5 to-transparent sm:w-18" />
        <div className="absolute -bottom-10 right-[14%] h-60 w-12 -skew-x-[28deg] bg-gradient-to-t from-[#B6F500]/14 via-[#B6F500]/5 to-transparent sm:w-16" />
        <div className="absolute -bottom-12 right-[4%] h-64 w-12 -skew-x-[28deg] bg-gradient-to-t from-[#B6F500]/12 via-[#B6F500]/4 to-transparent sm:w-16" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 lg:px-[6%]">
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-[45fr_55fr] lg:gap-10 xl:gap-12">
          {/* Left Column (45%): Clean Isolated Technician Flush Top-to-Bottom */}
          <Reveal className="flex items-end pt-6 lg:pt-0">
            <div className="relative mx-auto aspect-[476/512] w-full max-w-[380px] lg:max-w-[460px]">
              <Image
                src={aboutContent.image}
                alt={aboutContent.imageAlt}
                fill
                quality={100}
                sizes="(max-width: 1024px) 100vw, 45vw"
                className="object-contain object-bottom"
              />
            </div>
          </Reveal>

          {/* Right Column (55%): Editorial Copy */}
          <Reveal delay={0.08} className="flex flex-col justify-center pb-10 sm:pb-12 lg:py-14">
            <div className="mb-2.5 flex items-center gap-3 text-xs font-bold tracking-[0.12em] text-[#080D12] uppercase">
              <div className="inline-flex shrink-0 items-center gap-2.5">
                <MotorsportStripes size="sm" />
                <span>{aboutContent.eyebrow}</span>
              </div>
              <span
                aria-hidden="true"
                className="h-px max-w-[200px] flex-1 bg-[#E5E7EB]"
              />
            </div>

            <h2 className="font-extrabold italic tracking-[-0.03em] text-[#080D12] leading-[1.02] text-[clamp(2.25rem,8vw,2.625rem)] lg:text-[clamp(3.25rem,3.8vw,3.75rem)]">
              {aboutContent.heading}
            </h2>

            <p className="mt-1.5 text-base font-bold italic tracking-tight text-[#080D12] sm:text-lg">
              {aboutContent.subheading}
            </p>

            <p className="mt-4 max-w-lg text-sm leading-[1.65] text-[#30343A] sm:text-base">
              {aboutContent.description}
            </p>

            <div className="mt-6">
              <a
                href={aboutContent.ctaHref}
                className="group relative inline-flex items-center gap-1.5 pb-1.5 text-sm font-bold text-[#080D12] transition-colors duration-300"
              >
                <span>{aboutContent.ctaLabel}</span>
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-[2px] origin-left bg-[#B6F500] transition-transform duration-300 group-hover:scale-x-105"
                />
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
