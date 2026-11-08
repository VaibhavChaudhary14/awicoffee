"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Sparkles, Maximize2, Coffee, Layers, Compass, Store } from "lucide-react";
import { AwiLogo } from "@/components/AwiLogo";
import { BeanieMascot } from "@/components/BeanieMascot";

interface BrandIdentitySectionProps {
  onOpenModal?: () => void;
}

export const BrandIdentitySection: React.FC<BrandIdentitySectionProps> = ({
  onOpenModal,
}) => {
  return (
    <section id="brand-identity" className="relative w-full max-w-[1360px] mx-auto py-20 px-6 md:px-12 border-t-2 border-[#0D4D31]/15">
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#0D4D31]/10 border border-[#0D4D31]/20 text-[#0D4D31] text-xs font-mono font-bold tracking-wider uppercase mb-3">
            <Sparkles className="w-3.5 h-3.5 text-[#D1944A]" />
            <span>BRAND IDENTITY & PHYSICAL ECOSYSTEM</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-[#0D4D31] tracking-tight leading-tight">
            A Legacy Brewed, <br />
            <span className="text-[#D1944A]">Designed for Curious Minds</span>
          </h2>
          <p className="font-sans text-base sm:text-lg text-[#0D4D31]/80 mt-3 font-medium leading-relaxed">
            Rooted in 1945 heritage, refreshed with a tactile Forest Green and Warm Cream visual identity. The primary AWI wordmark leads our architecture, while our relaxed reading mascot infuses friendly warmth across packaging, storefronts, and cafe merchandise.
          </p>
        </div>

        {/* View Full System Button */}
        {onOpenModal && (
          <button
            onClick={onOpenModal}
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#0D4D31] hover:bg-[#176342] text-[#F5EBD7] font-serif text-sm sm:text-base font-bold shadow-forest-sm hover:-translate-y-0.5 transition-all duration-200 cursor-pointer shrink-0"
          >
            <span>Explore Brand System</span>
            <Maximize2 className="w-4 h-4 text-[#D1944A]" />
          </button>
        )}
      </div>

      {/* Main Grid: Mockup Banner + 4 Brand Pillar Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-14">
        {/* Left: High-Impact Mockup Card */}
        <div className="lg:col-span-7">
          <div
            onClick={onOpenModal}
            className="relative w-full rounded-3xl overflow-hidden border-2 border-[#0D4D31] shadow-warm group cursor-pointer bg-white"
          >
            <img
              src="/brand/awi-brand-identity.jpg"
              alt="AWI Coffee Physical Brand Identity"
              className="w-full h-auto object-cover group-hover:scale-[1.02] transition-transform duration-500"
            />
            {/* Overlay pill on hover */}
            <div className="absolute bottom-5 right-5 px-4 py-2 rounded-full bg-[#0D4D31]/95 text-[#F5EBD7] font-serif text-xs font-bold backdrop-blur-md border border-[#F5EBD7]/30 flex items-center gap-2 opacity-90 group-hover:opacity-100 transition-opacity shadow-lg">
              <Sparkles className="w-3.5 h-3.5 text-[#D1944A]" />
              <span>Click to Expand Brand Spec</span>
            </div>
          </div>
        </div>

        {/* Right: Key System Principles */}
        <div className="lg:col-span-5 flex flex-col space-y-4">
          {/* Card 1: Primary Wordmark */}
          <div className="p-5 rounded-3xl bg-white border-2 border-[#0D4D31] shadow-forest-sm">
            <div className="flex items-center justify-between mb-3">
              <AwiLogo size={100} color="#0D4D31" withCoffeeText={true} />
              <span className="font-mono text-[9px] font-bold px-2.5 py-0.5 rounded-full bg-[#0D4D31] text-[#F5EBD7] uppercase tracking-wider">
                PRIMARY IDENTITY
              </span>
            </div>
            <p className="font-sans text-xs sm:text-sm text-[#0D4D31]/80 font-medium leading-relaxed">
              Custom lowercase editorial serif with 3 rising steam waves from the letter <em>i</em>. Anchors commercial packaging, digital headers, and flagship facade signage.
            </p>
          </div>

          {/* Card 2: Secondary Beanie Mascot */}
          <div className="p-5 rounded-3xl bg-white border-2 border-[#0D4D31] shadow-forest-sm">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <BeanieMascot size={42} color="#0D4D31" variant="reading" />
                <span className="font-serif font-bold text-[#0D4D31] text-base">The Reading Mascot</span>
              </div>
              <span className="font-mono text-[9px] font-bold px-2.5 py-0.5 rounded-full bg-[#D1944A] text-[#083321] uppercase tracking-wider">
                SECONDARY ASSET
              </span>
            </div>
            <p className="font-sans text-xs sm:text-sm text-[#0D4D31]/80 font-medium leading-relaxed">
              A relaxed character reading and sipping coffee. Applied across canvas tote bags, coffee cup bases, window vinyls, and coasters to create warmth and friendliness.
            </p>
          </div>

          {/* Card 3: Color Palette Tokens */}
          <div className="p-5 rounded-3xl bg-white border-2 border-[#0D4D31] shadow-forest-sm">
            <span className="font-mono text-[10px] font-bold text-[#D1944A] uppercase tracking-wider block mb-2">
              DESIGN SYSTEM PALETTE
            </span>
            <div className="grid grid-cols-4 gap-2">
              <div className="text-center">
                <div className="h-10 rounded-xl bg-[#0D4D31] mb-1 shadow-sm" />
                <span className="font-mono text-[10px] font-bold text-[#0D4D31] block">Forest</span>
                <span className="font-mono text-[8px] text-[#0D4D31]/60">#0D4D31</span>
              </div>
              <div className="text-center">
                <div className="h-10 rounded-xl bg-[#F5EBD7] border border-[#0D4D31]/20 mb-1 shadow-sm" />
                <span className="font-mono text-[10px] font-bold text-[#0D4D31] block">Cream</span>
                <span className="font-mono text-[8px] text-[#0D4D31]/60">#F5EBD7</span>
              </div>
              <div className="text-center">
                <div className="h-10 rounded-xl bg-[#D1944A] mb-1 shadow-sm" />
                <span className="font-mono text-[10px] font-bold text-[#0D4D31] block">Saffron</span>
                <span className="font-mono text-[8px] text-[#0D4D31]/60">#D1944A</span>
              </div>
              <div className="text-center">
                <div className="h-10 rounded-xl bg-[#9DB58A] mb-1 shadow-sm" />
                <span className="font-mono text-[10px] font-bold text-[#0D4D31] block">Sage</span>
                <span className="font-mono text-[8px] text-[#0D4D31]/60">#9DB58A</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
