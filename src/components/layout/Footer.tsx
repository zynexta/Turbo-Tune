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
      <Container className="py-12 sm:py-16">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12 lg:gap-0 lg:divide-x lg:divide-[#E5E7EB]">
          {/* Column 1 — Brand */}
          <div className="lg:col-span-4 lg:pr-8">
            <a
              href="#home"
              aria-label="TurboTune Home"
              className="inline-flex items-center gap-2.5"
            >
              <MotorsportStripes size="sm" />
              <Image
                src="/logos/turbotune-wordmark-dark.png"
                alt={companyInfo.brandName}
                width={172}
                height={39}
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
          <div className="lg:col-span-2 lg:px-8">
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
          <div className="lg:col-span-3 lg:px-8">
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
          <div className="lg:col-span-3 lg:pl-8">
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
