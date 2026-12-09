import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { MotorsportStripes } from "@/components/ui/MotorsportStripes";
import { Reveal } from "@/components/ui/Reveal";
import { aboutContent } from "@/data/company";

export function About() {
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-[#080808]"
    >
      {/* Subtle Diagonal Lime Background Patterns */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      >
        <div className="absolute -top-10 right-[6%] h-60 w-14 -skew-x-[28deg] bg-gradient-to-b from-[#B6FF00]/14 via-[#B6FF00]/5 to-transparent sm:w-18" />
        <div className="absolute -bottom-10 right-[14%] h-60 w-12 -skew-x-[28deg] bg-gradient-to-t from-[#B6FF00]/14 via-[#B6FF00]/5 to-transparent sm:w-16" />
        <div className="absolute -bottom-12 right-[4%] h-64 w-12 -skew-x-[28deg] bg-gradient-to-t from-[#B6FF00]/12 via-[#B6FF00]/4 to-transparent sm:w-16" />
      </div>

      <Container className="relative z-10">
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-[45fr_55fr] lg:gap-10 xl:gap-12">
          {/* Left Column (45%): Transparent Technician + Subtle Diagonal Fluorescent Green Stripe */}
          <Reveal className="flex items-end pt-6 lg:pt-0">
            <div className="relative mx-auto aspect-[476/512] w-full max-w-[380px] lg:max-w-[460px]">
              {/* Subtle Fluorescent Green Diagonal Stripe Behind Technician */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
              >
                <div className="absolute top-6 right-[14%] h-[78%] w-16 -skew-x-[26deg] bg-gradient-to-b from-[#B6FF00]/80 via-[#B6FF00]/35 to-transparent sm:w-20" />
                <div className="absolute top-14 right-[4%] h-[55%] w-5 -skew-x-[26deg] bg-gradient-to-b from-[#B6FF00]/30 via-[#B6FF00]/10 to-transparent sm:w-6" />
              </div>

              <Image
                src={aboutContent.image}
                alt={aboutContent.imageAlt}
                fill
                quality={100}
                sizes="(max-width: 1024px) 100vw, 45vw"
                className="relative z-10 object-contain object-bottom"
              />
              {/* Subtle Bottom-to-Top Fade to Blend Technician into Black */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-20 bg-gradient-to-t from-[#080808] via-[#080808]/65 to-transparent sm:h-24"
              />
            </div>
          </Reveal>

          {/* Right Column (55%): Editorial Copy */}
          <Reveal delay={0.08} className="flex flex-col justify-center pb-10 sm:pb-12 lg:py-10">
            <div className="mb-2 flex items-center gap-3 text-xs font-bold tracking-[0.12em] text-white uppercase">
              <div className="inline-flex shrink-0 items-center gap-2.5">
                <MotorsportStripes size="sm" />
                <span>{aboutContent.eyebrow}</span>
              </div>
              <span
                aria-hidden="true"
                className="h-px max-w-[200px] flex-1 bg-[#292929]"
              />
            </div>

            <h2 className="font-extrabold italic tracking-[-0.03em] text-white leading-[1.02] text-[clamp(2.25rem,8vw,2.625rem)] lg:text-[clamp(3.15rem,3.6vw,3.65rem)]">
              {aboutContent.heading}
            </h2>

            <p className="mt-1 text-base font-bold italic tracking-tight text-[#B6FF00] sm:text-lg">
              {aboutContent.subheading}
            </p>

            <p className="mt-2.5 text-sm font-semibold italic tracking-tight text-white/95 sm:text-[15px]">
              {aboutContent.tagline}
            </p>

            <div className="mt-3 max-w-xl space-y-2.5 text-sm leading-[1.6] text-[#B0B0B0] sm:text-[15px]">
              {aboutContent.paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-3.5 max-w-xl border-l-2 border-[#B6FF00] pl-3.5">
              <p className="text-xs font-semibold text-white/90 sm:text-[13.5px]">
                {aboutContent.commitmentLine}
              </p>
              <p className="mt-0.5 text-xs font-semibold italic text-[#B6FF00] sm:text-[13.5px]">
                {aboutContent.closingLine}
              </p>
            </div>

            <div className="mt-5">
              <Link
                href={aboutContent.ctaHref}
                className="group relative inline-flex items-center gap-1.5 pb-1.5 text-sm font-bold text-white transition-colors duration-300 hover:text-[#B6FF00]"
              >
                <span>{aboutContent.ctaLabel}</span>
                <ArrowUpRight className="h-4 w-4 text-[#B6FF00] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-[2px] origin-left bg-[#B6FF00] transition-transform duration-300 group-hover:scale-x-105"
                />
              </Link>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
