"use client";

import { useTranslations } from "next-intl";
import { useRouter, usePathname } from "@/navigation";
import { useLocale } from "next-intl";

export default function Languages() {
  const t = useTranslations("Languages");
  const router = useRouter();
  const pathname = usePathname();
  const currentLocale = useLocale();

  const languages = [
    { code: "es", name: "Español" },
    { code: "en", name: "English" },
    { code: "fr", name: "Français" },
    { code: "pt", name: "Português" },
    { code: "de", name: "Deutsch" },
    { code: "it", name: "Italiano" },
    { code: "ja", name: "日本語" },
    { code: "zh", name: "中文" },
    { code: "ar", name: "العربية" },
    { code: "ru", name: "Русский" },
    { code: "ko", name: "한국어" },
    { code: "hi", name: "हिन्दी" },
  ];

  const handleLocaleChange = (newLocale: string) => {
    router.replace(pathname, { locale: newLocale });
  };

  return (
    <section id="global" className="py-20 px-6 md:px-16 bg-arena text-center">
      <div className="max-w-3xl mx-auto mb-12">
        <span className="text-trigo text-[0.65rem] tracking-[0.4em] uppercase font-semibold mb-3 block">
          {t("tag")}
        </span>
        <h2 className="font-display text-3xl md:text-4xl font-normal text-tabaco mb-4">
          {t("title")}
        </h2>
        <p className="font-editorial text-lg text-text-light">
          {t("desc")}
        </p>
      </div>

      <div className="flex flex-wrap justify-center gap-3 max-w-[900px] mx-auto">
        {languages.map((lang) => {
          const isActive = currentLocale === lang.code;
          return (
            <button
              key={lang.code}
              onClick={() => handleLocaleChange(lang.code)}
              className={`px-6 py-3 border text-xs tracking-wider transition-all duration-300 rounded-sm shadow-sm font-medium ${
                isActive
                  ? "border-trigo bg-trigo text-tabaco"
                  : "border-arena bg-cream text-tabaco hover:border-trigo hover:bg-trigo/10"
              }`}
            >
              {lang.name}
            </button>
          );
        })}
      </div>
    </section>
  );
}
