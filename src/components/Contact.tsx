"use client";

import { useState } from "react";
import Image from "next/image";
import { useLang } from "@/context/LanguageContext";

export default function Contact() {
  const { t } = useLang();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <section
      id="contact"
      className="bg-white dark:bg-gray-900 py-16 px-6 md:px-20"
    >
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        {/* Left side - Image */}
        <div className="relative w-full h-96 rounded-2xl overflow-hidden shadow-lg">
          <Image
            src="/images/contact.jpg"
            alt="Contact illustration"
            fill
            className="object-cover blur-xs"
          />
          {/* Overlay */}
          <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
            <h2 className="text-xl sm:text-3xl font-bold text-amber-600 dark:text-amber-500 drop-shadow-lg uppercase sm:tracking-[15px] tracking-[5px]">
              {t.contact.title}
            </h2>
          </div>
        </div>

        {/* Right side - form */}
        <form
          onSubmit={handleSubmit}
          className="bg-gray-50 dark:bg-gray-900 p-6 rounded-2xl shadow-md flex flex-col gap-4"
        >
          <input
            type="text"
            name="name"
            placeholder={t.contact.name}
            value={formData.name}
            onChange={handleChange}
            className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-amber-600 outline-none dark:placeholder:text-gray-400 dark:text-gray-50"
          />
          <input
            type="email"
            name="email"
            placeholder={t.contact.email}
            value={formData.email}
            onChange={handleChange}
            className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-amber-600 outline-none dark:placeholder:text-gray-400 dark:text-gray-50"
          />
          <textarea
            name="message"
            placeholder={t.contact.message}
            value={formData.message}
            onChange={handleChange}
            rows={5}
            className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-amber-600 outline-none resize-none dark:placeholder:text-gray-400 dark:text-gray-50"
          />
          <button
            type="submit"
            className="
    bg-amber-600 hover:bg-amber-700 
    dark:bg-amber-500 dark:hover:bg-amber-400 
    text-white px-6 py-3 rounded-xl font-medium 
    shadow-md hover:shadow-lg 
    transition-colors duration-300 ease-in-out
  "
          >
            {t.contact.sendMessage}
          </button>
        </form>
      </div>
    </section>
  );
}
