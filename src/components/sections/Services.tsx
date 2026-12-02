import { ServiceShowcase } from "@/components/sections/ServiceShowcase";
import {
  acWorksShowcase,
  electricalWorksShowcase,
  mechanicalWorksShowcase,
  oilChangeShowcase,
} from "@/data/services";

export function Services() {
  return (
    <div id="services" className="bg-[#F4F5F6]">
      <ServiceShowcase
        id="mechanical-works"
        eyebrow={mechanicalWorksShowcase.eyebrow}
        titlePrimary={mechanicalWorksShowcase.titlePrimary}
        titleAccent={mechanicalWorksShowcase.titleAccent}
        description={mechanicalWorksShowcase.description}
        image={mechanicalWorksShowcase.image}
        imageAlt={mechanicalWorksShowcase.imageAlt}
        highlights={mechanicalWorksShowcase.highlights}
        ctaText={mechanicalWorksShowcase.ctaText}
        href={mechanicalWorksShowcase.href}
        imagePosition={mechanicalWorksShowcase.imagePosition}
        background="grey"
      />

      <ServiceShowcase
        id="electrical-works"
        titlePrimary={electricalWorksShowcase.titlePrimary}
        titleAccent={electricalWorksShowcase.titleAccent}
        description={electricalWorksShowcase.description}
        image={electricalWorksShowcase.image}
        imageAlt={electricalWorksShowcase.imageAlt}
        highlights={electricalWorksShowcase.highlights}
        ctaText={electricalWorksShowcase.ctaText}
        href={electricalWorksShowcase.href}
        imagePosition={electricalWorksShowcase.imagePosition}
        background="white"
        className="border-t border-[#E5E7EB]"
      />

      <ServiceShowcase
        id="ac-works"
        titlePrimary={acWorksShowcase.titlePrimary}
        titleAccent={acWorksShowcase.titleAccent}
        description={acWorksShowcase.description}
        image={acWorksShowcase.image}
        imageAlt={acWorksShowcase.imageAlt}
        highlights={acWorksShowcase.highlights}
        ctaText={acWorksShowcase.ctaText}
        href={acWorksShowcase.href}
        imagePosition={acWorksShowcase.imagePosition}
        background="grey"
        className="border-t border-[#E5E7EB]"
      />

      <ServiceShowcase
        id="oil-change"
        titlePrimary={oilChangeShowcase.titlePrimary}
        titleAccent={oilChangeShowcase.titleAccent}
        description={oilChangeShowcase.description}
        image={oilChangeShowcase.image}
        imageAlt={oilChangeShowcase.imageAlt}
        highlights={oilChangeShowcase.highlights}
        ctaText={oilChangeShowcase.ctaText}
        href={oilChangeShowcase.href}
        imagePosition={oilChangeShowcase.imagePosition}
        background="white"
        className="border-t border-[#E5E7EB]"
      />
    </div>
  );
}
