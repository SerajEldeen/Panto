"use client";

import { useState } from "react";
import Image from "next/image";

export default function Contact() {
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
    <section id="contact" className="bg-white py-16 px-6 md:px-20">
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
            <h2 className="text-xl sm:text-3xl font-bold text-[#F6973F] drop-shadow-lg uppercase sm:tracking-[15px] tracking-[5px]">
              Contact Us
            </h2>
          </div>
        </div>

        {/* Right side - form */}
        <form
          onSubmit={handleSubmit}
          className="bg-gray-50 p-6 rounded-2xl shadow-md flex flex-col gap-4"
        >
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            value={formData.name}
            onChange={handleChange}
            className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#F6973F] outline-none"
          />
          <input
            type="email"
            name="email"
            placeholder="Your Email"
            value={formData.email}
            onChange={handleChange}
            className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#F6973F] outline-none"
          />
          <textarea
            name="message"
            placeholder="Your Message"
            value={formData.message}
            onChange={handleChange}
            rows={5}
            className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#F6973F] outline-none resize-none"
          />
          <button
            type="submit"
            className="bg-[#F6973F] text-white px-6 py-3 rounded-xl font-medium hover:bg-[#e37e1d] transition"
          >
            Send Message
          </button>
        </form>
      </div>
    </section>
  );
}
