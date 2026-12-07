import Image from "next/image";
import {
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { ContactItem } from "@/components/ui/ContactItem";
import { Container } from "@/components/ui/Container";
import { MotorsportStripes } from "@/components/ui/MotorsportStripes";
import { Reveal } from "@/components/ui/Reveal";
import { companyInfo, contactSectionContent } from "@/data/company";
import { getEmailHref, getPhoneHref, getWhatsAppHref } from "@/lib/contact";

export function Contact() {
  const { contact } = companyInfo;
  const phoneHref = getPhoneHref(contact.phone);
  const secondaryPhoneHref = getPhoneHref(contact.secondaryPhone ?? null);
  const whatsappHref = getWhatsAppHref(
    contact.whatsapp,
    "Hello TurboTune, I would like to enquire about automotive service or spare parts."
  );
  const emailHref = getEmailHref(contact.email);

  return (
    <section
      id="contact"
      className="relative overflow-hidden  bg-[#101010] py-14 text-white sm:py-20 lg:py-24"
    >
      {/* Cinematic Dark Automotive Background */}
      <div className="absolute inset-0">
        <Image
          src={contactSectionContent.image}
          alt={contactSectionContent.imageAlt}
          fill
          quality={100}
          sizes="100vw"
          className="object-cover object-right opacity-85"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#080808] via-[#080808]/80 to-[#080808]/40"
        />
      </div>

      <Container className="relative z-10">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column (45%): Headline & CTAs */}
          <Reveal className="lg:col-span-5">
            <div className="mb-3 inline-flex items-center gap-2.5 text-xs font-semibold tracking-[0.14em] text-white/90 uppercase">
              <MotorsportStripes size="sm" />
              <span>{contactSectionContent.eyebrow}</span>
            </div>

            <h2 className="font-extrabold italic tracking-[-0.03em] text-white leading-[1.06] text-[clamp(1.9rem,3.4vw,3rem)]">
              {contactSectionContent.headingLine1}
              <br />
              Back to{" "}
              <span className="text-[#B6FF00]">
                {contactSectionContent.headingLine2.replace("Back to ", "")}
              </span>
            </h2>

            <p className="mt-4 max-w-md text-sm leading-relaxed text-[#B0B0B0] sm:text-base">
              {contactSectionContent.description}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              <Button
                href={phoneHref ?? "#contact-details"}
                variant="primary"
                size="lg"
              >
                <Phone className="h-4 w-4" />
                <span>Call Us</span>
              </Button>

              <Button
                href={whatsappHref ?? "#contact-details"}
                target={whatsappHref ? "_blank" : undefined}
                rel={whatsappHref ? "noopener noreferrer" : undefined}
                variant="outline-light"
                size="lg"
              >
                <MessageCircle className="h-4 w-4 text-[#B6FF00]" />
                <span>Book Appoinment</span>
              </Button>
            </div>
          </Reveal>

          {/* Right Column (55%): Dark Translucent Contact Information Panel */}
          <Reveal delay={0.1} className="lg:col-span-7">
            <div
              id="contact-details"
              className="rounded-[22px] border border-[#292929] bg-[#161616]/75 p-6 sm:p-8"
            >
              <p className="text-xs font-semibold tracking-[0.14em] text-[#B6FF00] uppercase">
                {contactSectionContent.panelHeading}
              </p>
              <p className="mt-2 text-lg font-bold tracking-tight text-white sm:text-xl">
                {companyInfo.legalName}
              </p>

              <div className="mt-5 border-t border-[#292929] pt-6">
                <dl className="grid grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-0 sm:divide-x sm:divide-[#292929]">
                  {/* Left Info Column: Phone, Email, Address */}
                  <div className="space-y-5 sm:pr-6">
                    <ContactItem
                      icon={<Phone className="h-4 w-4" />}
                      label="Phone (Main)"
                      value={contact.phone ?? "To be provided"}
                      
                    />

                    {contact.secondaryPhone && (
                      <ContactItem
                        icon={<Phone className="h-4 w-4" />}
                        label="Alternative Phone"
                        value={contact.secondaryPhone}
                       
                      />
                    )}

                    {contact.email && (
                      <ContactItem
                        icon={<Mail className="h-4 w-4" />}
                        label="Email"
                        value={contact.email}
                        
                      />
                    )}

                    <div className="space-y-1.5">
                      <ContactItem
                        icon={<MapPin className="h-4 w-4" />}
                        label="Address"
                        value={contact.address ?? "To be provided"}
                      />
                      {contact.googleMapsUrl && (
                        <a
                          href={contact.googleMapsUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="ml-11 inline-flex items-center gap-1.5 text-xs font-medium text-[#B6FF00] hover:underline"
                        >
                          <span>Open in Google Maps</span>
                          <ExternalLink className="h-3.5 w-3.5" />
                        </a>
                      )}
                    </div>
                  </div>

                  {/* Right Info Column: WhatsApp, Working Hours */}
                  <div className="space-y-5 sm:pl-6">
                    <ContactItem
                      icon={<MessageCircle className="h-4 w-4" />}
                      label="WhatsApp"
                      value={contact.whatsapp ?? "To be provided"}
                      external={Boolean(whatsappHref)}
                    />

                    <ContactItem
                      icon={<Clock className="h-4 w-4" />}
                      label="Working Hours"
                      value={contact.workingHours ?? "To be provided"}
                    />
                  </div>
                </dl>
              </div>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
