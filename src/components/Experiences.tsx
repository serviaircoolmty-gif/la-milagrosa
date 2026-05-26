import { useTranslations } from "next-intl";
import Image from "next/image";
import { Link } from "@/navigation";

export default function Experiences() {
  const t = useTranslations("Experiences");
  const experiences = [
    {
      id: "academia-de-polo",
      tag: t("card_1_tag"),
      title: t("card_1_title"),
      desc: t("card_1_desc"),
      img: "/img/polo-lesson.jpg",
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
      img: "/img/polo-match.png",
    },
  ];

  return (
    <section id="exp" className="py-24 px-6 md:px-16 bg-arena-light">
      <div className="text-center max-w-[650px] mx-auto mb-16">
        <span className="text-trigo text-[0.65rem] tracking-[0.45em] uppercase block mb-5 font-semibold">
          {t("tag")}
        </span>
        <h2 className="font-display text-3xl md:text-5xl font-normal mb-4 text-tabaco">
          {t("title")}
        </h2>
        <p className="font-editorial text-lg text-text-light leading-relaxed">
          {t("subtitle")}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
        {experiences.map((exp, index) => (
          <Link
            key={index}
            href={`/experiencias/${exp.id}`}
            className="group relative h-[380px] sm:h-[480px] overflow-hidden cursor-pointer shadow-lg rounded-sm block"
          >
            {/* Hover Scaling Image */}
            <div className="absolute inset-0 z-0">
              <Image
                src={exp.img}
                alt={exp.title}
                fill
                className="object-cover transition-transform duration-800 ease-out group-hover:scale-106"
              />
            </div>

            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-tabaco/90 via-transparent to-transparent z-10 p-8 flex flex-col justify-end" />

            {/* Card Text Content */}
            <div className="absolute inset-x-0 bottom-0 p-8 z-20 flex flex-col">
              <span
                className="text-trigo text-[0.55rem] tracking-[0.3em] uppercase mb-2 font-semibold"
                dangerouslySetInnerHTML={{ __html: exp.tag }}
              />
              <h3 className="font-display text-xl md:text-2xl text-arena font-normal mb-2">
                {exp.title}
              </h3>
              <p
                className="font-editorial text-sm text-arena/70 leading-relaxed max-w-[320px]"
                dangerouslySetInnerHTML={{ __html: exp.desc }}
              />
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
