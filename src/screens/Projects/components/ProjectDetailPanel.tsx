import { CheckCircle, Clock, Github, MonitorPlay } from "lucide-react";
import { Button } from "../../../components/ui/button";
import { ProjectItem } from "../data/projectsData";
import { useI18n } from "../../../i18n/I18nProvider";

type ProjectDetailPanelProps = {
  project: ProjectItem;
};

export const ProjectDetailPanel = ({
  project,
}: ProjectDetailPanelProps): JSX.Element => {
  const { t } = useI18n();
  const isCompleted = project.status === "Concluído";
  return (
    <div className="w-full bg-[#161616] border border-white/10 rounded-2xl p-6 md:p-8 animate-[fadeIn_.25s_ease] flex flex-col md:flex-row gap-6">
      <div className="flex-shrink-0">
        <div
          className="w-full md:w-[220px] h-[150px] rounded-xl bg-cover bg-center border border-white/10"
          style={{ backgroundImage: `url(${project.image})` }}
        />
      </div>

      <div className="flex flex-col flex-1">
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-3 mb-3">
          <h3 className="text-white text-xl font-bold">{project.title}</h3>

          <div
            className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-sm font-medium ${
              isCompleted
                ? "bg-[#00ffee]/10 text-[#00ffee] border border-[#00ffee]/30"
                : "bg-white/5 text-gray-300 border border-white/10"
            }`}
          >
            {isCompleted ? (
              <CheckCircle className="w-4 h-4" />
            ) : (
              <Clock className="w-4 h-4" />
            )}
            {isCompleted ? t("projectDetail.completed") : t("projectDetail.inProgress")}
          </div>
        </div>

        <p className="text-gray-300 text-base leading-[1.75] mb-5">
          {project.description}
        </p>

        <div className="mb-5">
          <h4 className="text-white text-base font-bold mb-2">{t("projectDetail.technologies")}</h4>

          <div className="flex flex-wrap gap-2">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="px-3 py-1.5 rounded-full bg-[#00ffee] text-black text-sm font-bold"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap gap-3">
          {project.githubUrl && (
            <Button
              asChild
              className="bg-black text-white hover:bg-black/90 rounded-full h-10 px-5 border border-white/10"
            >
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Github className="w-4 h-4 mr-2" />
                {t("projectDetail.repository")}
              </a>
            </Button>
          )}

          {project.demoUrl && (
            <Button
              asChild
              className="bg-[#00ffee] text-black hover:bg-[#00ffee]/90 rounded-full h-10 px-5 font-bold"
            >
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <MonitorPlay className="w-4 h-4 mr-2" />
                {t("projectDetail.viewProject")}
              </a>
            </Button>
          )}
        </div>
      </div>
    </div>
  );
};