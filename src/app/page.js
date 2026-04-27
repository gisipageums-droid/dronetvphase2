import Hero from "../components/Hero";
import HowItWorks from "../components/HowItWorks";
import UseCases from "../components/UseCases";
import Marketplace from "../components/Marketplace";
import MediaAndStats from "../components/MediaAndStats";
import Community from "../components/Community";
import Footer from "../components/Footer";
import { HorizontalAd, AdCarousel } from "../components/AdSpaces";

export default function Home() {
  return (
    <>
      <Hero />
      <div className="max-w-7xl mx-auto px-8">
        <AdCarousel />
      </div>
      <HowItWorks />
      <div className="max-w-7xl mx-auto px-8">
        <HorizontalAd index={0} />
      </div>
      <UseCases />
      <Marketplace />
      <div className="max-w-7xl mx-auto px-8">
        <HorizontalAd index={1} />
      </div>
      <MediaAndStats />
      <Community />
      <Footer />
    </>
  );
}
