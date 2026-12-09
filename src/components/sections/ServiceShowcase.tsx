import { useId } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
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
import { MotorsportStripes } from "@/components/ui/MotorsportStripes";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import type { ServiceHighlight } from "@/data/services";
import { cn } from "@/lib/utils";

const highlightIconMap: Record<ServiceHighlight["icon"], typeof Settings> = {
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

export interface ServiceShowcaseProps {
  id?: string;
  eyebrow?: string;
  titlePrimary: string;
  titleAccent: string;
  description: string;
  image: string;
  imageAlt: string;
  highlights: ServiceHighlight[];
  ctaText: string;
  href: string;
  imagePosition?: "left" | "right";
  background?: "white" | "grey";
  className?: string;
}

/**
 * Normalized SVG clipPath (objectBoundingBox) for the automotive diagonal cut
 * with smooth rounded corners.
 */
const CLIP_PATH_RIGHT =
  "M 0.22 0 H 0.965 Q 1 0 1 0.05 V 0.95 Q 1 1 0.965 1 H 0.035 Q 0 1 0 0.95 V 0.62 Q 0 0.56 0.024 0.51 L 0.175 0.05 Q 0.192 0 0.22 0 Z";

const CLIP_PATH_LEFT =
  "M 0.035 0 H 0.78 Q 0.808 0 0.825 0.05 L 0.976 0.51 Q 1 0.56 1 0.62 V 0.95 Q 1 1 0.965 1 H 0.035 Q 0 1 0 0.95 V 0.05 Q 0 0 0.035 0 Z";

export function ServiceShowcase({
  id,
  eyebrow,
  titlePrimary,
  titleAccent,
  description,
  image,
  imageAlt,
  highlights,
  ctaText,
  href,
  imagePosition = "right",
  background = "grey",
  className,
}: ServiceShowcaseProps) {
  const reactId = useId().replace(/:/g, "");
  const clipId = `service-clip-${id ?? reactId}`;
  const accentGradId = `service-accent-${id ?? reactId}`;
  const isImageLeft = imagePosition === "left";

  return (
    <section
      id={id}
      className={cn(
        "relative overflow-hidden py-8 sm:py-10 lg:py-11",
        background === "grey" ? "bg-[#080808]" : "bg-[#101010]",
        className
      )}
    >
      {/* Layer 2: Subtle Diagonal Motorsport Background Patterns */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      >
        {/* Primary subtle diagonal lime band */}
        <div
          className={cn(
            "absolute -top-12 h-[140%] w-20 -skew-x-[26deg] bg-gradient-to-b from-[#B6FF00]/[0.045] via-[#B6FF00]/[0.015] to-transparent sm:w-28",
            isImageLeft ? "left-[36%] lg:left-[40%]" : "right-[36%] lg:right-[40%]"
          )}
        />
        {/* Secondary edge diagonal accent band */}
        <div
          className={cn(
            "absolute -bottom-10 h-[85%] w-16 -skew-x-[26deg] bg-gradient-to-t from-[#B6FF00]/[0.04] via-[#B6FF00]/[0.012] to-transparent sm:w-24",
            isImageLeft ? "left-[2%]" : "right-[2%]"
          )}
        />
        {/* Subtle neutral architectural diagonal band */}
        <div
          className={cn(
            "absolute top-0 h-full w-32 -skew-x-[26deg]",
            background === "grey" ? "bg-white/[0.012]" : "bg-[#161616]/25",
            isImageLeft ? "right-[10%]" : "left-[10%]"
          )}
        />
      </div>
      {/* Smooth Top & Bottom Edge Blends */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-[5] h-14 bg-gradient-to-b from-[#080808] to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[5] h-14 bg-gradient-to-t from-[#080808] to-transparent"
      />

      <Container className="relative z-30">
        <div
          className={cn(
            "grid grid-cols-1 items-center gap-5 lg:gap-x-10 xl:gap-x-12",
            isImageLeft
              ? "lg:grid-cols-[46fr_54fr]"
              : "lg:grid-cols-[54fr_46fr]"
          )}
        >
          {/* 1. Mobile Order 1: Optional Label & Heading */}
          <Reveal
            className={cn(
              "relative z-30 order-1 lg:row-start-1 lg:self-end",
              isImageLeft ? "lg:col-start-2" : "lg:col-start-1"
            )}
          >
            {eyebrow && (
              <div className="mb-3.5 flex items-center gap-3.5 text-sm font-extrabold italic tracking-[0.1em] text-white uppercase sm:text-base">
                <div className="inline-flex shrink-0 items-center gap-2.5">
                  <MotorsportStripes size="md" />
                  <span>{eyebrow}</span>
                </div>
                <span
                  aria-hidden="true"
                  className="hidden h-[2px] flex-1 bg-gradient-to-r from-[#B6FF00]/80 to-[#292929] sm:block"
                />
              </div>
            )}

            <h2 className="font-extrabold italic tracking-[-0.03em] leading-[1.04] text-[clamp(1.85rem,7.5vw,2.25rem)] lg:text-[clamp(2.4rem,3vw,2.9rem)]">
              <span className="text-white">{titlePrimary} </span>
              <span className="text-[#B6FF00]">{titleAccent}</span>
            </h2>
          </Reveal>

          {/* 2. Mobile Order 2: Clipped Automotive Image + Lime Green Diagonal Accent */}
          <Reveal
            delay={0.08}
            className={cn(
              "relative order-2 lg:row-start-1 lg:row-span-2 lg:self-center",
              isImageLeft ? "lg:col-start-1" : "lg:col-start-2"
            )}
          >
            {/* Hidden SVG ClipPath definition */}
            <svg width="0" height="0" className="absolute" aria-hidden="true">
              <defs>
                <clipPath id={clipId} clipPathUnits="objectBoundingBox">
                  <path d={isImageLeft ? CLIP_PATH_LEFT : CLIP_PATH_RIGHT} />
                </clipPath>
              </defs>
            </svg>

            <div
              className={cn(
                "relative w-full lg:max-w-[500px] xl:max-w-[530px]",
                isImageLeft ? "lg:mr-auto" : "lg:ml-auto"
              )}
            >
              {/* Layer 3: Lime Green Gradient Accent Behind Diagonal Image Edge */}
              <svg
                viewBox="0 0 100 100"
                preserveAspectRatio="none"
                aria-hidden="true"
                className={cn(
                  "pointer-events-none absolute -top-2 z-10 h-[72%] w-[32%]",
                  isImageLeft ? "-right-2 sm:-right-3.5" : "-left-2 sm:-left-3.5"
                )}
              >
                <defs>
                  <linearGradient
                    id={accentGradId}
                    x1="0%"
                    y1="0%"
                    x2="0%"
                    y2="100%"
                  >
                    <stop offset="0%" stopColor="#B6FF00" stopOpacity="1" />
                    <stop offset="60%" stopColor="#B6FF00" stopOpacity="0.45" />
                    <stop offset="100%" stopColor="#B6FF00" stopOpacity="0" />
                  </linearGradient>
                </defs>
                {isImageLeft ? (
                  <path
                    d="M 12 0 H 38 Q 48 0 53 12 L 96 92 Q 100 100 86 100 H 62 L 12 10 Z"
                    fill={`url(#${accentGradId})`}
                  />
                ) : (
                  <path
                    d="M 62 0 H 88 L 38 100 H 14 Q 0 100 4 92 L 47 12 Q 52 0 62 0 Z"
                    fill={`url(#${accentGradId})`}
                  />
                )}
              </svg>

              {/* Layer 4: Clipped Automotive Image */}
              <div
                style={{ clipPath: `url(#${clipId})` }}
                className="group relative z-20 aspect-[16/9] w-full overflow-hidden bg-[#161616]"
              >
                <Image
                  src={image}
                  alt={imageAlt}
                  fill
                  quality={100}
                  sizes="(max-width: 1024px) 100vw, 52vw"
                  className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
              </div>
            </div>
          </Reveal>

          {/* 3. Mobile Order 3: Description, 2-Column Highlights & Explore Button */}
          <Reveal
            delay={0.06}
            className={cn(
              "relative z-30 order-3 lg:row-start-2 lg:self-start",
              isImageLeft ? "lg:col-start-2" : "lg:col-start-1"
            )}
          >
            <p className="max-w-xl text-sm leading-[1.55] text-[#B0B0B0] sm:text-[15px]">
              {description}
            </p>

            {/* Two-Column Feature Highlights */}
            <div className="mt-4 grid grid-cols-1 gap-x-5 gap-y-3.5 sm:grid-cols-2 lg:mt-5">
              {highlights.map((item) => {
                const Icon = highlightIconMap[item.icon];
                return (
                  <div key={item.id} className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#292929] bg-[#161616] text-[#B6FF00]"
                    >
                      <Icon className="h-4 w-4" strokeWidth={2} />
                    </span>
                    <div>
                      <h3 className="text-[13.5px] font-bold tracking-tight text-white">
                        {item.title}
                      </h3>
                      <p className="mt-0.5 text-xs leading-snug text-[#B0B0B0]">
                        {item.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Minimal Explore CTA Button */}
            <div className="mt-5 lg:mt-6">
              <Link
                href={href}
                className="group inline-flex h-10 items-center justify-center gap-2 rounded-full border border-[#B6FF00]/65 bg-[#161616] px-5 text-[13px] font-semibold text-white transition-all duration-300 hover:border-[#B6FF00] hover:bg-[#B6FF00] hover:text-[#080808] sm:text-[13.5px]"
              >
                <span>{ctaText}</span>
                <ArrowRight className="h-3.5 w-3.5 text-[#B6FF00] transition-all duration-300 group-hover:translate-x-1 group-hover:text-[#080808]" />
              </Link>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
