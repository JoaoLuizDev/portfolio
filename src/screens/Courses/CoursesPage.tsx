import { useMemo, useState } from "react";
import { CheckCircle2, ChevronDown, Clock3, Filter, GraduationCap } from "lucide-react";
import { NavigationBarSection } from "../Portfolio/sections/NavigationBarSection";
import { FooterSection } from "../Portfolio/sections/FooterSection/FooterSection";
import { Button } from "../../components/ui/button";
import { Card, CardContent } from "../../components/ui/card";
import {
  academicEducationData,
  completedCourses,
  inProgressCourses,
  CourseItem,
} from "./data/coursesData";
import { CourseDetailPanel } from "./components/CourseDetailPanel";
import { useI18n } from "../../i18n/I18nProvider";


const academicEducationEn: Record<number, { degree: string; institution: string; period: string; description: string }> = {
  1: {
    degree: "Computer Science",
    institution: "Anhembi Morumbi University",
    period: "2021 - 2026",
    description: "Completed degree focused on computing fundamentals, software development, algorithms, and databases.",
  },
  2: {
    degree: "Data Engineering",
    institution: "UNIVESP",
    period: "2025 - Present",
    description: "Ongoing degree focused on data pipelines, modeling, architecture, and modern data engineering practices.",
  },
};

const categoryEn: Record<string, string> = {
  "Back-End": "Back-End",
  CRM: "CRM",
  Cloud: "Cloud",
  Cybersecurity: "Cybersecurity",
  Dados: "Data",
  Design: "Design",
  DevOps: "DevOps",
  "Front-end": "Front-end",
  Gestão: "Management",
  Infraestrutura: "Infrastructure",
  Marketing: "Marketing",
  Segurança: "Security",
  "Software Development": "Software Development",
};

const inProgressCoursesEn: Record<number, { title: string; platform: string; workload: string; description: string; skills: string[] }> = {
  7: {
    title: "Systems Development Technician",
    platform: "FAT Foundation",
    workload: "Technical course",
    description: "Technical training in systems development covering programming, databases, web development, and computing fundamentals, with hands-on projects and problem solving.",
    skills: ["Programming", "Databases", "Web", "Systems Analysis"],
  },
  8: {
    title: "LuizaLabs Back-End with Python",
    platform: "DIO (Digital Innovation One)",
    workload: "Bootcamp",
    description: "Hands-on back-end bootcamp with Python focused on APIs, best practices, and building applications used in real-world environments.",
    skills: ["Python", "APIs", "Back-End", "Clean Code"],
  },
  9: {
    title: "Hackers do Bem",
    platform: "Hackers do Bem Program",
    workload: "Training program",
    description: "Information security training focused on vulnerability identification, system protection, and cybersecurity best practices.",
    skills: ["Cybersecurity", "Security", "Vulnerabilities", "Best Practices"],
  },
};

const completedCoursesEnByTitle: Record<string, { title?: string; description?: string; skills?: string[] }> = {
  "Formação Programação - ONE": {
    title: "Programming Track - ONE",
    description: "Track focused on programming fundamentals and software development, including logic, application building, best practices, and computational problem solving.",
    skills: ["Programming Logic", "Problem Solving", "Algorithms", "JavaScript", "HTML", "CSS", "Software Development Fundamentals", "Computational Thinking"],
  },
  "Huawei Service Cloud (HCIA)": {
    description: "Training focused on Huawei Cloud fundamentals, including cloud concepts, networking, storage, operations, maintenance, databases, and security.",
  },
  "Fundamentos de NetApp": {
    title: "NetApp Fundamentals",
    description: "Course focused on NetApp storage solution fundamentals, covering storage concepts, data management, infrastructure, and cloud integration.",
  },
  "Administrador Salesforce": {
    title: "Salesforce Administrator",
    description: "Course focused on Salesforce platform administration, covering configuration, customization, and user management for corporate environments.",
    skills: ["Salesforce", "Administration", "User Management"],
  },
  "Computação em nuvem - AZ-900": {
    title: "Cloud Computing - AZ-900",
    description: "Introductory cloud course focused on Microsoft's AZ-900 certification, covering core concepts, services, and best practices for beginners.",
    skills: ["Cloud Computing", "Microsoft Azure", "Certification"],
  },
  "Formação para Arquiteto de Soluções AWS": {
    title: "AWS Solutions Architect Track",
    description: "Track focused on AWS solutions architecture with live technical classes, mentoring, cloud fundamentals, scalable architecture, and security best practices.",
  },
  "Certificação Profissional Google Marketing digital e e-commerce": {
    title: "Google Professional Certificate - Digital Marketing & E-commerce",
    description: "Complementary training focused on technical skill development and practical application.",
  },
  "Formação HTML e CSS": {
    title: "HTML and CSS Track",
    description: "Front-end track covering page structure, style organization, Flexbox, responsive design, and project publishing.",
  },
  "Fundamentos de Segurança, Conformidade e Identidade (SC-900)": {
    title: "Security, Compliance, and Identity Fundamentals (SC-900)",
    description: "Course focused on Microsoft cloud security, compliance, and identity fundamentals, including IAM and data protection concepts.",
  },
  "Formação AWS Certified Cloud Practitioner": {
    title: "AWS Certified Cloud Practitioner Track",
    description: "Track focused on AWS cloud fundamentals, core services, security, shared responsibility model, and certification preparation.",
  },
  "Fundamentos de AWS - Escola da Nuvem": {
    title: "AWS Fundamentals - Escola da Nuvem",
    description: "Fundamentals course in cloud computing with AWS, including live classes, mentoring, and soft-skill development.",
  },
  "Técnico em Desenvolvimento de Sistemas": {
    title: "Systems Development Technician",
    description: "Technical training in systems development covering programming, databases, web development, and computing fundamentals, with hands-on projects and problem solving.",
    skills: ["Programming", "Databases", "Web", "Systems Analysis"],
  },
};
function chunkArray<T>(arr: T[], size: number): T[][] {
  const result: T[][] = [];
  for (let i = 0; i < arr.length; i += size) {
    result.push(arr.slice(i, i + size));
  }
  return result;
}

type CourseSectionProps = {
  title: string;
  rows: CourseItem[][];
  selectedId: number | null;
  setSelectedId: (id: number | null) => void;
  emptyMessage: string;
  showCertificateButton: boolean;
  className?: string;
};

const CourseSection = ({
  title,
  rows,
  selectedId,
  setSelectedId,
  emptyMessage,
  showCertificateButton,
  className,
}: CourseSectionProps): JSX.Element => {
  const { t, locale } = useI18n();
  const hasCourses = rows.length > 0;

  const toggleSelection = (current: number | null, id: number) =>
    current === id ? null : id;

  return (
    <div className={className}>
      <h2 className="text-white text-2xl font-bold text-center mb-8">{title}</h2>

      {!hasCourses ? (
        <p className="text-gray-500 text-center">{emptyMessage}</p>
      ) : (
        <div className="space-y-6">
          {rows.map((row, rowIndex) => {
            const selectedInRow = row.find((course) => course.id === selectedId);

            return (
              <div key={`${title}-row-${rowIndex}`}>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {row.map((course) => {
                    const isSelected = selectedId === course.id;

                    return (
                      <Card
                        key={course.id}
                        className={`bg-[#1a1a1a] rounded-[28px] border overflow-hidden transition-all duration-300 ${
                          isSelected
                            ? "border-[#00ffee] shadow-[0_0_22px_rgba(0,255,238,0.2)]"
                            : "border-white/10 hover:border-[#00ffee]/40"
                        }`}
                      >
                        <CardContent className="p-5 flex flex-col items-center">
                          <div className="w-full h-[190px] rounded-[18px] mb-4 border border-white/10 bg-[#111723] p-3 flex items-center justify-center overflow-hidden">
                            <img
                              src={course.image}
                              alt={course.title}
                              className="w-full h-full object-contain"
                              loading="lazy"
                            />
                          </div>

                          <h3 className="font-bold text-white text-lg text-center mb-4 min-h-[48px] flex items-center justify-center">
                            {course.title}
                          </h3>

                          <div className="flex gap-4 w-full">
                            {showCertificateButton && course.certificateUrl ? (
                              <Button
                                asChild
                                className="flex-1 bg-black hover:bg-black/90 rounded-[45px] h-10 px-4 border border-white/10"
                              >
                                <a
                                  href={course.certificateUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                >
                                  <span className="font-bold text-white text-sm">{t("coursesPage.certificate")}</span>
                                </a>
                              </Button>
                            ) : (
                              <div className="flex-1" />
                            )}

                            <Button
                              type="button"
                              onClick={() =>
                                setSelectedId(toggleSelection(selectedId, course.id))
                              }
                              className={`flex-1 rounded-[45px] h-10 px-4 transition-colors ${
                                isSelected
                                  ? "bg-[#00ffee] text-black hover:bg-[#00ffee]/90"
                                  : "bg-black text-white hover:bg-black/90 border border-white/10"
                              }`}
                            >
                              <span className="font-bold text-sm inline-flex items-center gap-1">
                                {t("coursesPage.knowMore")}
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
                    <CourseDetailPanel course={selectedInRow} />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export const CoursesPage = (): JSX.Element => {
  const { t, locale } = useI18n();
  const [selectedCompletedId, setSelectedCompletedId] = useState<number | null>(null);
  const [selectedInProgressId, setSelectedInProgressId] = useState<number | null>(null);
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);

  const localizedInProgressCourses = useMemo(() => {
    if (locale !== "en") return inProgressCourses;
    return inProgressCourses.map((course) => {
      const translated = inProgressCoursesEn[course.id];
      return translated
        ? { ...course, title: translated.title, platform: translated.platform, workload: translated.workload, description: translated.description, skills: translated.skills }
        : course;
    });
  }, [locale]);

  const localizedCompletedCourses = useMemo(() => {
    if (locale !== "en") return completedCourses;
    return completedCourses.map((course) => {
      const translated = completedCoursesEnByTitle[course.title];
      return translated
        ? { ...course, title: translated.title ?? course.title, description: translated.description ?? course.description, skills: translated.skills ?? course.skills }
        : course;
    });
  }, [locale]);

  const allCourses = [...localizedCompletedCourses, ...localizedInProgressCourses];
  const allCategories = Array.from(new Set(allCourses.map((course) => course.category))).sort();

  const toggleCategory = (category: string) => {
    setSelectedCategories((prev) =>
      prev.includes(category)
        ? prev.filter((item) => item !== category)
        : [...prev, category]
    );
  };

  const clearFilters = () => setSelectedCategories([]);

  const filteredCompleted = useMemo(() => {
    if (selectedCategories.length === 0) return localizedCompletedCourses;
    return localizedCompletedCourses.filter((course) => selectedCategories.includes(course.category));
  }, [selectedCategories, localizedCompletedCourses]);

  const filteredInProgress = useMemo(() => {
    if (selectedCategories.length === 0) return localizedInProgressCourses;
    return localizedInProgressCourses.filter((course) => selectedCategories.includes(course.category));
  }, [selectedCategories, localizedInProgressCourses]);

  const completedRows = useMemo(() => chunkArray(filteredCompleted, 3), [filteredCompleted]);
  const inProgressRows = useMemo(() => chunkArray(filteredInProgress, 3), [filteredInProgress]);

  return (
    <div className="bg-black overflow-hidden w-full relative">
      <NavigationBarSection />

      <section className="relative w-full py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-white text-4xl font-bold text-center mb-4 tracking-tight">{t("coursesPage.title")}</h1>

          <p className="text-gray-400 text-lg text-center mb-10">
            {t("coursesPage.subtitle")}
          </p>

          <div className="mb-16">
            <div className="flex items-center justify-center gap-2 mb-2">
              <GraduationCap className="w-5 h-5 text-[#00ffee]" />
              <h2 className="text-white text-2xl font-bold text-center">{t("coursesPage.academic")}</h2>
            </div>

            <p className="text-gray-400 text-lg text-center mb-8">
              {t("coursesPage.academicSubtitle")}
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {academicEducationData.map((education) => {
                const localizedEdu = locale === "en" ? academicEducationEn[education.id] : undefined;
                return (
                <Card
                  key={education.id}
                  className="bg-[#1a1a1a] rounded-[28px] border border-white/10 overflow-hidden"
                >
                  <CardContent className="p-6 flex flex-col md:flex-row gap-6 items-center">
                    <div className="w-[170px] h-[140px] rounded-2xl bg-[#0f131d] border border-[#00ffee]/20 shadow-[0_0_20px_rgba(0,255,238,0.08)] p-3 flex items-center justify-center shrink-0 mx-auto md:mx-0">
                      <img
                        src={education.image}
                        alt={localizedEdu?.degree ?? education.degree}
                        className="w-full h-full object-contain"
                        loading="lazy"
                      />
                    </div>

                    <div className="flex-1">
                      <div className="flex flex-wrap items-center justify-between gap-3 mb-2">
                        <h3 className="text-white text-lg font-bold">{localizedEdu?.degree ?? education.degree}</h3>

                        <span
                          className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-sm font-semibold border ${
                            education.status === "Concluído"
                              ? "bg-[#00ffee]/10 text-[#00ffee] border-[#00ffee]/30"
                              : "bg-white/5 text-gray-300 border-white/10"
                          }`}
                        >
                          {education.status === "Concluído" ? (
                            <CheckCircle2 className="w-4 h-4" />
                          ) : (
                            <Clock3 className="w-4 h-4" />
                          )}
                          {education.status === "Concluído" ? t("coursesPage.completedStatus") : t("coursesPage.inProgressStatus")}
                        </span>
                      </div>

                      <p className="text-[#00ffee] text-base font-medium mb-1">{localizedEdu?.institution ?? education.institution}</p>
                      <p className="text-gray-400 text-base mb-3">{localizedEdu?.period ?? education.period}</p>
                      <p className="text-gray-300 text-base leading-[1.75]">{localizedEdu?.description ?? education.description}</p>
                    </div>
                  </CardContent>
                </Card>
              );
              })}
            </div>
          </div>

          <div className="mb-14">
            <div className="flex items-center justify-center gap-2 mb-4">
              <Filter className="w-4 h-4 text-gray-400" />
              <span className="text-gray-400 text-base">{t("coursesPage.filterCategories")}</span>
            </div>

            <div className="flex flex-wrap justify-center gap-2 mb-4">
              {allCategories.map((category) => {
                const isSelected = selectedCategories.includes(category);

                return (
                  <button
                    key={locale === "en" ? categoryEn[category] ?? category : category}
                    type="button"
                    onClick={() => toggleCategory(category)}
                    className={`px-4 py-2 rounded-full text-base transition-all border ${
                      isSelected
                        ? "bg-[#00ffee] text-black border-[#00ffee] font-semibold"
                        : "bg-[#1a1a2e] text-gray-300 border-white/10 hover:border-[#00ffee]/50"
                    }`}
                  >
                    {locale === "en" ? categoryEn[category] ?? category : category}
                  </button>
                );
              })}
            </div>

            {selectedCategories.length > 0 && (
              <div className="text-center">
                <button
                  type="button"
                  onClick={clearFilters}
                  className="text-[#00ffee] text-base hover:underline"
                >
                  {t("coursesPage.clearFilters")}
                </button>
              </div>
            )}
          </div>

          <CourseSection
            className="mb-20"
            title={t("coursesPage.inProgress")}
            rows={inProgressRows}
            selectedId={selectedInProgressId}
            setSelectedId={setSelectedInProgressId}
            emptyMessage={t("coursesPage.emptyInProgress")}
            showCertificateButton={false}
          />

          <CourseSection
            title={t("coursesPage.completed")}
            rows={completedRows}
            selectedId={selectedCompletedId}
            setSelectedId={setSelectedCompletedId}
            emptyMessage={t("coursesPage.emptyCompleted")}
            showCertificateButton
          />
        </div>
      </section>

      <FooterSection />
    </div>
  );
};
