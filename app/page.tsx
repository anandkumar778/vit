import Hero from "@/app/components/home/Hero";
import HeroContent from "@/app/components/home/HeroContent";
import HeroInformation from "@/app/components/home/HeroInformation";
import BoardManagement from "@/app/components/home/BoardManagement";
import PrincipalMessage from "@/app/components/home/PrincipalMessage";
import Guests from "@/app/components/home/Guests";
import DiscoverFutureBanner from "@/app/components/home/DiscoverFutureBanner";
import PhotoGallerySection from "@/app/components/home/PhotoGallerySection";
import FAQSection from "@/app/components/home/FAQSection";
import AboutSection from "./components/About/AboutSection";

export default function Home() {
  return (
    <>
      <Hero />
      <HeroContent />
      <HeroInformation />
      <AboutSection />
      <BoardManagement />
      <PrincipalMessage />
      <Guests />
      <DiscoverFutureBanner />
      <PhotoGallerySection />
      <FAQSection />
    </>
  );
}