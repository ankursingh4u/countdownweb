"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, useEffect } from "react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/95 backdrop-blur-md border-b border-gray-200 shadow-sm"
          : "bg-white/95 backdrop-blur-md"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 h-18 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3">
          <Image
            src="/logo.jpg"
            alt="Countdown Timer Logo"
            width={40}
            height={40}
            className="rounded-lg"
          />
          <span className="font-bold text-xl text-gray-900">Countdown Timer</span>
        </Link>

        <ul className="hidden md:flex items-center gap-8">
          <li>
            <Link
              href="#features"
              className="font-medium text-gray-600 hover:text-emerald-500 transition-colors"
            >
              Features
            </Link>
          </li>
          <li>
            <Link
              href="#demo"
              className="font-medium text-gray-600 hover:text-emerald-500 transition-colors"
            >
              Demo
            </Link>
          </li>
          <li>
            <Link
              href="#pricing"
              className="font-medium text-gray-600 hover:text-emerald-500 transition-colors"
            >
              Pricing
            </Link>
          </li>
          <li>
            <Link
              href="#faq"
              className="font-medium text-gray-600 hover:text-emerald-500 transition-colors"
            >
              FAQ
            </Link>
          </li>
        </ul>

        <Link
          href="https://apps.shopify.com/"
          target="_blank"
          className="bg-emerald-500 text-white px-6 py-3 rounded-lg font-semibold text-sm hover:bg-emerald-600 transition-all hover:-translate-y-0.5 hover:shadow-lg hover:shadow-emerald-500/40"
        >
          Install Now
        </Link>
      </div>
    </nav>
  );
}
