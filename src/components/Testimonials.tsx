import { useTranslations } from "next-intl";

export default function Testimonials() {
  const t = useTranslations("Testimonials");
  const testimonials = [
    {
      quote: t("quote_1"),
      author: t("author_1"),
    },
    {
      quote: t("quote_2"),
      author: t("author_2"),
    },
    {
      quote: t("quote_3"),
      author: t("author_3"),
    },
  ];

  return (
    <section className="py-24 px-6 md:px-16 bg-cuero text-arena text-center">
      <div className="max-w-[650px] mx-auto mb-12">
        <span className="text-trigo text-[0.65rem] tracking-[0.45em] uppercase font-semibold mb-3 block">
          {t("tag")}
        </span>
        <h2 className="font-display text-3xl md:text-5xl font-normal">
          {t("title")}
        </h2>
      </div>

      <div className="max-w-3xl mx-auto flex flex-col items-center">
        {testimonials.map((item, index) => (
          <div key={index} className="w-full">
            <p
              className="font-editorial text-xl md:text-3xl font-light italic leading-relaxed text-arena/90 max-w-[750px] mx-auto mb-7"
              dangerouslySetInnerHTML={{ __html: item.quote }}
            />
            <p
              className="text-[0.7rem] tracking-[0.2em] uppercase text-trigo font-semibold mb-10"
              dangerouslySetInnerHTML={{ __html: item.author }}
            />
            {index < testimonials.length - 1 && (
              <div className="w-10 h-[1px] bg-silla mx-auto mb-10" />
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
