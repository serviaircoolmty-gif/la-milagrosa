import { useTranslations } from "next-intl";
import Image from "next/image";
import { Link } from "@/navigation";

export default function Horses() {
  const t = useTranslations("Horses");

  return (
    <section id="caballos" className="py-24 px-6 md:px-16 bg-cream">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
        {/* Left Column: Text copy */}
        <div className="flex flex-col items-start">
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
          
          <Link
            href="/caballos"
            className="px-10 py-[0.9rem] bg-trigo text-tabaco text-[0.7rem] tracking-widest uppercase font-semibold transition-all duration-400 hover:bg-trigo-light hover:-translate-y-0.5 shadow-md inline-block"
          >
            {t("cta")}
          </Link>
        </div>

        {/* Right Column: Portrait image */}
        <div className="relative h-[350px] sm:h-[450px] md:h-[500px] w-full overflow-hidden shadow-lg rounded-sm">
          <Image
            src="/img/horse-portrait.jpg"
            alt="Caballos de polo argentinos"
            fill
            className="object-cover object-center"
          />
        </div>
      </div>
    </section>
  );
}
