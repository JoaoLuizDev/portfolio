import { FormEvent, useState } from "react";
import { Button } from "../../../../components/ui/button";
import { Input } from "../../../../components/ui/input";
import { Textarea } from "../../../../components/ui/textarea";
import { useI18n } from "../../../../i18n/I18nProvider";

const CONTACT_EMAIL = "contato@joaoluiztech.com.br";

const socialLinks = [
  {
    name: "LinkedIn",
    icon: "/linkedin-square-logo-60-2.png",
    alt: "Linkedin square logo",
  },
  {
    name: "Gmail",
    icon: "/gmail-logo-60--1--2.png",
    alt: "Gmail logo",
  },
  {
    name: "YouTube",
    icon: "/youtube-logo-60-2.png",
    alt: "Youtube logo",
  },
  {
    name: "Instagram",
    icon: "/instagram-alt-logo-60-2.png",
    alt: "Instagram alt logo",
  },
  {
    name: "GitHub",
    icon: "/github-logo-60-2.png",
    alt: "Github logo",
  },
  {
    name: "WhatsApp",
    icon: "/whatsapp-square-logo-60-2.png",
    alt: "Whatsapp square logo",
  },
];

export const FooterSection = (): JSX.Element => {
  const { t } = useI18n();
  const [submitMessage, setSubmitMessage] = useState<string>("");
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle");
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const form = event.currentTarget;
    const formData = new FormData(form);

    const name = String(formData.get("name") ?? "").trim();
    const email = String(formData.get("email") ?? "").trim();
    const message = String(formData.get("message") ?? "").trim();

    if (!name || !email || !message) {
      setSubmitStatus("error");
      setSubmitMessage(t("footer.fillAllFields"));
      return;
    }

    try {
      setIsSubmitting(true);
      setSubmitStatus("idle");
      setSubmitMessage(t("footer.sendingMessage"));

      const response = await fetch(`https://formsubmit.co/ajax/${CONTACT_EMAIL}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name,
          email,
          message,
          _replyto: email,
          _subject: `Contato via portfólio - ${name}`,
          _captcha: "false",
          _template: "table",
        }),
      });

      const data = (await response.json()) as { success?: string; message?: string };

      if (!response.ok) {
        throw new Error(data.message ?? "Falha ao enviar a mensagem.");
      }

      setSubmitStatus("success");
      setSubmitMessage(t("footer.sendSuccess"));
      form.reset();
    } catch {
      setSubmitStatus("error");
      setSubmitMessage(t("footer.sendError"));
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <footer className="relative w-full py-16 bg-transparent overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          <div className="flex justify-center lg:justify-start">
            <img
              className="w-full max-w-[400px] h-auto"
              alt="Email campaign amico"
              src="/email-campaign-amico-1.png"
            />
          </div>

          <section id="contact-section" className="p-1 sm:p-2 scroll-mt-28">
            <h2 className="text-white text-2xl font-bold tracking-[-0.01em] mb-6">
              {t("footer.contactTitle")}
            </h2>

            <form className="flex flex-col gap-4" onSubmit={handleSubmit} noValidate>
              <Input
                type="text"
                name="name"
                aria-label={t("footer.nameLabel")}
                placeholder={t("footer.namePlaceholder")}
                required
                className="w-full h-12 rounded-[14px] border border-[#00d7c2]/55 bg-[#101827] px-4 text-[#eaf3ff] text-sm placeholder:text-[#7b8aa8] placeholder:font-normal transition-[border-color,box-shadow,background-color] duration-300 ease-out focus:outline-none focus-visible:outline-none focus:border-[#00f2d0] focus:shadow-[0_0_0_1px_rgba(0,242,208,0.45),0_0_18px_rgba(0,242,208,0.16)] focus:bg-[#101b2c]"
              />

              <Input
                type="email"
                name="email"
                aria-label={t("footer.emailLabel")}
                placeholder={t("footer.emailPlaceholder")}
                required
                className="w-full h-12 rounded-[14px] border border-[#00d7c2]/55 bg-[#101827] px-4 text-[#eaf3ff] text-sm placeholder:text-[#7b8aa8] placeholder:font-normal transition-[border-color,box-shadow,background-color] duration-300 ease-out focus:outline-none focus-visible:outline-none focus:border-[#00f2d0] focus:shadow-[0_0_0_1px_rgba(0,242,208,0.45),0_0_18px_rgba(0,242,208,0.16)] focus:bg-[#101b2c]"
              />

              <Textarea
                name="message"
                aria-label={t("footer.messageLabel")}
                placeholder={t("footer.messagePlaceholder")}
                required
                className="w-full min-h-[150px] rounded-[14px] border border-[#00d7c2]/55 bg-[#101827] px-4 py-3 text-[#eaf3ff] text-sm placeholder:text-[#7b8aa8] placeholder:font-normal resize-none transition-[border-color,box-shadow,background-color] duration-300 ease-out focus:outline-none focus-visible:outline-none focus:border-[#00f2d0] focus:shadow-[0_0_0_1px_rgba(0,242,208,0.45),0_0_18px_rgba(0,242,208,0.16)] focus:bg-[#101b2c]"
              />

              <Button
                type="submit"
                disabled={isSubmitting}
                className="mt-2 w-full h-[54px] rounded-[14px] border border-[#00f2d0]/70 bg-[#11ebcf] text-[#041117] font-semibold text-base tracking-[0.03em] shadow-[0_0_18px_rgba(0,242,208,0.2)] transition-[transform,box-shadow,background-color] duration-300 ease-out hover:bg-[#1af5da] hover:shadow-[0_0_22px_rgba(0,242,208,0.28)] disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {isSubmitting ? t("footer.sending") : t("footer.send")}
              </Button>

              {submitMessage ? (
                <p
                  className={`text-sm mt-1 ${
                    submitStatus === "error" ? "text-[#ff9ea3]" : "text-[#9fdad3]"
                  }`}
                >
                  {submitMessage}
                </p>
              ) : null}
            </form>
          </section>
        </div>

        <div className="flex justify-center gap-8 mt-16 mb-8">
          {socialLinks.map((social, index) => (
            <button
              key={index}
              className="w-[55px] h-[53px] rounded-[27.5px] border-[3px] border-[#00ffee] flex items-center justify-center transform-gpu transition-[transform,box-shadow,background-color] duration-[350ms] ease-out hover:scale-[1.08] hover:bg-[#00ffee]/10 hover:shadow-[0_0_14px_rgba(0,255,238,0.28)]"
              aria-label={social.name}
            >
              <img
                className="w-10 h-10 object-cover"
                alt={social.alt}
                src={social.icon}
              />
            </button>
          ))}
        </div>

        <div className="text-center [font-family:'Inter',Helvetica] font-extrabold text-[#d9d9d9] text-xs tracking-[0] leading-[normal]">
          {t("footer.copyright")}
        </div>
      </div>
    </footer>
  );
};
