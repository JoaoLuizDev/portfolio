import { BookOpen, CheckCircle, Clock } from "lucide-react";
import { Button } from "../../../components/ui/button";
import { CourseItem } from "../data/coursesData";
import { useI18n } from "../../../i18n/I18nProvider";

type CourseDetailPanelProps = {
  course: CourseItem;
};

export const CourseDetailPanel = ({
  course,
}: CourseDetailPanelProps): JSX.Element => {
  const { t } = useI18n();
  const isCompleted = course.status === "Concluído";
  return (
    <div className="w-full bg-[#161616] border border-white/10 rounded-2xl p-6 md:p-8 animate-[fadeIn_.25s_ease] flex flex-col md:flex-row gap-6">
      <div className="flex-shrink-0">
        <div
          className="w-full md:w-[220px] h-[150px] rounded-xl bg-cover bg-center border border-white/10"
          style={{ backgroundImage: `url(${course.image})` }}
        />
      </div>

      <div className="flex flex-col flex-1">
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-3 mb-3">
          <h3 className="text-white text-xl font-bold">{course.title}</h3>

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
            {isCompleted ? t("coursesPage.completedStatus") : t("coursesPage.inProgressStatus")}
          </div>
        </div>

        <p className="text-gray-400 text-base mb-3">
          {course.platform} • {course.period}
        </p>

        <p className="text-gray-300 text-base leading-[1.75] mb-5">
          {course.description}
        </p>

        <div className="mb-5">
          <h4 className="text-white text-base font-bold mb-2">
            {t("courseDetail.skillsDeveloped")}
          </h4>

          <div className="flex flex-wrap gap-2">
            {course.skills.map((skill) => (
              <span
                key={skill}
                className="px-3 py-1.5 rounded-full bg-[#00ffee] text-black text-sm font-bold"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {course.certificateUrl && (
            <Button
              asChild
              className="w-fit bg-[#00ffee] text-black hover:bg-[#00ffee]/90 rounded-full h-10 px-6 font-bold"
            >
              <a
                href={course.certificateUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <BookOpen className="w-4 h-4 mr-2" />
                {t("courseDetail.studyMaterial")}
              </a>
            </Button>
          )}

          <span className="inline-flex items-center h-10 px-4 rounded-full border border-white/15 text-base text-gray-200 bg-white/5">
            {t("courseDetail.workload")} {course.workload}
          </span>
        </div>
      </div>
    </div>
  );
};
