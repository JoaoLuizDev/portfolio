import { AboutMeSection } from "./sections/AboutMeSection";
import { CertificationsSection } from "./sections/CertificationsSection";
import { FooterSection } from "./sections/FooterSection/FooterSection";
import { NavigationBarSection } from "./sections/NavigationBarSection";
import { SkillsIconsSection } from "./sections/SkillsIconsSection";
import { TechStackMarqueeSection } from "./sections/TechStackMarqueeSection";
import { AboutPremiumSection } from "./sections/AboutPremiumSection";
import { EducationExperienceCardsSection } from "./sections/EducationExperienceCardsSection";
import { SelectedProjectsSection } from "./sections/SelectedProjectsSection";

export const Portfolio = (): JSX.Element => {
  return (
    <div className="bg-black overflow-x-hidden w-full relative">
      <NavigationBarSection />

      <section className="relative z-10 w-full">
        <AboutMeSection />

        <TechStackMarqueeSection />

        <AboutPremiumSection />
      </section>

      <EducationExperienceCardsSection />


      <CertificationsSection />

      <SkillsIconsSection />

      <SelectedProjectsSection />

      <FooterSection />
    </div>
  );
};
