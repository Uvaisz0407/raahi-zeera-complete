import HeroSection from "@/components/home/HeroSection";
import ProductExperience from "@/components/home/ProductExperience";
import FlavorProfile from "@/components/home/FlavorProfile";
import BrandStory from "@/components/home/BrandStory";
import WhyRaahiZeera from "@/components/home/WhyRaahiZeera";
import ProductShowcase from "@/components/home/ProductShowcase";
import DistributorProgram from "@/components/home/DistributorProgram";
import RetailerProgram from "@/components/home/RetailerProgram";
import GallerySection from "@/components/home/GallerySection";
import Testimonials from "@/components/home/Testimonials";
import ContactSection from "@/components/home/ContactSection";
import NewsletterSection from "@/components/home/NewsletterSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ProductExperience />
      <FlavorProfile />
      <BrandStory />
      <WhyRaahiZeera />
      <ProductShowcase />
      <DistributorProgram />
      <RetailerProgram />
      <GallerySection />
      <Testimonials />
      <ContactSection />
      <NewsletterSection />
    </>
  );
}
