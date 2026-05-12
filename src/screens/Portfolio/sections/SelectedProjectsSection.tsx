import { Link } from "react-router-dom";
import { useI18n } from "../../../i18n/I18nProvider";

type SelectedProject = {
  id: string;
  category: string;
  year: string;
  title: string;
  description: string;
  techs: string[];
};

const ProjectPreview = ({ id }: { id: string }): JSX.Element => {
  const { t } = useI18n();

  if (id === "01") {
    return (
      <div className="h-[210px] rounded-[10px] border border-white/10 bg-[#090d17] p-2 relative overflow-hidden">
        <img
          src="/projeto-n8n.png"
          alt={t("selectedProjects.previewAlt1")}
          className="w-full h-full rounded-[8px] object-cover"
          loading="lazy"
        />
      </div>
    );
  }

  if (id === "02") {
    return (
      <div className="h-[210px] rounded-[10px] border border-white/10 bg-[#090d17] p-2 relative overflow-hidden">
        <img
          src="/outline.png"
          alt={t("selectedProjects.previewAlt2")}
          className="w-full h-full rounded-[8px] object-cover"
          loading="lazy"
        />
      </div>
    );
  }

  if (id === "03") {
    return (
      <div className="h-[210px] rounded-[10px] border border-white/10 bg-[#090d17] p-2 relative overflow-hidden">
        <img
          src="/automacao.jpg"
          alt={t("selectedProjects.previewAlt3")}
          className="w-full h-full rounded-[8px] object-cover"
          loading="lazy"
        />
      </div>
    );
  }

  return (
    <div className="h-[210px] rounded-[10px] border border-white/10 bg-[#090d17] p-4 relative overflow-hidden">
      <div className="absolute left-4 top-4 w-16 h-[170px] rounded-xl border border-white/10 bg-[#111628]" />
      <div className="absolute left-24 right-4 top-7 h-5 rounded bg-[#1b2135]" />
      <div className="absolute left-24 right-4 top-15 h-5 rounded bg-[#141a2d]" />
      <svg
        viewBox="0 0 340 110"
        className="absolute left-20 right-3 bottom-3 h-[120px] w-[calc(100%-88px)]"
        preserveAspectRatio="none"
      >
        <polyline
          fill="none"
          stroke="#45b4ff"
          strokeWidth="2.4"
          points="0,92 36,64 72,70 106,48 146,56 184,38 224,45 262,31 300,38 340,30"
        />
      </svg>
    </div>
  );
};

export const SelectedProjectsSection = (): JSX.Element => {
  const { t } = useI18n();

  const selectedProjects: SelectedProject[] = [
    {
      id: "01",
      category: t("selectedProjects.p1Category"),
      year: "2025",
      title: t("selectedProjects.p1Title"),
      description: t("selectedProjects.p1Description"),
      techs: t("selectedProjects.p1Techs").split("|"),
    },
    {
      id: "02",
      category: t("selectedProjects.p2Category"),
      year: "2025",
      title: t("selectedProjects.p2Title"),
      description: t("selectedProjects.p2Description"),
      techs: t("selectedProjects.p2Techs").split("|"),
    },
    {
      id: "03",
      category: t("selectedProjects.p3Category"),
      year: "2026",
      title: t("selectedProjects.p3Title"),
      description: t("selectedProjects.p3Description"),
      techs: t("selectedProjects.p3Techs").split("|"),
    },
  ];

  return (
    <section className="w-full bg-[#05070e] py-24 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-4 mb-6">
          <span className="text-[#00e9c5] text-xs tracking-[0.22em] font-semibold uppercase">
            {t("selectedProjects.eyebrow")}
          </span>
          <span className="h-px w-16 bg-[#00e9c5]/35" />
        </div>

        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 mb-12">
          <h2 className="text-[#f4f7fe] font-extrabold text-2xl leading-[1.1] tracking-[-0.02em]">
            {t("selectedProjects.title")}
          </h2>

          <Link
            to="/projetos"
            className="inline-flex items-center justify-center h-12 px-7 border border-white/20 text-[#edf1fb] rounded-[8px] text-sm tracking-[0.08em] uppercase hover:border-white/40 hover:bg-white/5 transition-all duration-300"
          >
            {t("selectedProjects.seeAll")}
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-0 border border-white/8 bg-[#070b14]">
          {selectedProjects.map((project) => (
            <article
              key={project.id}
              className="relative p-8 border-b border-white/8 xl:border-b-0 xl:border-r last:border-r-0 transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-[#00f0d0]/40 hover:shadow-[0_10px_25px_rgba(0,240,208,0.10)]"
            >
              <span className="absolute top-4 left-6 text-6xl font-black text-[#20283a] opacity-55 leading-none">
                {project.id}
              </span>

              <div className="relative z-10 pt-9">
                <ProjectPreview id={project.id} />

                <p className="mt-8 text-[#00f0d0] text-xs tracking-[0.2em] uppercase font-medium">
                  {project.category} • {project.year}
                </p>

                <h3 className="mt-4 text-[#f3f6fd] text-lg font-semibold leading-tight">
                  {project.title}
                </h3>

                <p className="mt-5 text-[#8793ad] text-base leading-[1.75] max-w-[95%]">
                  {project.description}
                </p>

                <div className="mt-6 flex flex-wrap gap-2.5">
                  {project.techs.map((tech) => (
                    <span
                      key={`${project.id}-${tech}`}
                      className="h-7 px-2.5 inline-flex items-center border border-[#1f2a41] text-[#97a3bf] text-xs tracking-[0.14em] uppercase"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
