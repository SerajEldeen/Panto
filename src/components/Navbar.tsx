"use client";

import { useState } from "react";
import Link from "next/link";

const navLinks = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#shop", label: "Shop" },
  { href: "#testimonials", label: "Testimonials" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 w-full px-6 py-4 flex items-center justify-between z-20 bg-black/80 backdrop-blur-sm">
      <div className="flex w-full items-center justify-between">
        {/* Logo */}
        <div className="text-2xl text-white font-gilroy">Panto</div>

        {/* Center Links */}
        <div className="hidden md:flex space-x-6 mx-auto">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-white hover:text-amber-300"
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* CTA on right */}
        <div className="hidden md:block">
          <Link
            href="#contact"
            className="bg-amber-600 text-white px-4 py-2 rounded-lg hover:bg-amber-700 transition"
          >
            Get Started
          </Link>
        </div>

        {/* Mobile Hamburger */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-white text-2xl ml-auto  cursor-pointer"
        >
          {open ? "✖" : "☰"}
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="absolute top-16 left-0 w-full bg-black/80 backdrop-blur-sm flex flex-col items-center py-6 space-y-4 md:hidden">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-white hover:text-amber-300 w-3/4 text-center"
              onClick={() => setOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="#contact"
            className="bg-amber-600 text-white px-4 py-2 rounded-lg hover:bg-amber-700 transition w-3/4 text-center"
            onClick={() => setOpen(false)}
          >
            Get Started
          </Link>
        </div>
      )}
    </nav>
  );
}
