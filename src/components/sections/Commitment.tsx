import Image from "next/image";
import { Handshake, Settings, UserCog } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { MotorsportStripes } from "@/components/ui/MotorsportStripes";
import { Reveal } from "@/components/ui/Reveal";
import { commitmentContent, commitmentItems } from "@/data/company";
import type { CommitmentIconName } from "@/types";

const iconMap: Record<CommitmentIconName, typeof UserCog> = {
  technician: UserCog,
  workmanship: Settings,
  customer: Handshake,
};

export function Commitment() {
  return (
    <section
      id="commitment"
      aria-label="Our Commitment"
      className="relative overflow-hidden bg-[#101010] py-12 text-white sm:py-14 lg:py-16"
    >
      {/* Subtle automotive wheel accent on far right */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 hidden w-72 opacity-15 lg:block"
      >
        <Image
          src="/images/spare-parts/brake-systems.webp"
          alt=""
          fill
          quality={100}
          sizes="288px"
          className="object-cover object-left mix-blend-lighten"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#101010] via-[#101010]/60 to-transparent" />
      </div>

      <Container className="relative z-10">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left: Heading & Description */}
          <Reveal className="lg:col-span-5">
            <div className="mb-3 inline-flex items-center gap-2.5 text-xs font-semibold tracking-[0.14em] text-white/90 uppercase">
              <MotorsportStripes size="sm" />
              <span>{commitmentContent.eyebrow}</span>
            </div>

            <h2 className="font-extrabold italic tracking-[-0.025em] text-white leading-[1.08] text-[clamp(1.75rem,3vw,2.6rem)]">
              {commitmentContent.headingLine1}
              <br />
              <span className="text-[#B6FF00]">
                {commitmentContent.headingLine2}
              </span>
            </h2>

            <p className="mt-4 max-w-md text-sm leading-relaxed text-[#B0B0B0] sm:text-base">
              {commitmentContent.description}
            </p>
          </Reveal>

          {/* Right: Three Equally Spaced Icon-Based Feature Highlights */}
          <div className="lg:col-span-7">
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-3 sm:gap-0 sm:divide-x sm:divide-[#292929]">
              {commitmentItems.map((item, index) => {
                const Icon = iconMap[item.iconName];
                return (
                  <Reveal
                    key={item.id}
                    delay={index * 0.06}
                    className="flex flex-col items-start sm:items-center sm:px-6 sm:text-center"
                  >
                    <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#292929] bg-[#161616] text-[#B6FF00]">
                      <Icon className="h-6 w-6" strokeWidth={1.6} />
                    </div>
                    <h3 className="mt-3.5 text-sm font-semibold tracking-tight text-white sm:text-base">
                      {item.title}
                    </h3>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
