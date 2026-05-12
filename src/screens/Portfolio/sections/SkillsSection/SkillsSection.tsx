import { Button } from "../../../../components/ui/button";
import { Card, CardContent } from "../../../../components/ui/card";

const certifications = [
  {
    image: "..//frame-22.png",
    alt: "Certification 1",
  },
  {
    image: "..//frame-23.png",
    alt: "Certification 2",
  },
  {
    image: "/frame-24.png",
    alt: "Certification 3",
  },
];

export const SkillsSection = (): JSX.Element => {
  return (
    <section className="relative w-full py-12">
      <div className="flex flex-col items-center gap-8">
        <h2 className="[font-family:'Inter',Helvetica] font-bold text-[#d9d9d9] text-2xl tracking-[0] leading-normal">
          Certificações
        </h2>

        <div className="flex flex-wrap justify-center gap-6">
          {certifications.map((cert, index) => (
            <Card
              key={index}
              className="w-40 h-[145px] bg-white rounded-[20px] border-0"
            >
              <CardContent className="p-2.5 flex items-center justify-center h-full">
                <div
                  className="w-[120px] h-[120px] rounded-[20px] bg-cover bg-center bg-no-repeat"
                  style={{ backgroundImage: `url(${cert.image})` }}
                  role="img"
                  aria-label={cert.alt}
                />
              </CardContent>
            </Card>
          ))}
        </div>

        <Button className="bg-[#00ffee] hover:bg-[#00ffee]/90 text-black [font-family:'Inter',Helvetica] font-bold text-sm border border-white rounded-[20px] h-[33px] px-[18px]">
          Todas certificações
        </Button>
      </div>
    </section>
  );
};
