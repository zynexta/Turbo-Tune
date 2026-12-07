import type { Metadata } from "next";
import { Barlow, Plus_Jakarta_Sans } from "next/font/google";
import { FloatingWhatsApp } from "@/components/ui/FloatingWhatsApp";
import { companyInfo } from "@/data/company";
import "./globals.css";

const barlow = Barlow({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  style: ["normal", "italic"],
  variable: "--font-barlow",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

const title = "TurboTune | Auto Service and Spare Parts LLC";
const description =
  "TurboTune provides automotive services including mechanical works, electrical works, AC repairs, oil changes and spare parts enquiries.";

export const metadata: Metadata = {
  title,
  description,
  ...(companyInfo.siteUrl
    ? {
        metadataBase: new URL(companyInfo.siteUrl),
        alternates: { canonical: "/" },
      }
    : {}),
  openGraph: {
    title,
    description,
    type: "website",
    siteName: companyInfo.legalName,
    images: [
      {
        url: "/logos/turbotune-og.webp",
        width: 1200,
        height: 630,
        alt: companyInfo.legalName,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/logos/turbotune-og.webp"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "AutoRepair",
    name: companyInfo.legalName,
    description,
    ...(companyInfo.siteUrl ? { url: companyInfo.siteUrl } : {}),
    ...(companyInfo.contact.phone
      ? { telephone: companyInfo.contact.phone }
      : {}),
    ...(companyInfo.contact.email ? { email: companyInfo.contact.email } : {}),
    ...(companyInfo.contact.address
      ? { address: companyInfo.contact.address }
      : {}),
  };

  return (
    <html
      lang="en"
      className={`${barlow.variable} ${plusJakarta.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-[#080808] text-white">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        {children}
        <FloatingWhatsApp />
      </body>
    </html>
  );
}
