"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { BookOpen, Clock, Calendar, ArrowRight, X, Sparkles, Filter } from "lucide-react";
import { JOURNAL_ARTICLES, JournalArticle } from "@/data/journal";

export const JournalSection: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [activeArticle, setActiveArticle] = useState<JournalArticle | null>(null);

  const categories = [
    "All",
    "Coffee Knowledge",
    "Brewing Guides",
    "Company Stories",
    "Recipes",
    "News and Events",
  ];

  const filteredArticles =
    selectedCategory === "All"
      ? JOURNAL_ARTICLES
      : JOURNAL_ARTICLES.filter((a) => a.category === selectedCategory);

  return (
    <section id="journal" className="relative w-full max-w-[1360px] mx-auto py-20 px-6 md:px-12 border-t-2 border-[#0D4D31]/15">
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
        <div>
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#0D4D31]/10 border border-[#0D4D31]/20 text-[#0D4D31] text-xs font-mono font-bold tracking-wider uppercase mb-3">
            <BookOpen className="w-3.5 h-3.5 text-[#D1944A]" />
            <span>ROASTERY ARCHIVES & BREWING EDUCATION</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-[#0D4D31] tracking-tight">
            Journal & <span className="text-[#D1944A]">Coffee Knowledge</span>
          </h2>
          <p className="font-sans text-base text-[#0D4D31]/80 mt-2 max-w-xl font-medium">
            Explore practical brewing guides, Sumatran processing deep-dives, authentic recipes, and archival stories from our 80-year history.
          </p>
        </div>

        {/* Category Pills */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-2">
          {categories.map((cat) => {
            const isSelected = selectedCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-full font-serif text-xs sm:text-sm font-bold transition-all duration-200 shrink-0 cursor-pointer ${
                  isSelected
                    ? "bg-[#0D4D31] text-[#F5EBD7] shadow-forest-sm"
                    : "bg-white text-[#0D4D31]/70 border-2 border-[#0D4D31]/15 hover:border-[#0D4D31]"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      {/* Articles Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredArticles.map((art) => (
          <article
            key={art.id}
            onClick={() => setActiveArticle(art)}
            className="group p-6 rounded-3xl bg-white border-2 border-[#0D4D31] shadow-forest-sm hover:shadow-warm hover:-translate-y-1 transition-all duration-200 flex flex-col justify-between cursor-pointer"
          >
            <div>
              {/* Category & Read Time */}
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="font-mono text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-[#D1944A] text-[#083321] uppercase tracking-wider">
                  {art.category}
                </span>
                <span className="font-mono text-[11px] text-[#0D4D31]/60 flex items-center gap-1 font-semibold">
                  <Clock className="w-3.5 h-3.5 text-[#D1944A]" />
                  <span>{art.readTime}</span>
                </span>
              </div>

              {/* Title & Excerpt */}
              <h3 className="font-serif text-xl font-bold text-[#0D4D31] group-hover:text-[#D1944A] transition-colors leading-tight mb-2">
                {art.title}
              </h3>
              <p className="font-sans text-xs sm:text-sm text-[#0D4D31]/80 font-medium leading-relaxed mb-4">
                {art.excerpt}
              </p>

              {/* Key Takeaways */}
              <div className="space-y-1.5 p-3 rounded-xl bg-[#F5EBD7]/50 border border-[#0D4D31]/10 mb-4">
                {art.keyPoints.slice(0, 2).map((pt, i) => (
                  <div key={i} className="flex items-start gap-1.5 text-[11px] font-sans font-medium text-[#0D4D31]">
                    <span className="text-[#D1944A] font-bold">•</span>
                    <span className="line-clamp-1">{pt}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Bottom Meta */}
            <div className="pt-3 border-t border-[#0D4D31]/10 flex items-center justify-between text-xs font-mono font-bold text-[#0D4D31]">
              <span className="text-[#0D4D31]/60">{art.date}</span>
              <span className="text-[#D1944A] group-hover:translate-x-1 transition-transform flex items-center gap-1">
                <span>Read Story</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </div>
          </article>
        ))}
      </div>

      {/* Full Article Reader Modal */}
      <AnimatePresence>
        {activeArticle && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/60 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-2xl bg-white border-2 border-[#0D4D31] rounded-3xl p-6 sm:p-10 shadow-2xl max-h-[90vh] overflow-y-auto"
            >
              {/* Close Button */}
              <button
                onClick={() => setActiveArticle(null)}
                className="absolute top-5 right-5 p-2 rounded-full bg-[#F5EBD7] text-[#0D4D31] hover:bg-[#0D4D31] hover:text-[#F5EBD7] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex items-center gap-2 mb-3">
                <span className="font-mono text-xs font-bold px-2.5 py-0.5 rounded-full bg-[#D1944A] text-[#083321] uppercase">
                  {activeArticle.category}
                </span>
                <span className="font-mono text-xs text-[#0D4D31]/60 font-semibold">
                  {activeArticle.readTime} • {activeArticle.date}
                </span>
              </div>

              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#0D4D31] mb-4">
                {activeArticle.title}
              </h2>

              <div className="p-4 rounded-2xl bg-[#F5EBD7]/70 border border-[#0D4D31]/15 mb-6">
                <span className="font-mono text-xs font-bold text-[#0D4D31] uppercase tracking-wider block mb-2">
                  KEY ROASTER TAKEAWAYS
                </span>
                <ul className="space-y-1.5 text-xs sm:text-sm font-sans font-medium text-[#0D4D31]">
                  {activeArticle.keyPoints.map((pt, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="text-[#D1944A] font-bold">•</span>
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="prose font-sans text-sm sm:text-base text-[#0D4D31]/90 leading-relaxed space-y-4 font-medium">
                <p>{activeArticle.content}</p>
                <p>
                  At AWI Coffee, preserving the biological and cultural heritage of Indonesian coffee is not an abstract concept. It is what our roasters have practiced day in and day out since grandfather Jio laid the coals in Binjai in 1945.
                </p>
              </div>

              <div className="mt-8 pt-6 border-t-2 border-[#0D4D31]/10 flex items-center justify-between text-xs font-mono font-bold text-[#0D4D31]/70">
                <span>Published by {activeArticle.author}</span>
                <button
                  onClick={() => setActiveArticle(null)}
                  className="text-[#D1944A] hover:underline"
                >
                  Close Story
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};
