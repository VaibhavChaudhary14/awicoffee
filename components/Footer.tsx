"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Coffee,
  Instagram,
  MessageCircle,
  ShoppingBag,
  ShieldCheck,
  Mail,
  Phone,
  Globe,
  Youtube,
  ExternalLink,
  Download,
  Share2,
  CheckCircle2,
  Send,
} from "lucide-react";
import { AWI_LINKS } from "@/data/links";
import { AwiLogo } from "@/components/AwiLogo";
import { BeanieMascot } from "@/components/BeanieMascot";

export const Footer: React.FC = () => {
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail) return;
    setSubscribed(true);
    setNewsletterEmail("");
  };

  return (
    <footer className="w-full bg-[#EFE5D3] border-t-2 border-[#0D4D31]/15 pt-16 pb-48 md:pb-40 text-[#0D4D31]">
      <div className="max-w-[1360px] mx-auto px-6 md:px-12">
        {/* Newsletter Subscription Strip */}
        <div className="p-8 rounded-3xl bg-white border-2 border-[#0D4D31] shadow-forest-sm mb-14 flex flex-col lg:flex-row items-center justify-between gap-6">
          <div className="max-w-xl text-center lg:text-left">
            <span className="font-mono text-xs font-bold text-[#D1944A] uppercase tracking-wider block mb-1">
              THE AWI COFFEE DISPATCH
            </span>
            <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#0D4D31]">
              Subscribe to Harvest Notes & Roaster Releases
            </h3>
            <p className="font-sans text-xs sm:text-sm text-[#0D4D31]/80 mt-1 font-medium">
              Receive cupping notes on fresh micro-lot arrivals, brewing recipes from Two Tigers Lab, and wholesale partnership notices.
            </p>
          </div>

          <div className="w-full lg:w-auto">
            {subscribed ? (
              <div className="flex items-center gap-2 px-5 py-3 rounded-full bg-[#0D4D31]/10 border border-[#0D4D31] text-[#0D4D31] font-serif text-xs sm:text-sm font-bold">
                <CheckCircle2 className="w-4 h-4 text-[#D1944A]" />
                <span>Thank you! You are subscribed to our dispatch.</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-2 w-full sm:w-[420px]">
                <input
                  type="email"
                  required
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  placeholder="Enter your email address..."
                  className="flex-1 px-4 py-2.5 rounded-full bg-white border-2 border-[#0D4D31]/20 focus:border-[#0D4D31] focus:outline-none font-sans text-xs text-[#0D4D31] font-medium placeholder:text-[#0D4D31]/50"
                />
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-full bg-[#0D4D31] hover:bg-[#176342] text-[#F5EBD7] font-serif text-xs font-bold transition-colors cursor-pointer flex items-center justify-center gap-1.5 shadow-sm shrink-0"
                >
                  <span>Subscribe</span>
                  <Send className="w-3.5 h-3.5 text-[#D1944A]" />
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Main Columns Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b-2 border-[#0D4D31]/10">
          {/* Brand Info with Primary Awi Wordmark & Beanie Mascot Stamp */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-4 mb-4">
              <AwiLogo size={130} color="#0D4D31" withCoffeeText={true} />
              <div className="pl-3 border-l-2 border-[#0D4D31]/20">
                <BeanieMascot size={36} color="#0D4D31" variant="reading" />
              </div>
            </div>
            <p className="font-sans text-xs text-[#0D4D31]/85 leading-relaxed max-w-sm mb-4 font-medium">
              A Legacy Brewed Since 1945. North Sumatra’s premier heritage coffee roaster and exporter. Eight decades of drum roasting precision, certified Halal assurance, and German Probat destoning technology.
            </p>

            {/* Official Social Media Channels */}
            <div className="flex items-center gap-2.5 mb-6">
              <a
                href={AWI_LINKS.socials.instagram}
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-full bg-white border-2 border-[#0D4D31] flex items-center justify-center text-[#0D4D31] hover:text-[#D1944A] hover:scale-105 transition-all shadow-sm"
                aria-label="Instagram @awicoffee"
                title="Instagram @awicoffee"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href={AWI_LINKS.socials.tiktok}
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-full bg-white border-2 border-[#0D4D31] flex items-center justify-center text-[#0D4D31] hover:text-[#D1944A] hover:scale-105 transition-all shadow-sm"
                aria-label="TikTok @awicoffee"
                title="TikTok @awicoffee"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64c.29 0 .57.04.84.11V9.32a6.34 6.34 0 0 0-.84-.06 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.34-6.34V9.05a8.28 8.28 0 0 0 5.25 1.86V7.47a4.8 4.8 0 0 1-1.48-.78Z" />
                </svg>
              </a>
              <a
                href={AWI_LINKS.socials.youtube}
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-full bg-white border-2 border-[#0D4D31] flex items-center justify-center text-[#0D4D31] hover:text-[#D1944A] hover:scale-105 transition-all shadow-sm"
                aria-label="YouTube Documentaries"
                title="YouTube Documentaries"
              >
                <Youtube className="w-4 h-4" />
              </a>
              <a
                href={AWI_LINKS.linktree}
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-full bg-white border-2 border-[#0D4D31] flex items-center justify-center text-[#0D4D31] hover:text-[#D1944A] hover:scale-105 transition-all shadow-sm"
                aria-label="AWI Coffee Linktree"
                title="AWI Coffee Linktree"
              >
                <Share2 className="w-4 h-4" />
              </a>
              <a
                href={AWI_LINKS.whatsapp.main.link}
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-full bg-white border-2 border-[#0D4D31] flex items-center justify-center text-[#0D4D31] hover:text-[#D1944A] hover:scale-105 transition-all shadow-sm"
                aria-label="WhatsApp Customer Care"
                title="WhatsApp Customer Care"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
            </div>

            {/* Direct Verified Contacts */}
            <div className="space-y-1.5 text-xs font-mono text-[#0D4D31]/85 font-medium">
              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-[#D1944A]" />
                <a href={`mailto:${AWI_LINKS.email}`} className="hover:text-[#D1944A] transition-colors underline">
                  {AWI_LINKS.email}
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Globe className="w-3.5 h-3.5 text-[#D1944A]" />
                <a href={AWI_LINKS.website} target="_blank" rel="noreferrer" className="hover:text-[#D1944A] transition-colors underline">
                  awicoffee.com
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-[#D1944A]" />
                <a href={AWI_LINKS.whatsapp.main.link} target="_blank" rel="noreferrer" className="hover:text-[#D1944A] transition-colors">
                  Main WhatsApp: {AWI_LINKS.whatsapp.main.phone}
                </a>
              </div>
            </div>
          </div>

          {/* Regional WhatsApp Outlets */}
          <div>
            <h4 className="font-serif font-bold text-base text-[#0D4D31] mb-3">Regional WhatsApp</h4>
            <ul className="space-y-2 text-xs font-sans text-[#0D4D31]/85 font-medium">
              {AWI_LINKS.whatsapp.regional.map((r) => (
                <li key={r.city}>
                  <a
                    href={r.link}
                    target="_blank"
                    rel="noreferrer"
                    className="flex flex-col hover:text-[#D1944A] transition-colors"
                  >
                    <span className="font-bold text-[#0D4D31]">{r.city}</span>
                    <span className="font-mono text-[11px] text-[#0D4D31]/70">{r.phone}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Online Marketplaces */}
          <div>
            <h4 className="font-serif font-bold text-base text-[#0D4D31] mb-3">Online Marketplaces</h4>
            <ul className="space-y-2 text-xs font-sans text-[#0D4D31]/85 font-medium">
              <li>
                <a href={AWI_LINKS.marketplaces.jakarta[0].url} target="_blank" rel="noreferrer" className="hover:text-[#D1944A] transition-colors flex items-center justify-between">
                  <span>Shopee Jakarta (awikopi)</span>
                  <ExternalLink className="w-3 h-3 text-[#0D4D31]/50" />
                </a>
              </li>
              <li>
                <a href={AWI_LINKS.marketplaces.medan[0].url} target="_blank" rel="noreferrer" className="hover:text-[#D1944A] transition-colors flex items-center justify-between">
                  <span>Shopee Medan (awicoffee)</span>
                  <ExternalLink className="w-3 h-3 text-[#0D4D31]/50" />
                </a>
              </li>
              <li>
                <a href={AWI_LINKS.marketplaces.surabaya[0].url} target="_blank" rel="noreferrer" className="hover:text-[#D1944A] transition-colors flex items-center justify-between">
                  <span>Shopee Surabaya</span>
                  <ExternalLink className="w-3 h-3 text-[#0D4D31]/50" />
                </a>
              </li>
              <li>
                <a href={AWI_LINKS.marketplaces.jakarta[1].url} target="_blank" rel="noreferrer" className="hover:text-[#D1944A] transition-colors flex items-center justify-between">
                  <span>Tokopedia Jakarta</span>
                  <ExternalLink className="w-3 h-3 text-[#0D4D31]/50" />
                </a>
              </li>
              <li>
                <a href={AWI_LINKS.marketplaces.medan[1].url} target="_blank" rel="noreferrer" className="hover:text-[#D1944A] transition-colors flex items-center justify-between">
                  <span>Tokopedia Medan</span>
                  <ExternalLink className="w-3 h-3 text-[#0D4D31]/50" />
                </a>
              </li>
              <li>
                <a href={AWI_LINKS.marketplaces.surabaya[1].url} target="_blank" rel="noreferrer" className="hover:text-[#D1944A] transition-colors flex items-center justify-between">
                  <span>Tokopedia Surabaya</span>
                  <ExternalLink className="w-3 h-3 text-[#0D4D31]/50" />
                </a>
              </li>
              <li>
                <a href={AWI_LINKS.marketplaces.national[0].url} target="_blank" rel="noreferrer" className="hover:text-[#D1944A] transition-colors flex items-center justify-between font-bold">
                  <span>Blibli Official Store</span>
                  <ExternalLink className="w-3 h-3 text-[#D1944A]" />
                </a>
              </li>
            </ul>
          </div>

          {/* Trust, Guarantees & Inventory */}
          <div>
            <h4 className="font-serif font-bold text-base text-[#0D4D31] mb-3">Guarantees & Data</h4>
            <div className="space-y-3 text-xs font-sans text-[#0D4D31]/80 font-medium">
              <div className="flex items-center gap-1.5 text-[#0D4D31] font-bold">
                <ShieldCheck className="w-4 h-4 text-[#D1944A]" />
                <span>MUI Halal Certified</span>
              </div>
              <p className="text-[11px] leading-relaxed">
                Registered Halal assurance since 2016. Backed by 100% money-back satisfaction guarantee on all roasts.
              </p>

              {/* Downloadable Inventory File */}
              <div className="pt-2">
                <a
                  href="/LINKS_INVENTORY.txt"
                  download="AWI_Coffee_Official_Links.txt"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white border border-[#0D4D31]/30 text-[#0D4D31] font-serif text-[11px] font-bold hover:bg-[#0D4D31] hover:text-[#F5EBD7] transition-all cursor-pointer shadow-sm"
                >
                  <Download className="w-3 h-3 text-[#D1944A]" />
                  <span>Download Links (.txt)</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Attribution */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] font-mono text-[#0D4D31]/70 font-semibold">
          <span>© 1945–2026 PT AWI KOPI INDONESIA. Handcrafted in North Sumatra. All rights reserved.</span>
          <div className="flex items-center space-x-6">
            <Link href="#where-to-buy" className="hover:text-[#D1944A] transition-colors">Where to Buy</Link>
            <Link href="#for-business" className="hover:text-[#D1944A] transition-colors">Wholesale & Export</Link>
            <Link href="#privacy" className="hover:text-[#D1944A] transition-colors">Privacy Policy</Link>
            <Link href="#terms" className="hover:text-[#D1944A] transition-colors">Terms of Service</Link>
            <a href="mailto:1945@awicoffee.com" className="hover:text-[#D1944A] transition-colors">Export Enquiries</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
