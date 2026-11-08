"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Layers, Mountain, Scissors, Sun, Sparkles, Flame, Sliders, Coffee, ArrowRight } from "lucide-react";

export const OriginToCup: React.FC = () => {
  const [activeStep, setActiveStep] = useState<number>(0);

  const steps = [
    {
      id: "origins",
      number: "01",
      title: "Coffee Origins",
      subtitle: "Highland Volcanic Terroirs",
      description:
        "Our beans are cultivated at elevations between 1,200m and 1,700m ASL across Indonesia’s most revered volcanic regions—Takengon in Aceh, the mist-shrouded plateaus of Lake Toba, the rugged valleys of Toraja, and the slopes of Mount Inerie in Flores. Cool mountain nights and mineral-dense volcanic soil slow bean maturation, locking in deep natural sugars and dense cell structure.",
      details: [
        "Elevation: 1,200 – 1,700m ASL",
        "Terroirs: Sumatra, Sulawesi, Flores, Papua",
        "Soil: Mineral-rich volcanic ash & loam",
      ],
      icon: Mountain,
      accent: "#D1944A",
    },
    {
      id: "harvesting",
      number: "02",
      title: "Selective Harvesting",
      subtitle: "100% Ripe Crimson Cherries",
      description:
        "Every harvest begins with meticulous selective hand-picking by generational smallholder farming families. Only uniformly crimson cherries at peak Brix sugar levels are picked, while green and under-ripe cherries remain on the branches for subsequent passes. This disciplined selective picking forms the indispensable bedrock of our clean cup profile.",
      details: [
        "Method: 100% Selective Hand-Plucking",
        "Standard: Zero under-ripe green cherry tolerance",
        "Partnership: Direct farmgate pricing with cooperatives",
      ],
      icon: Scissors,
      accent: "#9DB58A",
    },
    {
      id: "processing",
      number: "03",
      title: "Traditional Processing",
      subtitle: "Ancient Giling Basah & Washed",
      description:
        "To withstand Sumatra’s high tropical humidity, our farmers utilize Giling Basah (wet-hulling)—depulping fresh cherries and removing the parchment layer while the bean is still semi-moist (30–35% moisture). The beans are then sun-dried on raised bamboo beds, giving them their characteristic dark jade coloration, heavy viscous body, and earthy cedar sweetness.",
      details: [
        "Methods: Giling Basah, Full Washed, Anaerobic",
        "Drying: Elevated African bamboo sun beds",
        "Result: Heavy syrupy body & low acidity",
      ],
      icon: Sun,
      accent: "#D1944A",
    },
    {
      id: "sorting",
      number: "04",
      title: "Sorting & QC Triage",
      subtitle: "Triple Hand-Sorting & Density Grading",
      description:
        "Before loading into roasting drums, green coffee lots undergo rigorous triple hand-sorting and mechanical size screening (Screen 18/19 for Grade 1). Defective, insect-damaged, or fractured beans are removed by trained sorting masters, guaranteeing uniform heat conduction during roasting and preventing bitter astringency.",
      details: [
        "Grade: Triple-Picked Specialty Grade 1",
        "Screen Size: Uniform 18/19 large bean calibration",
        "Inspection: Moisture content calibrated at 11–12%",
      ],
      icon: Sparkles,
      accent: "#0D4D31",
    },
    {
      id: "roasting",
      number: "05",
      title: "PROBAT Roasting",
      subtitle: "German Drum Engineering & Destoning",
      description:
        "At our Medan roasting facility, coffee is roasted in German PROBAT industrial drum machinery. Precision airflow control, modulated burner gas, and real-time digital roast profile logging ensure repeatable caramelization curves. Immediately after cooling, dual pneumatic gravity destoners eliminate small pebbles, shielding commercial burrs from damage.",
      details: [
        "Equipment: German PROBAT Industrial Drums",
        "Protection: Dual pneumatic gravity destoning",
        "Monitoring: Real-time Rate-of-Rise (RoR) data logging",
      ],
      icon: Flame,
      accent: "#D1944A",
    },
    {
      id: "grinding",
      number: "06",
      title: "Grinding & Dial-In",
      subtitle: "Targeted Micron Calibration",
      description:
        "From micro-fine grinds engineered for traditional immersion Kopi Tubruk to razor-sharp particle distributions required for modern 9-bar espresso extraction and clean paper-filter pour overs, our roast profiles are dialed in for peak solubility, uniform wetness, and optimal extraction yields.",
      details: [
        "Profiles: Filter, Omni-Roast, Espresso, Tubruk",
        "Consistency: Burr calibration for unimodal particle size",
        "Flexibility: Whole bean, coarse, medium, or micro-ground",
      ],
      icon: Sliders,
      accent: "#9DB58A",
    },
    {
      id: "cup",
      number: "07",
      title: "The Final Cup",
      subtitle: "Crema, Clarity & Heritage Character",
      description:
        "The culmination of an 80-year tradition. Whether sipped as an unhurried morning espresso with thick golden tiger stripes, a floral V60 pour over with vibrant tropical fruit brightness, or an authentic street-style Kopi Susu Aren, AWI Coffee delivers uncompromising Indonesian character to cups worldwide.",
      details: [
        "Experience: Thick hazelnut crema & lingering sweetness",
        "Certifications: LPPOM MUI Halal Certified",
        "Guarantee: 100% money-back freshness guarantee",
      ],
      icon: Coffee,
      accent: "#0D4D31",
    },
  ];

  const current = steps[activeStep];
  const Icon = current.icon;

  return (
    <section id="story" className="relative w-full max-w-[1360px] mx-auto py-20 px-6 md:px-12 border-t-2 border-[#0D4D31]/15">
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
        <div>
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#0D4D31]/10 border border-[#0D4D31]/20 text-[#0D4D31] text-xs font-mono font-bold tracking-wider uppercase mb-3">
            <Layers className="w-3.5 h-3.5 text-[#D1944A]" />
            <span>THE 7-STAGE CRAFTSMANSHIP JOURNEY</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-[#0D4D31] tracking-tight">
            From Origin <span className="text-[#D1944A]">to Cup</span>
          </h2>
          <p className="font-sans text-base text-[#0D4D31]/80 mt-2 max-w-xl font-medium">
            Step through AWI’s rigorous production process—from high-altitude Indonesian smallholder harvests to PROBAT drum roasting and pneumatic destoning.
          </p>
        </div>

        {/* Step Indicator */}
        <div className="flex items-center gap-2 font-mono text-sm font-bold text-[#0D4D31]">
          <span className="text-[#D1944A] text-xl font-serif">{current.number}</span>
          <span className="text-[#0D4D31]/40">/</span>
          <span>07 STAGES</span>
        </div>
      </div>

      {/* Horizontal Step Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-3 mb-10">
        {steps.map((s, idx) => {
          const isSelected = activeStep === idx;
          return (
            <button
              key={s.id}
              onClick={() => setActiveStep(idx)}
              className={`flex items-center gap-2.5 px-5 py-3 rounded-2xl font-serif text-xs sm:text-sm font-bold transition-all duration-200 shrink-0 cursor-pointer ${
                isSelected
                  ? "bg-[#0D4D31] text-[#F5EBD7] shadow-forest-sm"
                  : "bg-white text-[#0D4D31]/70 border-2 border-[#0D4D31]/15 hover:border-[#0D4D31]"
              }`}
            >
              <span className="font-mono text-[11px] opacity-70">{s.number}</span>
              <span>{s.title}</span>
            </button>
          );
        })}
      </div>

      {/* Cinematic Visual Stage Display */}
      <div className="p-6 sm:p-10 rounded-3xl bg-white border-2 border-[#0D4D31] shadow-warm relative overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.3 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
          >
            {/* Left Content */}
            <div className="lg:col-span-7 flex flex-col items-start">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-11 h-11 rounded-2xl bg-[#F5EBD7] border-2 border-[#0D4D31] flex items-center justify-center text-[#D1944A] shadow-sm">
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <span className="font-mono text-xs font-bold text-[#D1944A] uppercase">
                    STAGE {current.number} OF 07
                  </span>
                  <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#0D4D31]">
                    {current.title}
                  </h3>
                </div>
              </div>

              <h4 className="font-serif text-lg text-[#D1944A] mb-4">
                {current.subtitle}
              </h4>

              <p className="font-sans text-sm sm:text-base text-[#0D4D31]/80 leading-relaxed font-medium mb-6">
                {current.description}
              </p>

              {/* Verified Technical Badges */}
              <div className="w-full grid grid-cols-1 sm:grid-cols-3 gap-3 pt-4 border-t-2 border-[#0D4D31]/10">
                {current.details.map((detail, i) => (
                  <div key={i} className="p-3 rounded-xl bg-[#F5EBD7]/50 border border-[#0D4D31]/10 text-left">
                    <span className="font-mono text-[11px] font-bold text-[#0D4D31] block">
                      {detail}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Visual Composition */}
            <div className="lg:col-span-5 flex flex-col items-center justify-center">
              <div className="relative w-full h-72 sm:h-80 rounded-2xl bg-[#0D4D31] border-2 border-[#083321] flex flex-col items-center justify-center p-6 text-center text-[#F5EBD7] overflow-hidden shadow-inner">
                {/* Background graphic motif */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />
                <div className="w-20 h-20 rounded-full bg-[#D1944A] text-[#083321] flex items-center justify-center mb-4 shadow-lg">
                  <Icon className="w-9 h-9" />
                </div>
                <span className="font-mono text-xs font-bold text-[#D1944A] tracking-widest uppercase">
                  AWI FACTORY SPECIFICATION
                </span>
                <h4 className="font-serif text-xl font-bold mt-1 text-white">
                  {current.title}
                </h4>
                <p className="font-sans text-xs text-[#F5EBD7]/80 max-w-xs mt-2 font-medium">
                  Controlled under strict German PROBAT roasting protocols and Halal MUI compliance.
                </p>

                {/* Next Step Nav Trigger */}
                <button
                  onClick={() => setActiveStep((activeStep + 1) % steps.length)}
                  className="mt-5 inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#F5EBD7] text-[#0D4D31] font-serif text-xs font-bold hover:bg-[#D1944A] hover:text-[#083321] transition-colors cursor-pointer"
                >
                  <span>Next: Stage {steps[(activeStep + 1) % steps.length].number}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
};
