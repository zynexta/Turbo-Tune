"use client";

import { useState, type TouchEvent } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { MotorsportStripes } from "@/components/ui/MotorsportStripes";
import { Reveal } from "@/components/ui/Reveal";
import { testimonials, testimonialsSectionContent } from "@/data/testimonials";
import type { TestimonialItem } from "@/types";

function LimeQuoteIcon() {
  return (
    <svg
      width="24"
      height="18"
      viewBox="0 0 26 20"
      fill="none"
      aria-hidden="true"
      className="shrink-0 text-[#B6FF00]"
    >
      <path
        d="M10.5 0C5.2 2.4 1.8 6.8 1.2 12.1C0.9 15.8 3.2 19 6.8 19C9.8 19 12 16.8 12 13.9C12 11.2 10 9.1 7.4 9C7.8 6.4 9.5 4.2 12.2 2.7L10.5 0ZM23.5 0C18.2 2.4 14.8 6.8 14.2 12.1C13.9 15.8 16.2 19 19.8 19C22.8 19 25 16.8 25 13.9C25 11.2 23 9.1 20.4 9C20.8 6.4 22.5 4.2 25.2 2.7L23.5 0Z"
        fill="currentColor"
      />
    </svg>
  );
}

function CornerAccent({ position }: { position: "top-left" | "bottom-right" }) {
  const isTopLeft = position === "top-left";
  const gradId = isTopLeft ? "testimonial-wave-tl" : "testimonial-wave-br";

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 260 180"
      fill="none"
      className={
        isTopLeft
          ? "pointer-events-none absolute -top-4 -left-4 z-0 h-24 w-36 sm:-top-5 sm:-left-5 sm:h-36 sm:w-56 lg:h-44 lg:w-68"
          : "pointer-events-none absolute -right-4 -bottom-4 z-0 h-24 w-36 rotate-180 sm:-right-5 sm:-bottom-5 sm:h-36 sm:w-56 lg:h-44 lg:w-68"
      }
    >
      <defs>
        <linearGradient
          id={gradId}
          x1="220"
          y1="0"
          x2="10"
          y2="165"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#B6FF00" stopOpacity="0.8" />
          <stop offset="45%" stopColor="#B6FF00" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#B6FF00" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path
        d="M235 -10C205 28 165 44 128 52C86 61 52 84 18 168L-12 148C22 64 62 34 114 23C154 15 186 2 210 -22L235 -10Z"
        fill={`url(#${gradId})`}
      />
    </svg>
  );
}

function CustomerAvatar({ name, avatar }: { name: string; avatar?: string }) {
  if (avatar) {
    return (
      <Image
        src={avatar}
        alt={name}
        width={40}
        height={40}
        quality={100}
        className="h-10 w-10 shrink-0 rounded-full object-cover"
      />
    );
  }

  const initials = name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <span
      aria-hidden="true"
      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#B6FF00]/45 bg-[#080808] text-xs font-bold tracking-wide text-[#B6FF00]"
    >
      {initials}
    </span>
  );
}

function StarRating({ rating }: { rating: number }) {
  const clamped = Math.max(0, Math.min(5, Math.round(rating)));
  if (clamped === 0) return null;

  return (
    <div
      aria-label={`${clamped} out of 5 stars`}
      className="ml-auto flex shrink-0 items-center gap-0.5 text-[#B6FF00]"
    >
      {Array.from({ length: clamped }, (_, i) => (
        <Star
          key={i}
          className="h-3.5 w-3.5 fill-[#B6FF00] text-[#B6FF00]"
          aria-hidden="true"
        />
      ))}
    </div>
  );
}

function TestimonialCard({
  item,
  className = "",
}: {
  item: TestimonialItem;
  className?: string;
}) {
  const hasRating = typeof item.rating === "number" && item.rating > 0;

  return (
    <article
      className={`flex h-full flex-col justify-between rounded-[18px] border border-[#292929] bg-[#161616] p-5 shadow-[0_4px_20px_rgba(0,0,0,0.3)] transition-all duration-300 hover:-translate-y-1 hover:border-[#B6FF00]/60 hover:shadow-[0_10px_28px_rgba(0,0,0,0.5)] sm:p-6 ${className}`}
    >
      <div>
        <LimeQuoteIcon />
        <p className="mt-3.5 text-sm leading-[1.65] text-[#E5E5E5]">
          {item.quote}
        </p>
      </div>

      <div className="mt-5 flex items-center gap-3 border-t border-[#292929] pt-4">
        <CustomerAvatar name={item.name} avatar={item.avatar} />
        <span aria-hidden="true" className="h-8 w-px shrink-0 bg-[#292929]" />
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-bold text-white">
            {item.name}
          </p>
          <p className="truncate text-xs text-[#B0B0B0]">{item.role}</p>
        </div>
        {hasRating && <StarRating rating={item.rating!} />}
      </div>
    </article>
  );
}

function CarouselArrowButton({
  direction,
  onClick,
  className = "",
}: {
  direction: "prev" | "next";
  onClick: () => void;
  className?: string;
}) {
  const isPrev = direction === "prev";

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={isPrev ? "Previous testimonial" : "Next testimonial"}
      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#B6FF00]/65 bg-[#161616] text-white shadow-[0_2px_8px_rgba(0,0,0,0.35)] transition-all duration-200 hover:scale-105 hover:border-[#B6FF00] hover:bg-[#B6FF00] hover:text-[#080808] active:scale-95 ${className}`}
    >
      {isPrev ? (
        <ChevronLeft className="h-4 w-4" strokeWidth={2.25} />
      ) : (
        <ChevronRight className="h-4 w-4" strokeWidth={2.25} />
      )}
    </button>
  );
}

const slideVariants = {
  enter: (dir: number) => ({
    opacity: 0,
    x: dir * 28,
  }),
  center: {
    opacity: 1,
    x: 0,
  },
  exit: (dir: number) => ({
    opacity: 0,
    x: dir * -28,
  }),
};

export function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [touchStartX, setTouchStartX] = useState<number | null>(null);
  const shouldReduceMotion = useReducedMotion();

  if (testimonials.length === 0) {
    return null;
  }

  const total = testimonials.length;

  const handlePrev = () => {
    setDirection(-1);
    setActiveIndex((prev) => (prev - 1 + total) % total);
  };

  const handleNext = () => {
    setDirection(1);
    setActiveIndex((prev) => (prev + 1) % total);
  };

  const handleSelect = (idx: number) => {
    if (idx === activeIndex) return;
    setDirection(idx > activeIndex ? 1 : -1);
    setActiveIndex(idx);
  };

  const handleTouchStart = (e: TouchEvent<HTMLDivElement>) => {
    setTouchStartX(e.touches[0].clientX);
  };

  const handleTouchEnd = (e: TouchEvent<HTMLDivElement>) => {
    if (touchStartX === null) return;
    const diff = touchStartX - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 40) {
      if (diff > 0) handleNext();
      else handlePrev();
    }
    setTouchStartX(null);
  };

  const getSlice = (count: number) => {
    if (total <= count) return testimonials;
    return Array.from({ length: count }, (_, offset) => {
      return testimonials[(activeIndex + offset) % total];
    });
  };

  const desktopCards = getSlice(3);
  const tabletCards = getSlice(2);
  const activeCard = testimonials[activeIndex];

  const transitionProps = shouldReduceMotion
    ? { duration: 0 }
    : { duration: 0.28, ease: [0.22, 1, 0.36, 1] as const };

  return (
    <section
      id="testimonials"
      aria-label="Customer Testimonials"
      className="relative overflow-hidden bg-[#080808] py-10 sm:py-14 lg:py-16"
    >
      <CornerAccent position="top-left" />
      <CornerAccent position="bottom-right" />

      <Container className="relative z-10">
        <Reveal>
          <div className="mx-auto max-w-xl text-center">
            <div className="flex items-center justify-center gap-3 sm:gap-4">
              <span
                aria-hidden="true"
                className="h-px w-8 bg-[#292929] sm:w-16"
              />
              <div className="inline-flex items-center gap-2 text-[11px] font-bold tracking-[0.14em] text-white uppercase sm:text-xs">
                <MotorsportStripes size="sm" />
                <span>{testimonialsSectionContent.eyebrow}</span>
              </div>
              <span
                aria-hidden="true"
                className="h-px w-8 bg-[#292929] sm:w-16"
              />
            </div>

            <h2 className="mt-2 font-extrabold italic tracking-[-0.025em] leading-[1.08] text-[28px] sm:text-[34px] lg:text-[40px]">
              <span className="text-white">Real </span>
              <span className="text-[#B6FF00]">Experiences</span>
            </h2>
          </div>
        </Reveal>

        <div className="relative mt-7 sm:mt-9 sm:px-12">
          {/* Tablet & Desktop Previous Arrow (outside left card) */}
          <CarouselArrowButton
            direction="prev"
            onClick={handlePrev}
            className="hidden sm:flex absolute top-1/2 left-0 z-10 -translate-y-1/2"
          />

          {/* Desktop: 3 cards per view */}
          <div className="hidden overflow-hidden py-1 lg:block">
            <AnimatePresence mode="wait" custom={direction} initial={false}>
              <motion.div
                key={`desktop-${activeIndex}`}
                custom={direction}
                variants={shouldReduceMotion ? undefined : slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={transitionProps}
                className="grid grid-cols-3 gap-5 xl:gap-6"
              >
                {desktopCards.map((item) => (
                  <TestimonialCard key={item.id} item={item} />
                ))}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Tablet: 2 cards per view */}
          <div className="hidden overflow-hidden py-1 sm:block lg:hidden">
            <AnimatePresence mode="wait" custom={direction} initial={false}>
              <motion.div
                key={`tablet-${activeIndex}`}
                custom={direction}
                variants={shouldReduceMotion ? undefined : slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={transitionProps}
                className="grid grid-cols-2 gap-5"
              >
                {tabletCards.map((item) => (
                  <TestimonialCard key={item.id} item={item} />
                ))}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Mobile: 1 card per view with touch swipe */}
          <div
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            className="overflow-hidden py-1 sm:hidden"
          >
            <AnimatePresence mode="wait" custom={direction} initial={false}>
              <motion.div
                key={`mobile-${activeCard.id}`}
                custom={direction}
                variants={shouldReduceMotion ? undefined : slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={transitionProps}
              >
                <TestimonialCard
                  item={activeCard}
                  className="min-h-[195px]"
                />
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Tablet & Desktop Next Arrow (outside right card) */}
          <CarouselArrowButton
            direction="next"
            onClick={handleNext}
            className="hidden sm:flex absolute top-1/2 right-0 z-10 -translate-y-1/2"
          />
        </div>

        {/* Pagination Indicators (+ Mobile Prev/Next Arrows without horizontal overflow) */}
        <div className="mt-6 flex items-center justify-center gap-4 sm:mt-7">
          <CarouselArrowButton
            direction="prev"
            onClick={handlePrev}
            className="sm:hidden"
          />

          <div
            role="tablist"
            aria-label="Testimonial pagination"
            className="flex items-center justify-center gap-2"
          >
            {testimonials.map((t, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={t.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => handleSelect(idx)}
                  aria-label={`View testimonial ${idx + 1} of ${total}`}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    isActive
                      ? "w-6 bg-[#B6FF00]"
                      : "w-2 bg-[#292929] hover:bg-[#444444]"
                  }`}
                />
              );
            })}
          </div>

          <CarouselArrowButton
            direction="next"
            onClick={handleNext}
            className="sm:hidden"
          />
        </div>
      </Container>
    </section>
  );
}
