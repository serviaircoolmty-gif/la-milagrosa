"use client";
import React, { useState } from "react";
import { useTranslations } from "next-intl";
import { Link } from "@/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Image from "next/image";

export default function HorsesCatalogPage() {
  const t = useTranslations("HorsesCatalog");
  const [selectedGender, setSelectedGender] = useState<"all" | "mare" | "gelding">("all");

  const horses = [
    {
      id: "milagrosa-tango",
      name: "Milagrosa Tango",
      genderKey: "gender_gelding",
      genderVal: "gelding",
      age: 7,
      desc: t("tango_desc"),
      img: "/img/horse-portrait.jpg",
    },
    {
      id: "milagrosa-pampa",
      name: "Milagrosa Pampa",
      genderKey: "gender_mare",
      genderVal: "mare",
      age: 6,
      desc: t("pampa_desc"),
      img: "/img/horse-action.jpg",
    },
    {
      id: "milagrosa-zamba",
      name: "Milagrosa Zamba",
      genderKey: "gender_mare",
      genderVal: "mare",
      age: 8,
      desc: t("zamba_desc"),
      img: "/img/horse-portrait.jpg",
    },
  ];

  const filteredHorses = selectedGender === "all" 
    ? horses 
    : horses.filter(h => h.genderVal === selectedGender);

  return (
    <>
      <Navbar />
      <main className="flex-1 bg-arena-light pt-28">
        
        {/* Banner */}
        <section className="relative h-[250px] md:h-[350px] flex items-center justify-center text-arena overflow-hidden">
          <Image
            src="/img/horse-action.jpg"
            alt="Polo Horses"
            fill
            priority
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-tabaco/60 backdrop-blur-[2px]" />
          <div className="relative z-10 text-center px-4">
            <h1 className="font-display text-4xl md:text-6xl font-normal tracking-wide mb-3">
              {t("title")}
            </h1>
            <p className="font-editorial text-base md:text-xl text-arena/80 tracking-wide">
              {t("subtitle")}
            </p>
          </div>
        </section>

        {/* Catalog Section */}
        <section className="py-20 px-6 md:px-16 max-w-7xl mx-auto">
          
          {/* Gender Filters */}
          <div className="flex justify-center gap-4 mb-16">
            <button
              onClick={() => setSelectedGender("all")}
              className={`px-6 py-2.5 text-[0.65rem] tracking-widest uppercase font-semibold border transition-all duration-300 ${
                selectedGender === "all"
                  ? "bg-tabaco border-tabaco text-arena"
                  : "border-tabaco/20 text-tabaco hover:border-tabaco"
              }`}
            >
              {t("filter_all")}
            </button>
            <button
              onClick={() => setSelectedGender("mare")}
              className={`px-6 py-2.5 text-[0.65rem] tracking-widest uppercase font-semibold border transition-all duration-300 ${
                selectedGender === "mare"
                  ? "bg-tabaco border-tabaco text-arena"
                  : "border-tabaco/20 text-tabaco hover:border-tabaco"
              }`}
            >
              {t("gender_mare")}
            </button>
            <button
              onClick={() => setSelectedGender("gelding")}
              className={`px-6 py-2.5 text-[0.65rem] tracking-widest uppercase font-semibold border transition-all duration-300 ${
                selectedGender === "gelding"
                  ? "bg-tabaco border-tabaco text-arena"
                  : "border-tabaco/20 text-tabaco hover:border-tabaco"
              }`}
            >
              {t("gender_gelding")}
            </button>
          </div>

          {/* Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {filteredHorses.map((horse) => (
              <div
                key={horse.id}
                className="group bg-cream border border-arena/15 flex flex-col justify-between overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 rounded-sm"
              >
                <div>
                  <div className="relative h-72 overflow-hidden">
                    <Image
                      src={horse.img}
                      alt={horse.name}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <span className="absolute top-4 left-4 bg-tabaco text-arena text-[0.6rem] font-semibold tracking-widest uppercase px-3 py-1 shadow-sm">
                      {t(horse.genderKey)}
                    </span>
                  </div>
                  <div className="p-8">
                    <h3 className="font-display text-2xl font-normal text-tabaco mb-3">
                      {horse.name}
                    </h3>
                    <div className="flex gap-4 mb-4 text-[0.65rem] uppercase tracking-wider font-semibold text-trigo">
                      <span>{t("breed_val")}</span>
                      <span>&bull;</span>
                      <span>{horse.age} {t("years")}</span>
                    </div>
                    <p className="font-editorial text-sm text-text-light/80 leading-relaxed">
                      {horse.desc}
                    </p>
                  </div>
                </div>

                <div className="p-8 pt-0">
                  <Link
                    href={`/caballos/${horse.id}`}
                    className="inline-block w-full text-center py-3 bg-transparent hover:bg-tabaco text-tabaco hover:text-arena text-[0.65rem] tracking-widest uppercase font-semibold border border-tabaco/25 transition-all duration-300"
                  >
                    {t("details_btn")}
                  </Link>
                </div>
              </div>
            ))}
          </div>

        </section>
      </main>
      <Footer />
    </>
  );
}
