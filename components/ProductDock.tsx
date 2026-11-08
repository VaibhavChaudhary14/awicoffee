"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Check } from "lucide-react";
import { Product, PRODUCTS } from "@/data/products";
import { useCart } from "@/context/CartContext";
import { CoffeeBean } from "@/components/CoffeeBean";
import confetti from "canvas-confetti";

interface ProductDockProps {
  activeProduct: Product;
  onSelectProduct: (product: Product) => void;
}

export const ProductDock: React.FC<ProductDockProps> = ({
  activeProduct,
  onSelectProduct,
}) => {
  const { addItem } = useCart();
  const [addedId, setAddedId] = useState<string | null>(null);
  const [startIndex, setStartIndex] = useState(0);

  // Available dock products aligned with the authentic AWI Coffee offerings
  const dockProducts = [
    {
      id: "tokyo-drift",
      title: "Tokyo Drift Special",
      subtitle: "SCAJ Tokyo Exhibition Lot",
      price: "Rp 165.000",
      circleBg: "bg-[#9DB58A]", // Sage Green
      product: PRODUCTS.find((p) => p.id === "tokyo-drift") || PRODUCTS[2],
      cupType: "pink",
    },
    {
      id: "king-jantan",
      title: "King Jantan Peaberry",
      subtitle: "Single Origin Sumatra Grade 1",
      price: "Rp 154.000",
      circleBg: "bg-[#0D4D31]", // Deep Forest Green (Center elevated)
      product: PRODUCTS.find((p) => p.id === "king-jantan") || PRODUCTS[0],
      cupType: "caramel",
    },
    {
      id: "bishop-blend",
      title: "Bishop Blend Espresso",
      subtitle: "Signature Roastery Crema",
      price: "Rp 135.000",
      circleBg: "bg-[#D1944A]", // Saffron
      product: PRODUCTS.find((p) => p.id === "bishop-blend") || PRODUCTS[1],
      cupType: "ribbon",
    },
    {
      id: "knight-blend",
      title: "Mathura Roast Blend",
      subtitle: "Generational House Roast",
      price: "Rp 148.000",
      circleBg: "bg-[#083321]", // Dark Forest
      product: PRODUCTS.find((p) => p.id === "knight-blend") || PRODUCTS[3] || PRODUCTS[0],
      cupType: "pink",
    },
  ];

  const handleNext = () => {
    setStartIndex((prev) => (prev + 1) % dockProducts.length);
  };

  const handlePrev = () => {
    setStartIndex((prev) => (prev - 1 + dockProducts.length) % dockProducts.length);
  };

  const visibleItems = [
    dockProducts[startIndex % dockProducts.length],
    dockProducts[(startIndex + 1) % dockProducts.length],
    dockProducts[(startIndex + 2) % dockProducts.length],
  ];

  const handleAdd = (e: React.MouseEvent, item: typeof dockProducts[0]) => {
    e.stopPropagation();
    const prod = item.product;
    addItem({
      id: prod.id,
      name: prod.name,
      tagline: prod.subtitle,
      price: prod.price,
      formattedPrice: prod.formattedPrice,
      weight: prod.unit,
      image: prod.image,
    });

    setAddedId(item.id);

    try {
      const rect = (e.target as HTMLElement).getBoundingClientRect();
      const x = (rect.left + rect.width / 2) / window.innerWidth;
      const y = (rect.top + rect.height / 2) / window.innerHeight;
      confetti({
        particleCount: 22,
        spread: 40,
        origin: { x, y },
        colors: ["#0D4D31", "#D1944A", "#9DB58A", "#F5EBD7"],
        disableForReducedMotion: true,
      });
    } catch {
      // Fallback
    }

    setTimeout(() => {
      setAddedId(null);
    }, 1800);
  };

  // Mini Specialty Cup with Popping Whipped Swirl & Straw
  const renderMiniCup = (type: string) => {
    if (type === "pink") {
      return (
        <svg viewBox="0 0 100 130" className="w-20 h-26 object-contain drop-shadow-md">
          <path d="M52 8 L54 2 C54.5 1 56 1 57 1.5 L60 3 C61 4 61 5 60 6 L56 14" stroke="#0D4D31" strokeWidth="4.5" strokeLinecap="round" />
          <path d="M28 32 C26 22 42 16 50 16 C58 16 74 22 72 32 Z" fill="#FFFBF5" />
          <path d="M34 26 C40 22 60 22 66 26" stroke="#9DB58A" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M22 34 C22 28 35 24 50 24 C65 24 78 28 78 34 Z" fill="#FFFFFF" opacity="0.8" />
          <ellipse cx="50" cy="34" rx="28" ry="4" fill="#F5EBD7" />
          <path d="M25 35 L33 112 C33.5 116 38 120 43 120 L57 120 C62 120 66.5 116 67 112 L75 35 Z" fill="#0D4D31" />
          <circle cx="50" cy="80" r="11" fill="#FFFBF5" />
          <text x="50" y="83" textAnchor="middle" fontSize="6.5" fontWeight="bold" fill="#0D4D31" fontFamily="sans-serif">awi</text>
        </svg>
      );
    }

    if (type === "caramel") {
      return (
        <svg viewBox="0 0 110 145" className="w-24 h-32 object-contain drop-shadow-xl">
          <path d="M57 8 L60 2 C60.5 1 62 1 63 1.5 L67 3 C68 4 68 5 67 6 L62 16" stroke="#0D4D31" strokeWidth="5" strokeLinecap="round" />
          <path d="M30 36 C27 22 46 16 55 16 C64 16 83 22 80 36 Z" fill="#FFFBF5" />
          <path d="M36 30 Q45 24 55 30 Q65 24 74 30" stroke="#D1944A" strokeWidth="3" strokeLinecap="round" />
          <path d="M42 34 Q55 28 68 34" stroke="#D1944A" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M24 38 C24 30 38 25 55 25 C72 25 86 30 86 38 Z" fill="#FFFFFF" opacity="0.8" />
          <ellipse cx="55" cy="38" rx="31" ry="5" fill="#F5EBD7" />
          <path d="M28 40 L37 126 C37.5 131 42 135 48 135 L62 135 C68 135 72.5 131 73 126 L82 40 Z" fill="#0D4D31" />
          <path d="M34 100 C44 95 66 95 76 100 L73 126 C72.5 131 68 135 62 135 L48 135 C42 135 37.5 131 37 126 Z" fill="#D1944A" opacity="0.9" />
          <circle cx="55" cy="84" r="13" fill="#FFFBF5" />
          <text x="55" y="88" textAnchor="middle" fontSize="7.5" fontWeight="bold" fill="#0D4D31" fontFamily="sans-serif">awi</text>
        </svg>
      );
    }

    // Ribbon (Saffron / Warm Roast)
    return (
      <svg viewBox="0 0 100 130" className="w-20 h-26 object-contain drop-shadow-md">
        <path d="M52 8 L54 2 C54.5 1 56 1 57 1.5 L60 3 C61 4 61 5 60 6 L56 14" stroke="#0D4D31" strokeWidth="4.5" strokeLinecap="round" />
        <path d="M28 32 C26 22 42 16 50 16 C58 16 74 22 72 32 Z" fill="#FFFBF5" />
        <path d="M34 26 C40 22 60 22 66 26" stroke="#D1944A" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M22 34 C22 28 35 24 50 24 C65 24 78 28 78 34 Z" fill="#FFFFFF" opacity="0.8" />
        <ellipse cx="50" cy="34" rx="28" ry="4" fill="#F5EBD7" />
        <path d="M25 35 L33 112 C33.5 116 38 120 43 120 L57 120 C62 120 66.5 116 67 112 L75 35 Z" fill="#D1944A" />
        <circle cx="50" cy="82" r="11" fill="#FFFBF5" />
        <text x="50" y="85" textAnchor="middle" fontSize="6.5" fontWeight="bold" fill="#0D4D31" fontFamily="sans-serif">awi</text>
      </svg>
    );
  };

  return (
    <div className="relative w-full max-w-[1040px] mx-auto px-4 sm:px-6 pt-2 pb-0 select-none">
      {/* Decorative Roasted Coffee Beans on Left Outside Edge */}
      <div className="absolute -top-3 -left-2 sm:left-2 flex items-center pointer-events-none z-20">
        <CoffeeBean size={22} rotation={-40} className="relative top-3" />
        <CoffeeBean size={18} rotation={25} className="relative -left-2 top-0" />
        <CoffeeBean size={15} rotation={-10} className="relative -left-3 top-5" />
      </div>

      {/* Deep Forest Green Bottom Tray (#083321 / #0D4D31) matching brand identity */}
      <div className="relative w-full bg-[#083321] rounded-t-[42px] sm:rounded-t-[48px] pt-8 sm:pt-9 pb-5 px-6 sm:px-12 shadow-[0_25px_50px_rgba(0,0,0,0.35)] border-t border-[#0D4D31]/40">
        
        {/* Left Circular Navigation Arrow Button */}
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.92 }}
          onClick={handlePrev}
          aria-label="Previous item"
          className="absolute left-4 sm:left-7 top-1/2 -translate-y-1/2 w-10 sm:w-11 h-10 sm:h-11 rounded-full bg-white hover:bg-[#FFFBF5] text-[#0D4D31] flex items-center justify-center shadow-lg transition-all z-30 cursor-pointer"
        >
          <ChevronLeft className="w-5 sm:w-6 h-5 sm:h-6 stroke-[3]" />
        </motion.button>

        {/* 3 Circular Product Cards Layout */}
        <div className="grid grid-cols-3 gap-2 sm:gap-6 items-end justify-center text-center max-w-[820px] mx-auto">
          {visibleItems.map((item, idx) => {
            const isCenter = idx === 1;
            const isAdded = addedId === item.id;
            const isActive = activeProduct.id === item.product.id;

            return (
              <div
                key={`${item.id}-${idx}`}
                onClick={() => onSelectProduct(item.product)}
                className="flex flex-col items-center group cursor-pointer"
              >
                {/* Circular Backdrop with Drink Cup Popping Out */}
                <div
                  className={`relative flex items-center justify-center transition-all duration-300 ${
                    isCenter
                      ? "w-28 sm:w-36 h-28 sm:h-36 -mt-16 sm:-mt-20"
                      : "w-20 sm:w-26 h-20 sm:h-26 -mt-8 sm:-mt-10"
                  }`}
                >
                  {/* Colored Circle Backdrop */}
                  <div
                    className={`absolute inset-0 rounded-full ${item.circleBg} shadow-xl group-hover:scale-105 transition-transform duration-300 overflow-hidden ${
                      isActive ? "ring-4 ring-[#D1944A]" : ""
                    }`}
                  >
                    <div className="absolute inset-0 opacity-20 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-white to-transparent" />
                  </div>

                  {/* Drink Cup Popping UP through top of circle */}
                  <motion.div
                    animate={{ y: isCenter ? [0, -4, 0] : 0 }}
                    transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                    className="relative z-10 -translate-y-4 sm:-translate-y-6 group-hover:-translate-y-7 transition-transform duration-300 pointer-events-none"
                  >
                    {renderMiniCup(item.cupType)}
                  </motion.div>
                </div>

                {/* Product Title in Recoleta / Fraunces Editorial Serif */}
                <h3 className="font-serif text-xs sm:text-base font-bold text-[#F5EBD7] group-hover:text-white transition-colors mt-3 mb-1 truncate max-w-full px-1">
                  {item.title}
                </h3>

                {/* Interactive 'Add to order +' Trigger */}
                <button
                  onClick={(e) => handleAdd(e, item)}
                  className="font-sans text-[11px] sm:text-xs text-[#E4D4B6] hover:text-[#D1944A] font-semibold transition-colors flex items-center justify-center gap-1 cursor-pointer py-1"
                >
                  {isAdded ? (
                    <span className="inline-flex items-center gap-1 text-[#D1944A] font-bold">
                      <Check className="w-3.5 h-3.5 stroke-[3]" />
                      <span>Added</span>
                    </span>
                  ) : (
                    <span>Add to order +</span>
                  )}
                </button>
              </div>
            );
          })}
        </div>

        {/* Right Circular Navigation Arrow Button */}
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.92 }}
          onClick={handleNext}
          aria-label="Next item"
          className="absolute right-4 sm:right-7 top-1/2 -translate-y-1/2 w-10 sm:w-11 h-10 sm:h-11 rounded-full bg-white hover:bg-[#FFFBF5] text-[#0D4D31] flex items-center justify-center shadow-lg transition-all z-30 cursor-pointer"
        >
          <ChevronRight className="w-5 sm:w-6 h-5 sm:h-6 stroke-[3]" />
        </motion.button>
      </div>
    </div>
  );
};
