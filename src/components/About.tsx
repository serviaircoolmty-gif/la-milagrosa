import { useTranslations } from "next-intl";
import Image from "next/image";

export default function About() {
  const t = useTranslations("About");

  return (
    <section id="about" className="py-20 px-6 md:px-16 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
      {/* Overlapping Images Container */}
      <div className="relative h-[350px] sm:h-[450px] md:h-[560px] w-full">
        {/* Image 1 (Behind) */}
        <div className="absolute top-0 left-0 w-[62%] h-[68%] overflow-hidden shadow-xl rounded-sm border-[5px] border-cream">
          <Image
            src="/img/caballos-mexico.jpg"
            alt="Caballos de polo en el campo"
            fill
            className="object-cover"
          />
        </div>
        {/* Image 2 (Overlapping in Front) */}
        <div className="absolute bottom-0 right-0 w-[52%] h-[52%] overflow-hidden shadow-2xl rounded-sm border-[5px] border-cream">
          <Image
            src="/img/pampa-sunset.png"
            alt="Campo argentino al atardecer"
            fill
            className="object-cover"
          />
        </div>
      </div>

      {/* Copy Content */}
      <div className="flex flex-col">
        <p className="text-trigo text-[0.65rem] tracking-[0.4em] uppercase font-semibold mb-3">
          {t("tag")}
        </p>
        <h2 className="font-display text-3xl md:text-5xl font-normal leading-tight text-tabaco mb-5">
          {t("title_1")}{" "}
          <em className="not-italic text-cuero font-serif">{t("title_italic")}</em>
        </h2>
        <div className="w-[60px] h-[1px] bg-trigo mb-8" />
        
        <p className="font-editorial text-lg leading-relaxed text-text-light mb-6">
          {t("para_1")}
        </p>
        <p className="font-editorial text-lg leading-relaxed text-text-light mb-10">
          {t("para_2")}
        </p>

        {/* Stats Grid */}
        <div className="grid grid-cols-3 gap-6 pt-10 border-t border-arena">
          <div>
            <span className="font-display text-4xl text-trigo block font-normal">
              {t("stat_days_val")}
            </span>
            <span className="text-[0.65rem] tracking-[0.15em] uppercase text-text-light mt-1 block">
              {t("stat_days_lbl")}
            </span>
          </div>
          <div>
            <span className="font-display text-4xl text-trigo block font-normal">
              {t("stat_lang_val")}
            </span>
            <span className="text-[0.65rem] tracking-[0.15em] uppercase text-text-light mt-1 block">
              {t("stat_lang_lbl")}
            </span>
          </div>
          <div>
            <span className="font-display text-4xl text-trigo block font-normal">
              {t("stat_levels_val")}
            </span>
            <span className="text-[0.65rem] tracking-[0.15em] uppercase text-text-light mt-1 block">
              {t("stat_levels_lbl")}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
