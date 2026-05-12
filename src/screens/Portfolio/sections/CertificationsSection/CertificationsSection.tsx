import { Button } from "../../../../components/ui/button";
import { Link } from "react-router-dom";
import { useI18n } from "../../../../i18n/I18nProvider";

type CertificationItem = {
  id: number;
  name: string;
  logo: string;
};

const certifications: CertificationItem[] = [
  {
    id: 1,
    name: "AWS Cloud Practitioner",
    logo: "/aws-cloud-practitioner.png",
  },
  {
    id: 2,
    name: "FinOps Engineer",
    logo: "/finops-engineer.png",
  },
  {
    id: 3,
    name: "Azure AZ-900",
    logo: "/az900.png",
  },
  {
    id: 4,
    name: "Azure SC-900",
    logo: "/sc900.png",
  },
];

export const CertificationsSection = (): JSX.Element => {
  const { t } = useI18n();

  return (
    <section className="relative w-full bg-[#070b12] py-24 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center gap-12">
          <h2 className="text-[#f3f6fc] text-2xl font-bold tracking-[-0.01em] text-center">
            {t("certificationsSection.title")}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-8 lg:gap-10 w-full">
            {certifications.map((certification) => (
              <article
                key={certification.id}
                className="group rounded-[16px] border border-[#00e5cb]/45 bg-[#0b1019] min-h-[320px] p-8 flex flex-col items-center justify-center text-center transition-all duration-300 ease-out hover:-translate-y-1 hover:border-[#00f5d7]/85 hover:shadow-[0_8px_24px_rgba(0,245,215,0.12)]"
              >
                <div className="h-[122px] flex items-center justify-center mb-8">
                  <img
                    className="max-h-[115px] w-auto object-contain transition-all duration-300 group-hover:brightness-110"
                    src={certification.logo}
                    alt={certification.name}
                  />
                </div>

                <h3 className="text-[#ebf0f9] text-lg font-medium leading-snug max-w-[240px]">
                  {certification.name}
                </h3>
              </article>
            ))}
          </div>

          <Button
            asChild
            className="bg-[#00f0d0] hover:bg-[#00f0d0]/90 text-[#041217] font-semibold text-base rounded-2xl h-12 px-8 shadow-[0_0_18px_rgba(0,240,208,0.25)]"
          >
            <Link to="/certificacoes">{t("certificationsSection.all")}</Link>
          </Button>
        </div>
      </div>
    </section>
  );
};
