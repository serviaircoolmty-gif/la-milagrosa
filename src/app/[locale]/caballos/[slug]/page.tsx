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

const horseData = {
  "milagrosa-tango": {
    name: "Milagrosa Tango",
    genderKey: "gender_gelding",
    age: 7,
    descKey: "tango_desc",
    img: "/img/horse-portrait.jpg",
    height: "15.1 hh",
    suitabilityKey: "tango_suitability"
  },
  "milagrosa-pampa": {
    name: "Milagrosa Pampa",
    genderKey: "gender_mare",
    age: 6,
    descKey: "pampa_desc",
    img: "/img/horse-action.jpg",
    height: "15.0 hh",
    suitabilityKey: "pampa_suitability"
  },
  "milagrosa-zamba": {
    name: "Milagrosa Zamba",
    genderKey: "gender_mare",
    age: 8,
    descKey: "zamba_desc",
    img: "/img/horse-portrait.jpg",
    height: "15.2 hh",
    suitabilityKey: "zamba_suitability"
  }
} as const;

export default async function HorseDetailPage({ params }: PageProps) {
  const { slug } = await params;

  if (!(slug in horseData)) {
    notFound();
  }

  const horse = horseData[slug as keyof typeof horseData];
  const t = await getTranslations("HorsesCatalog");

  return (
    <>
      <Navbar />
      <main className="flex-1 bg-arena-light pt-28">
        
        {/* Hero Section */}
        <section className="relative h-[400px] md:h-[500px] flex items-end text-arena overflow-hidden">
          <Image
            src={horse.img}
            alt={horse.name}
            fill
            priority
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-tabaco to-tabaco/40 z-0" />
          
          <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-16 pb-12 md:pb-16">
            <span className="inline-block bg-trigo text-tabaco text-[0.6rem] font-bold tracking-widest uppercase px-3.5 py-1.5 shadow-sm mb-4">
              {t(horse.genderKey)}
            </span>
            <h1 className="font-display text-4xl md:text-6xl font-normal tracking-wide mb-3">
              {horse.name}
            </h1>
            <p className="font-editorial text-lg text-arena/80 tracking-wide">
              {t("breed_val")} &bull; {horse.age} {t("years")}
            </p>
          </div>
        </section>

        {/* Horse Data Grid */}
        <section className="bg-tabaco text-arena border-y border-arena/10 py-6 px-6 md:px-16">
          <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
            <div>
              <span className="block text-[0.55rem] tracking-widest uppercase text-trigo font-semibold mb-1">
                {t("breed_label")}
              </span>
              <span className="font-display text-base font-medium">
                {t("breed_val")}
              </span>
            </div>
            <div>
              <span className="block text-[0.55rem] tracking-widest uppercase text-trigo font-semibold mb-1">
                {t("age_label")}
              </span>
              <span className="font-display text-base font-medium">
                {horse.age} {t("years")}
              </span>
            </div>
            <div>
              <span className="block text-[0.55rem] tracking-widest uppercase text-trigo font-semibold mb-1">
                {t("height_label")}
              </span>
              <span className="font-display text-base font-medium">
                {horse.height}
              </span>
            </div>
            <div>
              <span className="block text-[0.55rem] tracking-widest uppercase text-trigo font-semibold mb-1">
                {t("suitability_label")}
              </span>
              <span className="font-display text-base font-medium">
                {t(horse.suitabilityKey)}
              </span>
            </div>
          </div>
        </section>

        {/* Details & Action */}
        <section className="py-20 px-6 md:px-16 max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-16 items-start">
            
            {/* Description Text */}
            <div className="lg:col-span-2">
              <h2 className="font-display text-3xl text-tabaco mb-6 font-normal">
                {t("overview_title")}
              </h2>
              <p className="font-editorial text-lg md:text-xl text-text-light leading-relaxed mb-10">
                {t(horse.descKey)}
              </p>
              
              <Link
                href="/contacto"
                className="inline-block px-12 py-4 bg-trigo text-tabaco text-xs tracking-widest uppercase font-semibold transition-all duration-400 hover:bg-trigo-light hover:-translate-y-0.5 shadow-md"
              >
                {t("inquire_btn")}
              </Link>
            </div>

            {/* Side Card: Contact Directly */}
            <div className="bg-cream border border-arena/20 p-8 shadow-md rounded-sm">
              <h3 className="font-display text-xl text-tabaco mb-6 font-normal">
                {t("direct_contact_title")}
              </h3>
              <p className="font-editorial text-sm text-text-light/70 mb-6">
                {t("direct_contact_desc")}
              </p>
              
              <div className="flex flex-col gap-3">
                <a
                  href="https://wa.me/5491100000000"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full text-center py-3 bg-trigo hover:bg-trigo-light text-tabaco text-[0.65rem] tracking-widest uppercase font-semibold transition-all duration-300 rounded-sm"
                >
                  {t("whatsapp_inquiry")}
                </a>
                <a
                  href="mailto:info@lamilagrosa.com"
                  className="w-full text-center py-3 bg-transparent hover:bg-tabaco text-tabaco hover:text-arena text-[0.65rem] tracking-widest uppercase font-semibold border border-tabaco/20 transition-all duration-300 rounded-sm"
                >
                  {t("email_inquiry")}
                </a>
              </div>
            </div>

          </div>
        </section>

      </main>
      <Footer />
    </>
  );
}
