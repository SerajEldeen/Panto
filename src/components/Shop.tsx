"use client";
import { useState } from "react";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import { useLang } from "@/context/LanguageContext";
interface Example {
  image: string;
  description: string;
  price: string;
}

interface Category {
  label: string;
  value: string;
  examples: Example[];
}
function Shop() {
  const [active, setActive] = useState<string>("chair");
  const { t, lang } = useLang();
  const handleClick = (value: string) => {
    setActive(value);
  };

  const categories: Category[] = t.shop.categories.map(
    (category: Category) => ({
      label: category.label,
      value: category.value,
      examples: category.examples,
    })
  );

  return (
    <section className="py-20 dark:bg-gray-900" id="shop">
      <h3 className="text-3xl text-center dark:text-white">{t.shop.title}</h3>
      <div className="mt-10 flex justify-center gap-10">
        <ul className="flex gap-5 bg-gray-200 dark:bg-gray-500 p-1 rounded-xl cursor-pointer">
          {categories.map((cat) => (
            <li
              key={cat.value}
              onClick={() => handleClick(cat.value)}
              className={`px-3 py-1 rounded-xl transition dark:text-gray-50
                ${
                  active === cat.value &&
                  "bg-white dark:bg-gray-900 shadow dark:text-white"
                }`}
            >
              {cat.label}
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-10">
        <Swiper
          modules={[Navigation, Pagination]}
          spaceBetween={20}
          slidesPerView={3}
          loop={true}
          navigation
          pagination={{ clickable: true }}
          className="max-w-5xl mx-auto "
          dir={lang === "ar" ? "rtl" : "ltr"}
          breakpoints={{
            0: { slidesPerView: 1 },
            640: { slidesPerView: 1 },
            768: { slidesPerView: 2, spaceBetween: 8 },
            1024: { slidesPerView: 3 },
            1440: { slidesPerView: 4 },
          }}
        >
          {categories
            .find((cat) => cat.value === active)
            ?.examples.map((example: Example, idx: number) => (
              <SwiperSlide key={idx}>
                <div
                  className="relative flex flex-col items-center justify-center 
                rounded-xl overflow-hidden 
                bg-white dark:bg-gray-800 
                md:shadow h-96 mb-10 transition-colors duration-300"
                >
                  {/* Image */}
                  <div className="relative w-64 h-64">
                    <Image
                      src={example.image}
                      alt={example.description}
                      fill
                      className="object-cover"
                    />
                  </div>

                  {/* Content */}
                  <div className="p-4 text-center">
                    <p className="text-lg font-semibold text-gray-900 dark:text-gray-100">
                      {example.description}
                    </p>
                    <p className="text-gray-500 dark:text-gray-400 mt-1">
                      {categories.find((cat) => cat.value === active)?.label ??
                        "Product"}
                    </p>
                    <p className="text-xl font-bold text-amber-600 dark:text-amber-400 mt-2">
                      {example.price}
                    </p>
                  </div>
                </div>
              </SwiperSlide>
            ))}
        </Swiper>
      </div>
    </section>
  );
}

export default Shop;
