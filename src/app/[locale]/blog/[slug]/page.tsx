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

const articleData = {
  "arte-elegir-polo-pony": {
    titleKey: "art1_title",
    contentKey: "art1_content",
    img: "/img/horse-portrait.jpg",
    date: "May 12, 2026",
    author: "Adolfo Cambiaso",
    category: "Polo Equipment"
  },
  "dia-de-campo": {
    titleKey: "art2_title",
    contentKey: "art2_content",
    img: "/img/asado.jpg",
    date: "April 28, 2026",
    author: "Sofia Lopez",
    category: "Lifestyle"
  },
  "genetica-polo-argentino": {
    titleKey: "art3_title",
    contentKey: "art3_content",
    img: "/img/horse-action.jpg",
    date: "March 15, 2026",
    author: "Ignacio Novillo",
    category: "Genetics"
  }
} as const;

export default async function BlogDetailPage({ params }: PageProps) {
  const { slug } = await params;

  if (!(slug in articleData)) {
    notFound();
  }

  const article = articleData[slug as keyof typeof articleData];
  const t = await getTranslations("Blog");

  return (
    <>
      <Navbar />
      <main className="flex-1 bg-arena-light pt-28 pb-20">
        
        {/* Article Header */}
        <header className="max-w-4xl mx-auto px-6 pt-12 md:pt-16 text-center">
          <span className="text-[0.65rem] tracking-widest uppercase font-semibold text-trigo mb-4 inline-block">
            {article.category}
          </span>
          <h1 className="font-display text-3xl md:text-5xl font-normal text-tabaco leading-tight mb-6 max-w-3xl mx-auto">
            {t(article.titleKey)}
          </h1>
          
          <div className="flex justify-center items-center gap-4 text-xs font-semibold uppercase tracking-wider text-text-light/50 mb-10">
            <span>{t("date_label")}: {article.date}</span>
            <span>&bull;</span>
            <span>{t("author_label")}: {article.author}</span>
          </div>
        </header>

        {/* Large Article Image */}
        <div className="max-w-5xl mx-auto px-6 mb-16">
          <div className="relative h-[300px] md:h-[500px] overflow-hidden rounded-sm shadow-md border border-arena/10">
            <Image
              src={article.img}
              alt={t(article.titleKey)}
              fill
              priority
              className="object-cover"
            />
          </div>
        </div>

        {/* Article Body */}
        <article className="max-w-3xl mx-auto px-6">
          <div className="font-editorial text-lg md:text-xl text-text-light leading-relaxed space-y-6 first-letter:text-5xl first-letter:font-display first-letter:float-left first-letter:mr-3 first-letter:text-trigo first-letter:font-semibold first-letter:line-height-1">
            {t(article.contentKey)}
          </div>
          
          {/* Beautiful Quote style placeholder */}
          <div className="my-12 border-l-2 border-trigo pl-8 py-2">
            <p className="font-editorial text-xl italic text-tabaco/85">
              "El polo no es solo un deporte; es un arte donde la nobleza del caballo se encuentra con la pasión humana."
            </p>
          </div>

          <div className="border-t border-arena/20 pt-10 mt-16 flex justify-between items-center">
            <Link
              href="/blog"
              className="text-[0.65rem] tracking-widest uppercase font-semibold text-tabaco hover:text-trigo transition-colors duration-300 flex items-center gap-2"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M15 19l-7-7 7-7" />
              </svg>
              Volver al Journal
            </Link>
          </div>
        </article>

      </main>
      <Footer />
    </>
  );
}
