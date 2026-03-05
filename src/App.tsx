import { Navbar } from "./components/Navbar";
import { HeroSection } from "./components/HeroSection";
import { WhySection } from "./components/WhySection";
import { HowItWorksSection } from "./components/HowItWorksSection";
import { CLISection } from "./components/CLISection";
import { AdaptersSection } from "./components/AdaptersSection";
import { BranchStrategiesSection } from "./components/BranchStrategiesSection";
import { QuickStartSection } from "./components/QuickStartSection";
import { EcosystemSection } from "./components/EcosystemSection";
import { DiscordBanner } from "./components/DiscordBanner";
import { Footer } from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen bg-background overflow-x-hidden">
      <Navbar />
      <HeroSection />
      <WhySection />
      <HowItWorksSection />
      <CLISection />
      <AdaptersSection />
      <BranchStrategiesSection />
      <QuickStartSection />
      <EcosystemSection />
      <DiscordBanner />
      <Footer />
    </div>
  );
}
