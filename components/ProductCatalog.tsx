"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ShoppingBag, Coffee, Flame, Check, Info, ArrowRight, X, Sparkles, Filter } from "lucide-react";
import { PRODUCTS, Product, ProductCategory } from "@/data/products";
import { useCart } from "@/context/CartContext";
import { CardContainer, CardBody, CardItem } from "@/components/ui/3d-card";

export const ProductCatalog: React.FC = () => {
  const { addToCart } = useCart();
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [activeModalProduct, setActiveModalProduct] = useState<Product | null>(null);
  const [addedId, setAddedId] = useState<string | null>(null);

  const categories: ("All" | ProductCategory)[] = [
    "All",
    "Single Origin Coffee",
    "Signature Blends",
    "Café Blends",
    "Traditional Coffee",
    "Robusta Coffee",
    "Tea",
  ];

  const filteredProducts =
    selectedCategory === "All"
      ? PRODUCTS
      : PRODUCTS.filter((p) => p.category === selectedCategory);

  const handleQuickAdd = (p: Product) => {
    addToCart(p);
    setAddedId(p.id);
    setTimeout(() => setAddedId(null), 1500);
  };

  return (
    <section id="coffee" className="relative w-full max-w-[1360px] mx-auto py-20 px-6 md:px-12 border-t-2 border-[#0D4D31]/15">
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
        <div>
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#0D4D31]/10 border border-[#0D4D31]/20 text-[#0D4D31] text-xs font-mono font-bold tracking-wider uppercase mb-3">
            <Coffee className="w-3.5 h-3.5 text-[#D1944A]" />
            <span>AUTHENTIC ROASTERY CATALOGUE</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-[#0D4D31] tracking-tight">
            Discover Our <span className="text-[#D1944A]">Coffee</span>
          </h2>
          <p className="font-sans text-base text-[#0D4D31]/80 mt-2 max-w-xl font-medium">
            Explore single origins from Indonesia’s most storied volcanic terroirs and heritage blends dialed for professional espresso and traditional home brewing.
          </p>
        </div>

        <div className="flex items-center gap-2 font-mono text-xs font-bold text-[#0D4D31]/70">
          <Filter className="w-4 h-4 text-[#D1944A]" />
          <span>Showing {filteredProducts.length} Confirmed Offerings</span>
        </div>
      </div>

      {/* Category Pills Navigation */}
      <div className="flex items-center gap-2.5 overflow-x-auto no-scrollbar pb-3 mb-10">
        {categories.map((cat) => {
          const isSelected = selectedCategory === cat;
          return (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-5 py-2.5 rounded-full font-serif text-xs sm:text-sm font-bold transition-all duration-200 shrink-0 cursor-pointer ${
                isSelected
                  ? "bg-[#0D4D31] text-[#F5EBD7] shadow-forest-sm"
                  : "bg-white text-[#0D4D31]/80 border-2 border-[#0D4D31]/20 hover:border-[#0D4D31]"
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* Product Grid */}
      <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        <AnimatePresence>
          {filteredProducts.map((p) => {
            const isJustAdded = addedId === p.id;
            return (
              <motion.div
                key={p.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.25 }}
                className="w-full h-full"
              >
                <CardContainer containerClassName="w-full py-0" className="w-full h-full">
                  <CardBody className="group p-5 rounded-3xl bg-white border-2 border-[#0D4D31] shadow-forest-sm hover:shadow-forest transition-all duration-200 flex flex-col justify-between w-full h-full">
                    <div>
                      {/* Top Meta: Badge & Roast */}
                      <CardItem translateZ="30" className="w-full flex items-center justify-between gap-2 mb-3">
                        <span className="font-mono text-[9px] font-bold px-2.5 py-0.5 rounded-full bg-[#D1944A] text-[#083321] uppercase tracking-wider truncate">
                          {p.badge}
                        </span>
                        <span className="font-mono text-[10px] text-[#0D4D31]/60 font-semibold truncate">
                          {p.roastLevel}
                        </span>
                      </CardItem>

                      {/* Product Visual Container */}
                      <CardItem
                        translateZ="60"
                        onClick={() => setActiveModalProduct(p)}
                        className="relative w-full h-48 rounded-2xl bg-[#F5EBD7]/60 border border-[#0D4D31]/10 flex items-center justify-center p-4 mb-4 overflow-hidden cursor-pointer group-hover:bg-[#F5EBD7] transition-colors"
                      >
                        <div className="relative w-36 h-36 flex items-center justify-center">
                          <img
                            src={p.image}
                            alt={p.name}
                            className="w-full h-full object-contain filter drop-shadow-md group-hover:scale-105 transition-transform duration-300"
                            loading="lazy"
                            onError={(e) => {
                              (e.target as HTMLImageElement).src =
                                "https://www.awicoffee.com/wp-content/uploads/2026/06/S-S-B-1KG-1024x1024.jpg";
                            }}
                          />
                        </div>
                        {/* View Details Floating Cue */}
                        <div className="absolute bottom-2 right-2 px-2.5 py-1 rounded-full bg-white/90 border border-[#0D4D31]/20 text-[10px] font-mono font-bold text-[#0D4D31] opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-1 shadow-sm">
                          <Info className="w-3 h-3 text-[#D1944A]" />
                          <span>Details</span>
                        </div>
                      </CardItem>

                      {/* Product Name & Subtitle */}
                      <CardItem translateZ="40" className="mb-2 w-full">
                        <h3
                          onClick={() => setActiveModalProduct(p)}
                          className="font-serif text-xl font-bold text-[#0D4D31] group-hover:text-[#D1944A] transition-colors cursor-pointer line-clamp-1"
                        >
                          {p.name}
                        </h3>
                        <p className="font-sans text-xs text-[#0D4D31]/70 font-medium line-clamp-1">
                          {p.subtitle} • {p.origin}
                        </p>
                      </CardItem>

                      {/* Tasting Notes Chips */}
                      <CardItem translateZ="20" className="flex flex-wrap gap-1.5 mb-3 w-full">
                        {p.notes.slice(0, 3).map((note) => (
                          <span
                            key={note}
                            className="px-2 py-0.5 rounded-md bg-[#0D4D31]/10 text-[#0D4D31] font-mono text-[10px] font-semibold"
                          >
                            {note}
                          </span>
                        ))}
                      </CardItem>

                      {/* Processing & Elevation */}
                      <CardItem translateZ="25" className="space-y-1 mb-4 text-[11px] font-mono text-[#0D4D31]/75 border-t border-[#0D4D31]/10 pt-2 w-full">
                        <div className="flex justify-between">
                          <span className="text-[#0D4D31]/60">Process:</span>
                          <span className="font-bold text-[#0D4D31] truncate max-w-[150px]">{p.process}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-[#0D4D31]/60">Brewing:</span>
                          <span className="font-bold text-[#0D4D31] truncate max-w-[150px]">
                            {p.brewingMethods.slice(0, 2).join(", ")}
                          </span>
                        </div>
                      </CardItem>
                    </div>

                    {/* Price & Actions */}
                    <CardItem translateZ="50" className="pt-3 border-t-2 border-[#0D4D31]/10 flex items-center justify-between gap-2 w-full">
                      <div>
                        <span className="font-serif text-lg font-bold text-[#0D4D31]">
                          {p.formattedPrice}
                        </span>
                        <span className="block font-mono text-[9px] text-[#0D4D31]/60">
                          {p.unit.split(" ")[1] || "250g"}
                        </span>
                      </div>

                      <button
                        onClick={() => handleQuickAdd(p)}
                        className={`px-4 py-2 rounded-full font-serif text-xs font-bold transition-all duration-200 cursor-pointer flex items-center gap-1.5 ${
                          isJustAdded
                            ? "bg-[#0D4D31] text-[#F5EBD7]"
                            : "bg-[#0D4D31] hover:bg-[#176342] text-[#F5EBD7]"
                        }`}
                      >
                        {isJustAdded ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-[#D1944A]" />
                            <span>Added!</span>
                          </>
                        ) : (
                          <>
                            <ShoppingBag className="w-3.5 h-3.5 text-[#D1944A]" />
                            <span>Shop Now</span>
                          </>
                        )}
                      </button>
                    </CardItem>
                  </CardBody>
                </CardContainer>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </motion.div>

      {/* Product Detail Modal */}
      <AnimatePresence>
        {activeModalProduct && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/60 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-2xl bg-white border-2 border-[#0D4D31] rounded-3xl p-6 sm:p-8 shadow-2xl max-h-[90vh] overflow-y-auto"
            >
              {/* Close Button */}
              <button
                onClick={() => setActiveModalProduct(null)}
                className="absolute top-5 right-5 p-2 rounded-full bg-[#F5EBD7] text-[#0D4D31] hover:bg-[#0D4D31] hover:text-[#F5EBD7] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
                {/* Visual */}
                <div className="relative w-full h-64 rounded-2xl bg-[#F5EBD7] border border-[#0D4D31]/15 flex items-center justify-center p-4">
                  <img
                    src={activeModalProduct.image}
                    alt={activeModalProduct.name}
                    className="max-w-[220px] max-h-[220px] w-auto h-auto object-contain filter drop-shadow-lg"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src =
                        "https://www.awicoffee.com/wp-content/uploads/2026/06/S-S-B-1KG-1024x1024.jpg";
                    }}
                  />
                  <span className="absolute top-3 left-3 px-2.5 py-0.5 rounded-full bg-[#D1944A] text-[#083321] font-mono text-[10px] font-bold uppercase">
                    {activeModalProduct.badge}
                  </span>
                </div>

                {/* Content */}
                <div>
                  <span className="font-mono text-xs font-bold text-[#D1944A] uppercase">
                    {activeModalProduct.category}
                  </span>
                  <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#0D4D31] mt-1 mb-1">
                    {activeModalProduct.name}
                  </h3>
                  <p className="font-sans text-xs text-[#0D4D31]/70 font-semibold mb-3">
                    {activeModalProduct.origin} • {activeModalProduct.elevation}
                  </p>

                  <p className="font-sans text-xs sm:text-sm text-[#0D4D31]/85 leading-relaxed mb-4 font-medium">
                    {activeModalProduct.description}
                  </p>

                  <div className="space-y-2 mb-4 font-mono text-xs text-[#0D4D31]">
                    <div className="flex justify-between border-b border-[#0D4D31]/10 pb-1">
                      <span className="text-[#0D4D31]/60">Processing:</span>
                      <span className="font-bold">{activeModalProduct.process}</span>
                    </div>
                    <div className="flex justify-between border-b border-[#0D4D31]/10 pb-1">
                      <span className="text-[#0D4D31]/60">Roast Profile:</span>
                      <span className="font-bold">{activeModalProduct.roastLevel}</span>
                    </div>
                    <div className="flex justify-between border-b border-[#0D4D31]/10 pb-1">
                      <span className="text-[#0D4D31]/60">Tasting Notes:</span>
                      <span className="font-bold">{activeModalProduct.notes.join(", ")}</span>
                    </div>
                    <div className="flex justify-between border-b border-[#0D4D31]/10 pb-1">
                      <span className="text-[#0D4D31]/60">Recommended For:</span>
                      <span className="font-bold">{activeModalProduct.brewingMethods.join(", ")}</span>
                    </div>
                  </div>

                  <div className="pt-2 flex items-center justify-between gap-4">
                    <div>
                      <span className="font-serif text-2xl font-bold text-[#0D4D31]">
                        {activeModalProduct.formattedPrice}
                      </span>
                      <span className="block font-mono text-[10px] text-[#0D4D31]/60">
                        {activeModalProduct.unit}
                      </span>
                    </div>

                    <button
                      onClick={() => {
                        addToCart(activeModalProduct);
                        setActiveModalProduct(null);
                      }}
                      className="px-6 py-3 rounded-full bg-[#0D4D31] hover:bg-[#176342] text-[#F5EBD7] font-serif text-sm font-bold transition-colors cursor-pointer flex items-center gap-2 shadow-forest-sm"
                    >
                      <ShoppingBag className="w-4 h-4 text-[#D1944A]" />
                      <span>Add to Bag</span>
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};
