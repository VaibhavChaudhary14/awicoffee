"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Building2, Store, Truck, Globe2, Send, CheckCircle2, MessageCircle, Mail, Phone, ArrowRight } from "lucide-react";
import { AWI_LINKS } from "@/data/links";
import { Button as MovingBorderButton } from "@/components/ui/moving-border";

export const ForBusiness: React.FC = () => {
  const [activeTab, setActiveTab] = useState<"cafe" | "distributor" | "export">("cafe");
  const [formSubmitted, setFormSubmitted] = useState<boolean>(false);

  // Form state
  const [formData, setFormData] = useState({
    name: "",
    company: "",
    country: "Indonesia",
    businessType: "Café Owner / Chain",
    email: "",
    phone: "",
    products: "Café Blends & Espresso Roast",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email) return;
    setFormSubmitted(true);
  };

  const pathways = [
    {
      id: "cafe",
      title: "Café Owners & Operators",
      tagline: "Consistent Espresso Solutions & Café Blends",
      icon: Store,
      description:
        "Supply your espresso machines with dialed-in, fresh-roasted blends roasted on German PROBAT equipment. We provide batch-to-batch consistency, custom roast profiling, and staff dialing support.",
      offerings: [
        "Signature & Café Blends (Rook & Bishop)",
        "Weekly freshly roasted batch delivery",
        "Dual pneumatic destoning (burr protection)",
        "Direct wholesale tier pricing",
      ],
      defaultProduct: "Café Blends (Rook & Bishop)",
    },
    {
      id: "distributor",
      title: "Regional Distributors",
      tagline: "Retail Ready Packaged Beans & Ground Coffee",
      icon: Truck,
      description:
        "Partner with AWI Coffee to supply retail supermarkets, hotel chains, warkops, and specialty grocers across Indonesia and Southeast Asia with high-velocity heritage coffee products.",
      offerings: [
        "Retail foil pouch packaging (250g, 500g, 1kg)",
        "Traditional Tubruk & Fine Robusta lines",
        "Marketing collaterals & point-of-sale support",
        "Dispatched from Medan, Jakarta, or Surabaya hubs",
      ],
      defaultProduct: "Packaged Retail & Traditional Tubruk",
    },
    {
      id: "export",
      title: "International Buyers",
      tagline: "Indonesian Specialty Green & Roasted Coffee Sourcing",
      icon: Globe2,
      description:
        "Export-grade single origins from Sumatra, Aceh, Sulawesi, Flores, and Papua. Managed under our export entity PT Dua Harimau Sumatera with extensive international logistics experience.",
      offerings: [
        "Triple-Picked Specialty Grade 1 Lots",
        "Micro-lots (Peaberry, Anaerobic, Giling Basah)",
        "Complete phytosanitary & origin documentation",
        "SCAJ Tokyo proven export reliability",
      ],
      defaultProduct: "Export-Grade Specialty Green & Roasted Beans",
    },
  ];

  const currentPathway = pathways.find((p) => p.id === activeTab)!;
  const CurrentIcon = currentPathway.icon;

  return (
    <section id="for-business" className="relative w-full max-w-[1360px] mx-auto py-20 px-6 md:px-12 border-t-2 border-[#0D4D31]/15">
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
        <div>
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#0D4D31]/10 border border-[#0D4D31]/20 text-[#0D4D31] text-xs font-mono font-bold tracking-wider uppercase mb-3">
            <Building2 className="w-3.5 h-3.5 text-[#D1944A]" />
            <span>COMMERCIAL COFFEE PARTNERSHIPS</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-[#0D4D31] tracking-tight">
            Coffee Partnerships <br />
            <span className="text-[#D1944A]">Built on Experience.</span>
          </h2>
          <p className="font-sans text-base text-[#0D4D31]/80 mt-2 max-w-xl font-medium">
            Whether running an independent espresso bar, managing national retail distribution, or importing Indonesian specialty lots abroad, AWI Coffee provides generational roasting stability.
          </p>
        </div>

        {/* Quick Contact Badges */}
        <div className="flex flex-col sm:flex-row gap-3">
          <a
            href={AWI_LINKS.whatsapp.main.link}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#25D366] text-white font-serif text-xs sm:text-sm font-bold shadow-forest-sm hover:opacity-95 transition-all shrink-0 cursor-pointer"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Chat via WhatsApp Business</span>
          </a>
          <a
            href={`mailto:${AWI_LINKS.email}`}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white border-2 border-[#0D4D31] text-[#0D4D31] font-serif text-xs sm:text-sm font-bold shadow-forest-sm hover:bg-[#F5EBD7] transition-all shrink-0 cursor-pointer"
          >
            <Mail className="w-4 h-4 text-[#D1944A]" />
            <span>{AWI_LINKS.email}</span>
          </a>
        </div>
      </div>

      {/* Pathway Selection Tabs */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10">
        {pathways.map((path) => {
          const isSelected = activeTab === path.id;
          const PathIcon = path.icon;
          return (
            <button
              key={path.id}
              onClick={() => {
                setActiveTab(path.id as typeof activeTab);
                setFormData({ ...formData, products: path.defaultProduct });
              }}
              className={`p-6 rounded-3xl border-2 text-left transition-all duration-200 cursor-pointer flex flex-col justify-between ${
                isSelected
                  ? "bg-[#0D4D31] text-[#F5EBD7] border-[#0D4D31] shadow-warm"
                  : "bg-white text-[#0D4D31] border-[#0D4D31]/15 hover:border-[#0D4D31]"
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <div
                    className={`w-10 h-10 rounded-2xl flex items-center justify-center border-2 ${
                      isSelected
                        ? "bg-[#D1944A] text-[#083321] border-[#0D4D31]"
                        : "bg-[#F5EBD7] text-[#D1944A] border-[#0D4D31]/20"
                    }`}
                  >
                    <PathIcon className="w-5 h-5" />
                  </div>
                  <span className={`font-mono text-[10px] font-bold uppercase tracking-wider ${isSelected ? "text-[#D1944A]" : "text-[#0D4D31]/50"}`}>
                    PATHWAY
                  </span>
                </div>
                <h3 className="font-serif text-xl font-bold mb-1">{path.title}</h3>
                <p className={`font-sans text-xs font-medium leading-relaxed ${isSelected ? "text-[#F5EBD7]/80" : "text-[#0D4D31]/70"}`}>
                  {path.tagline}
                </p>
              </div>

              <div className={`mt-4 pt-3 border-t text-xs font-serif font-bold flex items-center justify-between ${isSelected ? "border-[#F5EBD7]/20 text-[#D1944A]" : "border-[#0D4D31]/10 text-[#0D4D31]"}`}>
                <span>Explore Solutions</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </div>
            </button>
          );
        })}
      </div>

      {/* Main Commercial Panel: Pathway Details & Interactive B2B Inquiry Form */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Pathway Capability Overview */}
        <div className="lg:col-span-5 bg-white border-2 border-[#0D4D31] rounded-3xl p-6 sm:p-8 shadow-warm">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-11 h-11 rounded-2xl bg-[#0D4D31] text-[#D1944A] flex items-center justify-center shadow-sm">
              <CurrentIcon className="w-5 h-5" />
            </div>
            <div>
              <span className="font-mono text-xs font-bold text-[#D1944A] uppercase">
                COMMERCIAL ENGAGEMENT
              </span>
              <h3 className="font-serif text-2xl font-bold text-[#0D4D31]">
                {currentPathway.title}
              </h3>
            </div>
          </div>

          <p className="font-sans text-sm text-[#0D4D31]/80 leading-relaxed font-medium mb-6">
            {currentPathway.description}
          </p>

          <div className="space-y-3 mb-6">
            <span className="block font-mono text-xs font-bold text-[#0D4D31]/70 uppercase tracking-wider">
              WHAT WE DELIVER
            </span>
            {currentPathway.offerings.map((item, idx) => (
              <div key={idx} className="flex items-center gap-2.5 text-xs sm:text-sm font-sans font-semibold text-[#0D4D31]">
                <CheckCircle2 className="w-4 h-4 text-[#D1944A] shrink-0" />
                <span>{item}</span>
              </div>
            ))}
          </div>

          <div className="p-4 rounded-2xl bg-[#F5EBD7]/60 border border-[#0D4D31]/15 font-mono text-xs text-[#0D4D31] space-y-1">
            <div className="font-bold">PT DUA HARIMAU SUMATERA (EXPORT DIVISION)</div>
            <div className="text-[11px] text-[#0D4D31]/70">Medan Head Office • Jakarta Training Hub • Surabaya Depot</div>
          </div>
        </div>

        {/* Right: Dedicated Professional B2B Enquiry Form */}
        <div className="lg:col-span-7 bg-white border-2 border-[#0D4D31] rounded-3xl p-6 sm:p-8 shadow-warm">
          {formSubmitted ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="py-12 flex flex-col items-center text-center space-y-4"
            >
              <div className="w-16 h-16 rounded-full bg-[#0D4D31] text-[#D1944A] flex items-center justify-center shadow-lg">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h3 className="font-serif text-3xl font-bold text-[#0D4D31]">
                Enquiry Received!
              </h3>
              <p className="font-sans text-sm text-[#0D4D31]/80 max-w-md font-medium leading-relaxed">
                Thank you, <strong>{formData.name}</strong> from <strong>{formData.company || "your business"}</strong>. Our commercial trade director will review your requirements and reach out via email (<strong>{formData.email}</strong>) or WhatsApp within 1 business day.
              </p>
              <div className="pt-4 flex flex-wrap gap-3 justify-center">
                <a
                  href={`https://wa.me/6282163419527?text=Hi%20AWI%20Coffee%2C%20I%20just%20submitted%20a%20B2B%20inquiry%20for%20${encodeURIComponent(formData.company)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-2.5 rounded-full bg-[#0D4D31] text-[#F5EBD7] font-serif text-xs sm:text-sm font-bold shadow-sm hover:bg-[#176342]"
                >
                  Expedite on WhatsApp →
                </a>
                <button
                  onClick={() => setFormSubmitted(false)}
                  className="px-6 py-2.5 rounded-full bg-[#F5EBD7] text-[#0D4D31] font-serif text-xs sm:text-sm font-bold hover:bg-[#0D4D31] hover:text-[#F5EBD7] transition-colors"
                >
                  Submit Another Inquiry
                </button>
              </div>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <h3 className="font-serif text-2xl font-bold text-[#0D4D31] mb-1">
                  Start a Wholesale or Export Dialogue
                </h3>
                <p className="font-sans text-xs text-[#0D4D31]/70 font-medium">
                  Submit your specification details. We typically respond within 24 operational hours.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-mono text-[11px] font-bold text-[#0D4D31] uppercase mb-1">
                    Contact Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g., Alex Johnson"
                    className="w-full px-4 py-2.5 rounded-xl bg-white border-2 border-[#0D4D31]/20 focus:border-[#0D4D31] focus:outline-none font-sans text-xs text-[#0D4D31] font-medium"
                  />
                </div>

                <div>
                  <label className="block font-mono text-[11px] font-bold text-[#0D4D31] uppercase mb-1">
                    Company / Organization *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.company}
                    onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                    placeholder="e.g., Artisan Cafe Group"
                    className="w-full px-4 py-2.5 rounded-xl bg-white border-2 border-[#0D4D31]/20 focus:border-[#0D4D31] focus:outline-none font-sans text-xs text-[#0D4D31] font-medium"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-mono text-[11px] font-bold text-[#0D4D31] uppercase mb-1">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="alex@example.com"
                    className="w-full px-4 py-2.5 rounded-xl bg-white border-2 border-[#0D4D31]/20 focus:border-[#0D4D31] focus:outline-none font-sans text-xs text-[#0D4D31] font-medium"
                  />
                </div>

                <div>
                  <label className="block font-mono text-[11px] font-bold text-[#0D4D31] uppercase mb-1">
                    Phone / WhatsApp *
                  </label>
                  <input
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="+62 812..."
                    className="w-full px-4 py-2.5 rounded-xl bg-white border-2 border-[#0D4D31]/20 focus:border-[#0D4D31] focus:outline-none font-sans text-xs text-[#0D4D31] font-medium"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-mono text-[11px] font-bold text-[#0D4D31] uppercase mb-1">
                    Country / Destination
                  </label>
                  <input
                    type="text"
                    value={formData.country}
                    onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                    placeholder="Indonesia, Singapore, Japan, etc."
                    className="w-full px-4 py-2.5 rounded-xl bg-white border-2 border-[#0D4D31]/20 focus:border-[#0D4D31] focus:outline-none font-sans text-xs text-[#0D4D31] font-medium"
                  />
                </div>

                <div>
                  <label className="block font-mono text-[11px] font-bold text-[#0D4D31] uppercase mb-1">
                    Business Pathway
                  </label>
                  <select
                    value={formData.businessType}
                    onChange={(e) => setFormData({ ...formData, businessType: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-white border-2 border-[#0D4D31]/20 focus:border-[#0D4D31] focus:outline-none font-sans text-xs text-[#0D4D31] font-medium"
                  >
                    <option value="Café Owner / Chain">Café Owner / Chain</option>
                    <option value="Regional Distributor">Regional Distributor</option>
                    <option value="International Importer / Roaster">International Importer / Roaster</option>
                    <option value="Hotel & Corporate Hospitality">Hotel & Corporate Hospitality</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block font-mono text-[11px] font-bold text-[#0D4D31] uppercase mb-1">
                  Products of Interest
                </label>
                <input
                  type="text"
                  value={formData.products}
                  onChange={(e) => setFormData({ ...formData, products: e.target.value })}
                  placeholder="e.g., Bishop Blend, King Jantan Peaberry, Gayo Lots"
                  className="w-full px-4 py-2.5 rounded-xl bg-white border-2 border-[#0D4D31]/20 focus:border-[#0D4D31] focus:outline-none font-sans text-xs text-[#0D4D31] font-medium"
                />
              </div>

              <div>
                <label className="block font-mono text-[11px] font-bold text-[#0D4D31] uppercase mb-1">
                  Message / Estimated Volume Details
                </label>
                <textarea
                  rows={3}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Share details on your monthly volume expectations, delivery cadence, or custom profile requirements..."
                  className="w-full px-4 py-2.5 rounded-xl bg-white border-2 border-[#0D4D31]/20 focus:border-[#0D4D31] focus:outline-none font-sans text-xs text-[#0D4D31] font-medium"
                />
              </div>

              <MovingBorderButton
                as="button"
                type="submit"
                borderRadius="9999px"
                className="w-full py-3.5 bg-[#0D4D31] hover:bg-[#176342] text-[#F5EBD7] font-serif text-sm font-bold transition-colors cursor-pointer flex items-center justify-center gap-2 shadow-forest-sm"
                containerClassName="w-full p-[2px]"
              >
                <Send className="w-4 h-4 text-[#D1944A]" />
                <span>Submit Partnership Enquiry</span>
              </MovingBorderButton>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};
