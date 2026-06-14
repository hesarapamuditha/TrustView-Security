import Hero from "@/components/home/Hero";
import TrustIndicators from "@/components/home/TrustIndicators";
import Services from "@/components/home/Services";
import ProductPreview from "@/components/home/ProductPreview";
import WhyChooseUs from "@/components/home/WhyChooseUs";
import Process from "@/components/home/Process";
import Testimonials from "@/components/home/Testimonials";
import FAQ from "@/components/home/FAQ";
import CTA from "@/components/home/CTA";

export default function Home() {
  return (
    <div className="flex flex-col w-full">
      <Hero />
      <TrustIndicators />
      <Services />
      <ProductPreview />
      <WhyChooseUs />
      <Process />
      <Testimonials />
      <FAQ />
      <CTA />
    </div>
  );
}

