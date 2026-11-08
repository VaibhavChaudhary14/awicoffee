"use client";

import React from "react";
import { motion } from "framer-motion";
import { ChevronRight, Award, Coffee, Sparkles } from "lucide-react";
import { Product, PRODUCTS } from "@/data/products";
import { CoffeeContainer } from "@/components/CoffeeContainer";
import { CoffeeBean } from "@/components/CoffeeBean";
import { BeanieMascot } from "@/components/BeanieMascot";
import { useCart } from "@/context/CartContext";
import confetti from "canvas-confetti";

interface HeroProps {
  activeProduct?: Product;
}

export const Hero: React.FC<HeroProps> = ({ activeProduct }) => {
  const { addItem, toggleCart } = useCart();
  const currentProduct = activeProduct || PRODUCTS[0];

  const handleBuyNow = (e: React.MouseEvent) => {
    e.preventDefault();
    addItem({
      id: currentProduct.id,
      name: currentProduct.name,
      tagline: currentProduct.subtitle,
      price: currentProduct.price,
      formattedPrice: currentProduct.formattedPrice,
      weight: currentProduct.unit,
      image: currentProduct.image,
    });

    // Confetti celebration using new brand palette: Forest Green, Saffron, Sage, Warm Cream
    try {
      const rect = (e.target as HTMLElement).getBoundingClientRect();
      const x = (rect.left + rect.width / 2) / window.innerWidth;
      const y = (rect.top + rect.height / 2) / window.innerHeight;
      confetti({
        particleCount: 28,
        spread: 50,
        origin: { x, y },
        colors: ["#0D4D31", "#D1944A", "#9DB58A", "#F5EBD7"],
        disableForReducedMotion: true,
      });
    } catch {
      // Fallback
    }

    setTimeout(() => {
      toggleCart();
    }, 350);
  };

  return (
    <section className="relative w-full flex flex-col justify-center pt-1 sm:pt-2 pb-0 px-6 sm:px-10 lg:px-14 overflow-visible max-w-[1380px] mx-auto select-none">
      {/* 3-Column Hero Grid matching reference composition */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-4 items-center">
        
        {/* ========================================================= */}
        {/* LEFT COLUMN: Editorial Headline, Narrative, Price & Button */}
        {/* ========================================================= */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="lg:col-span-5 flex flex-col items-start z-10"
        >
          {/* Main Editorial Headline in Recoleta / Fraunces typography */}
          <h1 className="font-serif text-4xl sm:text-5xl xl:text-6xl font-bold tracking-tight text-[#0D4D31] leading-[1.08] mb-3">
            Brewed for <br />
            Curious Minds
          </h1>

          {/* Narrative Paragraph */}
          <p className="font-sans text-sm sm:text-base text-[#0D4D31]/80 leading-relaxed max-w-sm mb-5 font-medium">
            Single-origin North Sumatran harvests and generational roasting expertise come together in perfect harmony. Handcrafted in Binjai since 1945.
          </p>

          {/* Price Indicator + Animated Pill Button Row */}
          <div className="flex items-center gap-5 sm:gap-6 mb-5">
            {/* Price Indicator */}
            <span className="font-serif text-3xl sm:text-4xl font-bold text-[#0D4D31]">
              {currentProduct.formattedPrice || "$3.40"}
            </span>

            {/* Animated Pill Button: Buy Now with Saffron circular arrow button */}
            <motion.button
              whileHover={{ scale: 1.04, y: -2 }}
              whileTap={{ scale: 0.96 }}
              onClick={handleBuyNow}
              className="group inline-flex items-center gap-3 pl-5 pr-2 py-2 rounded-full bg-white hover:bg-[#FFFBF5] text-[#0D4D31] font-serif text-base font-bold shadow-[0_6px_20px_rgba(13,77,49,0.12)] hover:shadow-[0_8px_25px_rgba(13,77,49,0.18)] transition-all cursor-pointer border border-[#0D4D31]/15"
            >
              <span>Buy Now</span>
              <div className="w-8 h-8 rounded-full bg-[#D1944A] text-white flex items-center justify-center group-hover:translate-x-0.5 group-hover:bg-[#B87E38] transition-all shadow-sm">
                <ChevronRight className="w-4 h-4 stroke-[3]" />
              </div>
            </motion.button>
          </div>

          {/* Bottom Left: Coffee Beans & Secondary Beanie Mascot Stamp */}
          <div className="flex items-center gap-3">
            <div className="relative w-12 h-10 flex items-center">
              <CoffeeBean size={20} rotation={-25} className="absolute left-0 top-1" />
              <CoffeeBean size={16} rotation={35} className="absolute left-4 bottom-0" />
            </div>
            <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-white/70 border border-[#0D4D31]/15 shadow-sm">
              <BeanieMascot size={22} color="#0D4D31" variant="sipping" />
              <span className="font-mono text-[9px] font-bold text-[#0D4D31]/80 uppercase tracking-wider">
                A Legacy Brewed Since 1945
              </span>
            </div>
          </div>
        </motion.div>

        {/* ========================================================= */}
        {/* CENTRAL STAGE: Organic Backdrop, Product Cup, Beans & Card */}
        {/* ========================================================= */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="lg:col-span-4 flex items-center justify-center relative min-h-[350px] sm:min-h-[390px]"
        >
          {/* Large Organic Circle in Sage Green with Contour Wave Rings */}
          <div className="relative w-[300px] sm:w-[350px] h-[300px] sm:h-[350px] rounded-full bg-[#8CA778] shadow-2xl flex items-center justify-center overflow-hidden">
            {/* Subtle organic wavy contour rings matching reference */}
            <svg
              className="absolute inset-0 w-full h-full opacity-40"
              viewBox="0 0 400 400"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <circle cx="200" cy="200" r="180" stroke="#FFFBF5" strokeWidth="1.5" />
              <circle cx="200" cy="200" r="150" stroke="#FFFBF5" strokeWidth="1" strokeDasharray="6 4" />
              <circle cx="200" cy="200" r="120" stroke="#FFFBF5" strokeWidth="1.5" />
              <path
                d="M30 200 C80 130 140 270 200 200 C260 130 320 270 370 200"
                stroke="#FFFBF5"
                strokeWidth="1.2"
                opacity="0.6"
              />
              <path
                d="M40 240 C100 180 160 300 220 230 C280 160 330 280 380 220"
                stroke="#FFFBF5"
                strokeWidth="1.2"
                opacity="0.4"
              />
            </svg>
          </div>

          {/* Floating Product Cup Container (Forest Green with AWI wordmark) */}
          <div className="absolute z-10 w-[200px] sm:w-[230px] hover:scale-105 transition-transform duration-300 drop-shadow-2xl">
            <CoffeeContainer product={currentProduct} />
          </div>

          {/* Floating Coffee Beans Scattered Around Stage */}
          <div className="absolute inset-0 pointer-events-none z-20">
            {/* Bean 1: Left */}
            <motion.div
              animate={{ y: [0, -6, 0], rotate: [-15, -12, -15] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute top-20 left-2 sm:left-4"
            >
              <CoffeeBean size={22} rotation={-15} />
            </motion.div>

            {/* Bean 2: Top Right */}
            <motion.div
              animate={{ y: [0, 8, 0], rotate: [45, 48, 45] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
              className="absolute top-10 right-6 sm:right-10"
            >
              <CoffeeBean size={20} rotation={45} />
            </motion.div>

            {/* Bean 3: Mid Right */}
            <motion.div
              animate={{ y: [0, -5, 0], rotate: [-30, -25, -30] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              className="absolute top-40 right-1 sm:right-3"
            >
              <CoffeeBean size={19} rotation={-30} />
            </motion.div>

            {/* Bean 4: Bottom Center-Right */}
            <motion.div
              animate={{ y: [0, 6, 0], rotate: [20, 25, 20] }}
              transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
              className="absolute bottom-4 right-16 sm:right-24"
            >
              <CoffeeBean size={18} rotation={20} />
            </motion.div>
          </div>

          {/* Floating Card Overlapping Lower Cup: HOLIDAY / ROASTERY GIFT GUIDE */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="absolute bottom-1 z-30 w-[80%] max-w-[280px] bg-white rounded-2xl p-3 sm:p-3.5 shadow-[0_12px_30px_rgba(13,77,49,0.14)] border border-[#0D4D31]/10 text-center"
          >
            <h4 className="font-serif text-xs font-bold text-[#0D4D31] uppercase tracking-wider mb-0.5">
              ROASTERY SPECIALTY SELECTION
            </h4>
            <p className="font-sans text-[10px] sm:text-[11px] text-[#0D4D31]/75 font-medium leading-relaxed">
              Explore single origins and signature blends roasted on German PROBAT drums with zero defect tolerance.
            </p>
          </motion.div>
        </motion.div>

        {/* ========================================================= */}
        {/* RIGHT COLUMN: Stack of Three Floating Feature Pills       */}
        {/* ========================================================= */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.25 }}
          className="lg:col-span-3 flex flex-col space-y-4 lg:pl-4 z-10"
        >
          {/* Feature Pill 1: Single Origin */}
          <div className="flex items-center gap-3.5 group">
            <div className="w-11 h-11 rounded-full bg-[#9DB58A]/35 border border-[#9DB58A] flex items-center justify-center shrink-0 shadow-sm group-hover:scale-105 transition-transform text-[#0D4D31]">
              <Coffee className="w-5 h-5 stroke-[2]" />
            </div>
            <div className="flex flex-col">
              <span className="font-serif text-base font-bold text-[#0D4D31] leading-snug">
                Single Origin
              </span>
              <span className="font-sans text-[11px] text-[#0D4D31]/65 font-medium leading-snug">
                Highland terroirs above 1,200m ASL
              </span>
            </div>
          </div>

          {/* Feature Pill 2: German PROBAT Drums */}
          <div className="flex items-center gap-3.5 group">
            <div className="w-11 h-11 rounded-full bg-[#D1944A] border border-[#B87E38] flex items-center justify-center shrink-0 shadow-sm group-hover:scale-105 transition-transform text-white">
              <Sparkles className="w-5 h-5 stroke-[2]" />
            </div>
            <div className="flex flex-col">
              <span className="font-serif text-base font-bold text-[#0D4D31] leading-snug">
                PROBAT Precision
              </span>
              <span className="font-sans text-[11px] text-[#0D4D31]/65 font-medium leading-snug">
                German industrial drum roasting
              </span>
            </div>
          </div>

          {/* Feature Pill 3: MUI Halal Certified */}
          <div className="flex items-center gap-3.5 group">
            <div className="w-11 h-11 rounded-full bg-[#0D4D31] border border-[#083321] flex items-center justify-center shrink-0 shadow-sm group-hover:scale-105 transition-transform text-[#F5EBD7]">
              <Award className="w-5 h-5 stroke-[2]" />
            </div>
            <div className="flex flex-col">
              <span className="font-serif text-base font-bold text-[#0D4D31] leading-snug">
                MUI Halal Certified
              </span>
              <span className="font-sans text-[11px] text-[#0D4D31]/65 font-medium leading-snug">
                Certified roastery assurance since 2016
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
