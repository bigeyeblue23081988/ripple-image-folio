import { SiteNav } from "@/components/SiteNav";
import { TickerBand } from "@/components/TickerBand";
import { IntroSection } from "@/components/sections/IntroSection";
import { HeroSection } from "@/components/sections/HeroSection";
import { ShowreelSection } from "@/components/sections/ShowreelSection";
import { WorkSection } from "@/components/sections/WorkSection";

import { AboutSection } from "@/components/sections/AboutSection";
import { ProofSection } from "@/components/sections/ProofSection";
import { LocationSection } from "@/components/sections/LocationSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { useReveal } from "@/hooks/use-reveal";
import { useLang } from "@/i18n/LanguageProvider";

const currentYear = new Date().getFullYear();

const Index = () => {
  const { t, lang } = useLang();
  useReveal(lang);

  return (
    <div id="top" key={lang} className="min-h-screen">
      <SiteNav />

      <main>
        <HeroSection />
        <IntroSection />
        <TickerBand className="mb-28 md:mb-44" />
        <ShowreelSection />
        <WorkSection />
        <LocationSection />
        <ServicesSection />
        <ProofSection />
        <AboutSection />
        <ContactSection />
      </main>


      <footer className="container-wide pb-12">
        <div className="flex flex-col sm:flex-row justify-between gap-3 border-t border-separator pt-6 text-xs text-foreground/60">
          <p>Bigeye Blue BV, Lozevisserstraat 72, 9000 {t.footer.city}</p>
          <p>BE 0797.043.951, RPR Gent</p>
          <p>© {currentYear} Bigeye Blue</p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
