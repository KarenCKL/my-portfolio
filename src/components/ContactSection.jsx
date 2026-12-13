import {
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Github,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export const ContactSection = () => {
  const { t } = useLanguage();

  return (
    <section id="contact" className="py-24 px-4 relative bg-secondary/30">
      <div className="container mx-auto max-w-5xl">
        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">
          {t.contact.title1} <span className="text-primary">{t.contact.title2}</span>
        </h2>
        <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
  {t.contact.subtitle}
  <span className="text-primary font-semibold">
    {t.contact.subtitleHighlight}
  </span>
</p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div className="space-y-8">
            <h3 className="text-2xl font-semibold mb-15">
              {" "}
              {t.contact.infoTitle}
            </h3>
            <div className="space-y-6 justify-center">
              <div className="flex items-start space-x-4">
                <div className="p-3 rounded-full bg-primary/10">
                  <Mail className="h-6 w-6 text-primary" />{" "}
                </div>
                <div>
                  <h4 className="font-medium"> {t.contact.email}</h4>
                  <a
                    href="mailto:karenckl2015@gmail.com"
                    className="text-muted-foreground hover:text-primary transition-colors"
                  >
                    karenckl2015@gmail.com
                  </a>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <div className="p-3 rounded-full bg-primary/10">
                  <Phone className="h-6 w-6 text-primary" />{" "}
                </div>
                <div>
                  <h4 className="font-medium"> {t.contact.phone}</h4>
                  <a
                    href="tel:+16137008957"
                    className="text-muted-foreground hover:text-primary transition-colors"
                  >
                    +1 (613) 700-8957
                  </a>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <div className="p-3 rounded-full bg-primary/10">
                  <MapPin className="h-6 w-6 text-primary" />{" "}
                </div>
                <div>
                  <h4 className="font-medium"> {t.contact.location}</h4>
                  <a className="text-muted-foreground hover:text-primary transition-colors">
                    {t.contact.locationValue}
                  </a>
                </div>
              </div>
            </div>

            <div className="pt-8">
              <h4 className="font-medium mb-4"> {t.contact.connectTitle}</h4>
             <div className="flex space-x-4 justify-center">
  <a href="https://www.linkedin.com/in/karen-chan-kwong-lun/" target="_blank" rel="noopener noreferrer">
    <Linkedin />
  </a>
  <a href="https://github.com/KarenCKL" target="_blank" rel="noopener noreferrer">
    <Github />
  </a>
  <a href="https://www.instagram.com/karenckl987/" target="_blank" rel="noopener noreferrer">
    <Instagram />
  </a>
</div>
            </div>
          </div>

          <div className="bg-card p-8 rounded-lg shadow-xs border border-border flex min-h-72 flex-col items-center justify-center text-center">
            <div className="mb-5 rounded-full bg-primary/10 p-4">
              <Mail className="h-8 w-8 text-primary" aria-hidden="true" />
            </div>
            <h3 className="text-2xl font-semibold mb-3">{t.contact.formTitle}</h3>
            <p className="text-muted-foreground mb-6 max-w-sm">
              {t.contact.emailAppDescription}
            </p>
            <a
              href="mailto:karenckl2015@gmail.com"
              className="cosmic-button inline-flex items-center justify-center gap-2"
            >
              <Mail size={16} aria-hidden="true" />
              {t.contact.composeEmail}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
