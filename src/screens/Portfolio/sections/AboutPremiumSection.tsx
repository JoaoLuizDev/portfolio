import { Boxes, GraduationCap } from "lucide-react";
import { useI18n } from "../../../i18n/I18nProvider";

export const AboutPremiumSection = (): JSX.Element => {
  const { t } = useI18n();
  const tags = t("aboutPremium.tags").split("|");
  const knowledgeLines = t("aboutPremium.knowledge").split("\n");

  return (
    <section className="relative w-full py-16 lg:py-20 bg-[#06080e]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_0.95fr] gap-10 lg:gap-12 items-start">
          <article>
            <div className="flex items-center gap-4 mb-6">
              <span className="text-[#00e9c5] text-xs tracking-[0.22em] font-semibold uppercase">
                {t("aboutPremium.eyebrow")}
              </span>
              <span className="h-px w-14 bg-[#00e9c5]/35" aria-hidden="true" />
            </div>

            <h2 className="text-[#f2f5fb] font-extrabold text-2xl leading-[1.2] tracking-[-0.02em] mb-6">
              {t("aboutPremium.titleLine1")}
              <br />
              <span className="text-[#00e9c5]">{t("aboutPremium.titleHighlight")}</span>
              {t("aboutPremium.titleLine2")}
            </h2>

            <p className="text-[#8f98ae] text-lg leading-[1.75] max-w-[680px] mb-8">
              {t("aboutPremium.description")}
            </p>

            <div className="flex flex-wrap gap-2.5 max-w-[760px]">
              {tags.map((tag) => (
                <span
                  key={tag}
                  className="inline-flex items-center h-9 px-4 border border-[#00cdb0]/35 bg-transparent text-[#89a3ab] text-xs uppercase tracking-[0.12em]"
                >
                  {tag}
                </span>
              ))}
            </div>
          </article>

          <aside className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <section className="rounded-[14px] border border-white/10 bg-[#090c14] p-6 min-h-[168px] flex flex-col">
                <GraduationCap className="w-5 h-5 text-[#8d7dff] mb-7" />

                <p className="text-white font-extrabold text-5xl leading-none tracking-[-0.03em]">
                  9<span className="text-[#00e9c5]">+</span>
                </p>

                <p className="mt-3 text-[#6f7890] text-sm uppercase tracking-[0.12em]">
                  {t("aboutPremium.certifications")}
                </p>
              </section>

              <section className="rounded-[14px] border border-white/10 bg-[#090c14] p-6 min-h-[168px] flex flex-col">
                <Boxes className="w-5 h-5 text-[#c79b77] mb-7" />

                <p className="text-white font-extrabold text-5xl leading-none tracking-[-0.03em]">
                  23<span className="text-[#00e9c5]">+</span>
                </p>

                <p className="mt-3 text-[#6f7890] text-sm uppercase tracking-[0.12em]">
                  {t("aboutPremium.courses")}
                </p>
              </section>
            </div>

            <section className="rounded-[14px] border border-white/10 bg-[#090c14] p-5">
              <div className="flex items-center">
                <div className="h-full rounded-[8px] border border-[#00e9c5]/35 bg-[#052621] px-4 py-3 flex items-center gap-2.5">
                  <span
                    className="w-2.5 h-2.5 rounded-full bg-[#00e9c5]"
                    aria-hidden="true"
                  />
                  <p className="text-[#00e9c5] font-semibold text-xl leading-[1.35]">
                    {knowledgeLines.map((line, index) => (
                      <span key={line}>
                        {line}
                        {index < knowledgeLines.length - 1 ? <br /> : null}
                      </span>
                    ))}
                  </p>
                </div>
              </div>
            </section>
          </aside>
        </div>
      </div>
    </section>
  );
};
