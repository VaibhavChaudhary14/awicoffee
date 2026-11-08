"use client";

import React from "react";
import { ShieldCheck, Award, Flame, Globe2, Building2, Users2, Sparkles, CheckCircle2 } from "lucide-react";
import { BentoGrid, BentoGridItem } from "@/components/ui/bento-grid";
import { InfiniteMovingCards } from "@/components/ui/infinite-moving-cards";

export const HeritageTrust: React.FC = () => {
  const verifiedStats = [
    {
      value: "1945",
      title: "Established Heritage Year",
      description: "Founded in Binjai, North Sumatra by grandfather Jio Oen Jaw under SOEN LIE HIN, pioneering coal drum roasting for Medan's historic coffee culture.",
      icon: <Flame className="w-5 h-5 text-[#D1944A]" />,
      className: "md:col-span-2",
      badge: "ORIGINAL LINEAGE",
    },
    {
      value: "3rd Gen",
      title: "Family Master Roasters",
      description: "Direct generational continuity maintaining unadulterated recipe ratios and honest farmgate smallholder relations.",
      icon: <Users2 className="w-5 h-5 text-[#D1944A]" />,
      className: "md:col-span-1",
      badge: "FAMILY STEWARDSHIP",
    },
    {
      value: "PROBAT",
      title: "German Industrial Drums",
      description: "Equipped with German PROBAT industrial drum machinery and dual pneumatic destoners for repeatable heat transfer curves.",
      icon: <Award className="w-5 h-5 text-[#D1944A]" />,
      className: "md:col-span-1",
      badge: "PRECISION ENGINEERING",
      image: "https://www.awicoffee.com/wp-content/uploads/2022/03/cropped-49C28D4C-5A15-4703-AEA5-7F9D33D78D43-scaled-5.jpeg",
    },
    {
      value: "SCAJ",
      title: "Tokyo International Exhibitor",
      description: "Represented Indonesian specialty coffee exports at SCAJ Tokyo (2018 & 2019) at Tokyo Big Sight, introducing Sumatran Peaberry to Asian buyers.",
      icon: <Sparkles className="w-5 h-5 text-[#D1944A]" />,
      className: "md:col-span-2",
      badge: "GLOBAL SHOWCASE",
    },
    {
      value: "4 Cities",
      title: "Nationwide Logistics Hubs",
      description: "Medan roastery HQ, Binjai heritage hub, Jakarta training lab, and Surabaya depot dispatching fresh batches across the archipelago.",
      icon: <Building2 className="w-5 h-5 text-[#0D4D31]" />,
      className: "md:col-span-2",
      badge: "LOGISTICS CAPACITY",
    },
    {
      value: "2005",
      title: "Specialty Export Grade",
      description: "Formalized triple-picking protocols and defect triage to produce export-grade single origins.",
      icon: <Globe2 className="w-5 h-5 text-[#D1944A]" />,
      className: "md:col-span-1",
      badge: "GRADE 1 STANDARD",
    },
  ];

  const testimonials = [
    {
      quote: "The Bishop Blend gives our espresso drinks an unbeatable hazelnut crema density that cuts through whole milk without any astringency. Batch consistency has been rock solid for 3 years.",
      name: "Budi Santoso",
      title: "Head Barista & Café Owner, Jakarta",
      badge: "VERIFIED CAFÉ PARTNER",
    },
    {
      quote: "Rarely do you find Sumatran beans this cleanly sorted. AWI's dual pneumatic destoning means zero grinder burr damage across thousands of commercial shots.",
      name: "Kenji Takahashi",
      title: "Specialty Importer, Tokyo (SCAJ Delegate)",
      badge: "INTERNATIONAL BUYER",
    },
    {
      quote: "Grandfather Jio’s original 1945 Binjai recipe remains the gold standard for traditional Kopi Tubruk. Thick body, clean chocolate finish, and genuine North Sumatran soul.",
      name: "Hendrik Wijaya",
      title: "Warung Kopi Proprietor, Medan",
      badge: "HERITAGE CUSTOMER",
    },
    {
      quote: "Direct dispatch from their Jakarta hub arrives within 24 hours. King Jantan peaberry is the most requested single origin on our pour-over slow bar.",
      name: "Maya Paramitha",
      title: "Coffee Director, Surabaya",
      badge: "RETAIL PARTNER",
    },
  ];

  return (
    <section id="heritage" className="relative w-full max-w-[1360px] mx-auto py-20 px-6 md:px-12 border-t-2 border-[#0D4D31]/15">
      {/* Top Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#0D4D31]/10 border border-[#0D4D31]/20 text-[#0D4D31] text-xs font-mono font-bold tracking-wider uppercase mb-3">
            <span>HERITAGE & CRAFTSMANSHIP</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-[#0D4D31] tracking-tight leading-tight">
            Eighty Years of Truth, <br />
            <span className="text-[#D1944A]">From Binjai to the World</span>
          </h2>
          <p className="font-sans text-base sm:text-lg text-[#0D4D31]/80 mt-3 font-medium leading-relaxed">
            What started in 1945 as SOEN LIE HIN in Binjai has expanded across three generations into PT Dua Harimau Sumatera and AWI Coffee—roasting with German PROBAT precision, holding formal MUI Halal certification, and supplying coffee lovers and businesses worldwide.
          </p>
        </div>

        {/* Halal MUI Verified Seal Badge */}
        <div className="p-5 rounded-3xl bg-white border-2 border-[#0D4D31] shadow-forest-sm flex items-center gap-4 shrink-0">
          <div className="w-12 h-12 rounded-2xl bg-[#0D4D31] text-[#D1944A] flex items-center justify-center">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-1 text-xs font-mono font-bold text-[#D1944A] uppercase">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>Certified Since 2016</span>
            </div>
            <h4 className="font-serif text-base font-bold text-[#0D4D31]">MUI Halal Certified</h4>
            <p className="font-sans text-[11px] text-[#0D4D31]/70 font-medium">LPPOM MUI Assurance</p>
          </div>
        </div>
      </div>

      {/* Aceternity Bento Grid Layout */}
      <BentoGrid className="mb-14">
        {verifiedStats.map((item, i) => (
          <BentoGridItem
            key={i}
            title={
              <div className="flex items-baseline gap-2">
                <span className="font-serif text-3xl font-bold text-[#D1944A]">
                  {item.value}
                </span>
                <span className="text-base text-[#0D4D31] font-bold">
                  {item.title}
                </span>
              </div>
            }
            description={item.description}
            header={
              <div className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <div className="w-10 h-10 rounded-2xl bg-[#F5EBD7] border-2 border-[#0D4D31] flex items-center justify-center shadow-sm">
                    {item.icon}
                  </div>
                  <span className="font-mono text-[9px] font-bold px-2.5 py-0.5 rounded-full bg-[#D1944A] text-[#083321] uppercase tracking-wider">
                    {item.badge}
                  </span>
                </div>
                {item.image && (
                  <div className="relative w-full h-20 rounded-xl overflow-hidden border border-[#0D4D31]/20 shadow-inner">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover group-hover/bento:scale-105 transition-transform duration-300"
                    />
                  </div>
                )}
              </div>
            }
            className={item.className}
          />
        ))}
      </BentoGrid>

      {/* Testimonials Moving Cards */}
      <div className="pt-8 border-t border-[#0D4D31]/10">
        <div className="text-center mb-4">
          <span className="font-mono text-xs font-bold text-[#D1944A] uppercase tracking-wider block">
            VERIFIED VOICES ACROSS INDONESIA & ASIA
          </span>
          <h3 className="font-serif text-2xl font-bold text-[#0D4D31]">
            Trusted by Baristas, Café Owners & Importers
          </h3>
        </div>
        <InfiniteMovingCards items={testimonials} speed="normal" />
      </div>
    </section>
  );
};
