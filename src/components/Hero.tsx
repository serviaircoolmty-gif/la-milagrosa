"use client";
import Image from "next/image";
import { useTranslations } from "next-intl";

export default function Hero() {
  const t = useTranslations("Hero");
  return (
    <section className="h-screen relative flex items-center justify-center overflow-hidden">
      {/* Background Image with Zoom animation */}
      <div className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat animate-hero-zoom">
        <Image
          src="/img/hero-rider.png"
          alt="Hero background"
          fill
          priority
          className="object-cover object-center"
        />
        {/* Overlay gradient */}
        <div className="absolute inset-0 bg-gradient-to-b from-tabaco/65 via-tabaco/10 to-tabaco/75" />
      </div>

      <div className="relative z-10 text-center text-arena max-w-[850px] px-6 flex flex-col items-center">
        <p 
          className="text-[0.65rem] tracking-[0.6em] uppercase text-trigo mb-8 opacity-0 animate-fade-up"
          dangerouslySetInnerHTML={{ __html: t("tagline") }}
        />
        
        <div className="relative w-36 h-36 mb-6 opacity-0 animate-fade-up [animation-delay:0.5s]">
          <Image
            src="/img/logo.png"
            alt="La Milagrosa Polo Club"
            fill
            className="object-contain"
          />
        </div>

        <h1 className="font-display text-5xl md:text-7xl font-normal leading-[0.95] mb-5 opacity-0 animate-fade-up [animation-delay:0.7s]">
          La <em className="not-italic text-trigo font-serif">Milagrosa</em>
        </h1>

        <div className="w-20 h-[1px] bg-trigo mx-auto mb-7 opacity-0 animate-fade-up [animation-delay:0.9s]" />

        <p className="font-editorial text-lg md:text-xl font-light leading-relaxed text-arena/85 max-w-[550px] mx-auto mb-12 opacity-0 animate-fade-up [animation-delay:1s]">
          {t("subtitle")}
        </p>

        <div className="flex gap-5 justify-center flex-wrap opacity-0 animate-fade-up [animation-delay:1.2s]">
          <a
            href="#contact"
            className="px-11 py-[0.9rem] bg-trigo text-tabaco text-[0.7rem] tracking-widest uppercase font-semibold transition-all duration-400 hover:bg-trigo-light hover:-translate-y-0.5 shadow-md"
          >
            {t("cta_book")}
          </a>
          <a
            href="#exp"
            className="px-11 py-[0.9rem] bg-transparent text-arena text-[0.7rem] tracking-widest uppercase font-semibold border border-arena/35 transition-all duration-400 hover:border-trigo hover:text-trigo"
          >
            {t("cta_discover")}
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 text-center opacity-0 animate-fade-up [animation-delay:1.6s]">
        <span className="block text-[0.55rem] tracking-[0.35em] uppercase text-arena/50 mb-3 select-none">
          {t("scroll")}
        </span>
        <div className="w-[1px] h-[45px] bg-arena/20 mx-auto relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1/2 bg-trigo animate-[scrollLine_2s_infinite_ease-in-out]" />
        </div>
      </div>

      <style jsx global>{`
        @keyframes scrollLine {
          0% {
            transform: translateY(-100%);
          }
          50% {
            transform: translateY(100%);
          }
          100% {
            transform: translateY(200%);
          }
        }
      `}</style>
    </section>
  );
}
