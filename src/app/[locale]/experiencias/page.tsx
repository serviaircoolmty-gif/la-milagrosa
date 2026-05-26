"use client";
import React from "react";
import { useTranslations } from "next-intl";
import { Link } from "@/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Image from "next/image";

export default function ExperiencesPage() {
  const t = useTranslations("Experiences");

  const cards = [
    {
      id: "academia-de-polo",
      tag: t("card_1_tag"),
      title: t("card_1_title"),
      desc: t("card_1_desc"),
      img: "/img/polo-match.png",
    },
    {
      id: "vida-de-campo",
      tag: t("card_2_tag"),
      title: t("card_2_title"),
      desc: t("card_2_desc"),
      img: "/img/asado.jpg",
    },
    {
      id: "chukkers-y-torneos",
      tag: t("card_3_tag"),
      title: t("card_3_title"),
      desc: t("card_3_desc"),
      img: "/img/horse-action.jpg",
    },
  ];

  return (
    <>
      <Navbar />
      <main className="flex-1 bg-arena-light pt-28">
        {/* Banner */}
        <section className="relative h-[250px] md:h-[350px] flex items-center justify-center text-arena overflow-hidden">
          <Image
            src="/img/hero-bg.jpg"
            alt="Experiences"
            fill
            priority
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-tabaco/60 backdrop-blur-[2px]" />
          <div className="relative z-10 text-center px-4">
            <h1 className="font-display text-4xl md:text-6xl font-normal tracking-wide mb-3">
              {t("tag")}
            </h1>
            <p className="font-editorial text-base md:text-xl text-arena/80 tracking-wide">
              {t("title")}
            </p>
          </div>
        </section>

        {/* List Grid */}
        <section className="py-20 px-6 md:px-16 max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {cards.map((card) => (
              <div
                key={card.id}
                className="group bg-cream border border-arena/15 flex flex-col justify-between overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 rounded-sm"
              >
                <div>
                  <div className="relative h-64 overflow-hidden">
                    <Image
                      src={card.img}
                      alt={card.title}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <span className="absolute top-4 left-4 bg-tabaco text-arena text-[0.6rem] font-semibold tracking-widest uppercase px-3 py-1 shadow-sm">
                      {card.tag}
                    </span>
                  </div>
                  <div className="p-8">
                    <h3 className="font-display text-2xl font-normal text-tabaco mb-4">
                      {card.title}
                    </h3>
                    <p className="font-editorial text-sm text-text-light/80 leading-relaxed">
                      {card.desc}
                    </p>
                  </div>
                </div>

                <div className="p-8 pt-0">
                  <Link
                    href={`/experiencias/${card.id}`}
                    className="inline-block w-full text-center py-3 bg-transparent hover:bg-tabaco text-tabaco hover:text-arena text-[0.65rem] tracking-widest uppercase font-semibold border border-tabaco/25 transition-all duration-300"
                  >
                    {t("cta_more")}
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
