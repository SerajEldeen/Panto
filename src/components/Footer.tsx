"use client";
import Image from "next/image";
import { useLang } from "@/context/LanguageContext";

function Footer() {
  const { t } = useLang();
  return (
    <footer className=" flex flex-col items-center justify-center bg-gray-50 dark:bg-gray-900">
      {/* Upper side */}
      <div className="grid md:grid-cols-4 gap-8 px-10 py-14 w-full max-w-7xl">
        {/* Brand */}
        <div className="flex flex-col gap-3">
          <div className="flex items-center gap-3">
            <Image
              src="/images/logo.png"
              alt="Panto Logo"
              width={50}
              height={50}
              className="object-contain"
            />
            <h2 className="text-2xl font-bold text-gray-800 dark:text-white">
              {t.footer.title}
            </h2>
          </div>
          <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
            {t.footer.paragraph}
          </p>
        </div>

        {/* Service */}
        <div>
          <h3 className="text-lg font-semibold text-amber-600 dark:text-amber-500 mb-3">
            {t.footer.service.title}
          </h3>
          <ul className="flex flex-col gap-2 text-gray-700 dark:text-gray-300">
            <li className="cursor-pointer hover:text-amber-600  ">
              {t.footer.service.li1}
            </li>
            <li className="cursor-pointer hover:text-amber-600">
              {t.footer.service.li2}
            </li>
            <li className="cursor-pointer hover:text-amber-600">
              {t.footer.service.li3}
            </li>
          </ul>
        </div>

        {/* Furniture */}
        <div>
          <h3 className="text-lg font-semibold text-amber-600 dark:text-amber-500 mb-3">
            {t.footer.furniture.title}
          </h3>
          <ul className="flex flex-col gap-2 text-gray-700 dark:text-gray-300">
            <li className="cursor-pointer hover:text-amber-600">
              {t.footer.furniture.li1}
            </li>
            <li className="cursor-pointer hover:text-amber-600">
              {t.footer.furniture.li2}
            </li>
            <li className="cursor-pointer hover:text-amber-600">
              {t.footer.furniture.li3}
            </li>
          </ul>
        </div>

        {/* Socials */}
        <div>
          <h3 className="text-lg font-semibold text-amber-600 dark:text-amber-500 mb-3">
            {t.footer.socials.title}
          </h3>
          <ul className="flex flex-col gap-3 text-gray-700 dark:text-gray-300">
            {[
              { src: "/images/facebook.png", label: t.footer.socials.li1 },
              { src: "/images/tiktok.png", label: t.footer.socials.li2 },
              { src: "/images/instagram.png", label: t.footer.socials.li3 },
            ].map((item, idx) => (
              <li
                key={idx}
                className="flex items-center gap-2 cursor-pointer hover:text-amber-600"
              >
                <Image
                  src={item.src}
                  alt={item.label}
                  width={20}
                  height={20}
                  className="dark:bg-gray-300 rounded-lg p-1"
                />
                {item.label}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Lower side */}
      <div className="flex flex-col sm:flex-row items-center justify-between w-full border-t border-gray-200 dark:border-gray-100 shadow-inner px-10 py-5 text-sm text-gray-600 gap-3">
        <p className="dark:text-gray-400">{t.footer.copyright}</p>
        <div className="flex gap-6">
          <p className="cursor-pointer hover:text-amber-600 dark:text-gray-400">
            {t.footer.termsAndConditions}
          </p>
          <p className="cursor-pointer hover:text-amber-600 dark:text-gray-400">
            {t.footer.privacyPolicy}
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
