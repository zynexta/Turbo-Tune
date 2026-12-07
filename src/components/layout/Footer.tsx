import Image from "next/image";
import Link from "next/link";
import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { companyInfo } from "@/data/company";
import { navigationLinks } from "@/data/navigation";
import { serviceCategories } from "@/data/services";
import { getEmailHref, getPhoneHref, getWhatsAppHref } from "@/lib/contact";

export function Footer() {
  const currentYear = new Date().getFullYear();
  const { contact } = companyInfo;
  const phoneHref = getPhoneHref(contact.phone);
  const secondaryPhoneHref = getPhoneHref(contact.secondaryPhone ?? null);
  const whatsappHref = getWhatsAppHref(
    contact.whatsapp,
    "Hello TurboTune, I would like to enquire about automotive service or spare parts."
  );
  const emailHref = getEmailHref(contact.email);

  return (
    <footer className="bg-[#080808] text-white">
      {/* ================= MOBILE & TABLET COMPACT CARD FOOTER (< 1024px) ================= */}
      <div className="px-4 py-6 sm:px-6 sm:py-8 lg:hidden">
        <div className="space-y-2.5">
          {/* 1. Brand Card */}
          <div className="rounded-[12px] border border-[#292929] bg-[#161616] p-3.5 sm:p-4">
            <Link
              href="/"
              aria-label="TurboTune Home"
              className="inline-flex items-center"
            >
              <Image
                src={companyInfo.logos.wordmark}
                alt={companyInfo.brandName}
                width={772}
                height={433}
                quality={100}
                className="h-auto w-[150px] object-contain sm:w-[150px]"
              />
            </Link>

            <p className="mt-2.5 text-[13px] font-semibold text-white">
              {companyInfo.legalName}
            </p>
            <p className="mt-0.5 text-xs text-[#B0B0B0]">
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
                    className="rounded-full border border-[#292929] bg-[#101010] px-2.5 py-1 text-[11px] font-medium text-[#B0B0B0] transition-colors hover:border-[#B6FF00] hover:text-[#B6FF00]"
                  >
                    {social.label}
                  </a>
                ))}
              </div>
            )}
          </div>

          {/* 2. Quick Links & Services (Side-by-Side 2-Column Grid) */}
          <div className="grid grid-cols-2 items-stretch gap-2.5">
            <div className="flex h-full flex-col rounded-[12px] border border-[#292929] bg-[#161616] p-3.5 sm:p-4">
              <h3 className="text-[14px] font-semibold tracking-tight text-white">
                Quick Links
              </h3>
              <ul className="mt-2.5 space-y-1.5">
                {navigationLinks.map((item) => (
                  <li key={item.id}>
                    <a
                      href={item.href}
                      className="block text-[12.5px] leading-snug text-[#B0B0B0] transition-colors hover:text-[#B6FF00] sm:text-[13px]"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex h-full flex-col rounded-[12px] border border-[#292929] bg-[#161616] p-3.5 sm:p-4">
              <h3 className="text-[14px] font-semibold tracking-tight text-white">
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
                        className="block text-[12.5px] leading-snug text-[#B0B0B0] transition-colors hover:text-[#B6FF00] sm:text-[13px]"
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
          <div className="rounded-[12px] border border-[#292929] bg-[#161616] p-3.5 sm:p-4">
            <h3 className="text-[14px] font-semibold tracking-tight text-white">
              Contact Information
            </h3>

            <div className="mt-2.5 grid grid-cols-2 gap-x-3 gap-y-2.5 text-[12px] text-[#B0B0B0] sm:text-[12.5px]">
              {/* Phone */}
              <div className="flex min-w-0 items-start gap-2">
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border border-[#292929] bg-[#101010] text-[#B6FF00]">
                  <Phone className="h-3 w-3" />
                </span>
                <div className="min-w-0">
                  <p className="text-[10.5px] font-semibold text-white">
                    Phone
                  </p>
                  {phoneHref && contact.phone ? (
                    <a
                      href={phoneHref}
                      className="block break-words transition-colors hover:text-[#B6FF00]"
                    >
                      {contact.phone}
                    </a>
                  ) : (
                    <span className="block break-words">To be provided</span>
                  )}
                  {secondaryPhoneHref && contact.secondaryPhone && (
                    <a
                      href={secondaryPhoneHref}
                      className="mt-0.5 block break-words transition-colors hover:text-[#B6FF00]"
                    >
                      {contact.secondaryPhone}
                    </a>
                  )}
                </div>
              </div>

              {/* Email or WhatsApp */}
              {emailHref && contact.email ? (
                <div className="flex min-w-0 items-start gap-2">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border border-[#292929] bg-[#101010] text-[#B6FF00]">
                    <Mail className="h-3 w-3" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[10.5px] font-semibold text-white">
                      Email
                    </p>
                    <a
                      href={emailHref}
                      className="block break-all transition-colors hover:text-[#B6FF00]"
                    >
                      {contact.email}
                    </a>
                  </div>
                </div>
              ) : (
                <div className="flex min-w-0 items-start gap-2">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border border-[#292929] bg-[#101010] text-[#B6FF00]">
                    <MessageCircle className="h-3 w-3" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[10.5px] font-semibold text-white">
                      WhatsApp
                    </p>
                    {whatsappHref && contact.whatsapp ? (
                      <a
                        href={whatsappHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block break-words transition-colors hover:text-[#B6FF00]"
                      >
                        {contact.whatsapp}
                      </a>
                    ) : (
                      <span className="block break-words">To be provided</span>
                    )}
                  </div>
                </div>
              )}

              {/* Address */}
              <div className="flex min-w-0 items-start gap-2">
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border border-[#292929] bg-[#101010] text-[#B6FF00]">
                  <MapPin className="h-3 w-3" />
                </span>
                <div className="min-w-0">
                  <p className="text-[10.5px] font-semibold text-white">
                    Address
                  </p>
                  <span className="block break-words">
                    {contact.address ?? "To be provided"}
                  </span>
                </div>
              </div>

              {/* Working Hours */}
              <div className="flex min-w-0 items-start gap-2">
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border border-[#292929] bg-[#101010] text-[#B6FF00]">
                  <Clock className="h-3 w-3" />
                </span>
                <div className="min-w-0">
                  <p className="text-[10.5px] font-semibold text-white">
                    Hours
                  </p>
                  <span className="block whitespace-pre-line break-words">
                    {contact.workingHours ?? "To be provided"}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 4. Compact Copyright Row */}
        <div className="mt-4 border-t border-[#292929] pt-3.5 text-[11.5px] text-[#B0B0B0]">
          <p>
            &copy; {currentYear} {companyInfo.legalName}. All Rights Reserved.
          </p>
        </div>
      </div>

      {/* ================= DESKTOP FOOTER (>= 1024px) ================= */}
      <Container className="hidden py-16 lg:block">
        <div className="grid grid-cols-12 gap-0 divide-x divide-[#292929]">
          {/* Column 1 — Brand */}
          <div className="col-span-4 pr-8">
            <Link
              href="/"
              aria-label="TurboTune Home"
              className="inline-flex items-center"
            >
              <Image
                src={companyInfo.logos.wordmark}
                alt={companyInfo.brandName}
                width={772}
                height={433}
                quality={100}
                className="h-auto w-[200px] object-contain xl:w-[150px]"
              />
            </Link>

            <p className="mt-4 text-sm font-semibold text-white">
              {companyInfo.legalName}
            </p>
            <p className="mt-1.5 text-sm text-[#B0B0B0]">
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
                    className="rounded-full border border-[#292929] bg-[#161616] px-3 py-1 text-xs font-medium text-[#B0B0B0] transition-colors hover:border-[#B6FF00] hover:text-[#B6FF00]"
                  >
                    {social.label}
                  </a>
                ))}
              </div>
            )}
          </div>

          {/* Column 2 — Quick Links */}
          <div className="col-span-2 px-8">
            <h3 className="text-sm font-semibold tracking-tight text-white">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5">
              {navigationLinks.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.href}
                    className="text-sm text-[#B0B0B0] transition-colors hover:text-[#B6FF00]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3 — Our Services */}
          <div className="col-span-3 px-8">
            <h3 className="text-sm font-semibold tracking-tight text-white">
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
                      className="text-sm text-[#B0B0B0] transition-colors hover:text-[#B6FF00]"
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
            <h3 className="text-sm font-semibold tracking-tight text-white">
              Contact Information
            </h3>

            <ul className="mt-4 space-y-3 text-sm text-[#B0B0B0]">
              <li>
                {phoneHref && contact.phone ? (
                  <a
                    href={phoneHref}
                    className="inline-flex items-center gap-2.5 transition-colors hover:text-[#B6FF00]"
                  >
                    <Phone className="h-4 w-4 shrink-0 text-[#B6FF00]" />
                    <span>{contact.phone}</span>
                  </a>
                ) : (
                  <span className="inline-flex items-center gap-2.5">
                    <Phone className="h-4 w-4 shrink-0 text-[#B6FF00]" />
                    <span>To be provided</span>
                  </span>
                )}
              </li>

              {secondaryPhoneHref && contact.secondaryPhone && (
                <li>
                  <a
                    href={secondaryPhoneHref}
                    className="inline-flex items-center gap-2.5 transition-colors hover:text-[#B6FF00]"
                  >
                    <Phone className="h-4 w-4 shrink-0 text-[#B6FF00]" />
                    <span>{contact.secondaryPhone}</span>
                  </a>
                </li>
              )}

              {whatsappHref && contact.whatsapp && (
                <li>
                  <a
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2.5 transition-colors hover:text-[#B6FF00]"
                  >
                    <MessageCircle className="h-4 w-4 shrink-0 text-[#B6FF00]" />
                    <span>WhatsApp: {contact.whatsapp}</span>
                  </a>
                </li>
              )}

              {emailHref && contact.email && (
                <li>
                  <a
                    href={emailHref}
                    className="inline-flex items-center gap-2.5 transition-colors hover:text-[#B6FF00]"
                  >
                    <Mail className="h-4 w-4 shrink-0 text-[#B6FF00]" />
                    <span>{contact.email}</span>
                  </a>
                </li>
              )}

              <li className="inline-flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#B6FF00]" />
                <span>{contact.address ?? "To be provided"}</span>
              </li>

              <li className="flex items-start gap-2.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#B6FF00]" />
                <span className="whitespace-pre-line leading-relaxed">
                  {contact.workingHours ?? "To be provided"}
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-12 border-t border-[#292929] pt-6 text-xs text-[#B0B0B0]">
          <p>
            &copy; {currentYear} {companyInfo.legalName}. All Rights Reserved.
          </p>
        </div>
      </Container>
    </footer>
  );
}
