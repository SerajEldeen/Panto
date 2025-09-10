"use client";

import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";

const testimonials = [
  {
    id: 1,
    name: "John Doe",
    role: "CEO, TechVision",
    image: "/images/customer-1.png",
    review:
      "Great service and support. The team went above and beyond to help us launch on time!",
    bg: "/images/review-bg-1.png",
  },
  {
    id: 2,
    name: "Sarah Smith",
    role: "Marketing Director, BrightMedia",
    image: "/images/customer-2.png",
    review:
      "They really care about customers. Communication was smooth and results exceeded expectations.",
    bg: "/images/review-bg-2.png",
  },
  {
    id: 3,
    name: "Ali Hassan",
    role: "Product Manager, InnovateX",
    image: "/images/customer-3.png",
    review:
      "Professional team and top-notch quality. Our product is more user-friendly than ever!",
    bg: "/images/review-bg-1.png",
  },
  {
    id: 4,
    name: "Maria Gonzalez",
    role: "Founder, GreenLife",
    image: "/images/customer-1.png",
    review:
      "Working with them was a delight. They truly understood our brand vision and delivered beautifully.",
    bg: "/images/review-bg-2.png",
  },
  {
    id: 5,
    name: "David Lee",
    role: "CTO, Cloudify",
    image: "/images/customer-2.png",
    review:
      "Fast, reliable, and creative. The experience was seamless from start to finish.",
    bg: "/images/review-bg-1.png",
  },
];

function Testimonials() {
  return (
    <section className="py-20 text-center dark:bg-gray-900" id="testimonials">
      <h3 className="uppercase text-[#F6973F] text-sm">Testimonials</h3>
      <p className="text-3xl dark:text-white">Our Client Reviews</p>

      <div className="mt-12">
        <Swiper
          modules={[Navigation, Pagination]}
          spaceBetween={30}
          slidesPerView={3}
          loop={true}
          navigation
          pagination={{ clickable: true }}
          className="max-w-5xl mx-auto"
          breakpoints={{
            0: { slidesPerView: 1 },
            640: { slidesPerView: 1 },
            768: { slidesPerView: 2, spaceBetween: 20 },
            1024: { slidesPerView: 3 },
            1440: { slidesPerView: 4 },
          }}
        >
          {testimonials.map((t) => (
            <SwiperSlide key={t.id}>
              <div className="relative flex items-center justify-center">
                {/* Background image */}
                <Image
                  src={t.bg}
                  alt="Testimonial Background"
                  width={400}
                  height={400}
                  className="object-contain"
                />

                {/* Review card */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="bg-white dark:bg-gray-900 shadow-lg rounded-2xl p-6 w-72 text-center">
                    <div className="flex flex-col items-center">
                      <Image
                        src={t.image}
                        alt={t.name}
                        width={80}
                        height={80}
                        className="rounded-full"
                      />
                      <h3 className="mt-4 font-semibold text-lg dark:text-white">
                        {t.name}
                      </h3>
                      <p className="text-sm text-gray-500 dark:text-gray-400">
                        {t.role}
                      </p>
                      <p className="mt-3 text-gray-700 dark:text-gray-300 italic">
                        &quot;{t.review}&quot;
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}

export default Testimonials;
