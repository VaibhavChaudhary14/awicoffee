"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Compass, CheckCircle2, RotateCcw, ArrowRight, Sparkles, Coffee, ShoppingBag } from "lucide-react";
import { PRODUCTS, Product, BrewingMethod } from "@/data/products";
import { useCart } from "@/context/CartContext";

export const CoffeeFinder: React.FC = () => {
  const { addToCart } = useCart();
  const [currentStep, setCurrentStep] = useState<number>(1);
  const [selectedBrew, setSelectedBrew] = useState<string | null>(null);
  const [selectedBean, setSelectedBean] = useState<"Arabica" | "Robusta" | "Blend" | null>(null);
  const [selectedFlavor, setSelectedFlavor] = useState<
    "chocolatey_nutty" | "fruity_floral" | "sweet_caramel" | "bold_earthy" | null
  >(null);

  // Step Options
  const brewOptions = [
    {
      id: "espresso",
      label: "Espresso & Moka Pot",
      description: "Pressurized extraction requiring syrupy body, crema, and low acidity",
      icon: "☕",
      matchingMethod: "Espresso" as BrewingMethod,
    },
    {
      id: "pourover",
      label: "Pour Over & V60 / Drip",
      description: "Paper filter clarity highlighting delicate florals, fruit sweetness, and brightness",
      icon: "🧪",
      matchingMethod: "Pour Over / V60" as BrewingMethod,
    },
    {
      id: "immersion",
      label: "French Press & Cold Brew",
      description: "Coarse steeping demanding chocolatey depth and round mouthfeel",
      icon: "🧊",
      matchingMethod: "French Press" as BrewingMethod,
    },
    {
      id: "tubruk",
      label: "Traditional Indonesian Tubruk",
      description: "Direct boiling water immersion with rich natural crema and heritage warkop body",
      icon: "🏺",
      matchingMethod: "Tubruk (Traditional)" as BrewingMethod,
    },
  ];

  const beanOptions: { id: "Arabica" | "Robusta" | "Blend"; label: string; desc: string }[] = [
    {
      id: "Arabica",
      label: "100% Highland Arabica",
      desc: "Grown at 1,200m–1,700m ASL for nuanced aromatics and complex cup clarity",
    },
    {
      id: "Blend",
      label: "Balanced Arabica & Robusta Blend",
      desc: "The classic café balance of thick crema density with sweet aromatic lift",
    },
    {
      id: "Robusta",
      label: "100% Fine Robusta",
      desc: "High body, zero sourness, double caffeine punch, ideal with sweetened milk",
    },
  ];

  const flavorOptions: {
    id: "chocolatey_nutty" | "fruity_floral" | "sweet_caramel" | "bold_earthy";
    label: string;
    desc: string;
    notes: string;
  }[] = [
    {
      id: "chocolatey_nutty",
      label: "Chocolatey & Nutty",
      desc: "Dark cacao, toasted hazelnuts, brown butter",
      notes: "e.g., King Jantan, Bishop Blend",
    },
    {
      id: "fruity_floral",
      label: "Fruity & Floral",
      desc: "Jasmine bloom, citrus zest, wild honey, lemongrass",
      notes: "e.g., Ribang Gayo, Lintong",
    },
    {
      id: "sweet_caramel",
      label: "Sweet Caramel & Brown Sugar",
      desc: "Salted toffee, molasses, cooked apple, velvety finish",
      notes: "e.g., Rook Blend, Flores Bajawa",
    },
    {
      id: "bold_earthy",
      label: "Bold & Earthy / Herbal Spice",
      desc: "Cedar wood, clove, cardamom, tobacco, full body",
      notes: "e.g., Mandheling Bintang, Toraja",
    },
  ];

  // Dynamic Recommendation Engine based on actual catalogue properties
  const getRecommendations = (): Product[] => {
    let matches = PRODUCTS.filter((p) => {
      if (selectedBean && p.beanType !== selectedBean) return false;
      if (selectedFlavor && p.flavorCategory !== selectedFlavor) return false;
      return true;
    });

    if (matches.length === 0) {
      matches = PRODUCTS.filter((p) => p.flavorCategory === selectedFlavor);
    }
    if (matches.length === 0) {
      matches = PRODUCTS.slice(0, 3);
    }

    return matches.slice(0, 3);
  };

  const resetFinder = () => {
    setCurrentStep(1);
    setSelectedBrew(null);
    setSelectedBean(null);
    setSelectedFlavor(null);
  };

  const isCompleted = currentStep > 3;
  const recommendedProducts = getRecommendations();

  return (
    <section id="coffee-finder" className="relative w-full max-w-[1360px] mx-auto py-20 px-6 md:px-12 border-t-2 border-[#0D4D31]/15">
      <div className="bg-white border-2 border-[#0D4D31] rounded-3xl p-6 sm:p-12 shadow-warm relative overflow-hidden">
        {/* Background ambient accents */}
        <div className="absolute top-0 right-0 w-80 h-80 rounded-full bg-[#D1944A]/10 blur-3xl pointer-events-none" />

        {/* Section Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 pb-6 border-b-2 border-[#0D4D31]/10">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#0D4D31]/10 border border-[#0D4D31]/20 text-[#0D4D31] text-xs font-mono font-bold tracking-wider uppercase mb-3">
              <Compass className="w-3.5 h-3.5 text-[#D1944A]" />
              <span>INTERACTIVE FLAVOUR & ROAST ADVISOR</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-5xl font-bold text-[#0D4D31] tracking-tight">
              AWI <span className="text-[#D1944A]">Coffee Finder</span>
            </h2>
            <p className="font-sans text-sm sm:text-base text-[#0D4D31]/80 mt-2 max-w-xl font-medium">
              Answer 3 brief questions about your daily brewing habits to discover the exact AWI single origin or roast profile tailored to your palate.
            </p>
          </div>

          {/* Stepper Progress Indicator */}
          <div className="flex items-center gap-3">
            {[1, 2, 3].map((step) => (
              <div
                key={step}
                className={`w-9 h-9 rounded-2xl flex items-center justify-center font-serif text-xs font-bold border-2 transition-all ${
                  currentStep === step
                    ? "bg-[#D1944A] text-[#083321] border-[#0D4D31] shadow-forest-sm"
                    : currentStep > step
                    ? "bg-[#0D4D31] text-[#F5EBD7] border-[#0D4D31]"
                    : "bg-[#F5EBD7] text-[#0D4D31]/40 border-[#0D4D31]/20"
                }`}
              >
                {currentStep > step ? <CheckCircle2 className="w-4 h-4 text-[#D1944A]" /> : `0${step}`}
              </div>
            ))}
          </div>
        </div>

        {/* Questionnaire Steps */}
        <AnimatePresence mode="wait">
          {/* STEP 1: Brewing Method */}
          {currentStep === 1 && (
            <motion.div
              key="step1"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-6"
            >
              <div>
                <span className="font-mono text-xs font-bold text-[#D1944A] uppercase">QUESTION 01 OF 03</span>
                <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#0D4D31] mt-1">
                  What brewing method do you prefer at home or work?
                </h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {brewOptions.map((opt) => {
                  const isSelected = selectedBrew === opt.id;
                  return (
                    <button
                      key={opt.id}
                      onClick={() => {
                        setSelectedBrew(opt.id);
                        setTimeout(() => setCurrentStep(2), 250);
                      }}
                      className={`p-5 rounded-2xl border-2 text-left transition-all duration-200 cursor-pointer flex items-start gap-4 ${
                        isSelected
                          ? "bg-[#0D4D31] text-[#F5EBD7] border-[#0D4D31] shadow-forest-sm"
                          : "bg-[#F5EBD7]/40 border-[#0D4D31]/20 hover:border-[#0D4D31] hover:bg-[#F5EBD7]/80 text-[#0D4D31]"
                      }`}
                    >
                      <span className="text-3xl">{opt.icon}</span>
                      <div>
                        <h4 className="font-serif text-base sm:text-lg font-bold mb-1">{opt.label}</h4>
                        <p className={`font-sans text-xs font-medium leading-relaxed ${isSelected ? "text-[#F5EBD7]/80" : "text-[#0D4D31]/70"}`}>
                          {opt.description}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </motion.div>
          )}

          {/* STEP 2: Bean Preference */}
          {currentStep === 2 && (
            <motion.div
              key="step2"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-6"
            >
              <div className="flex items-center justify-between">
                <div>
                  <span className="font-mono text-xs font-bold text-[#D1944A] uppercase">QUESTION 02 OF 03</span>
                  <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#0D4D31] mt-1">
                    Do you prefer Arabica, Robusta or blended character?
                  </h3>
                </div>
                <button
                  onClick={() => setCurrentStep(1)}
                  className="font-mono text-xs font-bold text-[#0D4D31]/60 hover:text-[#D1944A] cursor-pointer"
                >
                  ← Back
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {beanOptions.map((opt) => {
                  const isSelected = selectedBean === opt.id;
                  return (
                    <button
                      key={opt.id}
                      onClick={() => {
                        setSelectedBean(opt.id);
                        setTimeout(() => setCurrentStep(3), 250);
                      }}
                      className={`p-6 rounded-2xl border-2 text-left transition-all duration-200 cursor-pointer flex flex-col justify-between ${
                        isSelected
                          ? "bg-[#0D4D31] text-[#F5EBD7] border-[#0D4D31] shadow-forest-sm"
                          : "bg-[#F5EBD7]/40 border-[#0D4D31]/20 hover:border-[#0D4D31] hover:bg-[#F5EBD7]/80 text-[#0D4D31]"
                      }`}
                    >
                      <div>
                        <span className="font-mono text-[10px] font-bold uppercase tracking-wider block mb-2 text-[#D1944A]">
                          {opt.id} Variety
                        </span>
                        <h4 className="font-serif text-lg font-bold mb-2">{opt.label}</h4>
                        <p className={`font-sans text-xs font-medium leading-relaxed ${isSelected ? "text-[#F5EBD7]/80" : "text-[#0D4D31]/70"}`}>
                          {opt.desc}
                        </p>
                      </div>
                      <div className="mt-4 pt-3 border-t border-current/15 text-xs font-serif font-bold flex items-center justify-between">
                        <span>Select Option</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </div>
                    </button>
                  );
                })}
              </div>
            </motion.div>
          )}

          {/* STEP 3: Flavor Preference */}
          {currentStep === 3 && (
            <motion.div
              key="step3"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-6"
            >
              <div className="flex items-center justify-between">
                <div>
                  <span className="font-mono text-xs font-bold text-[#D1944A] uppercase">QUESTION 03 OF 03</span>
                  <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#0D4D31] mt-1">
                    Which tasting profile excites your senses the most?
                  </h3>
                </div>
                <button
                  onClick={() => setCurrentStep(2)}
                  className="font-mono text-xs font-bold text-[#0D4D31]/60 hover:text-[#D1944A] cursor-pointer"
                >
                  ← Back
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {flavorOptions.map((opt) => {
                  const isSelected = selectedFlavor === opt.id;
                  return (
                    <button
                      key={opt.id}
                      onClick={() => {
                        setSelectedFlavor(opt.id);
                        setTimeout(() => setCurrentStep(4), 250);
                      }}
                      className={`p-5 rounded-2xl border-2 text-left transition-all duration-200 cursor-pointer flex flex-col justify-between ${
                        isSelected
                          ? "bg-[#0D4D31] text-[#F5EBD7] border-[#0D4D31] shadow-forest-sm"
                          : "bg-[#F5EBD7]/40 border-[#0D4D31]/20 hover:border-[#0D4D31] hover:bg-[#F5EBD7]/80 text-[#0D4D31]"
                      }`}
                    >
                      <div>
                        <h4 className="font-serif text-base font-bold mb-1.5">{opt.label}</h4>
                        <p className={`font-sans text-xs font-medium leading-relaxed mb-3 ${isSelected ? "text-[#F5EBD7]/80" : "text-[#0D4D31]/70"}`}>
                          {opt.desc}
                        </p>
                      </div>
                      <span className="font-mono text-[10px] text-[#D1944A] font-bold">
                        {opt.notes}
                      </span>
                    </button>
                  );
                })}
              </div>
            </motion.div>
          )}

          {/* STEP 4: Personalized Recommendation Results */}
          {isCompleted && (
            <motion.div
              key="results"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              className="space-y-8"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 rounded-2xl bg-[#0D4D31]/10 border border-[#0D4D31]/20">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#0D4D31] text-[#D1944A] flex items-center justify-center font-bold">
                    <Sparkles className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-serif text-xl font-bold text-[#0D4D31]">
                      Your Tailored Roaster Match
                    </h3>
                    <p className="font-sans text-xs text-[#0D4D31]/80 font-medium">
                      Based on your {selectedBean} preference and {selectedFlavor?.replace("_", " & ")} flavour profile.
                    </p>
                  </div>
                </div>

                <button
                  onClick={resetFinder}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white border border-[#0D4D31]/20 text-xs font-serif font-bold text-[#0D4D31] hover:border-[#0D4D31] transition-colors shrink-0 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5 text-[#D1944A]" />
                  <span>Start Over</span>
                </button>
              </div>

              {/* Recommended Cards */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {recommendedProducts.map((p, idx) => (
                  <div
                    key={p.id}
                    className="p-5 rounded-3xl bg-white border-2 border-[#0D4D31] shadow-forest-sm flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-mono text-[9px] font-bold px-2.5 py-0.5 rounded-full bg-[#D1944A] text-[#083321] uppercase tracking-wider">
                          MATCH #{idx + 1}
                        </span>
                        <span className="font-serif text-xs font-bold text-[#0D4D31]">
                          {p.formattedPrice}
                        </span>
                      </div>

                      <div className="relative w-full h-36 rounded-xl bg-[#F5EBD7]/50 flex items-center justify-center p-3 mb-3">
                        <Image
                          src={p.image}
                          alt={p.name}
                          width={110}
                          height={110}
                          className="object-contain filter drop-shadow-sm"
                          unoptimized
                        />
                      </div>

                      <h4 className="font-serif text-xl font-bold text-[#0D4D31] mb-1">
                        {p.name}
                      </h4>
                      <p className="font-sans text-xs text-[#0D4D31]/70 font-medium mb-3">
                        {p.subtitle} • {p.origin}
                      </p>

                      <div className="flex flex-wrap gap-1 mb-3">
                        {p.notes.map((n) => (
                          <span
                            key={n}
                            className="px-2 py-0.5 rounded-md bg-[#0D4D31]/10 font-mono text-[10px] text-[#0D4D31] font-semibold"
                          >
                            {n}
                          </span>
                        ))}
                      </div>
                    </div>

                    <button
                      onClick={() => addToCart(p)}
                      className="w-full mt-2 py-2.5 rounded-full bg-[#0D4D31] hover:bg-[#176342] text-[#F5EBD7] font-serif text-xs font-bold transition-colors cursor-pointer flex items-center justify-center gap-1.5 shadow-sm"
                    >
                      <ShoppingBag className="w-3.5 h-3.5 text-[#D1944A]" />
                      <span>Add to Bag • {p.formattedPrice}</span>
                    </button>
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};
