import Navbar from "./ui/Navbar";
import HeroSection from "./section/HeroSection";
import ProfileSection from "./section/ProfileSection";
import CapabilitiesSection from "./section/CapabilitiesSection";
import ServicesSection from "./section/ServicesSection";
import PortfolioSection from "./section/PortfolioSection";
import ContactSection from "./section/ContactSection";

export default function App() {
  return (
    <div className="page-wrapper">
      <Navbar />
      <main>
        <HeroSection />
        <ProfileSection />
        <CapabilitiesSection />
        <ServicesSection />
        <PortfolioSection />
        <ContactSection />
      </main>
    </div>
  );
}
