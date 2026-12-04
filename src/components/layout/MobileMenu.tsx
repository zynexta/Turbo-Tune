"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  ChevronDown,
  ChevronRight,
  Home,
  Mail,
  Package,
  Users,
  Wrench,
  X,
} from "lucide-react";
import { companyInfo } from "@/data/company";
import { navigationLinks } from "@/data/navigation";
import { getWhatsAppHref } from "@/lib/contact";
import { cn } from "@/lib/utils";

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  activeSection: string;
}

const serviceSubLinks = [
  { label: "Mechanical Works", href: "/services/mechanical-works" },
  { label: "Electrical Works", href: "/services/electrical-works" },
  { label: "AC Works", href: "/services/ac-works" },
  { label: "Oil Change", href: "/services/oil-change" },
] as const;

const navIconMap: Record<string, typeof Home> = {
  home: Home,
  about: Users,
  services: Wrench,
  "spare-parts": Package,
  contact: Mail,
};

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

export function MobileMenu({
  isOpen,
  onClose,
  activeSection,
}: MobileMenuProps) {
  const shouldReduceMotion = useReducedMotion();
  const [servicesOpen, setServicesOpen] = useState(false);

  const whatsappHref = getWhatsAppHref(
    companyInfo.contact.whatsapp,
    "Hello TurboTune, I would like to enquire about your automotive services and spare parts."
  );
  const ctaHref = whatsappHref ?? "/#contact";
  const hasWhatsApp = Boolean(whatsappHref);

  useEffect(() => {
    if (!isOpen) return;

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22, ease: "easeOut" }}
          onClick={onClose}
          className="fixed inset-0 z-50 bg-[#080808]/70 backdrop-blur-[5px] lg:hidden"
        >
          {/* Floating Dark Menu Panel */}
          <motion.div
            id="mobile-navigation-drawer"
            initial={
              shouldReduceMotion ? false : { opacity: 0, x: 20, scale: 0.98 }
            }
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={
              shouldReduceMotion ? { opacity: 0 } : { opacity: 0, x: 16 }
            }
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="fixed top-[74px] right-3 z-50 flex max-h-[calc(100dvh-90px)] w-[82vw] max-w-[340px] flex-col overflow-y-auto rounded-[28px] border border-[#292929] bg-[#101010] p-4 text-white shadow-[0_20px_50px_rgba(0,0,0,0.65)] sm:right-4 sm:p-5"
          >
            {/* Menu Header */}
            <div className="flex items-center justify-between pb-3">
              <Link
                href="/"
                onClick={onClose}
                aria-label="TurboTune Home"
                className="inline-flex items-center"
              >
                <Image
                  src={companyInfo.logos.wordmark}
                  alt={companyInfo.brandName}
                  width={772}
                  height={433}
                  quality={100}
                  className="h-11 w-[110px] object-contain"
                />
              </Link>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close navigation menu"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#292929] bg-[#161616] text-white transition-colors hover:border-[#B6FF00]/60 hover:text-[#B6FF00]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Navigation Links */}
            <nav aria-label="Mobile Primary" className="my-1">
              <ul className="space-y-1">
                {navigationLinks.map((item) => {
                  const Icon = navIconMap[item.id] ?? Home;
                  const isActive = activeSection === item.id;
                  const isServices = item.id === "services";

                  if (isServices) {
                    return (
                      <li key={item.id}>
                        <button
                          type="button"
                          onClick={() => setServicesOpen((prev) => !prev)}
                          aria-expanded={servicesOpen}
                          className={cn(
                            "flex w-full items-center justify-between rounded-2xl px-3.5 py-3 text-left text-[14.5px] transition-colors",
                            isActive || servicesOpen
                              ? "bg-[#B6FF00]/14 font-semibold text-[#B6FF00]"
                              : "font-medium text-white hover:bg-[#161616]"
                          )}
                        >
                          <span className="flex items-center gap-3">
                            <Icon
                              className={cn(
                                "h-4 w-4 shrink-0",
                                isActive || servicesOpen
                                  ? "text-[#B6FF00]"
                                  : "text-[#B0B0B0]"
                              )}
                            />
                            <span>{item.label}</span>
                          </span>
                          <ChevronDown
                            className={cn(
                              "h-4 w-4 text-[#B0B0B0] transition-transform duration-200",
                              servicesOpen && "rotate-180 text-[#B6FF00]"
                            )}
                          />
                        </button>

                        <AnimatePresence initial={false}>
                          {servicesOpen && (
                            <motion.ul
                              initial={
                                shouldReduceMotion
                                  ? false
                                  : { opacity: 0, height: 0 }
                              }
                              animate={{ opacity: 1, height: "auto" }}
                              exit={{ opacity: 0, height: 0 }}
                              transition={{ duration: 0.22, ease: "easeOut" }}
                              className="mt-1 space-y-0.5 overflow-hidden rounded-2xl border border-[#292929] bg-[#161616] p-1.5"
                            >
                              {serviceSubLinks.map((sub) => (
                                <li key={sub.href}>
                                  <Link
                                    href={sub.href}
                                    onClick={onClose}
                                    className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-[13px] font-medium text-[#B0B0B0] transition-colors hover:bg-[#101010] hover:text-white"
                                  >
                                    <span
                                      aria-hidden="true"
                                      className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#B6FF00]"
                                    />
                                    <span>{sub.label}</span>
                                  </Link>
                                </li>
                              ))}
                            </motion.ul>
                          )}
                        </AnimatePresence>
                      </li>
                    );
                  }

                  return (
                    <li key={item.id}>
                      <a
                        href={item.href}
                        onClick={onClose}
                        className={cn(
                          "flex items-center justify-between rounded-2xl px-3.5 py-3 text-[14.5px] transition-colors",
                          isActive
                            ? "bg-[#B6FF00]/14 font-semibold text-[#B6FF00]"
                            : "font-medium text-white hover:bg-[#161616]"
                        )}
                      >
                        <span className="flex items-center gap-3">
                          <Icon
                            className={cn(
                              "h-4 w-4 shrink-0",
                              isActive ? "text-[#B6FF00]" : "text-[#B0B0B0]"
                            )}
                          />
                          <span>{item.label}</span>
                        </span>
                        <ChevronRight
                          className={cn(
                            "h-4 w-4",
                            isActive ? "text-[#B6FF00]" : "text-[#B0B0B0]"
                          )}
                        />
                      </a>
                    </li>
                  );
                })}
              </ul>
            </nav>

            {/* Bottom Full-Width Lime Green CTA */}
            <div className="mt-3 pt-2">
              <a
                href={ctaHref}
                target={hasWhatsApp ? "_blank" : undefined}
                rel={hasWhatsApp ? "noopener noreferrer" : undefined}
                onClick={onClose}
                className="flex h-11 w-full items-center justify-between rounded-xl bg-[#B6FF00] px-4 text-sm font-semibold text-[#080808] transition-colors hover:bg-[#a3e600]"
              >
                <span className="flex items-center gap-2">
                  {/* <WhatsAppIcon className="h-4 w-4 shrink-0" /> */}
                  <span>Get in Touch</span>
                </span>
                <ArrowUpRight className="h-4 w-4 shrink-0" />
              </a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
