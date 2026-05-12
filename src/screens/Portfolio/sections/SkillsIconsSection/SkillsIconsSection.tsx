import { useNavigate } from "react-router-dom";
import { useI18n } from "../../../../i18n/I18nProvider";

const skillsData = [
  {
    icon: "/icons8-aws-240-2.png",
    alt: "AWS",
  },
  {
    icon: "/icons8-google-cloud-240-1.png",
    alt: "Google Cloud",
  },
  {
    icon: "/icons8-azure-240-1.png",
    alt: "Azure",
  },
  {
    icon: "/oracle.png",
    alt: "Oracle",
  },
  {
    icon: "/icons8-git-240-1.png",
    alt: "Git",
  },
  {
    icon: "/icons8-terraformar-240-1.png",
    alt: "Terraform",
  },
  {
    icon: "/icons8-docker-240-1.png",
    alt: "Docker",
  },
  {
    icon: "/kubernetes.png",
    alt: "Kubernetes",
  },
  {
    icon: "/icons8-github-96-1.png",
    alt: "Github",
  },
  {
    icon: "/icons8-python-96-1.png",
    alt: "Python",
  },
  {
    icon: "/icons8-gitlab-96-1.png",
    alt: "GitLab",
  },
  {
    icon: "/icons8-sql-60-1.png",
    alt: "SQL",
  },
  {
    icon: "/icons8-poder-bi-2021-96--1--1.png",
    alt: "Power BI",
  },
  {
    icon: "/icons8-html-144-1.png",
    alt: "HTML5",
  },
  {
    icon: "/icons8-css-144-1.png",
    alt: "CSS3",
  },
  {
    icon: "/icons8-figma-240-1.png",
    alt: "Figma",
  },
  {
    icon: "/salesforce-com-logo-svg-1.png",
    alt: "Salesforce",
  },
  {
    icon: "/hubspot.png",
    alt: "HubSpot",
  },
  {
    icon: "/loveable.png",
    alt: "Loveable",
  },
  {
    icon: "/n8n.png",
    alt: "n8n",
  },
  {
    icon: "/zabbix.png",
    alt: "Zabbix",
  },
  {
    icon: "/prometheus.png",
    alt: "Prometheus",
  },
  {
    icon: "/grafana.png",
    alt: "Grafana",
  },
  {
    icon: "/rmm-tactical.png",
    alt: "RMM Tactical",
  },
  {
    icon: "/plesk.png",
    alt: "Plesk",
  },
  {
    icon: "/zimbra.png",
    alt: "Zimbra",
  },
  {
    icon: "/nextcloud.png",
    alt: "Nextcloud",
  },
];

export const SkillsIconsSection = (): JSX.Element => {
  const navigate = useNavigate();
  const { t } = useI18n();

  return (
    <section className="relative w-full py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-[#f3f6fc] text-2xl font-bold tracking-[-0.01em] text-center mb-8">
          {t("skillsSection.title")}
        </h2>

        <div className="flex flex-wrap justify-center gap-8 max-w-4xl mx-auto">
          {skillsData.map((skill, index) => (
            <div
              key={index}
              className="group relative flex items-center justify-center w-16 h-16"
            >
              <button
                type="button"
                onClick={() => navigate(`/habilidades?skill=${encodeURIComponent(skill.alt)}`)}
                className="w-full h-full"
                aria-label={`${t("skillsSection.skillDetails")} ${skill.alt}`}
              >
                <img
                  className="w-full h-full object-contain transition-transform duration-[400ms] ease-out hover:scale-110"
                  alt={skill.alt}
                  src={skill.icon}
                />
              </button>

              <span className="pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md bg-[#101318] px-2 py-1 text-xs font-semibold text-[#f3f6fc] opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                {skill.alt}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
