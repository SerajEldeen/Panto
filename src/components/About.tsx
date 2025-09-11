"use client";
import { useState } from "react";
import { useLang } from "@/context/LanguageContext";

export default function About() {
  const { t } = useLang();
  const AboutInfo = [
    {
      info: t.about.infos.info1,
      label: t.about.labels.label1,
    },
    {
      info: t.about.infos.info2,
      label: t.about.labels.label2,
    },
    {
      info: t.about.infos.info3,
      label: t.about.labels.label3,
    },
  ];

  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);
  const toggleMoreInfo = (i: number) =>
    setExpandedIndex(expandedIndex === i ? null : i);
  const previewLength = 85;

  return (
    <section
      className="pt-20 flex flex-col items-center justify-center text-center px-6 gap-8 bg-white dark:bg-gray-900"
      id="about"
    >
      <h1 className="text-3xl font-bold text-black dark:text-white">
        {t.about.title}
      </h1>

      {/* Flex container for columns */}
      <div className="flex md:flex-row flex-col items-start justify-center gap-8">
        {AboutInfo.map((item, i) => {
          const isExpanded = expandedIndex === i;
          return (
            <div
              className="flex flex-col gap-3 w-[285px] flex-shrink-0 text-start"
              key={item.label + i}
            >
              <h3 className="text-xl dark:text-gray-600 text-black font-semibold">
                {item.label}
              </h3>
              <p className="text-sm text-gray-400">
                {isExpanded
                  ? item.info
                  : `${item.info.slice(0, previewLength)}...`}
              </p>
              <p
                onClick={() => toggleMoreInfo(i)}
                className="text-amber-600 cursor-pointer select-none flex items-center gap-1 font-semibold"
              >
                {isExpanded ? "Show Less" : "Read More"}
                <span>{isExpanded ? "▲" : "▼"}</span>
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
