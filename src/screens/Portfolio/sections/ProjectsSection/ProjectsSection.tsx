import { Button } from "../../../../components/ui/button";
import { Card, CardContent } from "../../../../components/ui/card";
import { Link } from "react-router-dom";

const projectsData = [
  {
    id: 1,
    title: "Jogo da Velha",
    image: "..//frame-22-1.png",
    githubUrl: "#",
    demoUrl: "#",
  },
  {
    id: 2,
    title: "Clínica",
    image: "..//frame-23-1.png",
    githubUrl: "#",
    demoUrl: "#",
  },
  {
    id: 3,
    title: "Acessível+",
    image: "..//frame-24-1.png",
    githubUrl: "#",
    demoUrl: "#",
  },
  {
    id: 4,
    title: "Jogo da Velha",
    image: "..//frame-26.png",
    githubUrl: "#",
    demoUrl: "#",
  },
  {
    id: 5,
    title: "Jogo da Velha",
    image: "..//frame-27.png",
    githubUrl: "#",
    demoUrl: "#",
  },
  {
    id: 6,
    title: "Decodificador de texto",
    image: "..//frame-28.png",
    githubUrl: "#",
    demoUrl: "#",
  },
];

export const ProjectsSection = (): JSX.Element => {
  return (
    <section className="relative w-full py-12 overflow-hidden">
      <div className="container mx-auto px-4">
        <h2 className="text-center [font-family:'Inter',Helvetica] font-bold text-[#d9d9d9] text-2xl tracking-[0] leading-[normal] mb-8">
          Trabalhos em destaque
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto mb-8">
          {projectsData.map((project) => (
            <Card
              key={project.id}
              className="bg-white rounded-[40px] border-[3px] border-[#00ffee] overflow-hidden"
            >
              <CardContent className="p-4 flex flex-col items-center">
                <div
                  className="w-[200px] h-[150px] rounded-[20px] bg-cover bg-center mb-4"
                  style={{ backgroundImage: `url(${project.image})` }}
                />
                <h3 className="[font-family:'Inter',Helvetica] font-bold text-black text-base tracking-[0] leading-[normal] text-center mb-4 min-h-[48px] flex items-center justify-center">
                  {project.title}
                </h3>
                <div className="flex gap-4">
                  <Button
                    asChild
                    className="bg-black hover:bg-black/90 rounded-[45px] shadow-[0px_4px_4px_#00000040] h-[37px] px-4"
                  >
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <span className="[font-family:'Inter',Helvetica] font-bold text-white text-xs tracking-[0] leading-[normal]">
                        GitHub
                      </span>
                    </a>
                  </Button>
                  <Button
                    asChild
                    className="bg-black hover:bg-black/90 rounded-[45px] shadow-[0px_4px_4px_#00000040] h-[37px] px-4"
                  >
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <span className="[font-family:'Inter',Helvetica] font-bold text-white text-xs tracking-[0] leading-[normal]">
                        Demo
                      </span>
                    </a>
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="flex justify-center">
          <Button asChild className="bg-[#00ffee] hover:bg-[#00ffee]/90 rounded-[20px] border border-white h-[34px] px-6">
            <Link to="/projetos">
              <span className="[font-family:'Inter',Helvetica] font-bold text-black text-sm tracking-[0] leading-[normal] whitespace-nowrap">
                Todos os trabalhos
              </span>
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
};
