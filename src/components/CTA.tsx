import { useTranslations } from "next-intl";
import Image from "next/image";

export default function CTA() {
  const t = useTranslations("CTA");

  return (
    <section id="contact" className="relative py-36 px-6 md:px-16 text-center text-arena overflow-hidden">
      {/* Background Image and overlay */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/img/polo-match.png"
          alt="CTA background"
          fill
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-tabaco/55 to-tabaco/80" />
      </div>

      <div className="relative z-10 max-w-[650px] mx-auto flex flex-col items-center">
        <h2 className="font-display text-4xl md:text-5xl font-normal mb-5">
          {t("title_1")}{" "}
          <em className="not-italic text-trigo font-serif">{t("title_italic")}</em>
        </h2>
        <p className="font-editorial text-lg text-arena/65 leading-relaxed mb-10 max-w-[500px]">
          {t("subtitle")}
        </p>

        <div className="flex flex-col gap-4 w-full sm:w-auto items-center">
          <a
            href="https://www.instagram.com/lamilagrosa.polo"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto px-12 py-[0.9rem] bg-trigo text-tabaco text-[0.7rem] tracking-widest uppercase font-semibold transition-all duration-400 hover:bg-trigo-light hover:-translate-y-0.5 shadow-md inline-block"
          >
            {t("instagram")}
          </a>
          <a
            href="https://wa.me/5491100000000" // Add WhatsApp placeholder link
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto px-12 py-[0.9rem] bg-transparent text-arena text-[0.7rem] tracking-widest uppercase font-semibold border border-arena/35 transition-all duration-400 hover:border-trigo hover:text-trigo inline-block"
          >
            {t("whatsapp")}
          </a>
        </div>

        <p className="mt-10 text-xs md:text-sm text-arena/40 font-editorial tracking-wider">
          La Milagrosa Polo Club &middot; Argentina
        </p>
      </div>
    </section>
  );
}
