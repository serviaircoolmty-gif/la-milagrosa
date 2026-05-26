import React from "react";
import { getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";
import { Link } from "@/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Image from "next/image";

interface PageProps {
  params: Promise<{ slug: string; locale: string }>;
}

const experienceData = {
  "academia-de-polo": {
    titleKey: "academy_title",
    subtitleKey: "academy_subtitle",
    descKey: "academy_desc",
    image: "/img/polo-match.png",
    durationKey: "academy_duration",
    levelKey: "academy_level",
    activityKeys: ["academy_act_1", "academy_act_2", "academy_act_3", "academy_act_4"]
  },
  "vida-de-campo": {
    titleKey: "country_title",
    subtitleKey: "country_subtitle",
    descKey: "country_desc",
    image: "/img/asado.jpg",
    durationKey: "country_duration",
    levelKey: "country_level",
    activityKeys: ["country_act_1", "country_act_2", "country_act_3", "country_act_4"]
  },
  "chukkers-y-torneos": {
    titleKey: "chukkers_title",
    subtitleKey: "chukkers_subtitle",
    descKey: "chukkers_desc",
    image: "/img/horse-action.jpg",
    durationKey: "chukkers_duration",
    levelKey: "chukkers_level",
    activityKeys: ["chukkers_act_1", "chukkers_act_2", "chukkers_act_3", "chukkers_act_4"]
  }
} as const;

export default async function ExperienceDetailPage({ params }: PageProps) {
  const { slug } = await params;
  
  if (!(slug in experienceData)) {
    notFound();
  }

  const data = experienceData[slug as keyof typeof experienceData];
  const t = await getTranslations("ExperienceDetail");
  const tNav = await getTranslations("Navbar");

  return (
    <>
      <Navbar />
      <main className="flex-1 bg-arena-light pt-28">
        
        {/* Hero Section */}
        <section className="relative h-[400px] md:h-[500px] flex items-end text-arena overflow-hidden">
          <Image
            src={data.image}
            alt={t(data.titleKey)}
            fill
            priority
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-tabaco to-tabaco/30 z-0" />
          
          <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-16 pb-12 md:pb-16">
            <h1 className="font-display text-4xl md:text-6xl font-normal tracking-wide mb-4">
              {t(data.titleKey)}
            </h1>
            <p className="font-editorial text-lg md:text-2xl text-arena/80 tracking-wide max-w-[700px]">
              {t(data.subtitleKey)}
            </p>
          </div>
        </section>

        {/* Info Ribbon */}
        <section className="bg-tabaco text-arena border-y border-arena/10 py-6 px-6 md:px-16">
          <div className="max-w-7xl mx-auto flex flex-wrap gap-10 md:gap-16">
            <div>
              <span className="block text-[0.6rem] tracking-widest uppercase text-trigo font-semibold mb-1">
                {t("duration_label")}
              </span>
              <span className="font-display text-lg font-medium">
                {t(data.durationKey)}
              </span>
            </div>
            <div>
              <span className="block text-[0.6rem] tracking-widest uppercase text-trigo font-semibold mb-1">
                {t("level_label")}
              </span>
              <span className="font-display text-lg font-medium">
                {t(data.levelKey)}
              </span>
            </div>
          </div>
        </section>

        {/* Description Section */}
        <section className="py-20 px-6 md:px-16 max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-16 items-start">
            
            {/* Description Text */}
            <div className="lg:col-span-2">
              <p className="font-editorial text-lg md:text-xl text-text-light leading-relaxed mb-8">
                {t(data.descKey)}
              </p>
              
              <Link
                href="/contacto"
                className="inline-block px-12 py-4 bg-trigo text-tabaco text-xs tracking-widest uppercase font-semibold transition-all duration-400 hover:bg-trigo-light hover:-translate-y-0.5 shadow-md"
              >
                {tNav("book")}
              </Link>
            </div>

            {/* Side Card: What's Included */}
            <div className="bg-cream border border-arena/20 p-8 shadow-md rounded-sm">
              <h3 className="font-display text-xl text-tabaco mb-6 font-normal">
                {t("includes_title")}
              </h3>
              <ul className="flex flex-col gap-4 list-none">
                {data.activityKeys.map((actKey, index) => (
                  <li key={index} className="flex items-center gap-3 text-sm text-text-light/80 font-editorial border-b border-arena/10 pb-3 last:border-0 last:pb-0">
                    <svg className="w-4 h-4 text-trigo flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7" />
                    </svg>
                    <span>{t(actKey)}</span>
                  </li>
                ))}
              </ul>
            </div>

          </div>
        </section>

      </main>
      <Footer />
    </>
  );
}
