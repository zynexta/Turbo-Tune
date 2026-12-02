"use client";

import { useState, type TouchEvent } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { testimonials, testimonialsSectionContent } from "@/data/testimonials";

function LimeQuoteIcon() {
  return (
    <svg
      width="26"
      height="20"
      viewBox="0 0 26 20"
      fill="none"
      aria-hidden="true"
      className="shrink-0 text-[#B6F500]"
    >
      <path
        d="M10.5 0C5.2 2.4 1.8 6.8 1.2 12.1C0.9 15.8 3.2 19 6.8 19C9.8 19 12 16.8 12 13.9C12 11.2 10 9.1 7.4 9C7.8 6.4 9.5 4.2 12.2 2.7L10.5 0ZM23.5 0C18.2 2.4 14.8 6.8 14.2 12.1C13.9 15.8 16.2 19 19.8 19C22.8 19 25 16.8 25 13.9C25 11.2 23 9.1 20.4 9C20.8 6.4 22.5 4.2 25.2 2.7L23.5 0Z"
        fill="currentColor"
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
        width={42}
        height={42}
        className="h-[42px] w-[42px] shrink-0 rounded-full object-cover"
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
      className="flex h-[42px] w-[42px] shrink-0 items-center justify-center rounded-full bg-[#080C0F] text-xs font-bold text-[#B6F500]"
    >
      {initials}
    </span>
  );
}

export function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [touchStartX, setTouchStartX] = useState<number | null>(null);

  if (testimonials.length === 0) {
    return null;
  }

  const total = testimonials.length;
  const handlePrev = () => setActiveIndex((prev) => (prev - 1 + total) % total);
  const handleNext = () => setActiveIndex((prev) => (prev + 1) % total);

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

  return (
    <section
      id="testimonials"
      aria-label="Customer Testimonials"
      className="bg-[#F4F5F6] py-12 sm:py-14 lg:py-16"
    >
      <Container>
        <Reveal>
          <div className="text-center">
            <p className="text-xs font-bold tracking-[0.14em] text-[#B6F500] uppercase">
              {testimonialsSectionContent.eyebrow}
            </p>
            <h2 className="mt-1.5 font-extrabold tracking-[-0.025em] text-[#080C0F] uppercase text-[26px] sm:text-[32px] lg:text-[36px]">
              {testimonialsSectionContent.heading}
            </h2>
          </div>
        </Reveal>

        <div className="relative mt-8 sm:mt-10">
          {/* Desktop Previous Arrow (outside left card) */}
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous testimonial"
            className="hidden lg:flex absolute -left-8 xl:-left-10 top-1/2 -translate-y-1/2 items-center justify-center p-2 text-[#080C0F]/70 transition-colors duration-200 hover:text-[#080C0F]"
          >
            <ChevronLeft className="h-6 w-6" strokeWidth={1.75} />
          </button>

          {/* Desktop: 3 cards per view */}
          <div className="hidden gap-5 lg:grid lg:grid-cols-3 xl:gap-6">
            {desktopCards.map((item, idx) => (
              <Reveal key={item.id} delay={idx * 0.06} className="h-full">
                <article className="flex h-full flex-col justify-between rounded-[14px] border border-[#E5E7EB] bg-white p-6 shadow-[0_1px_4px_rgba(8,12,15,0.03)]">
                  <div>
                    <LimeQuoteIcon />
                    <p className="mt-4 text-sm leading-[1.6] text-[#1F2937]">
                      {item.quote}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center gap-3">
                    <CustomerAvatar name={item.name} avatar={item.avatar} />
                    <div>
                      <p className="text-sm font-bold text-[#080C0F]">
                        {item.name}
                      </p>
                      <p className="text-xs text-[#71717A]">{item.role}</p>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          {/* Tablet: 2 cards per view */}
          <div className="hidden gap-5 sm:grid sm:grid-cols-2 lg:hidden">
            {tabletCards.map((item) => (
              <article
                key={item.id}
                className="flex h-full flex-col justify-between rounded-[14px] border border-[#E5E7EB] bg-white p-6 shadow-[0_1px_4px_rgba(8,12,15,0.03)]"
              >
                <div>
                  <LimeQuoteIcon />
                  <p className="mt-4 text-sm leading-[1.6] text-[#1F2937]">
                    {item.quote}
                  </p>
                </div>

                <div className="mt-6 flex items-center gap-3">
                  <CustomerAvatar name={item.name} avatar={item.avatar} />
                  <div>
                    <p className="text-sm font-bold text-[#080C0F]">
                      {item.name}
                    </p>
                    <p className="text-xs text-[#71717A]">{item.role}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Mobile: 1 card per view with touch swipe */}
          <div
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            className="sm:hidden"
          >
            <article className="flex min-h-[210px] flex-col justify-between rounded-[14px] border border-[#E5E7EB] bg-white p-6 shadow-[0_1px_4px_rgba(8,12,15,0.03)] transition-all duration-300">
              <div>
                <LimeQuoteIcon />
                <p className="mt-4 text-sm leading-[1.6] text-[#1F2937]">
                  {activeCard.quote}
                </p>
              </div>

              <div className="mt-6 flex items-center gap-3">
                <CustomerAvatar
                  name={activeCard.name}
                  avatar={activeCard.avatar}
                />
                <div>
                  <p className="text-sm font-bold text-[#080C0F]">
                    {activeCard.name}
                  </p>
                  <p className="text-xs text-[#71717A]">{activeCard.role}</p>
                </div>
              </div>
            </article>
          </div>

          {/* Desktop Next Arrow (outside right card) */}
          <button
            type="button"
            onClick={handleNext}
            aria-label="Next testimonial"
            className="hidden lg:flex absolute -right-8 xl:-right-10 top-1/2 -translate-y-1/2 items-center justify-center p-2 text-[#080C0F]/70 transition-colors duration-200 hover:text-[#080C0F]"
          >
            <ChevronRight className="h-6 w-6" strokeWidth={1.75} />
          </button>
        </div>

        {/* Centered Pagination Indicators */}
        <div
          role="tablist"
          aria-label="Testimonial pagination"
          className="mt-6 flex items-center justify-center gap-2 sm:mt-7"
        >
          {testimonials.map((t, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={t.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveIndex(idx)}
                aria-label={`View testimonial ${idx + 1} of ${total}`}
                className={`h-2 rounded-full transition-all duration-300 ${
                  isActive
                    ? "w-6 bg-[#B6F500]"
                    : "w-2 bg-[#D1D5DB] hover:bg-[#9CA3AF]"
                }`}
              />
            );
          })}
        </div>
      </Container>
    </section>
  );
}
