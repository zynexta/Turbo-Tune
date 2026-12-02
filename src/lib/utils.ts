import type { ContactDetails } from "@/types";

export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(" ");
}

/**
 * Formats a phone number into a tel: URI when valid, otherwise returns null.
 */
export function getPhoneHref(phone: string | null): string | null {
  if (!phone) return null;
  const cleaned = phone.replace(/[^\d+]/g, "");
  return cleaned.length >= 6 ? `tel:${cleaned}` : null;
}

/**
 * Formats a WhatsApp number into a wa.me URL with an optional pre-filled message.
 */
export function getWhatsAppHref(
  whatsapp: string | null,
  message?: string
): string | null {
  if (!whatsapp) return null;
  const digits = whatsapp.replace(/\D/g, "");
  if (digits.length < 6) return null;
  const base = `https://wa.me/${digits}`;
  if (!message) return base;
  return `${base}?text=${encodeURIComponent(message)}`;
}

/**
 * Formats an email address into a mailto: URI when valid.
 */
export function getEmailHref(
  email: string | null,
  subject?: string
): string | null {
  if (!email || !email.includes("@")) return null;
  if (!subject) return `mailto:${email}`;
  return `mailto:${email}?subject=${encodeURIComponent(subject)}`;
}

export function hasAnyContactChannel(contact: ContactDetails): boolean {
  return Boolean(
    contact.phone ||
      contact.whatsapp ||
      contact.email ||
      contact.address ||
      contact.workingHours ||
      contact.googleMapsUrl
  );
}
