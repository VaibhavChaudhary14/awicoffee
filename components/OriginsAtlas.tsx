"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { MapPin, Globe, Mountain, Sparkles, Coffee, ArrowRight, ExternalLink } from "lucide-react";
import { COFFEE_ORIGINS, CoffeeOrigin } from "@/data/origins";
import { PRODUCTS } from "@/data/products";
import { useCart } from "@/context/CartContext";

export const OriginsAtlas: React.FC = () => {
  const { addToCart } = useCart();
  const [activeOriginId, setActiveOriginId] = useState<string>("gayo");

  const currentOrigin: CoffeeOrigin =
    COFFEE_ORIGINS.find((o) => o.id === activeOriginId) || COFFEE_ORIGINS[0];

  // Find related products
  const relatedProducts = PRODUCTS.filter((p) =>
    currentOrigin.relatedProductIds.includes(p.id)
  );

  return (
    <section id="origins" className="relative w-full max-w-[1360px] mx-auto py-20 px-6 md:px-12 border-t-2 border-[#0D4D31]/15">
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
        <div>
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#0D4D31]/10 border border-[#0D4D31]/20 text-[#0D4D31] text-xs font-mono font-bold tracking-wider uppercase mb-3">
            <Globe className="w-3.5 h-3.5 text-[#D1944A]" />
            <span>INDONESIAN SPECIALTY COFFEE ATLAS</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-[#0D4D31] tracking-tight">
            Explore Indonesian <span className="text-[#D1944A]">Coffee Origins</span>
          </h2>
          <p className="font-sans text-base text-[#0D4D31]/80 mt-2 max-w-xl font-medium">
            Discover the high-altitude volcanic terroirs, micro-climates, and unique processing traditions across the Indonesian archipelago.
          </p>
        </div>

        {/* Origin Selector Pills */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-2">
          {COFFEE_ORIGINS.map((orig) => {
            const isSelected = activeOriginId === orig.id;
            return (
              <button
                key={orig.id}
                onClick={() => setActiveOriginId(orig.id)}
                className={`px-4 py-2 rounded-full font-serif text-xs sm:text-sm font-bold transition-all duration-200 shrink-0 cursor-pointer ${
                  isSelected
                    ? "bg-[#0D4D31] text-[#F5EBD7] shadow-forest-sm"
                    : "bg-white text-[#0D4D31]/70 border-2 border-[#0D4D31]/15 hover:border-[#0D4D31]"
                }`}
              >
                {orig.name}
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Atlas Grid: Interactive Map + Terroir Dossier */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Interactive Map of Indonesian Archipelago */}
        <div className="lg:col-span-7 bg-white border-2 border-[#0D4D31] rounded-3xl p-6 sm:p-8 shadow-warm relative flex flex-col justify-between overflow-hidden">
          <div className="flex items-center justify-between mb-4">
            <span className="font-mono text-xs font-bold text-[#0D4D31]/70 uppercase tracking-wider">
              INDONESIAN ARCHIPELAGO COFFEE BELT
            </span>
            <span className="font-mono text-[11px] font-bold text-[#D1944A] flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-[#D1944A] animate-pulse" />
              <span>Click any marker to inspect terroir</span>
            </span>
          </div>

          {/* Stylized SVG Map of Indonesia with interactive location pins */}
          <div className="relative w-full h-[320px] sm:h-[380px] bg-[#F5EBD7]/60 rounded-2xl border-2 border-[#0D4D31]/15 flex items-center justify-center p-4 overflow-hidden">
            {/* Compass Rose Watermark */}
            <div className="absolute top-4 right-4 text-[#0D4D31]/20 font-mono text-xs font-bold pointer-events-none">
              EQUATORIAL PACIFIC RING OF FIRE
            </div>

            {/* Stylized Archipelago Vector Canvas */}
            <svg
              viewBox="0 0 1000 450"
              className="w-full h-full text-[#0D4D31]/25"
              fill="currentColor"
            >
              {/* Sumatra Island Contour */}
              <path d="M 60 70 L 120 110 L 160 160 L 210 230 L 250 280 L 220 300 L 180 250 L 130 180 L 80 120 Z" />
              {/* Java Island Contour */}
              <path d="M 280 320 L 360 330 L 460 340 L 520 345 L 500 365 L 400 360 L 300 350 Z" />
              {/* Bali, Lombok, Sumbawa, Flores */}
              <path d="M 540 350 L 570 350 L 600 355 L 670 360 L 650 375 L 580 370 Z" />
              {/* Kalimantan / Borneo */}
              <path d="M 320 150 L 420 140 L 460 200 L 420 260 L 340 250 Z" />
              {/* Sulawesi Island Contour (K-shaped) */}
              <path d="M 520 170 L 560 150 L 580 200 L 610 250 L 570 280 L 540 260 L 550 210 Z" />
              {/* Maluku Islands */}
              <path d="M 690 190 L 730 200 L 710 250 L 680 240 Z" />
              {/* Papua Island Contour */}
              <path d="M 760 200 L 880 180 L 960 220 L 920 310 L 820 310 L 780 260 Z" />
            </svg>

            {/* Interactive Pins for each Indonesian origin */}
            {COFFEE_ORIGINS.map((orig) => {
              const isSelected = activeOriginId === orig.id;
              return (
                <button
                  key={orig.id}
                  onClick={() => setActiveOriginId(orig.id)}
                  style={{
                    left: `${orig.coordinates.x}%`,
                    top: `${orig.coordinates.y}%`,
                  }}
                  className={`absolute -translate-x-1/2 -translate-y-1/2 p-1.5 rounded-full transition-all duration-300 cursor-pointer group z-20 ${
                    isSelected ? "scale-125 z-30" : "hover:scale-110"
                  }`}
                  aria-label={`Select ${orig.name}`}
                >
                  <div
                    className={`w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center border-2 border-[#0D4D31] transition-colors shadow-md ${
                      isSelected
                        ? "bg-[#D1944A] text-[#083321] shadow-forest-sm"
                        : "bg-white text-[#0D4D31] group-hover:bg-[#D1944A] group-hover:text-[#083321]"
                    }`}
                  >
                    <MapPin className="w-4 h-4 fill-current" />
                  </div>
                  {/* Floating label tag */}
                  <span
                    className={`absolute -bottom-6 left-1/2 -translate-x-1/2 px-2 py-0.5 rounded-md font-mono text-[9px] font-bold whitespace-nowrap border border-[#0D4D31]/20 shadow-sm transition-opacity ${
                      isSelected
                        ? "bg-[#0D4D31] text-[#F5EBD7] opacity-100"
                        : "bg-white text-[#0D4D31] opacity-0 group-hover:opacity-100"
                    }`}
                  >
                    {orig.name}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Bottom Bar Info */}
          <div className="mt-4 pt-3 border-t border-[#0D4D31]/10 flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-[#0D4D31]/70 font-semibold">
            <span>7 Verified Single-Origin Micro-Regions</span>
            <span>Elevation Range: 1,100m – 2,000m ASL</span>
          </div>
        </div>

        {/* Right Column: Terroir Dossier & Associated AWI Lots */}
        <div className="lg:col-span-5 bg-white border-2 border-[#0D4D31] rounded-3xl p-6 sm:p-8 shadow-warm">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentOrigin.id}
              initial={{ opacity: 0, x: 15 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -15 }}
              transition={{ duration: 0.25 }}
            >
              {/* Origin Title & Location */}
              <div className="flex items-center justify-between mb-2">
                <span className="font-mono text-xs font-bold text-[#D1944A] uppercase">
                  {currentOrigin.island} ISLAND TERROIR
                </span>
                <span className="font-mono text-xs font-bold text-[#0D4D31]/60">
                  {currentOrigin.altitude}
                </span>
              </div>

              <h3 className="font-serif text-3xl font-bold text-[#0D4D31] mb-1">
                {currentOrigin.name}
              </h3>
              <p className="font-sans text-xs text-[#0D4D31]/75 font-semibold mb-4">
                {currentOrigin.province}
              </p>

              <p className="font-sans text-sm text-[#0D4D31]/80 leading-relaxed font-medium mb-6">
                {currentOrigin.description}
              </p>

              {/* Terroir Specification Sheet */}
              <div className="space-y-2 mb-6 font-mono text-xs text-[#0D4D31] bg-[#F5EBD7]/50 p-4 rounded-2xl border border-[#0D4D31]/10">
                <div className="flex justify-between border-b border-[#0D4D31]/10 pb-1.5">
                  <span className="text-[#0D4D31]/60">Volcanic Soil:</span>
                  <span className="font-bold text-[#0D4D31]">{currentOrigin.soil}</span>
                </div>
                <div className="flex justify-between border-b border-[#0D4D31]/10 pb-1.5">
                  <span className="text-[#0D4D31]/60">Botanical Varieties:</span>
                  <span className="font-bold text-[#0D4D31]">{currentOrigin.varieties.join(", ")}</span>
                </div>
                <div className="flex justify-between border-b border-[#0D4D31]/10 pb-1.5">
                  <span className="text-[#0D4D31]/60">Traditional Process:</span>
                  <span className="font-bold text-[#0D4D31]">{currentOrigin.processing}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#0D4D31]/60">Harvest Season:</span>
                  <span className="font-bold text-[#0D4D31]">{currentOrigin.harvestSeason}</span>
                </div>
              </div>

              {/* Tasting Notes */}
              <div className="mb-6">
                <span className="block font-mono text-[11px] font-bold text-[#0D4D31]/70 uppercase tracking-wider mb-2">
                  CHARACTERISTIC FLAVOUR ACCENTS
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {currentOrigin.tastingNotes.map((note) => (
                    <span
                      key={note}
                      className="px-2.5 py-1 rounded-full bg-[#0D4D31]/10 text-[#0D4D31] font-mono text-xs font-bold border border-[#0D4D31]/20"
                    >
                      {note}
                    </span>
                  ))}
                </div>
              </div>

              {/* Related AWI Products from this Origin */}
              <div>
                <span className="block font-mono text-[11px] font-bold text-[#0D4D31]/70 uppercase tracking-wider mb-2">
                  AWI ROASTS FROM THIS REGION
                </span>
                <div className="space-y-2">
                  {relatedProducts.map((prod) => (
                    <div
                      key={prod.id}
                      className="p-3 rounded-2xl bg-white border border-[#0D4D31]/20 flex items-center justify-between gap-3 hover:border-[#0D4D31] transition-colors"
                    >
                      <div className="flex items-center gap-3">
                        <div className="relative w-10 h-10 rounded-xl bg-[#F5EBD7] flex items-center justify-center p-1">
                          <Image
                            src={prod.image}
                            alt={prod.name}
                            width={32}
                            height={32}
                            className="object-contain"
                            unoptimized
                          />
                        </div>
                        <div>
                          <h4 className="font-serif text-sm font-bold text-[#0D4D31] leading-none">
                            {prod.name}
                          </h4>
                          <span className="font-mono text-[11px] text-[#D1944A] font-bold">
                            {prod.formattedPrice}
                          </span>
                        </div>
                      </div>

                      <button
                        onClick={() => addToCart(prod)}
                        className="px-3 py-1.5 rounded-full bg-[#0D4D31] hover:bg-[#176342] text-[#F5EBD7] font-serif text-xs font-bold transition-colors cursor-pointer"
                      >
                        Add to Order +
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};
