"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { useState } from "react";

const navItems = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Services", href: "/services" },
  { name: "Pricing", href: "/pricing" },
  { name: "Projects", href: "/portfolio" },
  { name: "Blog", href: "/blog" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="w-full fixed top-0 left-0 z-50 bg-brand-white shadow-md"
    >
      <div className="container flex items-center justify-between py-4">
        
        {/* Logo */}
        <Link href="/" className="text-2xl font-bold text-brand-orange">
          APStudios
        </Link>

        {/* Desktop Menu */}
        <ul className="hidden md:flex gap-8">
          {navItems.map((item) => (
            <li key={item.name}>
              <Link href={item.href} className="nav-link">
                {item.name}
              </Link>
            </li>
          ))}
        </ul>

        {/* CTA Button */}
        <Link
          href="/contact"
          className="hidden md:inline-block bg-brand-orange text-white px-5 py-2 rounded-xl shadow hover:bg-brand-dark transition"
        >
          Contact Us
        </Link>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden flex flex-col gap-1"
          onClick={() => setIsOpen(!isOpen)}
        >
          <span className="w-6 h-0.5 bg-brand-dark"></span>
          <span className="w-6 h-0.5 bg-brand-dark"></span>
          <span className="w-6 h-0.5 bg-brand-dark"></span>
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <motion.ul
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden flex flex-col gap-4 bg-brand-white p-6 shadow-lg"
        >
          {navItems.map((item) => (
            <li key={item.name}>
              <Link
                href={item.href}
                className="nav-link block text-lg"
                onClick={() => setIsOpen(false)}
              >
                {item.name}
              </Link>
            </li>
          ))}
          <Link
            href="/contact"
            className=" bg-orange-500 text-white px-5 py-2 rounded-xl shadow hover:bg-brand-dark transition text-center"
          >
            Contact Us
          </Link>
        </motion.ul>
      )}
    </motion.nav>
  );
}
