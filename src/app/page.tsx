import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { About } from "@/components/sections/About";
import { Commitment } from "@/components/sections/Commitment";
import { Contact } from "@/components/sections/Contact";
import { Hero } from "@/components/sections/Hero";
import { Services } from "@/components/sections/Services";
import { SpareParts } from "@/components/sections/SpareParts";
import { Testimonials } from "@/components/sections/Testimonials";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <Hero />
        <About />
        <Services />
        {/* <SpareParts /> */}
        <Commitment />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
