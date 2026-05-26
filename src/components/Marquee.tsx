"use client";
import { useTranslations } from "next-intl";

export default function Marquee() {
  const t = useTranslations("Marquee");
  const marqueeItems = [
    t("item_1"),
    t("item_2"),
    t("item_3"),
    t("item_4"),
    t("item_5"),
    t("item_6"),
  ];

  return (
    <div className="bg-trigo py-4 overflow-hidden select-none border-y border-tabaco/10">
      <div className="flex w-max animate-marquee whitespace-nowrap">
        {/* Render duplicate arrays of items to create seamless loop */}
        {[...Array(4)].map((_, groupIndex) => (
          <div key={groupIndex} className="flex items-center gap-10 px-5">
            {marqueeItems.map((item, index) => (
              <div key={index} className="flex items-center gap-10">
                <span className="font-display font-medium text-xs md:text-sm tracking-[0.2em] uppercase text-tabaco">
                  {item}
                </span>
                <span className="text-tabaco/40 text-lg font-bold">&bull;</span>
              </div>
            ))}
          </div>
        ))}
      </div>

      <style jsx global>{`
        @keyframes marquee {
          0% {
            transform: translateX(0%);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        .animate-marquee {
          animation: marquee 25s linear infinite;
        }
      `}</style>
    </div>
  );
}
