"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Compass, Sparkles, Maximize2, Milestone, ArrowRight, Play, Eye } from "lucide-react";

export const JourneySection: React.FC = () => {
  const [activeMilestone, setActiveMilestone] = useState<number>(0);

  const timelineMilestones = [
    {
      year: "1945",
      title: "SOEN LIE HIN Founded in Binjai",
      location: "Binjai, North Sumatra",
      desc: "Founder Jio Oen Jaw begins small-batch coal drum roasting, creating the foundational coffee recipe that defined Medan’s early warkop culture.",
    },
    {
      year: "1970",
      title: "Transition to UD Segar Harum",
      location: "Binjai & North Sumatra",
      desc: "SOEN LIE HIN reorganizes as UD Segar Harum, establishing regional distribution across North Sumatra.",
    },
    {
      year: "2005",
      title: "Specialty Export-Grade Coffee",
      location: "Highland Cooperative Lots",
      desc: "The company adopts international cupping standards and triple-hand-sorting protocols to produce export-grade single origins.",
    },
    {
      year: "2009",
      title: "Medan Distribution Centre Opened",
      location: "Medan, North Sumatra",
      desc: "A centralized logistics and cold-storage distribution depot opens in Medan to supply expanding domestic markets.",
    },
    {
      year: "2013",
      title: "First Roasted Export to Singapore",
      location: "Singapore & ASEAN",
      desc: "AWI initiates roasted coffee exports to specialty cafés and roasteries across Singapore.",
    },
    {
      year: "2015",
      title: "German PROBAT Roasting Facility",
      location: "Medan Roastery",
      desc: "Commissioned German PROBAT industrial drum roasters and dual pneumatic destoners for precision profile repeatability.",
    },
    {
      year: "2016",
      title: "PT Dua Harimau Sumatera (DHS) Incorporated",
      location: "Medan HQ",
      desc: "PT Dua Harimau Sumatera formally incorporated to spearhead global specialty coffee exports and farmgate partnerships.",
    },
    {
      year: "2018",
      title: "SCAJ Tokyo Official Exhibitor",
      location: "Tokyo Big Sight, Japan",
      desc: "Exhibited premium Sumatran Peaberry and Gayo micro-lots at Asia's premier specialty coffee trade gathering.",
    },
    {
      year: "2019",
      title: "SCAJ Tokyo Return Showcase",
      location: "Tokyo Big Sight, Japan",
      desc: "Second consecutive delegation showcase presenting experimental anaerobic Gayo lots to Japanese master roasters.",
    },
    {
      year: "2020",
      title: "Jakarta Distribution Centre Opened",
      location: "Jakarta Hub",
      desc: "Opened nationwide fulfillment hub in Jakarta to service Greater Java, e-commerce, and fast-growing cafe networks.",
    },
  ];

  return (
    <section id="journey" className="relative w-full max-w-[1360px] mx-auto py-20 px-6 md:px-12 border-t-2 border-[#632713]/15">
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
        <div>
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#EC6426]/15 border border-[#EC6426]/30 text-[#632713] text-xs font-mono font-bold tracking-wider uppercase mb-3">
            <Compass className="w-3.5 h-3.5 text-[#EC6426]" />
            <span>3D SCROLL-DRIVEN HISTORICAL ROADMAP</span>
          </div>
          <h2 className="font-chunky text-3xl sm:text-5xl font-bold text-[#632713] tracking-tight">
            Our Journey <span className="text-[#EC6426]">Since 1945</span>
          </h2>
          <p className="font-sans text-base text-[#632713]/85 mt-2 max-w-xl font-medium">
            Travel through eight decades of Indonesian coffee history—from grandfather Jio’s coal drum roaster in Binjai to international showcases at SCAJ Tokyo.
          </p>
        </div>

        {/* Full-Screen Journey Action Pill */}
        <Link
          href="/journey"
          className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-[#632713] text-[#FDE3CF] font-chunky text-xs sm:text-sm font-bold shadow-chunky hover:bg-[#EC6426] hover:text-white transition-all shrink-0 cursor-pointer"
        >
          <Sparkles className="w-4 h-4 text-[#F8A91F]" />
          <span>Launch Full-Screen 3D Journey</span>
          <Maximize2 className="w-4 h-4 ml-1 opacity-80" />
        </Link>
      </div>

      {/* Embedded 3D Canvas / Frame Container */}
      <div className="relative w-full rounded-3xl bg-[#171b16] border-2 border-[#632713] shadow-chunky overflow-hidden mb-12">
        {/* Top Header Bar inside 3D viewer */}
        <div className="absolute top-4 right-4 z-20 flex items-center justify-end pointer-events-none">
          <Link
            href="/journey"
            className="pointer-events-auto px-4 py-1.5 rounded-full bg-[#EC6426] text-white font-chunky text-xs font-bold hover:bg-[#F8A91F] hover:text-[#171b16] transition-colors shadow-sm flex items-center gap-1.5"
          >
            <span>Enter 3D Experience</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* Embedded Iframe pointing to the Three.js + GSAP 3D Journey */}
        <div className="relative w-full h-[520px] sm:h-[620px]">
          <iframe
            src="/awi-coffee-3d-journey.html"
            title="AWI Coffee 3D Journey"
            className="w-full h-full border-0"
            loading="lazy"
          />
        </div>
      </div>

      {/* Historical Milestones Accordion / Cards Grid for Quick Exploration & Accessibility */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {timelineMilestones.map((m, idx) => {
          const isSelected = activeMilestone === idx;
          return (
            <div
              key={m.year}
              onClick={() => setActiveMilestone(idx)}
              className={`p-5 rounded-2xl border-2 transition-all duration-200 cursor-pointer flex flex-col justify-between ${
                isSelected
                  ? "bg-[#632713] text-[#FDE3CF] border-[#632713] shadow-chunky-sm"
                  : "bg-[#FFF8F2] text-[#632713] border-[#632713]/15 hover:border-[#632713]"
              }`}
            >
              <div>
                <span className="font-chunky text-2xl font-bold text-[#EC6426] block mb-1">
                  {m.year}
                </span>
                <h4 className="font-chunky text-sm font-bold mb-1 line-clamp-1">
                  {m.title}
                </h4>
                <p className={`font-sans text-[11px] leading-relaxed line-clamp-3 font-medium ${isSelected ? "text-[#FDE3CF]/80" : "text-[#632713]/70"}`}>
                  {m.desc}
                </p>
              </div>

              <div className="mt-3 pt-2 border-t border-current/15 flex items-center justify-between text-[10px] font-mono font-bold">
                <span>{m.location}</span>
                <Milestone className="w-3 h-3 text-[#EC6426]" />
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
