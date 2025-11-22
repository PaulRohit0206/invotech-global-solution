import Hero from "@/components/Hero";
import Stats from "@/components/Stats";
import ServicesPreview from "@/components/ServicesPreview";
import ProductsPreview from "@/components/ProductsPreview";
import Testimonials from "@/components/Testimonials";
import ContactCTA from "@/components/ContactCTA";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Stats />
      <ServicesPreview />
      <ProductsPreview />
      <Testimonials />
      <ContactCTA />
    </>
  );
}
