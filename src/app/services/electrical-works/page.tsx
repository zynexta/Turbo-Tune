import type { Metadata } from "next";
import { ServiceDetailView } from "@/components/sections/ServiceDetailView";
import { companyInfo } from "@/data/company";
import { electricalWorksShowcase } from "@/data/services";

export const metadata: Metadata = {
  title: `Electrical Works | ${companyInfo.legalName}`,
  description: electricalWorksShowcase.description,
};

export default function ElectricalWorksPage() {
  return <ServiceDetailView service={electricalWorksShowcase} />;
}
