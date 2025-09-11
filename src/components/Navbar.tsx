"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { FiSun, FiMoon } from "react-icons/fi";
import { MdMenu, MdClose } from "react-icons/md";
import { FaGlobe, FaLanguage } from "react-icons/fa";
import { useLang } from "@/context/LanguageContext";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [theme, setTheme] = useState("light");
  const { t, lang, toggleLang } = useLang();
  const navLinks = [
    { href: "#home", label: t.navbar.home },
    { href: "#about", label: t.navbar.about },
    { href: "#shop", label: t.navbar.shop },
    { href: "#testimonials", label: t.navbar.testimonials },
  ];

  useEffect(() => {
    // Load saved theme
    if (localStorage.theme === "dark") {
      document.documentElement.classList.add("dark");
      setTheme("dark");
    } else {
      document.documentElement.classList.remove("dark");
      setTheme("light");
    }
  }, []);

  const toggleTheme = () => {
    if (theme === "light") {
      document.documentElement.classList.add("dark");
      localStorage.theme = "dark";
      setTheme("dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.theme = "light";
      setTheme("light");
    }
  };

  return (
    <nav
      className="fixed top-0 left-0 w-full px-6 py-4 flex items-center justify-between z-20 
                bg-gray-200/80 dark:bg-gray-900/80 backdrop-blur-md transition-colors duration-300"
    >
      <div className="flex w-full items-center justify-between">
        {/* Logo */}
        <div className="text-2xl font-gilroy text-black dark:text-white">
          {t.navbar.title}
        </div>

        {/* Center Links */}
        <div className="hidden md:flex space-x-6 mx-auto">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-black dark:text-gray-200 hover:text-amber-600 dark:hover:text-amber-300 transition"
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* CTA + Theme Toggle on right */}
        <div className="hidden md:flex items-center space-x-4">
          <button
            onClick={toggleTheme}
            className="text-black dark:text-white text-2xl p-2 rounded-full 
                    hover:bg-gray-200 dark:hover:bg-white/20 transition"
          >
            {theme === "light" ? <FiMoon /> : <FiSun />}
          </button>
          <button
            onClick={toggleLang}
            className="text-black dark:text-white text-2xl p-2 rounded-full 
                    hover:bg-gray-200 dark:hover:bg-white/20 transition"
          >
            {lang === "en" ? <FaLanguage /> : <FaGlobe />}
          </button>

          <Link
            href="#contact"
            className=" bg-amber-600 hover:bg-amber-700 
    dark:bg-amber-500 dark:text-white dark:hover:bg-amber-400 
    text-black px-4 py-2 rounded-lg transition w-3/4 text-center"
          >
            {t.navbar.getStarted}
          </Link>
        </div>

        {/* Mobile Hamburger */}
        <button
          onClick={() => setOpen(!open)}
          className={`md:hidden text-black dark:text-white text-2xl ${
            lang === "en" ? "ml-auto" : "mr-auto"
          } cursor-pointer  `}
        >
          {open ? <MdClose /> : <MdMenu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="absolute top-16 left-0 w-full bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm flex flex-col items-center py-6 space-y-4 md:hidden">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-black dark:text-white hover:text-amber-500 w-3/4 text-center"
              onClick={() => setOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          <button
            onClick={toggleTheme}
            className="dark:text-white text-blak text-2xl p-2 rounded-full hover:bg-white/20 transition w-3/4 flex justify-center items-center"
          >
            {theme === "light" ? <FiMoon /> : <FiSun />}
          </button>

          <button
            onClick={toggleLang}
            className="dark:text-white text-blak text-2xl p-2 rounded-full hover:bg-white/20 transition w-3/4 flex justify-center items-center"
          >
            {lang === "en" ? <FaLanguage /> : <FaGlobe />}
          </button>
          <Link
            href="#contact"
            className="    bg-amber-600 hover:bg-amber-700 
    dark:bg-amber-500 dark:hover:bg-amber-400 
    text-white px-4 py-2 rounded-lg transition w-3/4 text-center"
            onClick={() => setOpen(false)}
          >
            {t.navbar.getStarted}
          </Link>
        </div>
      )}
    </nav>
  );
}
