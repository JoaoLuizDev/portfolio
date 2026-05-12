import { useEffect, useMemo, useState } from "react";
import { useLocation } from "react-router-dom";
import { NavigationBarSection } from "../Portfolio/sections/NavigationBarSection";
import { FooterSection } from "../Portfolio/sections/FooterSection/FooterSection";
import { Card, CardContent } from "../../components/ui/card";
import { Button } from "../../components/ui/button";
import { projectsData, skillsOnlyProjects } from "../Projects/data/projectsData";
import { useI18n } from "../../i18n/I18nProvider";

type SkillItem = {
  id: number;
  name: string;
  icon: string;
  summary: string;
};

const skillsData: SkillItem[] = [
  {
    id: 1,
    name: "AWS",
    icon: "/icons8-aws-240-2.png",
    summary: "Conhecimentos em serviços e arquitetura na AWS.",
  },
  {
    id: 2,
    name: "Google Cloud",
    icon: "/icons8-google-cloud-240-1.png",
    summary: "Experiência com serviços e fundamentos de cloud no Google Cloud.",
  },
  {
    id: 3,
    name: "Azure",
    icon: "/icons8-azure-240-1.png",
    summary: "Conceitos e práticas com soluções em nuvem Microsoft Azure.",
  },
  {
    id: 4,
    name: "Oracle",
    icon: "/oracle.png",
    summary: "Conhecimentos em ecossistema e soluções Oracle.",
  },
  {
    id: 5,
    name: "Git",
    icon: "/icons8-git-240-1.png",
    summary: "Versionamento de código e fluxo de colaboração em projetos.",
  },
  {
    id: 6,
    name: "Terraform",
    icon: "/icons8-terraformar-240-1.png",
    summary: "Infraestrutura como código para provisionamento e automação.",
  },
  {
    id: 7,
    name: "Docker",
    icon: "/icons8-docker-240-1.png",
    summary: "Containerização e padronização de ambientes para deploy.",
  },
  {
    id: 8,
    name: "Kubernetes",
    icon: "/kubernetes.png",
    summary: "Orquestração de containers e escalabilidade de aplicações.",
  },
  {
    id: 9,
    name: "Github",
    icon: "/icons8-github-96-1.png",
    summary: "Hospedagem de código, colaboração e versionamento distribuído.",
  },
  {
    id: 10,
    name: "Python",
    icon: "/icons8-python-96-1.png",
    summary: "Scripts, automação e resolução de problemas com Python.",
  },
  {
    id: 11,
    name: "GitLab",
    icon: "/icons8-gitlab-96-1.png",
    summary: "Repositórios, pipelines CI/CD e colaboração em times.",
  },
  {
    id: 12,
    name: "SQL",
    icon: "/icons8-sql-60-1.png",
    summary: "Consultas e manipulação de dados relacionais.",
  },
  {
    id: 13,
    name: "Power BI",
    icon: "/icons8-poder-bi-2021-96--1--1.png",
    summary: "Análise e visualização de dados para tomada de decisão.",
  },
  {
    id: 14,
    name: "HTML5",
    icon: "/icons8-html-144-1.png",
    summary: "Estrutura semântica de páginas e organização de conteúdo web.",
  },
  {
    id: 15,
    name: "CSS3",
    icon: "/icons8-css-144-1.png",
    summary: "Estilização responsiva, layouts e identidade visual consistente.",
  },
  {
    id: 16,
    name: "Figma",
    icon: "/icons8-figma-240-1.png",
    summary: "Protótipos, wireframes e alinhamento de UX/UI.",
  },
  {
    id: 17,
    name: "Salesforce",
    icon: "/salesforce-com-logo-svg-1.png",
    summary: "Experiência com CRM e automações na plataforma Salesforce.",
  },
  {
    id: 18,
    name: "HubSpot",
    icon: "/hubspot.png",
    summary: "Gestão de marketing, CRM e jornadas de relacionamento.",
  },
  {
    id: 19,
    name: "Loveable",
    icon: "/loveable.png",
    summary: "Criação de produtos digitais com foco em experiência e agilidade.",
  },
  {
    id: 20,
    name: "n8n",
    icon: "/n8n.png",
    summary: "Automação de fluxos e integrações entre ferramentas.",
  },
  {
    id: 21,
    name: "Zabbix",
    icon: "/zabbix.png",
    summary: "Monitoramento de infraestrutura e observabilidade.",
  },
  {
    id: 22,
    name: "Prometheus",
    icon: "/prometheus.png",
    summary: "Coleta de métricas e monitoramento de serviços.",
  },
  {
    id: 23,
    name: "Grafana",
    icon: "/grafana.png",
    summary: "Dashboards e visualização de métricas operacionais.",
  },
  {
    id: 24,
    name: "RMM Tactical",
    icon: "/rmm-tactical.png",
    summary: "Monitoramento e gerenciamento remoto de endpoints e infraestrutura.",
  },
  {
    id: 25,
    name: "Plesk",
    icon: "/plesk.png",
    summary: "Administração de hospedagem e gerenciamento de servidores.",
  },
  {
    id: 26,
    name: "Zimbra",
    icon: "/zimbra.png",
    summary: "Administração de e-mail corporativo e colaboração.",
  },
  {
    id: 27,
    name: "Nextcloud",
    icon: "/nextcloud.png",
    summary: "Armazenamento, colaboração e compartilhamento em nuvem privada.",
  },
];

const skillToProjectTitleMap: Record<string, string[]> = {
  HTML5: ["Formação Front-End Alura"],
  CSS3: ["Formação Front-End Alura"],
  Git: [],
  Terraform: ["Bootcamp DevOps Atlântico Avanti"],
  Kubernetes: ["Bootcamp DevOps Atlântico Avanti"],
  Github: [],
  "Google Cloud": [],
  Azure: [],
  Oracle: ["Outline", "Uptime Kuma"],
  GitLab: ["Bootcamp DevOps Atlântico Avanti"],
  Salesforce: [],
  HubSpot: [],
  Loveable: [],
  n8n: ["n8n - Automação de processos"],
  Zabbix: [],
  Prometheus: [],
  Grafana: [],
  "RMM Tactical": ["Tactical RMM"],
  Plesk: [],
  Zimbra: ["Zimbra - Servidor de e-mail corporativo"],
  Nextcloud: ["Nextcloud"],
  Figma: [],
  AWS: ["Nextcloud", "n8n", "Tactical", "Zimbra"],
  Docker: ["Nextcloud", "Uptime Kuma", "Bootcamp DevOps Atlântico Avanti"],
  Python: [],
  SQL: [],
  "Power BI": [],
};


const skillSummaryEn: Record<number, string> = {
  1: "Knowledge of AWS services and architecture.",
  2: "Experience with Google Cloud services and cloud fundamentals.",
  3: "Concepts and hands-on practices with Microsoft Azure cloud solutions.",
  4: "Knowledge of Oracle ecosystem and solutions.",
  5: "Code versioning and collaborative workflow in projects.",
  6: "Infrastructure as code for provisioning and automation.",
  7: "Containerization and environment standardization for deployment.",
  8: "Container orchestration and application scalability.",
  9: "Code hosting, collaboration, and distributed version control.",
  10: "Scripting, automation, and problem solving with Python.",
  11: "Repositories, CI/CD pipelines, and teamwork collaboration.",
  12: "Querying and manipulating relational data.",
  13: "Data analysis and visualization for decision-making.",
  14: "Semantic page structure and web content organization.",
  15: "Responsive styling, layouts, and consistent visual identity.",
  16: "Prototypes, wireframes, and UX/UI alignment.",
  17: "Experience with CRM and automation on Salesforce.",
  18: "Marketing management, CRM, and customer journey workflows.",
  19: "Digital product creation focused on user experience and agility.",
  20: "Workflow automation and tool integrations.",
  21: "Infrastructure monitoring and observability.",
  22: "Metrics collection and service monitoring.",
  23: "Operational metrics dashboards and visualization.",
  24: "Remote monitoring and management of endpoints and infrastructure.",
  25: "Hosting administration and server management.",
  26: "Corporate email administration and collaboration.",
  27: "Storage, collaboration, and private-cloud sharing.",
};

const workTranslationsEn: Record<number, { title: string; description: string }> = {
  1: {
    title: "Accessible+",
    description: "Team project focused on accessibility, using generative AI (AWS Bedrock) to analyze feedback. I worked on AWS Bedrock setup and integration.",
  },
  2: {
    title: "Service monitoring with Uptime Kuma",
    description: "Cloud monitoring solution deployed with AWS and Docker, including real-time Telegram alerts for service availability.",
  },
  3: {
    title: "Nextcloud on AWS with Docker",
    description: "Deployment of a self-hosted Nextcloud environment on AWS EC2 using Docker Compose, Nginx, MariaDB, automatic SSL and automation scripts.",
  },
  4: {
    title: "Outline - Knowledge base",
    description: "Deployment of a self-hosted knowledge base with Outline, containerized setup, and full app configuration for technical documentation.",
  },
  5: {
    title: "n8n - Process automation",
    description: "Self-hosted n8n environment for workflow automation and service integrations, reducing manual operational tasks.",
  },
  6: {
    title: "Tactical RMM - Remote management",
    description: "Deployment and configuration of Tactical RMM for endpoint monitoring and remote management, including setup and validation tests.",
  },
  7: {
    title: "Zimbra - Corporate email server",
    description: "Deployment of a self-hosted Zimbra corporate email server with infrastructure setup, account provisioning and collaboration services validation.",
  },
  101: {
    title: "Alura Front-End Track",
    description: "Projects and exercises from Alura's Front-End track, including practical work with semantic HTML, advanced CSS, Flexbox, responsiveness and mobile-first.",
  },
  102: {
    title: "Atlântico Avanti DevOps Bootcamp",
    description: "Hands-on DevOps bootcamp focused on infrastructure provisioning with Terraform on AWS, environment setup with Vagrant, Docker and GitLab integration.",
  },
};
export const SkillsPage = (): JSX.Element => {
  const { t, locale } = useI18n();
  const { search } = useLocation();
  const [selectedSkillId, setSelectedSkillId] = useState<number | null>(null);

  useEffect(() => {
    const skillFromQuery = new URLSearchParams(search).get("skill");
    if (!skillFromQuery) return;

    const matchedSkill = skillsData.find(
      (skill) => skill.name.toLowerCase() === skillFromQuery.toLowerCase()
    );

    if (matchedSkill) {
      setSelectedSkillId(matchedSkill.id);
    }
  }, [search]);

  const skillRows = useMemo(() => {
    const rows: SkillItem[][] = [];
    for (let i = 0; i < skillsData.length; i += 5) {
      rows.push(skillsData.slice(i, i + 5));
    }
    return rows;
  }, []);

  const selectedSkill = skillsData.find((skill) => skill.id === selectedSkillId) ?? null;

  const relatedWorks = useMemo(() => {
    if (!selectedSkill) return [];

    const relatedProjectTitles = skillToProjectTitleMap[selectedSkill.name] ?? [];
    if (relatedProjectTitles.length === 0) return [];

    const allWorks = [...projectsData, ...skillsOnlyProjects];
    const matches = allWorks.filter((work) =>
      relatedProjectTitles.some((projectTitle) =>
        work.title.toLowerCase().includes(projectTitle.toLowerCase())
      )
    );

    return matches.slice(0, 6);
  }, [selectedSkill]);

  const detailSection = selectedSkill ? (
    <>
      <Card className="bg-[#161616] border border-white/10 rounded-2xl mb-10">
        <CardContent className="p-6 md:p-8">
          <div className="flex items-center gap-3 mb-3">
            <img src={selectedSkill.icon} alt={selectedSkill.name} className="w-8 h-8 object-contain" />
            <h2 className="text-white text-2xl font-bold">{selectedSkill.name}</h2>
          </div>

          <p className="text-gray-300 text-base leading-[1.75]">{locale === "en" ? skillSummaryEn[selectedSkill.id] ?? selectedSkill.summary : selectedSkill.summary}</p>
        </CardContent>
      </Card>

      {relatedWorks.length > 0 && (
        <>
          <h3 className="text-white text-xl font-bold mb-5">{t("skillsPage.relatedWorks")}</h3>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {relatedWorks.map((work) => {
            const localized = locale === "en" ? workTranslationsEn[work.id] : undefined;
            return (
            <Card key={work.id} className="bg-[#1a1a1a] border border-white/10 rounded-2xl">
              <CardContent className="p-5 flex flex-col gap-4">
                <div
                  className="w-full h-[150px] rounded-xl bg-cover bg-center border border-white/10"
                  style={{ backgroundImage: `url(${work.image})` }}
                />

                <h4 className="text-white font-bold text-lg">{localized?.title ?? work.title}</h4>

                <p className="text-gray-400 text-base leading-[1.75]">{localized?.description ?? work.description}</p>

                <div className="flex flex-wrap gap-2">
                  {work.technologies.map((tech) => (
                    <span
                      key={`${work.id}-${tech}`}
                      className="px-2.5 py-1 rounded-full text-sm font-semibold bg-[#00ffee] text-black"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="pt-1">
                  <Button asChild className="bg-[#00ffee] text-black hover:bg-[#00ffee]/90 rounded-full h-10 px-5 text-sm font-bold">
                    <a href={work.demoUrl || work.githubUrl || "/projetos"} target="_blank" rel="noopener noreferrer">
                      {t("skillsPage.viewWork")}
                    </a>
                  </Button>
                </div>
              </CardContent>
            </Card>
          );
          })}
        </div>
        </>
      )}
    </>
  ) : null;

  return (
    <div className="bg-black overflow-hidden w-full relative min-h-screen">
      <NavigationBarSection />

      <section className="relative w-full py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-white text-4xl font-bold text-center mb-4 tracking-tight">
            {t("skillsPage.title")}
          </h1>

          <p className="text-gray-400 text-lg text-center mb-10">
            {t("skillsPage.subtitle")}
          </p>

          <div className="md:hidden space-y-4 mb-12">
            {skillsData.map((skill) => {
              const isSelected = skill.id === selectedSkillId;

              return (
                <div key={skill.id}>
                  <button
                    type="button"
                    onClick={() => setSelectedSkillId((current) => (current === skill.id ? null : skill.id))}
                    className={`w-full flex flex-col items-center justify-center gap-3 rounded-2xl border py-4 px-3 transition-all min-h-[112px] ${
                      isSelected
                        ? "bg-[#00ffee]/12 border-[#00ffee] shadow-[0_0_16px_rgba(0,255,238,0.18)]"
                        : "bg-[#101318] border-white/10 hover:border-[#00ffee]/40"
                    }`}
                  >
                    <div className="w-[68px] h-[54px] rounded-xl bg-[#0b0f17] border border-white/5 flex items-center justify-center px-2">
                      <img src={skill.icon} alt={skill.name} className="w-full h-full object-contain" />
                    </div>
                    <span className="text-base font-semibold text-white text-center leading-tight">{skill.name}</span>
                  </button>

                  {isSelected && <div className="mt-6">{detailSection}</div>}
                </div>
              );
            })}
          </div>

          <div className="hidden md:block space-y-6 mb-12">
            {skillRows.map((row, rowIndex) => {
              const selectedInRow = row.find((skill) => skill.id === selectedSkillId) ?? null;

              return (
                <div key={`skills-row-${rowIndex}`}>
                  <div className="grid grid-cols-5 gap-4">
                    {row.map((skill) => {
                      const isSelected = skill.id === selectedSkillId;

                      return (
                        <button
                          key={skill.id}
                          type="button"
                          onClick={() => setSelectedSkillId((current) => (current === skill.id ? null : skill.id))}
                          className={`flex flex-col items-center justify-center gap-3 rounded-2xl border py-4 px-3 transition-all min-h-[112px] ${
                            isSelected
                              ? "bg-[#00ffee]/12 border-[#00ffee] shadow-[0_0_16px_rgba(0,255,238,0.18)]"
                              : "bg-[#101318] border-white/10 hover:border-[#00ffee]/40"
                          }`}
                        >
                          <div className="w-[68px] h-[54px] rounded-xl bg-[#0b0f17] border border-white/5 flex items-center justify-center px-2">
                            <img src={skill.icon} alt={skill.name} className="w-full h-full object-contain" />
                          </div>
                          <span className="text-base font-semibold text-white text-center leading-tight">{skill.name}</span>
                        </button>
                      );
                    })}
                  </div>

                  {selectedInRow && <div className="mt-6">{detailSection}</div>}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <FooterSection />
    </div>
  );
};
