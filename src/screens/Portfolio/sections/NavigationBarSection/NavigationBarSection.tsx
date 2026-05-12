import { Button } from "../../../../components/ui/button";
import { useLocation, Link, NavLink } from "react-router-dom";
import { useI18n } from "../../../../i18n/I18nProvider";

const navigationItems = [
  { labelKey: "nav.home", href: "/" },
  { labelKey: "nav.about", href: "/sobre-mim" },
  { labelKey: "nav.certifications", href: "/certificacoes" },
  { labelKey: "nav.courses", href: "/cursos" },
  { labelKey: "nav.projects", href: "/projetos" },
  { labelKey: "nav.skills", href: "/habilidades" },
];

export const NavigationBarSection = (): JSX.Element => {
  const location = useLocation();
  const { t, toggleLocale, locale } = useI18n();

  const handleContactClick = (): void => {
    const contactSection = document.getElementById("contact-section");
    if (!contactSection) return;
    contactSection.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <nav className="relative w-full border-b border-white/10 bg-gradient-to-r from-[#111c24] to-[#15222b]">
      <div className="hidden md:flex max-w-7xl mx-auto px-3 sm:px-4 lg:px-8 h-16 items-center gap-2 sm:gap-4">
        <Link to="/">
          <img
            className="w-20 sm:w-24 h-10 object-contain cursor-pointer shrink-0"
            alt="Banner removebg"
            src="/banner-1-removebg-preview-1.png"
          />
        </Link>

        <div className="flex-1 min-w-0 flex items-center justify-center overflow-x-hidden">
          <div className="flex items-center gap-1 sm:gap-2">
            {navigationItems.map((item, index) => {
              const label = t(item.labelKey);
              return (
                <div key={item.labelKey} className="flex items-center gap-1 sm:gap-2">
                  <NavLink
                    to={item.href}
                    aria-current={location.pathname === item.href ? "page" : undefined}
                    className={({ isActive }) =>
                      `[font-family:'Inter',Helvetica] font-bold tracking-[0] text-base ${
                        item.labelKey === "nav.about"
                          ? "max-[420px]:whitespace-normal max-[420px]:w-[58px] max-[420px]:leading-4 max-[420px]:text-center"
                          : "whitespace-nowrap"
                      } ${
                        isActive
                          ? "text-[#00ffee] underline"
                          : "text-[#d9d9d9] hover:text-[#00ffee] transition-colors"
                      }`
                    }
                  >
                    {label}
                  </NavLink>

                  {index < navigationItems.length - 1 && (
                    <span className="text-white/30" aria-hidden="true">|</span>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <button
            type="button"
            onClick={toggleLocale}
            aria-label={t("nav.languageToggle")}
            title={t("nav.languageToggle")}
            className="inline-flex items-center rounded-full border border-white/20 px-2 py-1 hover:border-[#00ffee]"
          >
            <span className={`px-1.5 text-[10px] font-bold ${locale === "pt" ? "text-[#00ffee]" : "text-white/75"}`}>PT</span>
            <span className="text-white/35 text-[10px]">|</span>
            <span className={`px-1.5 text-[10px] font-bold ${locale === "en" ? "text-[#00ffee]" : "text-white/75"}`}>EN</span>
          </button>

          <Button type="button" onClick={handleContactClick} className="inline-flex h-9 sm:h-10 px-3 sm:px-4 bg-white text-black rounded-[22px] [font-family:'Inter',Helvetica] font-bold text-xs sm:text-sm hover:bg-white/90 shrink-0">
            {t("nav.contact")}
          </Button>
        </div>
      </div>

      <div className="md:hidden max-w-7xl mx-auto px-3 py-2 space-y-2">
        <div className="h-11 flex items-center justify-between gap-3">
          <Link to="/">
            <img
              className="w-20 h-10 object-contain cursor-pointer shrink-0"
              alt="Banner removebg"
              src="/banner-1-removebg-preview-1.png"
            />
          </Link>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={toggleLocale}
              aria-label={t("nav.languageToggle")}
              title={t("nav.languageToggle")}
              className="inline-flex items-center rounded-full border border-white/20 px-2 py-1 hover:border-[#00ffee]"
            >
              <span className={`px-1.5 text-[10px] font-bold ${locale === "pt" ? "text-[#00ffee]" : "text-white/75"}`}>PT</span>
              <span className="text-white/35 text-[10px]">|</span>
              <span className={`px-1.5 text-[10px] font-bold ${locale === "en" ? "text-[#00ffee]" : "text-white/75"}`}>EN</span>
            </button>

            <Button type="button" onClick={handleContactClick} className="inline-flex h-9 px-4 bg-white text-black rounded-[22px] [font-family:'Inter',Helvetica] font-bold text-sm hover:bg-white/90 shrink-0">
              {t("nav.contact")}
            </Button>
          </div>
        </div>

        <div className="flex items-center justify-center">
          <div className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1">
            {navigationItems.map((item, index) => {
              const label = t(item.labelKey);
              return (
                <div key={item.labelKey} className="flex items-center gap-2">
                  <NavLink
                    to={item.href}
                    aria-current={location.pathname === item.href ? "page" : undefined}
                    className={({ isActive }) =>
                      `[font-family:'Inter',Helvetica] font-bold tracking-[0] text-base ${
                        item.labelKey === "nav.about"
                          ? "whitespace-normal w-[58px] leading-4 text-center"
                          : "whitespace-nowrap"
                      } ${
                        isActive
                          ? "text-[#00ffee] underline"
                          : "text-[#d9d9d9] hover:text-[#00ffee] transition-colors"
                      }`
                    }
                  >
                    {label}
                  </NavLink>

                  {index < navigationItems.length - 1 && (
                    <span className="text-white/30" aria-hidden="true">|</span>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </nav>
  );
};
