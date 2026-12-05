"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Menu } from "lucide-react";
import { companyInfo } from "@/data/company";
import { navigationLinks } from "@/data/navigation";
import { getWhatsAppHref } from "@/lib/contact";
import { cn } from "@/lib/utils";
import { MobileMenu } from "./MobileMenu";

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.9}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
      <path d="M9.5 9.5c.3 1.5 1.8 3.3 3.6 4 .4.15.8.05 1.05-.25l.55-.65c.2-.25.55-.3.8-.15l1.3.75c.3.18.4.55.25.85-.35.75-1.15 1.25-2 1.2-2.8-.15-5.6-2.95-5.75-5.75-.05-.85.45-1.65 1.2-2 .3-.15.67-.05.85.25l.75 1.3c.15.25.1.6-.15.8l-.65.55c-.3.25-.4.65-.25 1.05" />
    </svg>
  );
}

export function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const shouldReduceMotion = useReducedMotion();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState(
    pathname.startsWith("/services") ? "services" : "home"
  );

  const whatsappHref = getWhatsAppHref(
    companyInfo.contact.whatsapp,
    "Hello TurboTune, I would like to enquire about your automotive services and spare parts."
  );
  const ctaHref = whatsappHref ?? "#contact";
  const hasWhatsApp = Boolean(whatsappHref);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = navigationLinks.map((link) => link.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      {
        rootMargin: "-40% 0px -50% 0px",
        threshold: 0,
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const primaryLinks = navigationLinks.filter((l) => l.id !== "contact");
  const contactLink = navigationLinks.find((l) => l.id === "contact");

  return (
    <>
      <motion.header
        initial={shouldReduceMotion ? false : { opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        className={cn(
          "fixed inset-x-0 top-0 z-40 w-full transition-all duration-300",
          scrolled || !isHome
            ? "border-b border-[#292929] bg-[#080808]/92 backdrop-blur-md shadow-[0_4px_24px_rgba(0,0,0,0.45)]"
            : "border-b border-transparent bg-gradient-to-b from-[#080808]/75 to-transparent"
        )}
      >
        <div className="mx-auto w-full max-w-[1440px] px-5 lg:px-[6%]">
          <nav
            aria-label="Primary Navigation"
            className="flex h-16 items-center justify-between lg:h-[72px]"
          >
            {/* Left: Official TurboTune Logo + Company Name */}
            <Link
              href="/"
              aria-label="TurboTune Home"
              className="group inline-flex shrink-0 items-center gap-3 transition-opacity duration-200 hover:opacity-90 sm:gap-5"
            >
              <Image
                src={companyInfo.logos.wordmark}
                alt={companyInfo.brandName}
                width={772}
                height={433}
                priority
                quality={100}
                className="h-10 w-[84px] object-contain md:h-11 md:w-[80px] lg:h-12 lg:w-[86px]"
              />
              <Image
                src="/logos/turbotune-wordmark-clean.webp"
                alt={companyInfo.legalName}
                width={862}
                height={212}
                priority
                quality={100}
                className="hidden h-[26px] w-auto object-contain md:block lg:h-[34px]"
              />
            </Link>

            {/* Center: Desktop Navigation Links */}
            <ul className="hidden items-center gap-5 lg:flex xl:gap-7">
              {primaryLinks.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={item.href}
                      className={cn(
                        "relative inline-flex items-center py-1.5 text-[14px] font-medium tracking-tight transition-colors duration-200",
                        isActive
                          ? "text-[#B6FF00]"
                          : "text-white/90 hover:text-white"
                      )}
                    >
                      <span>{item.label}</span>
                      <span
                        aria-hidden="true"
                        className={cn(
                          "absolute inset-x-0 bottom-0 h-[1.5px] origin-left rounded-full bg-[#B6FF00] transition-transform duration-200",
                          isActive ? "scale-x-100" : "scale-x-0"
                        )}
                      />
                    </a>
                  </li>
                );
              })}

              {contactLink && (
                <>
                  <li aria-hidden="true" className="h-3.5 w-px bg-[#292929]" />
                  <li>
                    <a
                      href={contactLink.href}
                      className={cn(
                        "relative inline-flex items-center py-1.5 text-[14px] font-medium tracking-tight transition-colors duration-200",
                        activeSection === contactLink.id
                          ? "text-[#B6FF00]"
                          : "text-white/90 hover:text-white"
                      )}
                    >
                      <span>{contactLink.label}</span>
                      <span
                        aria-hidden="true"
                        className={cn(
                          "absolute inset-x-0 bottom-0 h-[1.5px] origin-left rounded-full bg-[#B6FF00] transition-transform duration-200",
                          activeSection === contactLink.id
                            ? "scale-x-100"
                            : "scale-x-0"
                        )}
                      />
                    </a>
                  </li>
                </>
              )}
            </ul>

            {/* Right: Lime Green Get in Touch CTA (Desktop) + Hamburger (Mobile) */}
            <div className="flex items-center gap-2">
              <a
                href={ctaHref}
                target={hasWhatsApp ? "_blank" : undefined}
                rel={hasWhatsApp ? "noopener noreferrer" : undefined}
                className="group hidden h-10 items-center justify-center gap-2 rounded-xl bg-[#B6FF00] px-5 text-sm font-semibold text-[#080808] transition-all duration-200 hover:bg-[#a3e600] lg:inline-flex"
              >
                {/* <WhatsAppIcon className="h-4 w-4 shrink-0" /> */}
                <span>Book Appoinment

                </span>
                <ArrowUpRight className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>

              <button
                type="button"
                onClick={() => setMobileOpen(true)}
                aria-label="Open navigation menu"
                aria-expanded={mobileOpen}
                aria-controls="mobile-navigation-drawer"
                className="flex h-10 w-10 items-center justify-end text-white transition-colors hover:text-[#B6FF00] lg:hidden"
              >
                <Menu className="h-6 w-6" />
              </button>
            </div>
          </nav>
        </div>
      </motion.header>

      <MobileMenu
        isOpen={mobileOpen}
        onClose={() => setMobileOpen(false)}
        activeSection={activeSection}
      />
    </>
  );
}
