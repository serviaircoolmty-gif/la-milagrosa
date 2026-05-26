import { useTranslations } from "next-intl";
import { Link } from "@/navigation";
import Image from "next/image";

export default function Footer() {
  const t = useTranslations("Footer");
  const tNav = useTranslations("Navbar");
  const tExp = useTranslations("Experiences");

  return (
    <footer className="bg-tabaco text-arena py-16 px-6 md:px-16 border-t border-arena/5">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-16 pb-12 border-b border-arena/10">
        
        {/* Brand Block */}
        <div className="flex flex-col items-start">
          <div className="relative w-24 h-16 mb-4">
            <Image
              src="/img/logo.png"
              alt="La Milagrosa"
              fill
              className="object-contain object-left"
            />
          </div>
          <p className="font-editorial text-sm text-arena/40 leading-relaxed max-w-[280px] mb-5">
            {t("desc")}
          </p>
          <a
            href="https://www.instagram.com/lamilagrosa.polo"
            target="_blank"
            rel="noopener noreferrer"
            className="text-trigo text-sm hover:underline"
          >
            @lamilagrosa.polo
          </a>
        </div>

        {/* Links Column 1 */}
        <div className="flex flex-col">
          <h4 className="text-[0.65rem] tracking-[0.2rem] uppercase text-trigo font-semibold mb-6">
            {t("nav_header")}
          </h4>
          <ul className="flex flex-col gap-3 list-none">
            <li>
              <Link href="/#about" className="text-arena/40 text-xs hover:text-trigo transition-colors duration-300">
                {tNav("about")}
              </Link>
            </li>
            <li>
              <Link href="/#exp" className="text-arena/40 text-xs hover:text-trigo transition-colors duration-300">
                {tNav("experiences")}
              </Link>
            </li>
            <li>
              <Link href="/#caballos" className="text-arena/40 text-xs hover:text-trigo transition-colors duration-300">
                {tNav("horses")}
              </Link>
            </li>
            <li>
              <Link href="/#global" className="text-arena/40 text-xs hover:text-trigo transition-colors duration-300">
                {tNav("global")}
              </Link>
            </li>
          </ul>
        </div>

        {/* Links Column 2 */}
        <div className="flex flex-col">
          <h4 className="text-[0.65rem] tracking-[0.2rem] uppercase text-trigo font-semibold mb-6">
            {t("exp_header")}
          </h4>
          <ul className="flex flex-col gap-3 list-none">
            <li>
              <Link href="/experiencias" className="text-arena/40 text-xs hover:text-trigo transition-colors duration-300">
                {tExp("card_2_title")}
              </Link>
            </li>
            <li>
              <Link href="/experiencias" className="text-arena/40 text-xs hover:text-trigo transition-colors duration-300">
                {tExp("card_1_title")}
              </Link>
            </li>
            <li>
              <Link href="/experiencias" className="text-arena/40 text-xs hover:text-trigo transition-colors duration-300">
                {tExp("card_3_title")}
              </Link>
            </li>
            <li>
              <Link href="/caballos" className="text-arena/40 text-xs hover:text-trigo transition-colors duration-300">
                {tNav("horses")}
              </Link>
            </li>
          </ul>
        </div>

        {/* Links Column 3 */}
        <div className="flex flex-col">
          <h4 className="text-[0.65rem] tracking-[0.2rem] uppercase text-trigo font-semibold mb-6">
            {t("contact_header")}
          </h4>
          <ul className="flex flex-col gap-3 list-none">
            <li>
              <a
                href="https://www.instagram.com/lamilagrosa.polo"
                target="_blank"
                rel="noopener noreferrer"
                className="text-arena/40 text-xs hover:text-trigo transition-colors duration-300"
              >
                Instagram
              </a>
            </li>
            <li>
              <a
                href="https://wa.me/5491100000000"
                target="_blank"
                rel="noopener noreferrer"
                className="text-arena/40 text-xs hover:text-trigo transition-colors duration-300"
              >
                WhatsApp
              </a>
            </li>
            <li>
              <a href="mailto:info@lamilagrosa.com" className="text-arena/40 text-xs hover:text-trigo transition-colors duration-300">
                info@lamilagrosa.com
              </a>
            </li>
          </ul>
        </div>

      </div>

      <div className="max-w-7xl mx-auto pt-7 text-center text-[0.65rem] tracking-wider text-arena/20 uppercase font-medium">
        {t("copyright")}
      </div>
    </footer>
  );
}
