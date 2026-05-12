import { useMemo, useState } from "react";
import {
  Briefcase,
  GraduationCap,
  Monitor,
  Headphones,
  ShoppingCart,
} from "lucide-react";
import { useI18n } from "../../../i18n/I18nProvider";

type Experience = {
  year: string;
  label: string;
  icon: JSX.Element;
  companyLogo: string;
  title: string;
  company: string;
  period: string;
  description: string;
  skills: string[];
};

export const AboutTimeline = (): JSX.Element => {
  const { locale, t } = useI18n();

  const experiences: Experience[] = useMemo(
    () =>
      locale === "en"
        ? [
            {
              year: "2008",
              label: "Salesperson",
              icon: <ShoppingCart className="w-5 h-5" />,
              companyLogo: "/seller.jfif",
              title: "Salesperson",
              company: "Lojas Seller",
              period: "2008 - 2009",
              description:
                "First professional experience, developing communication, negotiation, and customer service skills.",
              skills: ["Communication", "Sales", "Customer Service"],
            },
            {
              year: "2009",
              label: "Administrative Agent",
              icon: <Briefcase className="w-5 h-5" />,
              companyLogo: "/funcacao-casa.jpg",
              title: "Administrative Agent",
              company: "São Paulo State Public Safety Department",
              period: "2009 - 2012",
              description:
                "Worked on administrative routines, document organization, and payroll support.",
              skills: ["Administration", "Organization", "Management"],
            },
            {
              year: "2012",
              label: "Teacher",
              icon: <GraduationCap className="w-5 h-5" />,
              companyLogo: "/icons8-faculdade-80--2--1.png",
              title: "History Teacher",
              company: "Public Education Network",
              period: "2012 - 2023",
              description:
                "More than a decade as an educator, strengthening clear communication, empathy, planning, and leadership.",
              skills: ["Communication", "Empathy", "Planning", "Leadership"],
            },
            {
              year: "2023",
              label: "IT Intern",
              icon: <Monitor className="w-5 h-5" />,
              companyLogo: "/image-29.png",
              title: "Information Technology Intern",
              company: "Ubatuba City Hall",
              period: "2023 - 2024",
              description:
                "Worked with technical support, equipment maintenance, and user support, strengthening practical infrastructure and IT operations knowledge.",
              skills: ["Technical Support", "Infrastructure", "Maintenance", "User Support"],
            },
            {
              year: "2025",
              label: "Support Analyst",
              icon: <Headphones className="w-5 h-5" />,
              companyLogo: "/Unodata.png",
              title: "Technical Support Analyst",
              company: "UNODATA",
              period: "2025 - Present",
              description:
                "Providing support for companies and users on Zimbra email hosting, Plesk website hosting, Acronis backup, and infrastructure monitoring (RMM), plus technical presentations for leads.",
              skills: ["Zimbra", "Plesk", "Backup", "RMM", "Infrastructure"],
            },
          ]
        : [
            {
              year: "2008",
              label: "Vendedor",
              icon: <ShoppingCart className="w-5 h-5" />,
              companyLogo: "/seller.jfif",
              title: "Vendedor",
              company: "Lojas Seller",
              period: "2008 - 2009",
              description:
                "Primeiro contato profissional, desenvolvendo habilidades de comunicação, negociação e atendimento ao cliente.",
              skills: ["Comunicação", "Vendas", "Atendimento"],
            },
            {
              year: "2009",
              label: "Agente Administrativo",
              icon: <Briefcase className="w-5 h-5" />,
              companyLogo: "/funcacao-casa.jpg",
              title: "Agente Administrativo",
              company: "Secretaria de Segurança Pública do Estado de São Paulo",
              period: "2009 - 2012",
              description:
                "Atuação em rotinas administrativas, organização de documentos e folha de pagamento.",
              skills: ["Administração", "Organização", "Gestão"],
            },
            {
              year: "2012",
              label: "Professor",
              icon: <GraduationCap className="w-5 h-5" />,
              companyLogo: "/icons8-faculdade-80--2--1.png",
              title: "Professor de História",
              company: "Rede Pública de Ensino",
              period: "2012 - 2023",
              description:
                "Mais de uma década como educador, desenvolvendo comunicação clara, empatia, planejamento e liderança.",
              skills: ["Comunicação", "Empatia", "Planejamento", "Liderança"],
            },
            {
              year: "2023",
              label: "Estagiário em TI",
              icon: <Monitor className="w-5 h-5" />,
              companyLogo: "/image-29.png",
              title: "Estagiário em Tecnologia da Informação",
              company: "Prefeitura de Ubatuba",
              period: "2023 - 2024",
              description:
                "Atuação com suporte técnico, manutenção de equipamentos e atendimento ao usuário, fortalecendo a visão prática sobre infraestrutura e operação de ambientes de TI.",
              skills: ["Suporte técnico", "Infraestrutura", "Manutenção", "Atendimento ao usuário"],
            },
            {
              year: "2025",
              label: "Analista de Suporte",
              icon: <Headphones className="w-5 h-5" />,
              companyLogo: "/Unodata.png",
              title: "Analista de Suporte Técnico",
              company: "UNODATA",
              period: "2025 - Atual",
              description:
                "Atuação com suporte à empresas e usuários referente hospedagem de e-mail Zimbra, hospedagem de sites em Plesk, backup Acronis e monitoramento de infraestrutura (RMM), assim como apresentação técnica dos serviços à leads",
              skills: ["Zimbra", "Plesk", "Backup", "RMM", "Infraestrutura"],
            },
          ],
    [locale],
  );

  const [selectedIndex, setSelectedIndex] = useState(3);
  const selectedExperience = experiences[selectedIndex];

  return (
    <div className="w-full max-w-5xl mx-auto">
      <div className="relative flex justify-between items-start gap-4 px-2 mb-12">
        <div className="absolute top-[62px] left-10 right-10 h-px bg-white/20" />

        {experiences.map((item, index) => {
          const isSelected = index === selectedIndex;

          return (
            <button
              key={`${item.year}-${item.label}`}
              type="button"
              onClick={() => setSelectedIndex(index)}
              className="relative z-10 flex flex-col items-center text-center bg-transparent border-none p-0"
            >
              <span className="text-sm md:text-base font-medium text-gray-300 mb-3 min-h-[32px] flex items-end justify-center">
                {item.label}
              </span>

              <div
                className={`w-12 h-12 rounded-full flex items-center justify-center mb-3 transition-all duration-300 ${
                  isSelected
                    ? "bg-[#00ffee] text-black scale-110 shadow-[0_0_24px_rgba(0,255,238,0.45)]"
                    : "bg-[#1a1a2e] text-gray-300 border border-white/10 hover:scale-105 hover:border-[#00ffee]/50"
                }`}
              >
                {item.icon}
              </div>

              <span
                className={`text-sm md:text-base font-bold transition-colors ${
                  isSelected ? "text-[#00ffee]" : "text-gray-400"
                }`}
              >
                {item.year}
              </span>
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-[fadeIn_.25s_ease]">
        <div className="bg-[#111118] rounded-2xl p-8 border border-white/10">
          <p className="text-[#00ffee] text-sm font-bold uppercase tracking-wider mb-1">
            {t("aboutTimeline.role")}
          </p>
          <h3 className="text-white text-xl font-bold mb-5">
            {selectedExperience.title}
          </h3>

          <p className="text-[#00ffee] text-sm font-bold uppercase tracking-wider mb-1">
            {t("aboutTimeline.company")}
          </p>
          <div className="w-[170px] h-20 rounded-xl bg-white/95 mb-4 p-3 flex items-center justify-center">
            <img
              src={selectedExperience.companyLogo}
              alt={`Logo ${selectedExperience.company}`}
              className="max-w-full max-h-full object-contain"
            />
          </div>
          <p className="text-white text-base font-semibold mb-5">
            {selectedExperience.company}
          </p>

          <p className="text-[#00ffee] text-sm font-bold uppercase tracking-wider mb-1">
            {t("aboutTimeline.period")}
          </p>
          <p className="text-gray-300 text-base">{selectedExperience.period}</p>
        </div>

        <div className="bg-[#111118] rounded-2xl p-8 border border-white/10">
          <p className="text-[#00ffee] text-base font-bold uppercase tracking-wider mb-3">
            {t("aboutTimeline.activities")}
          </p>
          <p className="text-gray-300 text-base leading-[1.75] mb-6">
            {selectedExperience.description}
          </p>

          <p className="text-[#00ffee] text-base font-bold uppercase tracking-wider mb-3">
            {t("aboutTimeline.skills")}
          </p>

          <div className="flex flex-wrap gap-2">
            {selectedExperience.skills.map((skill) => (
              <span
                key={skill}
                className="px-4 py-1.5 rounded-full bg-[#00ffee] text-black text-sm font-bold"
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
