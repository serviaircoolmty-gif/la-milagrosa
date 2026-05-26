"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { Link, useRouter, usePathname } from "@/navigation";

export default function Navbar() {
  const t = useTranslations("Navbar");
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();
  
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [langDropdownOpen, setLangDropdownOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 80);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleLocaleChange = (newLocale: "es" | "en" | "fr" | "pt" | "de" | "it" | "zh" | "ja" | "ar" | "ru" | "ko" | "hi") => {
    router.replace(pathname, { locale: newLocale });
  };

  const getLanguageLabel = (loc: string) => {
    switch (loc) {
      case "es": return "ES";
      case "en": return "EN";
      case "fr": return "FR";
      case "pt": return "PT";
      default: return loc.toUpperCase();
    }
  };

  const isHome = pathname === "/";
  const showDarkBg = scrolled || !isHome;
  const applyTextShadow = isHome && !scrolled;

  return (
    <>
      <nav
        id="nav"
        className={`fixed top-0 w-full z-[100] flex justify-between items-center transition-all duration-400 ease-in-out ${
          showDarkBg
            ? "bg-tabaco/96 py-4 px-6 md:px-16 backdrop-blur-md border-b border-arena/5"
            : "py-7 px-6 md:px-16 bg-transparent"
        }`}
      >
        <Link
          href="/"
          className="flex items-center gap-3 text-arena tracking-widest text-xl md:text-2xl font-display font-medium select-none"
          style={applyTextShadow ? { textShadow: "0 2px 6px rgba(42, 31, 20, 0.8)" } : undefined}
        >
          <div className="relative w-12 h-12 md:w-14 md:h-14 overflow-hidden rounded-sm shadow-md border border-arena/10">
            <Image
              src="/img/logo.png"
              alt="La Milagrosa Logo"
              fill
              className="object-contain bg-white"
            />
          </div>
          <span>
            La <em className="not-italic text-trigo font-serif">Milagrosa</em>
          </span>
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-10">
          <ul
            className="flex items-center gap-10 list-none"
            style={applyTextShadow ? { textShadow: "0 1px 4px rgba(42, 31, 20, 0.7)" } : undefined}
          >
            <li>
              <Link
                href="/#about"
                className="text-arena/75 text-[0.7rem] tracking-widest uppercase font-medium transition-colors duration-300 hover:text-trigo"
              >
                {t("about")}
              </Link>
            </li>
            <li>
              <Link
                href="/#exp"
                className="text-arena/75 text-[0.7rem] tracking-widest uppercase font-medium transition-colors duration-300 hover:text-trigo"
              >
                {t("experiences")}
              </Link>
            </li>
            <li>
              <Link
                href="/#caballos"
                className="text-arena/75 text-[0.7rem] tracking-widest uppercase font-medium transition-colors duration-300 hover:text-trigo"
              >
                {t("horses")}
              </Link>
            </li>
            <li>
              <Link
                href="/#global"
                className="text-arena/75 text-[0.7rem] tracking-widest uppercase font-medium transition-colors duration-300 hover:text-trigo"
              >
                {t("global")}
              </Link>
            </li>
          </ul>

          {/* Language Switcher Dropdown */}
          <div className="relative">
            <button
              onClick={() => setLangDropdownOpen(!langDropdownOpen)}
              className="flex items-center gap-1 text-arena/75 text-[0.7rem] tracking-widest uppercase font-medium transition-colors duration-300 hover:text-trigo focus:outline-none py-2"
              style={applyTextShadow ? { textShadow: "0 1px 4px rgba(42, 31, 20, 0.7)" } : undefined}
            >
              <span>{getLanguageLabel(locale)}</span>
              <svg
                className={`w-2.5 h-2.5 transition-transform duration-300 ${
                  langDropdownOpen ? "rotate-180" : ""
                }`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2.5"
                  d="M19 9l-7 7-7-7"
                />
              </svg>
            </button>

            {langDropdownOpen && (
              <ul className="absolute right-0 mt-2 p-2.5 w-60 bg-tabaco/96 backdrop-blur-md border border-arena/10 shadow-xl grid grid-cols-2 gap-1 list-none rounded-sm z-[110]">
                {(["es", "en", "fr", "pt", "de", "it", "zh", "ja", "ar", "ru", "ko", "hi"] as const).map((loc) => (
                  <li key={loc}>
                    <button
                      onClick={() => {
                        handleLocaleChange(loc);
                        setLangDropdownOpen(false);
                      }}
                      className={`w-full text-left px-2.5 py-1.5 text-[0.62rem] tracking-widest uppercase transition-colors duration-200 rounded-sm ${
                        locale === loc
                          ? "text-trigo font-semibold bg-arena/5"
                          : "text-arena/70 hover:text-trigo hover:bg-arena/5"
                      }`}
                    >
                      {loc === "es"
                        ? "Español"
                        : loc === "en"
                        ? "English"
                        : loc === "fr"
                        ? "Français"
                        : loc === "pt"
                        ? "Português"
                        : loc === "de"
                        ? "Deutsch"
                        : loc === "it"
                        ? "Italiano"
                        : loc === "zh"
                        ? "中文"
                        : loc === "ja"
                        ? "日本語"
                        : loc === "ar"
                        ? "العربية"
                        : loc === "ru"
                        ? "Русский"
                        : loc === "ko"
                        ? "한국어"
                        : "हिन्दी"}
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <Link
            href="/#contact"
            className="px-6 py-2 border border-trigo text-trigo text-[0.7rem] tracking-widest uppercase font-medium transition-all duration-300 hover:bg-trigo hover:text-tabaco"
            style={applyTextShadow ? { textShadow: "0 1px 4px rgba(42, 31, 20, 0.7)" } : undefined}
          >
            {t("book")}
          </Link>
        </div>

        {/* Mobile Hamburger Button */}
        <button
          className="flex flex-col gap-[5px] cursor-pointer md:hidden focus:outline-none z-[110]"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span
            className={`block w-[22px] h-[1.5px] bg-arena transition-transform duration-300 ${
              menuOpen ? "translate-y-[6.5px] rotate-45" : ""
            }`}
          />
          <span
            className={`block w-[22px] h-[1.5px] bg-arena transition-opacity duration-300 ${
              menuOpen ? "opacity-0" : ""
            }`}
          />
          <span
            className={`block w-[22px] h-[1.5px] bg-arena transition-transform duration-300 ${
              menuOpen ? "-translate-y-[6.5px] -rotate-45" : ""
            }`}
          />
        </button>
      </nav>

      {/* Mobile Drawer Overlay */}
      <div
        className={`fixed inset-0 bg-tabaco z-[90] flex flex-col items-center justify-center gap-8 transition-transform duration-500 ease-in-out md:hidden ${
          menuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <ul className="flex flex-col items-center gap-6 list-none text-center">
          <li>
            <Link
              href="/#about"
              onClick={() => setMenuOpen(false)}
              className="text-arena text-lg tracking-widest uppercase font-medium hover:text-trigo"
            >
              {t("about")}
            </Link>
          </li>
          <li>
            <Link
              href="/#exp"
              onClick={() => setMenuOpen(false)}
              className="text-arena text-lg tracking-widest uppercase font-medium hover:text-trigo"
            >
              {t("experiences")}
            </Link>
          </li>
          <li>
            <Link
              href="/#caballos"
              onClick={() => setMenuOpen(false)}
              className="text-arena text-lg tracking-widest uppercase font-medium hover:text-trigo"
            >
              {t("horses")}
            </Link>
          </li>
          <li>
            <Link
              href="/#global"
              onClick={() => setMenuOpen(false)}
              className="text-arena text-lg tracking-widest uppercase font-medium hover:text-trigo"
            >
              {t("global")}
            </Link>
          </li>
          <li className="mt-4">
            <Link
              href="/#contact"
              onClick={() => setMenuOpen(false)}
              className="px-8 py-3 border border-trigo text-trigo text-sm tracking-widest uppercase font-medium hover:bg-trigo hover:text-tabaco inline-block"
            >
              {t("book")}
            </Link>
          </li>

          {/* Mobile Language Switches */}
          <li className="mt-6 max-w-[280px]">
            <div className="flex flex-wrap justify-center gap-2">
              {(["es", "en", "fr", "pt", "de", "it", "zh", "ja", "ar", "ru", "ko", "hi"] as const).map((loc) => (
                <button
                  key={loc}
                  onClick={() => {
                    handleLocaleChange(loc);
                    setMenuOpen(false);
                  }}
                  className={`text-[0.65rem] uppercase tracking-wider px-2.5 py-1.5 border transition-all duration-300 rounded-sm ${
                    locale === loc
                      ? "border-trigo text-trigo font-semibold bg-trigo/5"
                      : "border-arena/10 text-arena/60 hover:text-trigo hover:border-trigo"
                  }`}
                >
                  {getLanguageLabel(loc)}
                </button>
              ))}
            </div>
          </li>
        </ul>
      </div>
    </>
  );
}
