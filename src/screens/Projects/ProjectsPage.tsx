import { useMemo, useState } from "react";
import { ChevronDown, Sparkles } from "lucide-react";
import { NavigationBarSection } from "../Portfolio/sections/NavigationBarSection";
import { FooterSection } from "../Portfolio/sections/FooterSection/FooterSection";
import { Button } from "../../components/ui/button";
import { Card, CardContent } from "../../components/ui/card";
import { ProjectDetailPanel } from "./components/ProjectDetailPanel";
import { useI18n } from "../../i18n/I18nProvider";
import {
  experiencesData,
  projectsData,
} from "./data/projectsData";


const projectTranslationsEn: Record<number, { title?: string; description: string }> = {
  1: { title: "Accessible+", description: "Team project focused on accessibility using generative AI (AWS Bedrock) to analyze feedback." },
  2: { title: "Service monitoring with Uptime Kuma", description: "Cloud monitoring solution deployed with AWS and Docker, with real-time Telegram alerts." },
  3: { title: "Nextcloud on AWS with Docker", description: "Deployment of a self-hosted Nextcloud environment on AWS EC2 with Docker Compose, Nginx, MariaDB and automation scripts." },
  4: { title: "Outline - Knowledge base", description: "Deployment of a self-hosted Outline knowledge base for centralizing technical documentation." },
  5: { title: "n8n - Process automation", description: "Self-hosted n8n environment for workflow automation and service integration." },
  6: { title: "Tactical RMM - Remote management", description: "Deployment and configuration of Tactical RMM for endpoint monitoring and remote management." },
  7: { title: "Zimbra - Corporate email server", description: "Deployment of a self-hosted Zimbra corporate email server with collaboration services." },
};

const experienceTranslationsEn: Record<number, { title: string; period: string; description: string; highlights: string[] }> = {
  10: { title: "Pre-sales technical support", period: "Technical solutions", description: "Worked with the sales team to present technical solutions and translate business needs into viable proposals.", highlights: ["Teamwork", "Pre-sales", "Solutions", "Technical communication"] },
  11: { title: "Lead generation with Artificial Intelligence", period: "Business AI", description: "Created and optimized prompts to identify business opportunities and support lead qualification.", highlights: ["AI", "Prompt Engineering", "Automation", "Prospecting"] },
  12: { title: "Automation and process improvement", period: "Operational efficiency", description: "Developed scripts and automations to reduce manual tasks and increase operational efficiency.", highlights: ["Automation", "Linux", "Efficiency", "Processes"] },
  13: { title: "Solution presentations for leads", period: "Sales", description: "Delivered technical presentations to leads alongside the sales team, translating technical details into business value.", highlights: ["Communication", "Pre-sales", "Solutions", "Business"] },
  14: { title: "Technical content creation for marketing", period: "Social media content", description: "Produced technical articles for marketing campaigns, turning complex concepts into accessible strategic content.", highlights: ["Communication", "Marketing", "Technical content", "Leads"] },
  15: { title: "Technical knowledge base creation", period: "User experience", description: "Built 100+ user-focused articles, reducing support tickets and improving user autonomy.", highlights: ["Documentation", "Processes", "Support"] },
  16: { title: "User technical support (on-site and remote)", period: "Technical support", description: "Supported users on-site and remotely, solving issues and ensuring operational continuity.", highlights: ["Support", "Service", "Systems", "Operations"] },
  17: { title: "Computer maintenance and setup", period: "Hardware and systems", description: "Performed preventive/corrective maintenance and OS setup to ensure equipment reliability.", highlights: ["Hardware", "Operating Systems", "Infrastructure", "Support"] },
};
function chunkArray<T>(arr: T[], size: number): T[][] {
  const result: T[][] = [];
  for (let i = 0; i < arr.length; i += size) {
    result.push(arr.slice(i, i + size));
  }
  return result;
}

export const ProjectsPage = (): JSX.Element => {
  const { t, locale } = useI18n();
  const [selectedProjectId, setSelectedProjectId] = useState<number | null>(null);

  const visibleProjects = useMemo(() => {
    const items = projectsData.filter((project) => project.showInProjects !== false);
    if (locale !== "en") return items;
    return items.map((project) => {
      const translated = projectTranslationsEn[project.id];
      return translated
        ? { ...project, title: translated.title ?? project.title, description: translated.description }
        : project;
    });
  }, [locale]);
  const projectRows = useMemo(() => chunkArray(visibleProjects, 3), [visibleProjects]);

  const toggleSelection = (current: number | null, id: number) =>
    current === id ? null : id;

  return (
    <div className="bg-black overflow-hidden w-full relative">
      <NavigationBarSection />

      <section className="relative w-full py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-white text-4xl font-bold text-center mb-4 tracking-tight">
            {t("projectsPage.title")}
          </h1>

          <p className="text-gray-400 text-lg text-center mb-12">
            {t("projectsPage.subtitle")}
          </p>

          <h2 className="text-white text-2xl font-bold text-center mb-8">
            {t("projectsPage.completed")}
          </h2>

          <div className="space-y-6 mb-20">
            {projectRows.map((row, rowIndex) => {
              const selectedInRow = row.find(
                (project) => project.id === selectedProjectId
              );

              return (
                <div key={`project-row-${rowIndex}`}>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {row.map((project) => {
                      const isSelected = selectedProjectId === project.id;

                      return (
                        <Card
                          key={project.id}
                          className={`bg-[#1a1a1a] rounded-[28px] border overflow-hidden transition-all duration-300 ${
                            isSelected
                              ? "border-[#00ffee] shadow-[0_0_22px_rgba(0,255,238,0.2)]"
                              : "border-white/10 hover:border-[#00ffee]/40"
                          }`}
                        >
                          <CardContent className="p-5 flex flex-col items-center">
                            <div
                              className="w-[200px] h-[150px] rounded-[18px] bg-cover bg-center mb-4 border border-white/10"
                              style={{ backgroundImage: `url(${project.image})` }}
                            />

                            <h3 className="font-bold text-white text-lg text-center mb-4 min-h-[48px] flex items-center justify-center">
                              {project.title}
                            </h3>

                            <div className="flex gap-4 w-full">
                              {project.demoUrl ? (
                                <Button
                                  asChild
                                  className="flex-1 bg-black hover:bg-black/90 rounded-[45px] h-10 px-4 border border-white/10"
                                >
                                  <a
                                    href={project.demoUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                  >
                                    <span className="font-bold text-white text-sm">
                                      {t("projectsPage.seeWork")}
                                    </span>
                                  </a>
                                </Button>
                              ) : (
                                <div className="flex-1" />
                              )}

                              <Button
                                type="button"
                                onClick={() =>
                                  setSelectedProjectId(
                                    toggleSelection(selectedProjectId, project.id)
                                  )
                                }
                                className={`flex-1 rounded-[45px] h-10 px-4 transition-colors ${
                                  isSelected
                                    ? "bg-[#00ffee] text-black hover:bg-[#00ffee]/90"
                                    : "bg-black text-white hover:bg-black/90 border border-white/10"
                                }`}
                              >
                                <span className="font-bold text-sm inline-flex items-center gap-1">
                                  {t("projectsPage.knowMore")}
                                  <ChevronDown
                                    className={`w-3.5 h-3.5 transition-transform ${
                                      isSelected ? "rotate-180" : ""
                                    }`}
                                  />
                                </span>
                              </Button>
                            </div>
                          </CardContent>
                        </Card>
                      );
                    })}
                  </div>

                  {selectedInRow && (
                    <div className="mt-6">
                      <ProjectDetailPanel project={selectedInRow} />
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <h2 className="text-white text-2xl font-bold text-center mb-3">
            {t("projectsPage.professional")}
          </h2>

          <p className="text-gray-400 text-lg text-center mb-8 max-w-3xl mx-auto">
            {t("projectsPage.professionalSubtitle")}
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
            {experiencesData.map((experience) => {
              const localized = locale === "en" ? experienceTranslationsEn[experience.id] : undefined;
              const item = localized
                ? { ...experience, title: localized.title, period: localized.period, description: localized.description, highlights: localized.highlights }
                : experience;
              return (
              <Card
                key={experience.id}
                className="bg-[#1a1a1a] rounded-[28px] border border-white/10 hover:border-[#00ffee]/40 transition-colors"
              >
                <CardContent className="p-6 h-full flex flex-col">
                  <div className="w-12 h-12 rounded-2xl bg-[#00ffee]/10 border border-[#00ffee]/20 flex items-center justify-center mb-5">
                    <Sparkles className="w-6 h-6 text-[#00ffee]" />
                  </div>

                  <div className="mb-4">
                    <p className="text-[#00ffee] text-sm font-bold uppercase tracking-[0.24em] mb-2">
                      {item.period}
                    </p>
                    <h3 className="text-white text-xl font-bold leading-snug">
                      {item.title}
                    </h3>
                  </div>

                  <p className="text-gray-300 text-base leading-[1.75] mb-5 flex-1">
                    {item.description}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {item.highlights.map((highlight) => (
                      <span
                        key={highlight}
                        className="px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-gray-200 text-sm font-medium"
                      >
                        {highlight}
                      </span>
                    ))}
                  </div>
                </CardContent>
              </Card>
            );
            })}
          </div>
        </div>
      </section>

      <FooterSection />
    </div>
  );
};
