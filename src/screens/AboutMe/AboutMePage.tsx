import { NavigationBarSection } from "../Portfolio/sections/NavigationBarSection";
import { FooterSection } from "../Portfolio/sections/FooterSection/FooterSection";
import { Button } from "../../components/ui/button";
import { AboutTimeline } from "./components/AboutTimeline";
import { useI18n } from "../../i18n/I18nProvider";

export const AboutMePage = (): JSX.Element => {
  const { t } = useI18n();

  return (
    <div className="bg-black overflow-hidden w-full relative">
      <NavigationBarSection />

      <section className="relative w-full py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_288px] gap-10 lg:gap-16 items-start mb-16 lg:mb-24">
            <div>
              <h1 className="text-white text-4xl font-bold mb-8 lg:mb-10 tracking-tight">
                {t("aboutPage.title")}
              </h1>

              <div className="space-y-8 leading-relaxed">
                <div>
                  <h3 className="text-white text-xl font-bold mb-2">
                    {t("aboutPage.who")}
                  </h3>
                  <p className="text-base text-gray-300">{t("aboutPage.intro")}</p>
                </div>

                <div>
                  <p className="text-base text-gray-300">{t("aboutPage.p2")}</p>
                </div>

                <div>
                  <p className="text-base text-gray-300">{t("aboutPage.p3")}</p>
                </div>

                <div>
                  <h3 className="text-white text-xl font-bold mb-2">
                    {t("aboutPage.expTitle")}
                  </h3>
                  <p className="text-base text-gray-300">{t("aboutPage.expText")}</p>
                </div>

                <div>
                  <p className="text-base text-gray-300">{t("aboutPage.goal")}</p>
                </div>
              </div>
            </div>

            <div className="w-full max-w-72 mx-auto lg:mx-0 h-96 rounded-2xl border border-white/10 bg-[#111118] overflow-hidden flex-shrink-0">
              <img
                src="/foto.jpg"
                alt={t("aboutPage.myPhotoAlt")}
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="mb-16 lg:mb-20">
            <h2 className="text-white text-2xl font-bold text-center mb-10 lg:mb-16 tracking-tight">
              {t("aboutPage.timelineTitle")}
            </h2>

            <AboutTimeline />
          </div>

          <div className="flex justify-center mb-16 lg:mb-20">
            <Button className="h-12 lg:h-14 px-8 lg:px-12 bg-[#00ffee] text-black rounded-full font-bold text-sm lg:text-base hover:bg-[#00ffee]/90 flex items-center gap-2 shadow-[0_0_20px_rgba(0,255,238,0.25)] hover:shadow-[0_0_28px_rgba(0,255,238,0.4)] transition-all">
              <svg
                width="20"
                height="20"
                viewBox="0 0 20 20"
                fill="none"
                className="text-black"
              >
                <path d="M10 13L5 8H8V3H12V8H15L10 13Z" fill="currentColor" />
                <path d="M3 15H17V17H3V15Z" fill="currentColor" />
              </svg>
              {t("aboutPage.downloadCv")}
            </Button>
          </div>
        </div>
      </section>

      <FooterSection />
    </div>
  );
};
