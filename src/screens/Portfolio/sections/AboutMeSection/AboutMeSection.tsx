import { Github, Linkedin, Mail } from "lucide-react";
import { Button } from "../../../../components/ui/button";
import { Link } from "react-router-dom";
import { useI18n } from "../../../../i18n/I18nProvider";

const socialLinks = [
  {
    name: "GitHub",
    href: "https://github.com/JoaoLuizDev",
    icon: Github,
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/joaoluizbr",
    icon: Linkedin,
  },
  {
    name: "Email",
    href: "mailto:contato@joaoluiztech.com.br",
    icon: Mail,
  },
];

type CodeLine = {
  number: string;
  content: JSX.Element;
};

const buildCodeLines = (commentLine: string): CodeLine[] => [
  {
    number: "01",
    content: (
      <>
        <span className="text-[#5a63ff]">const</span>{" "}
        <span className="text-white">dev</span>{" "}
        <span className="text-[#5a63ff]">=</span>{" "}
        <span className="text-white">{`{`}</span>
      </>
    ),
  },
  {
    number: "02",
    content: (
      <>
        <span className="text-[#00e9c2]">name</span>
        <span className="text-white">: </span>
        <span className="text-[#ffcf74]">&quot;João Luiz&quot;</span>
        <span className="text-white">,</span>
      </>
    ),
  },
  {
    number: "03",
    content: (
      <>
        <span className="text-[#00e9c2]">role</span>
        <span className="text-white">: </span>
        <span className="text-[#ffcf74]">
          &quot;Cloud / DevOps Engineer&quot;
        </span>
        <span className="text-white">,</span>
      </>
    ),
  },
  {
    number: "04",
    content: (
      <>
        <span className="text-[#00e9c2]">stack</span>
        <span className="text-white">:[</span>
        <span className="text-[#ffcf74]">&quot;AWS&quot;</span>
        <span className="text-white">, </span>
        <span className="text-[#ffcf74]">&quot;FinOps&quot;</span>
        <span className="text-white">, </span>
        <span className="text-[#ffcf74]">&quot;Docker&quot;</span>
        <span className="text-white">,</span>
        <span className="text-[#ffcf74]">&quot;Terraform&quot;</span>
        <span className="text-white">],</span>
      </>
    ),
  },
  {
    number: "05",
    content: (
      <>
        <span className="text-[#00e9c2]">focus</span>
        <span className="text-white">: </span>
        <span className="text-[#54b9ff]">"Cloud Infrastructure & Cost Optimization"</span>
        <span className="text-white">,</span>
      </>
    ),
  },
  {
    number: "06",
    content: (
      <>
        <span className="text-[#00e9c2]">yearsExp</span>
        <span className="text-white">: </span>
        <span className="text-white">3</span>
        <span className="text-white">,</span>
      </>
    ),
  },

  {
    number: "07",
    content: <span className="text-white">{`}`}</span>,
  },
  {
    number: "08",
    content: <span className="text-transparent">.</span>,
  },
  {
    number: "09",
    content: (
      <>
        <span className="text-[#7082b7]">{commentLine}</span>
        <span className="blinking-cursor text-[#7082b7]">|</span>
      </>
    ),
  },
];

export const AboutMeSection = (): JSX.Element => {
  const { t } = useI18n();

  const codeLines = buildCodeLines(t("hero.codeComment"));
  const stats = [
    { value: "3", label: t("hero.statYears") },
    { value: "9", label: t("hero.statProjects") },
    { value: "2", label: t("hero.statCompanies") },
  ];

  return (
    <section className="relative w-full overflow-hidden px-4 pb-12 pt-10 lg:pt-16">
      <style>{`
        .line-number { opacity: 0.4; }
        .blinking-cursor { animation: blink 1s infinite; }
        @keyframes blink {
          0% { opacity: 1; }
          50% { opacity: 0; }
          100% { opacity: 1; }
        }
      `}</style>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative grid grid-cols-1 lg:grid-cols-2 items-center gap-10 lg:gap-14 min-h-[560px]">
          <div className="relative z-10 mx-auto lg:mx-0 w-full max-w-[760px] px-1 lg:px-0">
            <p className="text-gray-400 text-lg sm:text-xl leading-[1.25] mb-3">{t("hero.greeting")}</p>

            <h1 className="text-[#00ffee] font-extrabold text-4xl sm:text-5xl lg:text-6xl leading-[0.95] tracking-tight mb-4">
              João Luiz
            </h1>

            <p className="text-gray-300 text-lg sm:text-xl leading-[1.3] mb-7">
              {t("hero.role")}
            </p>

            <div className="flex items-center gap-4 mb-8">
              {socialLinks.map((social) => {
                const Icon = social.icon;

                return (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.name}
                    className="text-gray-400 hover:text-[#00ffee] transition-colors"
                  >
                    <Icon className="w-6 h-6" />
                  </a>
                );
              })}
            </div>

            <p className="text-gray-300 text-base sm:text-lg leading-[1.55] mb-10 max-w-[900px]">
              {t("hero.bio")}
            </p>

            <div className="flex flex-wrap items-center gap-4 mb-10">
              <Button
                asChild
                className="bg-[#00ffee] hover:bg-[#00ffee]/90 text-black font-bold text-base rounded-[12px] h-12 px-6 shadow-[0_0_20px_rgba(0,255,238,0.25)]"
              >
                <Link to="/sobre-mim">{t("hero.aboutButton")}</Link>
              </Button>

              <Button
                asChild
                variant="outline"
                className="bg-transparent text-[#00ffee] border-[#00ffee] hover:bg-[#00ffee]/10 hover:text-[#00ffee] visited:text-[#00ffee] font-bold text-base rounded-[12px] h-12 px-6"
              >
                <a
                  href="/joao-luiz-cv.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {t("hero.downloadCv")}
                </a>
              </Button>
            </div>
          </div>

          <aside
            className="hidden lg:block relative z-10"
            aria-label={t("hero.cardLabel")}
          >
            <article className="rounded-[16px] border border-[#1d2b4f] bg-[#0b0f19] p-6 font-mono shadow-[0_0_30px_rgba(0,255,238,0.05)] max-w-[780px]">
              <header className="flex items-center gap-4 mb-8">
                <div className="flex items-center gap-3" aria-hidden="true">
                  <span className="w-4 h-4 rounded-full bg-[#ff5f57]" />
                  <span className="w-4 h-4 rounded-full bg-[#ffbd2e]" />
                  <span className="w-4 h-4 rounded-full bg-[#28c840]" />
                </div>

                <span className="text-[#7f8cb2] text-base">portfolio.ts</span>
              </header>

              <div
                role="region"
                aria-label={t("hero.profileCodeLabel")}
                className="space-y-1 text-base leading-[1.6]"
              >
                {codeLines.map((line) => (
                  <div
                    key={line.number}
                    className="grid grid-cols-[36px_1fr] items-start gap-4"
                  >
                    <span className="line-number text-[#7f8cb2] text-right">
                      {line.number}
                    </span>
                    <code>{line.content}</code>
                  </div>
                ))}
              </div>

              <div className="h-px bg-[#1b2743] my-8" />

              <div className="flex items-center justify-between gap-6 text-center">
                {stats.map((item) => {
                  const [num, plus] = item.value.split("+");

                  return (
                    <div key={item.label} className="flex-1">
                      <p className="text-4xl font-black leading-none">
                        <span className="text-white">{num}</span>
                        <span className="text-[#00ffee]">
                          {plus ? "+" : ""}
                        </span>
                      </p>
                      <p className="mt-2 text-xs tracking-[0.12em] text-[#8d99bc]">
                        {item.label}
                      </p>
                    </div>
                  );
                })}
              </div>
            </article>
          </aside>
        </div>
      </div>
    </section>
  );
};
