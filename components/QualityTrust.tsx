"use client";

import React from "react";
import { ShieldCheck, Award, Flame, Sparkles, CheckCircle2, HeartHandshake, Eye, FileCheck } from "lucide-react";
import { HoverEffect } from "@/components/ui/card-hover-effect";

export const QualityTrust: React.FC = () => {
  const pillars = [
    {
      icon: (
        <div className="w-11 h-11 rounded-2xl bg-[#F5EBD7] border-2 border-[#0D4D31] flex items-center justify-center text-[#D1944A] shadow-sm">
          <ShieldCheck className="w-5 h-5" />
        </div>
      ),
      badge: "LPPOM MUI",
      title: "MUI Halal Assurance",
      description: "Our complete production line, factory handling, and sourcing supply chain have held verified Halal certification since 2016.",
      extra: (
        <div className="pt-3 border-t border-[#0D4D31]/10 flex items-center gap-2 text-xs font-mono font-bold text-[#D1944A]">
          <CheckCircle2 className="w-3.5 h-3.5" />
          <span>Certified Since 2016</span>
        </div>
      ),
    },
    {
      icon: (
        <div className="w-11 h-11 rounded-2xl bg-[#F5EBD7] border-2 border-[#0D4D31] flex items-center justify-center text-[#D1944A] shadow-sm">
          <Award className="w-5 h-5" />
        </div>
      ),
      badge: "PROBAT GERMANY",
      title: "PROBAT Industrial Drums",
      description: "Precision German drum engineering guarantees consistent thermal transfer and airflow curves across commercial batches.",
      extra: (
        <div className="pt-3 border-t border-[#0D4D31]/10 flex items-center gap-2 text-xs font-mono font-bold text-[#D1944A]">
          <CheckCircle2 className="w-3.5 h-3.5" />
          <span>Repeatable Heat Curves</span>
        </div>
      ),
    },
    {
      icon: (
        <div className="w-11 h-11 rounded-2xl bg-[#F5EBD7] border-2 border-[#0D4D31] flex items-center justify-center text-[#D1944A] shadow-sm">
          <Sparkles className="w-5 h-5" />
        </div>
      ),
      badge: "SCAJ TOKYO",
      title: "International Delegate",
      description: "Official Indonesian specialty coffee delegate at SCAJ Tokyo (2018 & 2019) presenting rare Sumatran Peaberry and Gayo lots.",
      extra: (
        <div className="pt-3 border-t border-[#0D4D31]/10 flex items-center gap-2 text-xs font-mono font-bold text-[#D1944A]">
          <CheckCircle2 className="w-3.5 h-3.5" />
          <span>Tokyo Big Sight Showcases</span>
        </div>
      ),
    },
    {
      icon: (
        <div className="w-11 h-11 rounded-2xl bg-[#F5EBD7] border-2 border-[#0D4D31] flex items-center justify-center text-[#D1944A] shadow-sm">
          <Eye className="w-5 h-5" />
        </div>
      ),
      badge: "ZERO CONTAMINANTS",
      title: "Dual Pneumatic Destoners",
      description: "Heavy-gravity pneumatic destoning separates stones and debris immediately after cooling, shielding expensive grinder burrs.",
      extra: (
        <div className="pt-3 border-t border-[#0D4D31]/10 flex items-center gap-2 text-xs font-mono font-bold text-[#D1944A]">
          <CheckCircle2 className="w-3.5 h-3.5" />
          <span>Burr Machine Protection</span>
        </div>
      ),
    },
    {
      icon: (
        <div className="w-11 h-11 rounded-2xl bg-[#F5EBD7] border-2 border-[#0D4D31] flex items-center justify-center text-[#D1944A] shadow-sm">
          <FileCheck className="w-5 h-5" />
        </div>
      ),
      badge: "SPECIALTY GRADE 1",
      title: "Triple Hand-Sorting",
      description: "Every specialty lot is triple hand-picked and moisture-checked (11–12%) to eliminate bean defects and uneven roasting.",
      extra: (
        <div className="pt-3 border-t border-[#0D4D31]/10 flex items-center gap-2 text-xs font-mono font-bold text-[#D1944A]">
          <CheckCircle2 className="w-3.5 h-3.5" />
          <span>Zero Defect Standards</span>
        </div>
      ),
    },
    {
      icon: (
        <div className="w-11 h-11 rounded-2xl bg-[#F5EBD7] border-2 border-[#0D4D31] flex items-center justify-center text-[#D1944A] shadow-sm">
          <HeartHandshake className="w-5 h-5" />
        </div>
      ),
      badge: "DIRECT TRADE",
      title: "100% Satisfaction Guarantee",
      description: "Backed by eighty years of reputation: if a roast does not meet your freshness or crema expectations, we replace or refund with zero fuss.",
      extra: (
        <div className="pt-3 border-t border-[#0D4D31]/10 flex items-center gap-2 text-xs font-mono font-bold text-[#D1944A]">
          <CheckCircle2 className="w-3.5 h-3.5" />
          <span>80-Year Trust Promise</span>
        </div>
      ),
    },
  ];

  return (
    <section className="relative w-full max-w-[1360px] mx-auto py-20 px-6 md:px-12 border-t-2 border-[#0D4D31]/15">
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
        <div>
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#0D4D31]/10 border border-[#0D4D31]/20 text-[#0D4D31] text-xs font-mono font-bold tracking-wider uppercase mb-3">
            <ShieldCheck className="w-3.5 h-3.5 text-[#D1944A]" />
            <span>STANDARDS & CERTIFICATIONS</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-[#0D4D31] tracking-tight">
            Quality, Recognition <br />
            <span className="text-[#D1944A]">& Operational Trust</span>
          </h2>
          <p className="font-sans text-base text-[#0D4D31]/80 mt-2 max-w-xl font-medium">
            Every claim we make is grounded in verifiable company records, audited German roasting technology, and eighty years of customer satisfaction.
          </p>
        </div>

        {/* Established Badge */}
        <div className="p-4 rounded-3xl bg-[#0D4D31] text-[#F5EBD7] border-2 border-[#083321] shadow-forest-sm flex items-center gap-4 shrink-0">
          <div className="w-12 h-12 rounded-2xl bg-[#D1944A] text-[#083321] flex items-center justify-center font-serif text-lg font-bold">
            80
          </div>
          <div>
            <span className="font-mono text-[10px] text-[#D1944A] font-bold uppercase tracking-wider block">
              ESTABLISHED LINEAGE
            </span>
            <h4 className="font-serif text-base font-bold text-white">1945 – 2026</h4>
            <p className="font-sans text-[11px] text-[#F5EBD7]/75 font-medium">Binjai • Medan • Jakarta</p>
          </div>
        </div>
      </div>

      {/* Card Hover Effect Grid */}
      <HoverEffect items={pillars} />
    </section>
  );
};
