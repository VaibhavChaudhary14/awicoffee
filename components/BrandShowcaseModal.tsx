"use client";

import React from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { X, Sparkles, CheckCircle2, Download, ArrowUpRight } from "lucide-react";
import { AwiLogo } from "@/components/AwiLogo";
import { BeanieMascot } from "@/components/BeanieMascot";

interface BrandShowcaseModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const BrandShowcaseModal: React.FC<BrandShowcaseModalProps> = ({
  isOpen,
  onClose,
}) => {
  if (!isOpen) return null;

  const colors = [
    { name: "Forest Green", hex: "#0D4D31", bg: "bg-[#0D4D31]", text: "text-[#F5EBD7]", role: "Primary Identity & Cafe Architecture" },
    { name: "Warm Cream", hex: "#F5EBD7", bg: "bg-[#F5EBD7]", text: "text-[#0D4D31]", role: "Continuous Canvas & Kraft Packaging" },
    { name: "Saffron", hex: "#D1944A", bg: "bg-[#D1944A]", text: "text-[#0D4D31]", role: "Warm Roast & Interaction Accents" },
    { name: "Sage", hex: "#9DB58A", bg: "bg-[#9DB58A]", text: "text-[#0D4D31]", role: "Botanical & Single Origin Accents" },
  ];

  const brandTouchpoints = [
    {
      title: "Physical Roastery & Café",
      description: "Forest Green painted timber facade with brass lettering, 'COFFEE • PATISSERIE • ROASTERS', glass window mascot decals, and wooden A-frame sidewalk signage.",
      tag: "ENVIRONMENTAL",
    },
    {
      title: "Takeaway Cup System",
      description: "Deep Forest Green hot cups with white wordmark & mascot illustration, clear iced cups with green insignia, and ceramic latte cups with saucers.",
      tag: "PACKAGING",
    },
    {
      title: "Specialty Coffee Bags",
      description: "Warm Cream craft paper bags with Forest Green base block, illustrated origin landscape, and customized lot labels (e.g. Mathura Blend, King Jantan).",
      tag: "RETAIL SKUs",
    },
    {
      title: "Merchandise & Uniforms",
      description: "Unbleached canvas tote bags, barista aprons with custom back prints, ceramic mugs, and circular coasters for curious minds.",
      tag: "COMMUNITY",
    },
  ];

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-black/60 backdrop-blur-md">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.25 }}
          className="relative w-full max-w-5xl bg-[#F5EBD7] text-[#0D4D31] rounded-3xl border-2 border-[#0D4D31] shadow-2xl overflow-hidden my-8"
        >
          {/* Header */}
          <div className="sticky top-0 z-20 flex items-center justify-between px-6 sm:px-8 py-5 bg-[#F5EBD7] border-b border-[#0D4D31]/15">
            <div className="flex items-center gap-3">
              <AwiLogo size={110} color="#0D4D31" />
              <div className="hidden sm:block pl-3 border-l border-[#0D4D31]/20">
                <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#D1944A]">
                  Brand Identity Ecosystem
                </span>
              </div>
            </div>

            <button
              onClick={onClose}
              className="p-2.5 rounded-full bg-[#0D4D31]/10 hover:bg-[#0D4D31] hover:text-[#F5EBD7] text-[#0D4D31] transition-colors cursor-pointer"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Modal Body */}
          <div className="p-6 sm:p-8 space-y-8 max-h-[80vh] overflow-y-auto no-scrollbar">
            {/* Top Overview Banner */}
            <div className="p-6 rounded-2xl bg-white border border-[#0D4D31]/15 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="max-w-xl">
                <span className="font-mono text-xs font-bold text-[#D1944A] uppercase tracking-wider">
                  Brand Direction
                </span>
                <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#0D4D31] mt-1 mb-2">
                  A Legacy Brewed Since 1945
                </h3>
                <p className="font-sans text-sm text-[#0D4D31]/80 leading-relaxed font-medium">
                  Combining Forest Green & Warm Cream for a premium, earthy heritage identity. Powered by Recoleta/Fraunces editorial typography, tactile packaging systems, and an illustrated mascot for a warm, curious coffee personality.
                </p>
              </div>

              {/* Core Guidance Tag */}
              <div className="p-4 rounded-xl bg-[#0D4D31] text-[#F5EBD7] shrink-0 max-w-xs">
                <span className="font-mono text-[10px] text-[#D1944A] font-bold uppercase tracking-wider block mb-1">
                  Brand Architecture Rule
                </span>
                <p className="font-sans text-xs font-medium leading-relaxed">
                  Keep the <strong>AWI wordmark</strong> as the primary identity. Use the <strong>beanie mascot</strong> as a versatile secondary asset across packaging, merchandise, and environmental touchpoints.
                </p>
              </div>
            </div>

            {/* Mockup Full-Size Image Showcase */}
            <div className="relative w-full rounded-2xl overflow-hidden border-2 border-[#0D4D31] shadow-warm bg-white">
              <img
                src="/brand/awi-brand-identity.jpg"
                alt="AWI Coffee Brand Identity Mockup"
                className="w-full h-auto object-contain"
              />
            </div>

            {/* Brand Palette Grid */}
            <div>
              <h4 className="font-serif text-xl font-bold text-[#0D4D31] mb-4">
                Color Palette System
              </h4>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {colors.map((c) => (
                  <div
                    key={c.name}
                    className="p-4 rounded-2xl bg-white border border-[#0D4D31]/15 shadow-sm flex flex-col justify-between"
                  >
                    <div className={`w-full h-16 rounded-xl ${c.bg} mb-3 shadow-inner flex items-center justify-center font-mono font-bold text-xs ${c.text}`}>
                      {c.hex}
                    </div>
                    <div>
                      <h5 className="font-serif font-bold text-[#0D4D31] text-sm">
                        {c.name}
                      </h5>
                      <span className="font-mono text-[11px] text-[#0D4D31]/60 font-semibold block mb-1">
                        {c.hex}
                      </span>
                      <p className="font-sans text-[11px] text-[#0D4D31]/75 leading-tight">
                        {c.role}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Physical Touchpoints Matrix */}
            <div>
              <h4 className="font-serif text-xl font-bold text-[#0D4D31] mb-4">
                Physical & Packaging Ecosystem
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {brandTouchpoints.map((tp) => (
                  <div
                    key={tp.title}
                    className="p-5 rounded-2xl bg-white border border-[#0D4D31]/15 shadow-sm"
                  >
                    <span className="font-mono text-[10px] font-bold text-[#D1944A] uppercase tracking-wider block mb-1">
                      {tp.tag}
                    </span>
                    <h5 className="font-serif text-lg font-bold text-[#0D4D31] mb-1.5">
                      {tp.title}
                    </h5>
                    <p className="font-sans text-xs text-[#0D4D31]/80 leading-relaxed font-medium">
                      {tp.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Modal Footer */}
          <div className="px-6 sm:px-8 py-4 bg-[#EFE3CB] border-t border-[#0D4D31]/15 flex items-center justify-between text-xs font-mono font-bold text-[#0D4D31]/80">
            <span>AWI COFFEE • EST. 1945 NORTH SUMATRA</span>
            <button
              onClick={onClose}
              className="px-5 py-2 rounded-full bg-[#0D4D31] text-[#F5EBD7] font-serif font-bold hover:bg-[#176342] transition-colors"
            >
              Back to Experience
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
