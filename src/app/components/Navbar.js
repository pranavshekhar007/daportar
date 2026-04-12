"use client";

import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";

const navLinks = [
  { label: "Home", href: "/#home" },
  { label: "Products", href: "/products" },
  { label: "Categories", href: "/#categories" },
  { label: "Contact", href: "/#contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 18);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const closeMenu = () => setMenuOpen(false);

    window.addEventListener("resize", closeMenu);
    return () => window.removeEventListener("resize", closeMenu);
  }, []);

  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-6 lg:px-8"
    >
      <div
        className={`mx-auto max-w-7xl rounded-full border px-4 py-3 transition-all duration-500 sm:px-6 ${
          scrolled
            ? "border-white/60 bg-white/80 shadow-soft backdrop-blur-xl"
            : "border-white/40 bg-white/65 backdrop-blur-md"
        }`}
      >
        <div className="flex items-center justify-between gap-4">
          <Link href="/" className="group flex items-center gap-3.5">
            <span
              className={`relative inline-flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-[18px] border transition duration-300 ${
                scrolled
                  ? "border-[#e4d5ce] bg-white shadow-[0_18px_36px_rgba(33,31,30,0.12)]"
                  : "border-white/70 bg-white/80 shadow-[0_16px_32px_rgba(33,31,30,0.1)]"
              }`}
            >
              <span className="absolute inset-[2px] rounded-[15px] bg-gradient-to-br from-[#fbf4ef] via-white to-[#f0dfd8]" />
              <Image
                src="/assets/Logo%20Mark-01.png"
                alt="Verdure logo"
                width={42}
                height={42}
                priority
                className="relative h-[2.15rem] w-[2.15rem] object-contain drop-shadow-[0_8px_20px_rgba(208,61,45,0.14)] transition duration-300 group-hover:scale-[1.04]"
              />
            </span>
            <div className="leading-none">
              <p className="text-[0.68rem] font-semibold uppercase tracking-[0.32em] text-[#7d6c65] transition duration-300 group-hover:text-[#b03629]">
                Premium Packaging
              </p>
              <p className="mt-1.5 text-[1.15rem] font-semibold tracking-[-0.04em] text-ink transition duration-300 group-hover:text-[#b03629]">
                Daportar
              </p>
            </div>
          </Link>

          <nav className="hidden items-center gap-8 md:flex">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-[#443a36] transition duration-300 hover:text-[#d03d2d]"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="hidden md:block">
            <Link
              href="/#contact"
              className="rounded-full bg-[#d03d2d] px-5 py-3 text-sm font-semibold text-white transition duration-300 hover:-translate-y-0.5 hover:bg-[#b03629]"
            >
              Start a Project
            </Link>
          </div>

          <button
            type="button"
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((value) => !value)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#e5d7d0] bg-white/80 text-ink transition duration-300 hover:bg-white md:hidden"
          >
            <span className="relative block h-4 w-4">
              <span
                className={`absolute left-0 top-0 block h-0.5 w-4 rounded-full bg-current transition duration-300 ${
                  menuOpen ? "translate-y-[7px] rotate-45" : ""
                }`}
              />
              <span
                className={`absolute left-0 top-[7px] block h-0.5 w-4 rounded-full bg-current transition duration-300 ${
                  menuOpen ? "opacity-0" : ""
                }`}
              />
              <span
                className={`absolute left-0 top-[14px] block h-0.5 w-4 rounded-full bg-current transition duration-300 ${
                  menuOpen ? "-translate-y-[7px] -rotate-45" : ""
                }`}
              />
            </span>
          </button>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen ? (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25 }}
            className="mx-auto mt-3 max-w-7xl rounded-[28px] border border-white/50 bg-white/90 p-4 shadow-float backdrop-blur-xl md:hidden"
          >
            <nav className="flex flex-col gap-2">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="rounded-2xl px-4 py-3 text-sm font-medium text-ink transition duration-300 hover:bg-[#f6e5df]"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </motion.header>
  );
}
