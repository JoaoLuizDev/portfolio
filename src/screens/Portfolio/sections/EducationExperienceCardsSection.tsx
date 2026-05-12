import { useI18n } from "../../../i18n/I18nProvider";

export const EducationExperienceCardsSection = (): JSX.Element => {
  const { t } = useI18n();

  return (
    <section className="w-full bg-black py-20 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-7 lg:gap-8">
          <article className="rounded-[14px] border border-[#00e5cb] bg-[#0c111b] min-h-[340px] p-8 lg:p-9">
            <div className="w-full h-full max-w-[360px] mx-auto flex flex-col items-center text-center">
              <h3 className="text-[#00f0d0] font-bold text-xl tracking-[-0.01em] mb-4">
                {t("educationExperience.educationTitle")}
              </h3>

              <img
                src="/anhembi-morumbi-experience-day--2--removebg-preview-2.png"
                alt={t("educationExperience.educationImageAlt")}
                className="w-56 h-56 lg:w-60 lg:h-60 object-contain mb-4"
                loading="lazy"
              />

              <p className="text-[#f2f6ff] text-lg leading-[1.1] font-semibold mb-2">Anhembi Morumbi</p>
              <div className="space-y-1.5">
                <p className="text-[#9aa7be] text-base leading-snug">{t("educationExperience.educationDegree")}</p>
                <p className="text-[#7f8ca5] text-base leading-snug">{t("educationExperience.educationInstitution")}</p>
                <p className="text-[#7f8ca5] text-base leading-snug">{t("educationExperience.educationPeriod")}</p>
              </div>
            </div>
          </article>

          <article className="rounded-[14px] border border-[#00e5cb] bg-[#0c111b] min-h-[340px] p-8 lg:p-9">
            <div className="w-full h-full max-w-[360px] mx-auto flex flex-col items-center text-center">
              <h3 className="text-[#00f0d0] font-bold text-xl tracking-[-0.01em] mb-4">
                {t("educationExperience.experienceTitle")}
              </h3>

              <img
                src="/Unodata.png"
                alt={t("educationExperience.experienceImageAlt")}
                className="w-56 h-56 lg:w-60 lg:h-60 object-contain mb-4"
                loading="lazy"
              />

              <p className="text-[#f2f6ff] text-lg leading-[1.1] font-semibold mb-2">{t("educationExperience.experienceRole")}</p>
              <div className="space-y-1.5">
                <p className="text-[#9aa7be] text-base leading-snug">{t("educationExperience.experienceCompany")}</p>
                <p className="text-[#7f8ca5] text-base leading-snug">{t("educationExperience.experiencePeriod")}</p>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
};
