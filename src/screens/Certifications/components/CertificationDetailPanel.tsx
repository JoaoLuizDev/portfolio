import { Calendar, ExternalLink, Award, BookOpen } from "lucide-react";
import { CertificationItem } from "../data/certificationsData";
import { useI18n } from "../../../i18n/I18nProvider";

type CertificationDetailPanelProps = {
  cert: CertificationItem;
  showCredentialLink?: boolean;
};

export const CertificationDetailPanel = ({
  cert,
  showCredentialLink = true,
}: CertificationDetailPanelProps): JSX.Element => {
  const { t } = useI18n();
  return (
    <div className="w-full bg-[#111118] border border-white/10 rounded-2xl p-6 md:p-8 animate-[fadeIn_.25s_ease] flex flex-col md:flex-row gap-6 items-start">
      <div className="w-24 h-24 shrink-0 rounded-xl bg-[#1a1a2e] overflow-hidden border border-white/10 p-2">
        <img
          src={cert.image}
          alt={cert.name}
          className="w-full h-full object-contain"
        />
      </div>

      <div className="flex-1 min-w-0">
        <h3 className="text-white text-xl font-bold mb-2">{cert.name}</h3>

        <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-5 mb-4">
          <span className="flex items-center gap-2 text-gray-300 text-base">
            <Calendar className="w-4 h-4" />
            {cert.date}
          </span>

          {showCredentialLink && (
            <a
              href={cert.link}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-[#00ffee] text-base font-medium hover:underline"
            >
              <ExternalLink className="w-4 h-4" />
              {t("certificationDetail.credential")}
            </a>
          )}

          {cert.studyLink && (
            <a
              href={cert.studyLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-[#00ffee] text-base font-medium hover:underline"
            >
              <BookOpen className="w-4 h-4" />
              {t("certificationDetail.studyMaterial")}
            </a>
          )}
        </div>

        <div className="flex items-start gap-2">
          <Award className="w-4 h-4 text-[#00ffee] mt-1 shrink-0" />

          <div className="flex flex-wrap gap-2">
            {cert.skills.map((skill) => (
              <span
                key={skill}
                className="px-3 py-1.5 text-sm rounded-full bg-[#00ffee] text-black font-bold"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
