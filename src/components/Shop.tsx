"use client";
import { useState } from "react";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";

function Shop() {
  const [active, setActive] = useState<string>("chair");

  const handleClick = (value: string) => {
    setActive(value);
  };

  const categories = [
    {
      label: "Chair",
      value: "chair",
      examples: [
        {
          image: "/images/chair1.jpg",
          price: "$100",
          description: "A comfortable and stylish chair for your living room.",
        },
        {
          image: "/images/chair2.jpg",
          price: "$120",
          description: "Modern ergonomic chair.",
        },
        {
          image: "/images/chair3.jpg",
          price: "$90",
          description: "Comfortable office chair.",
        },
        {
          image: "/images/chair4.jpg",
          price: "$110",
          description: "Stylish dining chair.",
        },
        {
          image: "/images/chair5.jpg",
          price: "$130",
          description: "Elegant lounge chair.",
        },
      ],
    },
    {
      label: "Beds",
      value: "bed",
      examples: [
        {
          image: "/images/bed1.jpg",
          price: "$400",
          description: "Queen-sized bed with wooden frame.",
        },
        {
          image: "/images/bed2.jpg",
          price: "$350",
          description: "Comfortable double bed with storage.",
        },
        {
          image: "/images/bed3.jpg",
          price: "$500",
          description: "Luxury king-size bed with headboard.",
        },
        {
          image: "/images/bed4.jpg",
          price: "$300",
          description: "Simple and modern single bed.",
        },
        {
          image: "/images/bed5.jpg",
          price: "$450",
          description: "Bed with memory foam mattress.",
        },
      ],
    },
    {
      label: "Sofa",
      value: "sofa",
      examples: [
        {
          image: "/images/sofa1.jpg",
          price: "$600",
          description: "Comfortable 3-seater sofa.",
        },
        {
          image: "/images/sofa2.jpg",
          price: "$750",
          description: "Modern sectional sofa.",
        },
        {
          image: "/images/sofa3.jpg",
          price: "$500",
          description: "Compact 2-seater sofa.",
        },
        {
          image: "/images/sofa4.jpg",
          price: "$800",
          description: "Luxury leather sofa.",
        },
        {
          image: "/images/sofa5.jpg",
          price: "$650",
          description: "Fabric sofa with cushions.",
        },
      ],
    },
    {
      label: "Lamp",
      value: "lamp",
      examples: [
        {
          image: "/images/lamp1.jpg",
          price: "$50",
          description: "Modern desk lamp with adjustable arm.",
        },
        {
          image: "/images/lamp2.jpg",
          price: "$70",
          description: "Stylish floor lamp for living room.",
        },
        {
          image: "/images/lamp3.jpg",
          price: "$40",
          description: "Bedside table lamp with soft light.",
        },
        {
          image: "/images/lamp4.jpg",
          price: "$60",
          description: "LED reading lamp.",
        },
        {
          image: "/images/lamp5.jpg",
          price: "$55",
          description: "Decorative hanging lamp.",
        },
      ],
    },
  ];

  return (
    <section className="py-20 dark:bg-gray-900" id="shop">
      <h3 className="text-3xl text-center dark:text-white">
        Best Selling Products
      </h3>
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
            ?.examples.map((example, idx) => (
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
