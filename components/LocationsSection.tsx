"use client";

import React from "react";
import { MapPin, Clock, Phone, ExternalLink, MessageCircle } from "lucide-react";
import { AWI_LINKS } from "@/data/links";

export const LocationsSection: React.FC = () => {
  const locations = [
    {
      city: "Medan & Binjai (HQ)",
      name: "Warung Kopi AWI & Roastery Lab",
      address: "Jl. Veteran No. 45, Medan & Binjai (Founded 1945)",
      hours: "Mon – Sun: 07:00 – 22:00 WIB",
      phone: "+62 852-7083-6669",
      waLink: "https://wa.me/6285270836669",
      tag: "ORIGINAL 1945 ROASTERY",
    },
    {
      city: "Jakarta Hub",
      name: "Two Tigers Coffee Lab Jakarta",
      address: "Kawasan Niaga Kelapa Gading, Jakarta Utara",
      hours: "Mon – Sat: 08:00 – 21:00 WIB",
      phone: "+62 821-6550-4788",
      waLink: "https://wa.me/6282165504788",
      tag: "TRAINING & B2B HUB",
    },
    {
      city: "Surabaya",
      name: "AWI East Java Roastery & Depo",
      address: "Kompleks Rungkut Industri III, Surabaya",
      hours: "Mon – Fri: 08:30 – 17:30 WIB",
      phone: "+62 811-1015-3297",
      waLink: "https://wa.me/6281110153297",
      tag: "DISTRIBUTION CENTER",
    },
  ];

  return (
    <section id="locations" className="relative w-full max-w-[1320px] mx-auto py-20 px-6 md:px-12 border-t-2 border-[#0D4D31]/15">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
        <div>
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#0D4D31]/10 text-[#0D4D31] border border-[#0D4D31]/20 text-xs font-mono font-bold tracking-wider uppercase mb-3">
            <span>OUTLETS & WHOLESALE HUBS</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl text-[#0D4D31] font-bold tracking-tight">
            Find Us in <span className="text-[#D1944A]">Medan, Jakarta & Surabaya</span>
          </h2>
          <p className="font-sans text-[15px] text-[#0D4D31]/80 mt-2 max-w-lg font-medium">
            Experience freshly brewed Aren Coffee, cupping sessions, and wholesale consultation at any of our physical roastery locations.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {locations.map((loc) => (
          <div
            key={loc.city}
            className="p-6 rounded-3xl bg-white border-2 border-[#0D4D31] shadow-forest-sm hover:shadow-warm transition-all duration-200 flex flex-col justify-between"
          >
            <div>
              <span className="font-mono text-[10px] tracking-widest text-[#D1944A] font-bold uppercase">
                {loc.tag}
              </span>
              <h3 className="font-serif font-bold text-2xl text-[#0D4D31] mt-1 mb-3">{loc.name}</h3>
              <div className="space-y-2.5 text-xs font-sans text-[#0D4D31]/85 font-medium mb-6">
                <div className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 text-[#D1944A] shrink-0 mt-0.5" />
                  <span>{loc.address}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-[#9DB58A] shrink-0" />
                  <span>{loc.hours}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-[#0D4D31] shrink-0" />
                  <span>{loc.phone}</span>
                </div>
              </div>
            </div>

            <div className="pt-3 border-t border-[#0D4D31]/15 flex items-center justify-between gap-3 text-xs font-serif font-bold">
              <a
                href={loc.waLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[#0D4D31] hover:text-[#D1944A] transition-colors"
              >
                <MessageCircle className="w-3.5 h-3.5 text-[#D1944A]" />
                <span>WhatsApp</span>
              </a>

              <a
                href={`https://maps.google.com/?q=${encodeURIComponent(loc.name + " " + loc.address)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[#0D4D31]/75 hover:text-[#0D4D31] transition-colors"
              >
                <span>Maps</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
