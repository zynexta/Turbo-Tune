export interface NavLink {
  id: string;
  label: string;
  href: string;
}

export interface ServiceCategory {
  id: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  enquirySubject: string;
}

export type CommitmentIconName = "technician" | "workmanship" | "customer";

export interface CommitmentItem {
  id: string;
  title: string;
  iconName: CommitmentIconName;
}

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  quote: string;
  avatar?: string;
  rating?: number;
}

export interface SocialLink {
  id: string;
  label: string;
  href: string;
  platform: "instagram" | "facebook" | "youtube" | "linkedin" | "x";
}

export interface ContactDetails {
  phone: string | null;
  secondaryPhone?: string | null;
  whatsapp: string | null;
  email: string | null;
  address: string | null;
  workingHours: string | null;
  googleMapsUrl: string | null;
}

export interface CompanyInfo {
  brandName: string;
  legalName: string;
  tagline: string;
  siteUrl: string | null;
  sparePartsDestination: string | null;
  logos: {
    wordmark: string;
    emblem: string;
  };
  contact: ContactDetails;
  socialLinks: SocialLink[];
}
