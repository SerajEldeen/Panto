"use client";
import { useState } from "react";

export default function About() {
  const AboutInfo = [
    {
      info: "The advantage of hiring a workspace with us is that gives you comfortable service and all-around facilities, which will make your experience more enjoyable, and productive.",
      label: "Luxury facilities",
    },
    {
      info: "You can get a workspace of the highest quality at an affordable price and still enjoy the facilities that are only here. We provide a variety of workspaces that can be adjusted to your needs, so you can choose the one that suits you best.",
      label: "Affordable Price",
    },
    {
      info: "We provide many unique workspaces that you won't find anywhere else. With a variety of choices, you can choose the one that best suits your needs and preferences.",
      label: "Many Choices",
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
        Why Choosing Us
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
