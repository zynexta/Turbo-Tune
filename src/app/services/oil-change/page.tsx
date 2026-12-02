import type { Metadata } from "next";
import { ServiceDetailView } from "@/components/sections/ServiceDetailView";
import { companyInfo } from "@/data/company";
import { oilChangeShowcase } from "@/data/services";

export const metadata: Metadata = {
  title: `Oil Change | ${companyInfo.legalName}`,
  description: oilChangeShowcase.description,
};

export default function OilChangePage() {
  return <ServiceDetailView service={oilChangeShowcase} />;
}
