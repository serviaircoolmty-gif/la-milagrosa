"use client";
import React from "react";
import { useTranslations } from "next-intl";
import { Link } from "@/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Image from "next/image";

export default function BlogListingPage() {
  const t = useTranslations("Blog");

  const articles = [
    {
      id: "arte-elegir-polo-pony",
      title: t("art1_title"),
      desc: t("art1_desc"),
      img: "/img/horse-portrait.jpg",
      date: "May 12, 2026",
      author: "Adolfo Cambiaso"
    },
    {
      id: "dia-de-campo",
      title: t("art2_title"),
      desc: t("art2_desc"),
      img: "/img/asado.jpg",
      date: "April 28, 2026",
      author: "Sofia Lopez"
    },
    {
      id: "genetica-polo-argentino",
      title: t("art3_title"),
      desc: t("art3_desc"),
      img: "/img/horse-action.jpg",
      date: "March 15, 2026",
      author: "Ignacio Novillo"
    }
  ];

  return (
    <>
      <Navbar />
      <main className="flex-1 bg-arena-light pt-28">
        
        {/* Banner */}
        <section className="relative h-[250px] md:h-[350px] flex items-center justify-center text-arena overflow-hidden">
          <Image
            src="/img/polo-match.png"
            alt="La Milagrosa Journal"
            fill
            priority
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-tabaco/65 backdrop-blur-[2px]" />
          <div className="relative z-10 text-center px-4">
            <h1 className="font-display text-4xl md:text-6xl font-normal tracking-wide mb-3">
              {t("title")}
            </h1>
            <p className="font-editorial text-base md:text-xl text-arena/80 tracking-wide">
              {t("subtitle")}
            </p>
          </div>
        </section>

        {/* Blog Posts Grid */}
        <section className="py-20 px-6 md:px-16 max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {articles.map((article) => (
              <article
                key={article.id}
                className="group bg-cream border border-arena/15 flex flex-col justify-between overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 rounded-sm"
              >
                <div>
                  <div className="relative h-60 overflow-hidden">
                    <Image
                      src={article.img}
                      alt={article.title}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-8">
                    <div className="flex gap-4 mb-3 text-[0.6rem] uppercase tracking-widest font-semibold text-trigo">
                      <span>{article.date}</span>
                      <span>&bull;</span>
                      <span>{article.author}</span>
                    </div>
                    <h3 className="font-display text-xl font-normal text-tabaco mb-4 leading-snug group-hover:text-trigo transition-colors duration-300">
                      {article.title}
                    </h3>
                    <p className="font-editorial text-sm text-text-light/80 leading-relaxed">
                      {article.desc}
                    </p>
                  </div>
                </div>

                <div className="p-8 pt-0">
                  <Link
                    href={`/blog/${article.id}`}
                    className="inline-block w-full text-center py-3 bg-transparent hover:bg-tabaco text-tabaco hover:text-arena text-[0.65rem] tracking-widest uppercase font-semibold border border-tabaco/25 transition-all duration-300"
                  >
                    {t("read_more")}
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </section>

      </main>
      <Footer />
    </>
  );
}
