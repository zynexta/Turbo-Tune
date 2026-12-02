import Image from "next/image";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { MotorsportStripes } from "@/components/ui/MotorsportStripes";
import { companyInfo } from "@/data/company";
import { navigationLinks } from "@/data/navigation";
import { serviceCategories } from "@/data/services";
import { getEmailHref, getPhoneHref, getWhatsAppHref } from "@/lib/contact";

export function Footer() {
  const currentYear = new Date().getFullYear();
  const { contact } = companyInfo;
  const phoneHref = getPhoneHref(contact.phone);
  const emailHref = getEmailHref(contact.email);

  return (
    <footer className="border-t border-[#E5E7EB] bg-white text-[#080C0F]">
      {/* ================= MOBILE & TABLET COMPACT CARD FOOTER (< 1024px) ================= */}
      <div className="px-4 py-6 sm:px-6 sm:py-8 lg:hidden">
        <div className="space-y-2.5">
          {/* 1. Brand Card */}
          <div className="rounded-[12px] bg-[#F5F6F7] p-3.5 sm:p-4">
            <a
              href="#home"
              aria-label="TurboTune Home"
              className="inline-flex items-center gap-2"
            >
              <MotorsportStripes size="sm" />
              <Image
                src="/logos/turbotune-wordmark-dark.webp"
                alt={companyInfo.brandName}
                width={172}
                height={39}
                quality={100}
                className="h-6 w-auto object-contain"
              />
            </a>

            <p className="mt-2.5 text-[13px] font-semibold text-[#080C0F]">
              {companyInfo.legalName}
            </p>
            <p className="mt-0.5 text-xs text-[#555555]">
              {companyInfo.tagline}
            </p>

            {companyInfo.socialLinks.length > 0 && (
              <div className="mt-3 flex flex-wrap items-center gap-2">
                {companyInfo.socialLinks.map((social) => (
                  <a
                    key={social.id}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="rounded-full border border-[#E5E7EB] bg-white px-2.5 py-1 text-[11px] font-medium text-[#555555] transition-colors hover:border-[#080C0F] hover:text-[#080C0F]"
                  >
                    {social.label}
                  </a>
                ))}
              </div>
            )}
          </div>

          {/* 2. Quick Links & Services (Side-by-Side 2-Column Grid) */}
          <div className="grid grid-cols-2 items-stretch gap-2.5">
            <div className="flex h-full flex-col rounded-[12px] bg-[#F5F6F7] p-3.5 sm:p-4">
              <h3 className="text-[14px] font-semibold tracking-tight text-[#080C0F]">
                Quick Links
              </h3>
              <ul className="mt-2.5 space-y-1.5">
                {navigationLinks.map((item) => (
                  <li key={item.id}>
                    <a
                      href={item.href}
                      className="block text-[12.5px] leading-snug text-[#555555] transition-colors hover:text-[#080C0F] sm:text-[13px]"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex h-full flex-col rounded-[12px] bg-[#F5F6F7] p-3.5 sm:p-4">
              <h3 className="text-[14px] font-semibold tracking-tight text-[#080C0F]">
                Services
              </h3>
              <ul className="mt-2.5 space-y-1.5">
                {serviceCategories.map((service) => {
                  const serviceWhatsappHref = getWhatsAppHref(
                    contact.whatsapp,
                    `Hello TurboTune, I would like to enquire about ${service.enquirySubject}.`
                  );
                  const href = serviceWhatsappHref ?? "#services";
                  const isExternal = Boolean(serviceWhatsappHref);

                  return (
                    <li key={service.id}>
                      <a
                        href={href}
                        target={isExternal ? "_blank" : undefined}
                        rel={isExternal ? "noopener noreferrer" : undefined}
                        className="block text-[12.5px] leading-snug text-[#555555] transition-colors hover:text-[#080C0F] sm:text-[13px]"
                      >
                        {service.title}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>

          {/* 3. Contact Information Card (2x2 Grid) */}
          <div className="rounded-[12px] bg-[#F5F6F7] p-3.5 sm:p-4">
            <h3 className="text-[14px] font-semibold tracking-tight text-[#080C0F]">
              Contact Information
            </h3>

            <div className="mt-2.5 grid grid-cols-2 gap-x-3 gap-y-2.5 text-[12px] text-[#555555] sm:text-[12.5px]">
              {/* Phone */}
              <div className="flex min-w-0 items-start gap-2">
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-[#080C0F] text-[#B6F500]">
                  <Phone className="h-3 w-3" />
                </span>
                <div className="min-w-0">
                  <p className="text-[10.5px] font-semibold text-[#080C0F]">
                    Phone
                  </p>
                  {phoneHref && contact.phone ? (
                    <a
                      href={phoneHref}
                      className="block break-words transition-colors hover:text-[#080C0F]"
                    >
                      {contact.phone}
                    </a>
                  ) : (
                    <span className="block break-words">To be provided</span>
                  )}
                </div>
              </div>

              {/* Email */}
              <div className="flex min-w-0 items-start gap-2">
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-[#080C0F] text-[#B6F500]">
                  <Mail className="h-3 w-3" />
                </span>
                <div className="min-w-0">
                  <p className="text-[10.5px] font-semibold text-[#080C0F]">
                    Email
                  </p>
                  {emailHref && contact.email ? (
                    <a
                      href={emailHref}
                      className="block break-all transition-colors hover:text-[#080C0F]"
                    >
                      {contact.email}
                    </a>
                  ) : (
                    <span className="block break-words">To be provided</span>
                  )}
                </div>
              </div>

              {/* Address */}
              <div className="flex min-w-0 items-start gap-2">
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-[#080C0F] text-[#B6F500]">
                  <MapPin className="h-3 w-3" />
                </span>
                <div className="min-w-0">
                  <p className="text-[10.5px] font-semibold text-[#080C0F]">
                    Address
                  </p>
                  <span className="block break-words">
                    {contact.address ?? "To be provided"}
                  </span>
                </div>
              </div>

              {/* Working Hours */}
              <div className="flex min-w-0 items-start gap-2">
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-[#080C0F] text-[#B6F500]">
                  <Clock className="h-3 w-3" />
                </span>
                <div className="min-w-0">
                  <p className="text-[10.5px] font-semibold text-[#080C0F]">
                    Hours
                  </p>
                  <span className="block break-words">
                    {contact.workingHours ?? "To be provided"}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 4. Compact Copyright Row */}
        <div className="mt-4 border-t border-[#E5E7EB] pt-3.5 text-[11.5px] text-[#555555]">
          <p>
            &copy; {currentYear} {companyInfo.legalName}. All Rights Reserved.
          </p>
        </div>
      </div>

      {/* ================= DESKTOP FOOTER (>= 1024px — UNCHANGED) ================= */}
      <Container className="hidden py-16 lg:block">
        <div className="grid grid-cols-12 gap-0 divide-x divide-[#E5E7EB]">
          {/* Column 1 — Brand */}
          <div className="col-span-4 pr-8">
            <a
              href="#home"
              aria-label="TurboTune Home"
              className="inline-flex items-center gap-2.5"
            >
              <MotorsportStripes size="sm" />
              <Image
                src="/logos/turbotune-wordmark-dark.webp"
                alt={companyInfo.brandName}
                width={172}
                height={39}
                quality={100}
                className="h-7 w-auto object-contain"
              />
            </a>

            <p className="mt-4 text-sm font-semibold text-[#080C0F]">
              {companyInfo.legalName}
            </p>
            <p className="mt-1.5 text-sm text-[#555555]">
              {companyInfo.tagline}
            </p>

            {companyInfo.socialLinks.length > 0 && (
              <div className="mt-5 flex flex-wrap items-center gap-2.5">
                {companyInfo.socialLinks.map((social) => (
                  <a
                    key={social.id}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="rounded-full border border-[#E5E7EB] px-3 py-1 text-xs font-medium text-[#555555] transition-colors hover:border-[#080C0F] hover:text-[#080C0F]"
                  >
                    {social.label}
                  </a>
                ))}
              </div>
            )}
          </div>

          {/* Column 2 — Quick Links */}
          <div className="col-span-2 px-8">
            <h3 className="text-sm font-semibold tracking-tight text-[#080C0F]">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5">
              {navigationLinks.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.href}
                    className="text-sm text-[#555555] transition-colors hover:text-[#080C0F]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3 — Our Services */}
          <div className="col-span-3 px-8">
            <h3 className="text-sm font-semibold tracking-tight text-[#080C0F]">
              Services
            </h3>
            <ul className="mt-4 space-y-2.5">
              {serviceCategories.map((service) => {
                const serviceWhatsappHref = getWhatsAppHref(
                  contact.whatsapp,
                  `Hello TurboTune, I would like to enquire about ${service.enquirySubject}.`
                );
                const href = serviceWhatsappHref ?? "#services";
                const isExternal = Boolean(serviceWhatsappHref);

                return (
                  <li key={service.id}>
                    <a
                      href={href}
                      target={isExternal ? "_blank" : undefined}
                      rel={isExternal ? "noopener noreferrer" : undefined}
                      className="text-sm text-[#555555] transition-colors hover:text-[#080C0F]"
                    >
                      {service.title}
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Column 4 — Contact Information */}
          <div className="col-span-3 pl-8">
            <h3 className="text-sm font-semibold tracking-tight text-[#080C0F]">
              Contact Information
            </h3>

            <ul className="mt-4 space-y-3 text-sm text-[#555555]">
              <li>
                {phoneHref && contact.phone ? (
                  <a
                    href={phoneHref}
                    className="inline-flex items-center gap-2.5 transition-colors hover:text-[#080C0F]"
                  >
                    <Phone className="h-4 w-4 shrink-0 text-[#080C0F]" />
                    <span>{contact.phone}</span>
                  </a>
                ) : (
                  <span className="inline-flex items-center gap-2.5">
                    <Phone className="h-4 w-4 shrink-0 text-[#080C0F]" />
                    <span>To be provided</span>
                  </span>
                )}
              </li>

              <li>
                {emailHref && contact.email ? (
                  <a
                    href={emailHref}
                    className="inline-flex items-center gap-2.5 transition-colors hover:text-[#080C0F]"
                  >
                    <Mail className="h-4 w-4 shrink-0 text-[#080C0F]" />
                    <span>{contact.email}</span>
                  </a>
                ) : (
                  <span className="inline-flex items-center gap-2.5">
                    <Mail className="h-4 w-4 shrink-0 text-[#080C0F]" />
                    <span>To be provided</span>
                  </span>
                )}
              </li>

              <li className="inline-flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#080C0F]" />
                <span>{contact.address ?? "To be provided"}</span>
              </li>

              <li className="inline-flex items-start gap-2.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#080C0F]" />
                <span>{contact.workingHours ?? "To be provided"}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-12 border-t border-[#E5E7EB] pt-6 text-xs text-[#555555]">
          <p>
            &copy; {currentYear} {companyInfo.legalName}. All Rights Reserved.
          </p>
        </div>
      </Container>
    </footer>
  );
}
