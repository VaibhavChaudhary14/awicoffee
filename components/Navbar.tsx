"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Search, ShoppingBag, Menu, X, Sparkles } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { motion, AnimatePresence } from "framer-motion";
import { AwiLogo } from "@/components/AwiLogo";
import { BeanieMascot } from "@/components/BeanieMascot";

interface NavbarProps {
  // Clean minimal navbar
}

export const Navbar: React.FC<NavbarProps> = () => {
  const { totalCount, toggleCart } = useCart();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 25);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: "Our Coffee", href: "#coffee" },
    { label: "Heritage", href: "#heritage" },
    { label: "Origins", href: "#origins" },
    { label: "Wholesale & B2B", href: "#for-business" },
    { label: "Where to Buy", href: "#where-to-buy" },
  ];

  return (
    <>
      <header
        className={`sticky top-0 left-0 w-full z-50 transition-all duration-300 ${
          scrolled
            ? "bg-[#F5EBD7]/95 backdrop-blur-md shadow-sm border-b border-[#0D4D31]/15 py-2.5"
            : "bg-[#F5EBD7]/90 backdrop-blur-sm border-b border-[#0D4D31]/10 py-3.5"
        }`}
      >
        <div className="max-w-[1380px] mx-auto px-6 sm:px-10 lg:px-14 flex items-center justify-between gap-6">
          {/* Original Brand Logo from Brand Identity */}
          <Link href="/" className="flex items-center gap-3.5 group shrink-0">
            <AwiLogo size={130} color="#0D4D31" className="group-hover:opacity-90 transition-opacity" />
            
            <div className="hidden sm:flex items-center gap-1.5 pl-3 border-l border-[#0D4D31]/20">
              <span className="font-mono text-[9px] font-bold text-[#0D4D31]/70 tracking-widest uppercase">
                EST. 1945
              </span>
            </div>
          </Link>

          {/* Clean Desktop Navigation Links */}
          <nav className="hidden md:flex items-center space-x-7">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="font-sans text-[14px] text-[#0D4D31] hover:text-[#D1944A] transition-colors relative py-1 font-semibold"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Right Controls: Pill Search Bar + Shopping Bag Icon with Badge */}
          <div className="flex items-center space-x-3.5">
            {/* Pill Search Input */}
            <div className="relative hidden sm:flex items-center">
              <input
                type="text"
                placeholder="Search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-36 lg:w-52 pl-9 pr-4 py-2 rounded-full bg-white/80 border border-[#0D4D31]/20 text-[#0D4D31] placeholder-[#0D4D31]/50 font-sans text-sm focus:outline-none focus:ring-2 focus:ring-[#0D4D31] focus:bg-white transition-all shadow-sm"
              />
              <Search className="w-4 h-4 text-[#0D4D31]/50 absolute left-3 pointer-events-none" />
            </div>

            {/* Shopping Bag Trigger with Badge */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={toggleCart}
              aria-label="Open Cart"
              className="relative p-2.5 rounded-full text-[#0D4D31] hover:bg-[#0D4D31]/10 transition-colors cursor-pointer"
            >
              <ShoppingBag className="w-6 h-6 stroke-[2]" />
              {totalCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 w-5 h-5 rounded-full bg-[#D1944A] text-white text-[11px] font-bold font-mono flex items-center justify-center shadow-sm">
                  {totalCount}
                </span>
              )}
            </motion.button>

            {/* Mobile Hamburger Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-xl text-[#0D4D31] hover:bg-[#0D4D31]/10 transition-colors"
              aria-label="Toggle Navigation"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden fixed top-[65px] left-0 w-full bg-[#F5EBD7] border-b border-[#0D4D31]/20 shadow-xl z-40 px-6 py-6"
          >
            {/* Mobile Search */}
            <div className="relative mb-5">
              <input
                type="text"
                placeholder="Search coffees, origins..."
                className="w-full pl-9 pr-4 py-2.5 rounded-full bg-white border border-[#0D4D31]/20 text-[#0D4D31] font-sans text-sm"
              />
              <Search className="w-4 h-4 text-[#0D4D31]/50 absolute left-3 top-3.5" />
            </div>

            <div className="flex flex-col space-y-4">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="font-serif text-lg text-[#0D4D31] hover:text-[#D1944A] font-bold border-b border-[#0D4D31]/10 pb-2"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
