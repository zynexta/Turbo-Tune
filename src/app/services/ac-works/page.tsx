import type { Metadata } from "next";
import { ServiceDetailView } from "@/components/sections/ServiceDetailView";
import { companyInfo } from "@/data/company";
import { acWorksShowcase } from "@/data/services";

export const metadata: Metadata = {
  title: `AC Works | ${companyInfo.legalName}`,
  description: acWorksShowcase.description,
};

export default function AcWorksPage() {
  return <ServiceDetailView service={acWorksShowcase} />;
}
