"use client";

import { useEffect } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, MessageCircle, X } from "lucide-react";
import { companyInfo } from "@/data/company";
import { navigationLinks } from "@/data/navigation";
import { getWhatsAppHref } from "@/lib/contact";

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  activeSection: string;
}

export function MobileMenu({
  isOpen,
  onClose,
  activeSection,
}: MobileMenuProps) {
  const shouldReduceMotion = useReducedMotion();
  const whatsappHref = getWhatsAppHref(
    companyInfo.contact.whatsapp,
    "Hello TurboTune, I would like to enquire about your automotive services and spare parts."
  );
  const ctaHref = whatsappHref ?? "#contact";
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
          id="mobile-navigation-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25, ease: "easeOut" }}
          className="fixed inset-0 z-50 flex flex-col bg-[#080B0D]/98 text-white backdrop-blur-md lg:hidden"
        >
          {/* Top Bar */}
          <div className="flex items-center justify-between px-4 pt-4 pb-4">
            <a
              href="#home"
              onClick={onClose}
              className="inline-flex items-center gap-2.5"
              aria-label="TurboTune Home"
            >
              <Image
                src={companyInfo.logos.wordmark}
                alt={companyInfo.brandName}
                width={156}
                height={36}
                className="h-7 w-auto object-contain"
              />
            </a>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close navigation menu"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-[#101417] text-white transition-colors hover:border-[#B6F500] hover:text-[#B6F500]"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Navigation Links */}
          <nav
            aria-label="Mobile Primary"
            className="flex flex-1 flex-col justify-center px-6 py-4"
          >
            <ul className="space-y-1">
              {navigationLinks.map((item, idx) => {
                const isActive = activeSection === item.id;
                return (
                  <motion.li
                    key={item.id}
                    initial={
                      shouldReduceMotion ? false : { opacity: 0, x: -12 }
                    }
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      duration: 0.3,
                      delay: shouldReduceMotion ? 0 : idx * 0.04,
                    }}
                  >
                    <a
                      href={item.href}
                      onClick={onClose}
                      className={`group flex items-center justify-between border-b border-white/10 py-3.5 text-2xl font-semibold tracking-tight transition-colors ${
                        isActive
                          ? "text-[#B6F500]"
                          : "text-white hover:text-[#B6F500]"
                      }`}
                    >
                      <span>{item.label}</span>
                      <ArrowUpRight className="h-5 w-5 opacity-60 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" />
                    </a>
                  </motion.li>
                );
              })}
            </ul>
          </nav>

          {/* Bottom Compact Get in Touch Action */}
          <div className="border-t border-white/10 px-6 pt-5 pb-[max(1.5rem,env(safe-area-inset-bottom))]">
            <a
              href={ctaHref}
              target={hasWhatsApp ? "_blank" : undefined}
              rel={hasWhatsApp ? "noopener noreferrer" : undefined}
              onClick={onClose}
              className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-[#B6F500] px-6 text-sm font-semibold text-[#080B0D] transition-colors hover:bg-[#a6e000]"
            >
              {hasWhatsApp && <MessageCircle className="h-4 w-4" />}
              <span>Get in Touch</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
