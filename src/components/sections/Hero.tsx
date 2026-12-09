"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { MotorsportStripes } from "@/components/ui/MotorsportStripes";
import { heroContent } from "@/data/company";

export function Hero() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="home" className="w-full overflow-hidden bg-[#080808]">
      {/* ================= MOBILE HERO (< 768px) ================= */}
      <div className="flex flex-col pt-16 md:hidden">
        {/* Mobile Technician & Engine Image */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="relative h-[clamp(250px,62vw,310px)] w-full overflow-hidden bg-[#080808]"
        >
          <Image
            src={heroContent.images.mobile}
            alt={heroContent.images.mobileAlt}
            fill
            priority
            quality={100}
            sizes="100vw"
            className="object-cover object-center"
          />
          {/* Smooth bottom blend into #080808 */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#080808] via-[#080808]/65 to-transparent"
          />
        </motion.div>

        {/* Mobile Hero Content Below Image */}
        <div className="px-4 pt-3 pb-9 sm:px-6">
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
            className="mb-2 flex items-center gap-2"
          >
            <MotorsportStripes size="sm" />
            <span className="text-[10.5px] font-semibold tracking-[1.2px] text-white uppercase">
              {heroContent.eyebrow}
            </span>
          </motion.div>

          <h1 className="font-extrabold italic tracking-[-0.025em] text-white leading-[1.06] text-[clamp(28px,7.8vw,36px)]">
            <motion.span
              initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.45,
                delay: shouldReduceMotion ? 0 : 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="block"
            >
              {heroContent.headlineLine1}
            </motion.span>
            <motion.span
              initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.45,
                delay: shouldReduceMotion ? 0 : 0.16,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="block"
            >
              Built for{" "}
              <span className="text-[#B6FF00]">Performance.</span>
            </motion.span>
          </h1>

          <motion.p
            initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.45,
              delay: shouldReduceMotion ? 0 : 0.24,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="mt-3.5 mb-6 text-[14px] leading-snug text-[#B0B0B0]"
          >
            {heroContent.tagline}
          </motion.p>

          {/* Compact Aligned CTA Buttons */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.45,
              delay: shouldReduceMotion ? 0 : 0.3,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="flex flex-wrap items-center gap-2.5"
          >
            <a
              href={heroContent.primaryCta.href}
              className="group inline-flex h-10 items-center justify-center gap-1.5 rounded-xl bg-[#B6FF00] px-5 text-[13px] font-semibold text-[#080808] transition-all duration-200 hover:bg-[#a3e600] active:scale-[0.98]"
            >
              <span>{heroContent.primaryCta.label}</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>

            <a
              href={heroContent.secondaryCta.href}
              className="inline-flex h-10 items-center justify-center rounded-xl border border-[#B6FF00]/60 bg-transparent px-5 text-[13px] font-medium text-white transition-colors duration-200 hover:border-[#B6FF00] hover:bg-[#B6FF00]/10 hover:text-[#B6FF00] active:scale-[0.98]"
            >
              <span>{heroContent.secondaryCta.label}</span>
            </a>
          </motion.div>
        </div>
      </div>

      {/* ================= DESKTOP & TABLET HERO (>= 768px) ================= */}
      <div className="relative hidden min-h-[620px] w-full flex-col justify-center overflow-hidden bg-[#080808] pt-20 pb-12 md:flex lg:min-h-[min(100vh,860px)]">
        {/* Full-Width Workshop Service Background */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0.85 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.55, ease: "easeOut" }}
          className="absolute inset-0"
        >
          <Image
            src={heroContent.images.desktop}
            alt={heroContent.images.desktopAlt}
            fill
            priority
            quality={100}
            sizes="100vw"
            className="object-cover object-right"
          />
        </motion.div>

        {/* Left-to-Right Dark Gradient Overlay */}
        <div
          aria-hidden="true"
          style={{
            background:
              "linear-gradient(90deg, rgba(8,8,8,0.98) 0%, rgba(8,8,8,0.92) 18%, rgba(8,8,8,0.65) 35%, rgba(8,8,8,0.25) 50%, rgba(8,8,8,0) 65%)",
          }}
          className="pointer-events-none absolute inset-0"
        />

        {/* Hero Content Container */}
        <Container className="relative z-10">
          <div className="max-w-[540px]">
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.45, ease: "easeOut" }}
              className="mb-3.5 flex items-center gap-2.5"
            >
              <MotorsportStripes size="sm" />
              <span className="text-[11.5px] font-semibold tracking-[1.5px] text-white uppercase lg:text-[12.5px]">
                {heroContent.eyebrow}
              </span>
            </motion.div>

            <h1 className="font-extrabold italic tracking-[-0.03em] text-white leading-[1.08] text-[clamp(34px,3.2vw,52px)]">
              <motion.span
                initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.55,
                  delay: shouldReduceMotion ? 0 : 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="block lg:whitespace-nowrap"
              >
                {heroContent.headlineLine1}
              </motion.span>
              <motion.span
                initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.55,
                  delay: shouldReduceMotion ? 0 : 0.16,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="block lg:whitespace-nowrap"
              >
                Built for{" "}
                <span className="text-[#B6FF00]">Performance.</span>
              </motion.span>
            </h1>

            <motion.p
              initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.5,
                delay: shouldReduceMotion ? 0 : 0.24,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="mt-3.5 text-[15px] font-normal text-[#B0B0B0] lg:text-[17px]"
            >
              {heroContent.tagline}
            </motion.p>

            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.5,
                delay: shouldReduceMotion ? 0 : 0.32,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="mt-6 flex flex-wrap items-center gap-3.5 lg:mt-7"
            >
              <a
                href={heroContent.primaryCta.href}
                className="group inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-[#B6FF00] px-6 text-[14px] font-semibold text-[#080808] transition-all duration-300 hover:bg-[#a3e600] lg:h-[46px] lg:px-7"
              >
                <span>{heroContent.primaryCta.label}</span>
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>

              <a
                href={heroContent.secondaryCta.href}
                className="inline-flex h-11 items-center justify-center rounded-xl border border-[#B6FF00]/60 bg-transparent px-6 text-[14px] font-medium text-white transition-all duration-300 hover:border-[#B6FF00] hover:bg-[#B6FF00]/10 hover:text-[#B6FF00] lg:h-[46px] lg:px-7"
              >
                <span>{heroContent.secondaryCta.label}</span>
              </a>
            </motion.div>
          </div>
        </Container>
      </div>
    </section>
  );
}
