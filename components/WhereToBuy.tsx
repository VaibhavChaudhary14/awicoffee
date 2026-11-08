"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink, ShoppingBag, MessageCircle, MapPin, Download, CheckCircle2, Clock, Phone, Store } from "lucide-react";
import { AWI_LINKS } from "@/data/links";

export const WhereToBuy: React.FC = () => {
  const [activeRegion, setActiveRegion] = useState<"jakarta" | "medan" | "surabaya" | "national">("jakarta");

  const regions = [
    {
      id: "jakarta",
      name: "Jakarta & West Java",
      stores: AWI_LINKS.marketplaces.jakarta,
      wa: AWI_LINKS.whatsapp.regional[0],
      hub: {
        title: "Two Tigers Coffee Lab Jakarta",
        address: "Kawasan Niaga Kelapa Gading, Jakarta Utara",
        hours: "Mon – Sat: 08:00 – 21:00 WIB",
        phone: "+62 821-6550-4788",
        mapsUrl: "https://maps.google.com/?q=Kelapa+Gading+Jakarta+Utara",
      },
    },
    {
      id: "medan",
      name: "Medan & Sumatra (HQ)",
      stores: AWI_LINKS.marketplaces.medan,
      wa: AWI_LINKS.whatsapp.regional[1],
      hub: {
        title: "Warung Kopi AWI & Roastery HQ",
        address: "Jl. Veteran No. 45, Medan & Binjai (Since 1945)",
        hours: "Mon – Sun: 07:00 – 22:00 WIB",
        phone: "+62 852-7083-6669",
        mapsUrl: "https://maps.google.com/?q=Binjai+North+Sumatra",
      },
    },
    {
      id: "surabaya",
      name: "Surabaya & East Java",
      stores: AWI_LINKS.marketplaces.surabaya,
      wa: AWI_LINKS.whatsapp.regional[3],
      hub: {
        title: "AWI East Java Roastery Depo",
        address: "Kompleks Rungkut Industri III, Surabaya",
        hours: "Mon – Fri: 08:30 – 17:30 WIB",
        phone: "+62 811-1015-3297",
        mapsUrl: "https://maps.google.com/?q=Rungkut+Industri+Surabaya",
      },
    },
    {
      id: "national",
      name: "National & Global (Blibli)",
      stores: AWI_LINKS.marketplaces.national,
      wa: AWI_LINKS.whatsapp.main,
      hub: {
        title: "PT Dua Harimau Sumatera Export",
        address: "Medan Central Roastery & Nationwide Dispatch",
        hours: "Dispatched within 24 hours of roast",
        phone: "+62 821-6341-9527",
        mapsUrl: "https://maps.google.com/?q=Medan+North+Sumatra",
      },
    },
  ];

  const currentRegion = regions.find((r) => r.id === activeRegion)!;

  return (
    <section id="where-to-buy" className="relative w-full max-w-[1360px] mx-auto py-20 px-6 md:px-12 border-t-2 border-[#0D4D31]/15">
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
        <div>
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#0D4D31]/10 text-[#0D4D31] border border-[#0D4D31]/20 text-xs font-mono font-bold tracking-wider uppercase mb-3">
            <span>REGIONAL FULFILLMENT & PHYSICAL HUBS</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl text-[#0D4D31] font-bold tracking-tight">
            Where to <span className="text-[#D1944A]">Find AWI Coffee</span>
          </h2>
          <p className="font-sans text-[15px] text-[#0D4D31]/80 mt-2 max-w-xl font-medium">
            Order fresh-roasted beans dispatched from your closest regional fulfillment center, or visit our physical café labs in Medan, Binjai, Jakarta, and Surabaya.
          </p>
        </div>

        {/* Download Inventory Link */}
        <a
          href="/LINKS_INVENTORY.txt"
          download="AWI_Coffee_Official_Links.txt"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white border-2 border-[#0D4D31] shadow-forest-sm hover:shadow-warm text-[#0D4D31] font-serif text-xs sm:text-sm font-bold transition-all shrink-0 cursor-pointer"
        >
          <Download className="w-4 h-4 text-[#D1944A]" />
          <span>Download Link Inventory (.txt)</span>
        </a>
      </div>

      {/* Region Selector Tabs */}
      <div className="flex items-center gap-2 mb-8 overflow-x-auto no-scrollbar pb-2">
        {regions.map((reg) => {
          const isSelected = activeRegion === reg.id;
          return (
            <button
              key={reg.id}
              onClick={() => setActiveRegion(reg.id as typeof activeRegion)}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-full font-serif text-xs sm:text-sm font-bold transition-all duration-200 shrink-0 cursor-pointer ${
                isSelected
                  ? "bg-[#0D4D31] text-[#F5EBD7] shadow-forest-sm"
                  : "bg-white text-[#0D4D31]/80 border-2 border-[#0D4D31]/20 hover:border-[#0D4D31]"
              }`}
            >
              <MapPin className={`w-3.5 h-3.5 ${isSelected ? "text-[#D1944A]" : "text-[#0D4D31]/60"}`} />
              <span>{reg.name}</span>
            </button>
          );
        })}
      </div>

      {/* Marketplace & Physical Outlets Grid */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeRegion}
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -15 }}
          transition={{ duration: 0.25 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10"
        >
          {/* Online Marketplace Stores for this region */}
          {currentRegion.stores.map((store) => (
            <a
              key={store.name}
              href={store.url}
              target="_blank"
              rel="noopener noreferrer"
              className="p-6 rounded-3xl bg-white border-2 border-[#0D4D31] shadow-forest-sm hover:shadow-warm hover:-translate-y-1 transition-all duration-200 flex flex-col justify-between group cursor-pointer"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="font-mono text-[10px] tracking-wider uppercase font-bold px-2 py-0.5 rounded-md bg-[#0D4D31]/10 text-[#0D4D31]">
                    {store.platform}
                  </span>
                  <span className="font-mono text-[9px] px-2.5 py-0.5 rounded-full bg-[#D1944A] text-[#083321] font-bold uppercase tracking-wider">
                    {store.badge}
                  </span>
                </div>
                <h3 className="font-serif font-bold text-xl text-[#0D4D31] group-hover:text-[#D1944A] transition-colors mb-2">
                  {store.name}
                </h3>
                <p className="font-sans text-xs text-[#0D4D31]/75 font-medium leading-relaxed">
                  Official verified shop for freshly roasted whole beans, ground coffee, and drip bags.
                </p>
              </div>

              <div className="pt-4 mt-4 border-t border-[#0D4D31]/10 flex items-center justify-between text-xs font-serif font-bold text-[#D1944A]">
                <span className="flex items-center gap-1.5">
                  <ShoppingBag className="w-3.5 h-3.5" />
                  <span>Open {store.platform} Shop</span>
                </span>
                <ExternalLink className="w-3.5 h-3.5 transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </div>
            </a>
          ))}

          {/* Physical Roastery Hub / Lab Card for this region */}
          <div className="p-6 rounded-3xl bg-[#F5EBD7] border-2 border-[#0D4D31] shadow-forest-sm flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="font-mono text-[10px] tracking-wider uppercase font-bold px-2 py-0.5 rounded-md bg-[#0D4D31]/15 text-[#0D4D31] flex items-center gap-1">
                  <Store className="w-3 h-3 text-[#D1944A]" />
                  <span>Physical Outlet & Lab</span>
                </span>
                <span className="font-mono text-[9px] px-2.5 py-0.5 rounded-full bg-[#0D4D31] text-[#F5EBD7] font-bold uppercase tracking-wider">
                  Walk-ins Welcome
                </span>
              </div>
              <h3 className="font-serif font-bold text-xl text-[#0D4D31] mb-2">
                {currentRegion.hub.title}
              </h3>
              
              <div className="space-y-2 text-xs font-sans text-[#0D4D31]/80 font-medium mb-3">
                <div className="flex items-start gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[#D1944A] shrink-0 mt-0.5" />
                  <span>{currentRegion.hub.address}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-[#9DB58A] shrink-0" />
                  <span>{currentRegion.hub.hours}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Phone className="w-3.5 h-3.5 text-[#0D4D31] shrink-0" />
                  <span>{currentRegion.hub.phone}</span>
                </div>
              </div>
            </div>

            <div className="pt-3 border-t border-[#0D4D31]/20 flex items-center justify-between gap-3 text-xs font-serif font-bold">
              <a
                href={currentRegion.wa.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[#0D4D31] hover:text-[#D1944A] transition-colors"
              >
                <MessageCircle className="w-3.5 h-3.5 text-[#D1944A]" />
                <span>WhatsApp</span>
              </a>

              <a
                href={currentRegion.hub.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[#0D4D31]/75 hover:text-[#0D4D31] transition-colors"
              >
                <span>Google Maps</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Fast Delivery Guarantee Banner */}
      <div className="p-5 rounded-2xl bg-white border-2 border-[#0D4D31] flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-[#0D4D31] flex items-center justify-center text-[#D1944A] shrink-0">
            <CheckCircle2 className="w-5 h-5 stroke-[2.5]" />
          </div>
          <div>
            <h4 className="font-serif font-bold text-sm text-[#0D4D31]">
              GrabMart Quick Delivery & Linktree Hub
            </h4>
            <p className="font-sans text-xs text-[#0D4D31]/80 font-medium">
              Same-day cold brews and roasted whole beans available on GrabMart in Jakarta, Medan, and Binjai.
            </p>
          </div>
        </div>
        <a
          href={AWI_LINKS.linktree}
          target="_blank"
          rel="noopener noreferrer"
          className="px-4 py-2 rounded-full bg-[#0D4D31] text-[#F5EBD7] font-serif text-xs font-bold hover:bg-[#176342] transition-colors shrink-0"
        >
          Open Linktree Hub →
        </a>
      </div>
    </section>
  );
};
