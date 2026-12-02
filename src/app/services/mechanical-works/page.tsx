import type { Metadata } from "next";
import { ServiceDetailView } from "@/components/sections/ServiceDetailView";
import { companyInfo } from "@/data/company";
import { mechanicalWorksShowcase } from "@/data/services";

export const metadata: Metadata = {
  title: `Mechanical Works | ${companyInfo.legalName}`,
  description: mechanicalWorksShowcase.description,
};

export default function MechanicalWorksPage() {
  return <ServiceDetailView service={mechanicalWorksShowcase} />;
}
