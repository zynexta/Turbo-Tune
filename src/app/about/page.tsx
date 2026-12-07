import type { Metadata } from "next";
import { AboutDetailView } from "@/components/sections/AboutDetailView";
import { aboutContent, companyInfo } from "@/data/company";

export const metadata: Metadata = {
  title: `About Us | ${companyInfo.legalName}`,
  description: aboutContent.paragraphs[0],
};

export default function AboutPage() {
  return <AboutDetailView />;
}
