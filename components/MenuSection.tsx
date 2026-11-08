"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Coffee, Sparkles, Utensils, Plus, Check, Flame, ShieldAlert } from "lucide-react";
import { WARUNG_MENU, MenuItem } from "@/data/menu";
import { useCart } from "@/context/CartContext";

export const MenuSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<"all" | "coffee" | "tonics" | "bites">("all");
  const { addItem } = useCart();
  const [addedItem, setAddedItem] = useState<string | null>(null);

  const filteredItems = activeTab === "all" ? WARUNG_MENU : WARUNG_MENU.filter((item) => item.category === activeTab);

  const handleOrder = (item: MenuItem) => {
    addItem({
      id: item.id,
      name: item.name,
      tagline: item.categoryLabel,
      price: item.price,
      formattedPrice: item.formattedPrice,
      weight: "1 Serving",
    });
    setAddedItem(item.id);
    setTimeout(() => {
      setAddedItem(null);
    }, 1500);
  };

  const tabs = [
    { id: "all", label: "All Items", icon: Sparkles },
    { id: "coffee", label: "Coffees & Lattes", icon: Coffee },
    { id: "tonics", label: "Tonics & Shakes", icon: Flame },
    { id: "bites", label: "Warkop Bites", icon: Utensils },
  ];

  return (
    <section id="menu" className="relative w-full max-w-[1320px] mx-auto py-20 px-6 md:px-12">
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
        <div>
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#EC6426]/15 text-[#632713] border border-[#632713]/15 text-xs font-mono font-bold tracking-wider uppercase mb-3">
            <span>WARUNG KOPI AWI MENU</span>
          </div>
          <h2 className="font-chunky text-3xl sm:text-5xl text-[#632713] font-bold tracking-tight">
            Honest Coffee, <span className="text-[#EC6426]">Authentic Taste</span>
          </h2>
          <p className="font-sans text-[15px] text-[#632713]/80 mt-2 max-w-lg font-medium">
            From our Medan roasteries to your cup. Freshly pulled espresso, hand-crafted aren milk coffee, and comforting snacks starting from just Rp 8.500.
          </p>
        </div>

        {/* Tab Controls */}
        <div className="flex items-center gap-1.5 p-1.5 rounded-full bg-[#FFF8F2] border-2 border-[#632713] overflow-x-auto no-scrollbar shadow-chunky-sm">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isSelected = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as typeof activeTab)}
                className={`flex items-center gap-2 px-4 py-2 rounded-full font-chunky text-xs sm:text-sm font-bold transition-all duration-200 shrink-0 cursor-pointer ${
                  isSelected
                    ? "bg-[#632713] text-[#F8A91F] shadow-sm"
                    : "text-[#632713]/70 hover:text-[#EC6426] hover:bg-[#FDE3CF]/60"
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${isSelected ? "text-[#F8A91F]" : ""}`} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Menu Grid */}
      <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        <AnimatePresence>
          {filteredItems.map((item) => {
            const isAdded = addedItem === item.id;

            return (
              <motion.div
                layout
                key={item.id}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.3 }}
                className="p-5 rounded-3xl bg-[#FFF8F2] border-2 border-[#632713] shadow-chunky-sm hover:shadow-warm transition-all duration-200 flex flex-col justify-between group"
              >
                <div>
                  {/* Category Chip & Badges */}
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="font-mono text-[10px] text-[#632713]/70 tracking-wider uppercase font-bold">
                      {item.categoryLabel}
                    </span>
                    <div className="flex items-center gap-1.5">
                      {item.isSignature && (
                        <span className="font-mono text-[9px] px-2.5 py-0.5 rounded-full bg-[#EC6426] text-white font-bold uppercase">
                          Signature
                        </span>
                      )}
                      {item.isPopular && (
                        <span className="font-mono text-[9px] px-2.5 py-0.5 rounded-full bg-[#F8A91F] text-[#632713] font-bold uppercase">
                          Popular
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Title & Price */}
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="font-chunky font-bold text-xl text-[#632713] group-hover:text-[#EC6426] transition-colors">
                      {item.name}
                    </h3>
                  </div>

                  <p className="font-sans text-[13px] text-[#632713]/80 font-medium leading-relaxed mt-1.5 mb-4">
                    {item.description}
                  </p>
                </div>

                {/* Footer: Ingredients & Add Button */}
                <div className="pt-3 border-t border-[#632713]/10 flex items-center justify-between gap-3">
                  <div className="flex flex-col">
                    <span className="font-chunky text-lg font-bold text-[#632713]">{item.formattedPrice}</span>
                    {item.allergens && (
                      <span className="inline-flex items-center gap-1 font-mono text-[10px] text-[#632713]/60 mt-0.5">
                        <ShieldAlert className="w-2.5 h-2.5 text-[#EC6426]" />
                        {item.allergens}
                      </span>
                    )}
                  </div>

                  <button
                    onClick={() => handleOrder(item)}
                    className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full font-chunky text-xs font-bold transition-all duration-200 cursor-pointer shadow-sm ${
                      isAdded
                        ? "bg-[#F8A91F] text-[#632713]"
                        : "bg-[#EC6426] hover:bg-[#D05219] text-white"
                    }`}
                  >
                    {isAdded ? (
                      <>
                        <Check className="w-3.5 h-3.5 stroke-[3]" />
                        <span>Added ✓</span>
                      </>
                    ) : (
                      <>
                        <Plus className="w-3.5 h-3.5 stroke-[3]" />
                        <span>Order</span>
                      </>
                    )}
                  </button>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </motion.div>
    </section>
  );
};
