"use client";

import React from "react";
import { ShieldCheck, Award, Flame, HeartHandshake, CheckCircle2, Play, ExternalLink, Film } from "lucide-react";
import { AWI_LINKS } from "@/data/links";

export const HeritageStory: React.FC = () => {
  const milestones = [
    {
      year: "1945",
      title: "Medan Roastery Founded",
      description: "Grandfather Jio begins small-batch coal-fired drum roasting in Medan, North Sumatra.",
    },
    {
      year: "1998",
      title: "Probat Drum Modernization",
      description: "Installed German Probat industrial drum roasters and dual pneumatic gravity destoners.",
    },
    {
      year: "2016",
      title: "MUI Halal Certification",
      description: "Full production facility and supply chain formally certified Halal by Indonesian authorities.",
    },
    {
      year: "2024",
      title: "Two Tigers Coffee Lab",
      description: "Barista academy and sensory tasting lab established to train the next generation of Indonesian roasters.",
    },
  ];

  const guarantees = [
    {
      icon: ShieldCheck,
      title: "MUI Halal Certified",
      description: "Pure, ethical, and fully traceable supply chain from mountain farmgate to final sealed bag.",
    },
    {
      icon: Award,
      title: "German Probat Precision",
      description: "Precision airflow and destoning eliminate foreign particles to protect high-end burr grinders.",
    },
    {
      icon: HeartHandshake,
      title: "100% Money-Back Guarantee",
      description: "If your roast is not fresh, consistent, or rich in crema, we replace or refund with zero hassle.",
    },
    {
      icon: Flame,
      title: "Direct Smallholder Trade",
      description: "Fair farmgate pricing paid directly to Gayo, Lintong, and Sidikalang highland cooperative families.",
    },
  ];

  return (
    <section id="heritage" className="relative w-full max-w-[1320px] mx-auto py-20 px-6 md:px-12 border-t-2 border-[#632713]/15">
      {/* Top Banner: 80-Year Lineage */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-20">
        <div className="lg:col-span-6 flex flex-col items-start">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#EC6426]/15 text-[#632713] border border-[#632713]/20 text-xs font-mono font-bold tracking-wider uppercase mb-4">
            <span>FAMILY HERITAGE & ROASTING CRAFT</span>
          </div>
          <h2 className="font-chunky text-3xl sm:text-5xl text-[#632713] font-bold leading-tight tracking-tight mb-5">
            Eighty Years of Truth, <br />
            <span className="text-[#EC6426]">From Medan to the World</span>
          </h2>
          <p className="font-sans text-[15px] sm:text-[16px] text-[#632713]/85 leading-relaxed mb-6 font-medium">
            In 1945, grandfather Jio laid the foundation of AWI COFFEE in Medan, North Sumatra. What began as a local roastery has grown across four generations into an internationally recognized specialty coffee exporter, trusted by Indonesian families for over 75 years.
          </p>
          <div className="flex flex-wrap gap-4 pt-2">
            <div className="flex items-center gap-2 font-chunky text-sm text-[#632713] font-bold">
              <CheckCircle2 className="w-4 h-4 text-[#EC6426]" />
              <span>Halal MUI Certified</span>
            </div>
            <div className="flex items-center gap-2 font-chunky text-sm text-[#632713] font-bold">
              <CheckCircle2 className="w-4 h-4 text-[#F8A91F]" />
              <span>German Probat Technology</span>
            </div>
            <div className="flex items-center gap-2 font-chunky text-sm text-[#632713] font-bold">
              <CheckCircle2 className="w-4 h-4 text-[#EC6426]" />
              <span>245,000+ Community</span>
            </div>
          </div>
        </div>

        {/* Milestone Timeline Cards */}
        <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
          {milestones.map((m) => (
            <div
              key={m.year}
              className="p-5 rounded-3xl bg-[#FFF8F2] border-2 border-[#632713] shadow-chunky-sm hover:shadow-warm transition-all duration-200"
            >
              <span className="font-chunky text-3xl font-bold text-[#EC6426]">{m.year}</span>
              <h3 className="font-chunky font-bold text-lg text-[#632713] mt-1 mb-1.5">{m.title}</h3>
              <p className="font-sans text-xs text-[#632713]/80 font-medium leading-relaxed">{m.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Trust & Guarantee Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 pt-10 border-t-2 border-[#632713]/10 mb-16">
        {guarantees.map((g) => {
          const Icon = g.icon;
          return (
            <div
              key={g.title}
              className="p-6 rounded-3xl bg-[#FFF8F2] border-2 border-[#632713] shadow-chunky-sm flex flex-col items-start hover:border-[#EC6426] transition-all duration-200"
            >
              <div className="w-11 h-11 rounded-2xl bg-[#FDE3CF] border-2 border-[#632713] flex items-center justify-center text-[#EC6426] mb-4 shadow-sm">
                <Icon className="w-5 h-5 stroke-[2.2]" />
              </div>
              <h3 className="font-chunky font-bold text-lg text-[#632713] mb-1.5">{g.title}</h3>
              <p className="font-sans text-[13px] text-[#632713]/80 font-medium leading-relaxed">{g.description}</p>
            </div>
          );
        })}
      </div>

      {/* Official YouTube Documentaries & Video Archives */}
      <div className="pt-12 border-t-2 border-[#632713]/10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#EC6426]/15 text-[#632713] border border-[#632713]/15 text-xs font-mono font-bold tracking-wider uppercase mb-2">
              <Film className="w-3.5 h-3.5 text-[#EC6426]" />
              <span>OFFICIAL FACTORY ARCHIVES & DOCUMENTARIES</span>
            </div>
            <h3 className="font-chunky text-2xl sm:text-4xl text-[#632713] font-bold">
              Watch the <span className="text-[#EC6426]">AWI Story Unfold</span>
            </h3>
            <p className="font-sans text-xs sm:text-sm text-[#632713]/80 mt-1 max-w-xl font-medium">
              Authentic documentary footage from grandfather Jio’s early years, highland smallholder harvests, and our modern Probat roasting facility.
            </p>
          </div>
          <a
            href={AWI_LINKS.socials.youtube}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 font-chunky text-xs sm:text-sm font-bold text-[#EC6426] hover:text-[#632713] transition-colors shrink-0 cursor-pointer"
          >
            <span>Visit YouTube Channel</span>
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {AWI_LINKS.videos.map((vid, idx) => (
            <a
              key={vid.title}
              href={vid.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group p-5 rounded-3xl bg-[#FFF8F2] border-2 border-[#632713] shadow-chunky-sm hover:shadow-warm hover:-translate-y-1 transition-all duration-200 flex flex-col justify-between cursor-pointer"
            >
              <div>
                {/* Video Play Header Card */}
                <div className="relative w-full h-36 rounded-2xl bg-[#632713] flex items-center justify-center overflow-hidden mb-4 group-hover:scale-[1.02] transition-transform">
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <div className="relative w-12 h-12 rounded-full bg-[#EC6426] text-white flex items-center justify-center shadow-lg group-hover:bg-[#F8A91F] group-hover:text-[#632713] transition-colors">
                    <Play className="w-5 h-5 fill-current ml-0.5" />
                  </div>
                  <span className="absolute top-3 left-3 px-2 py-0.5 rounded-full bg-[#FDE3CF] text-[#632713] font-mono text-[10px] font-bold tracking-wider">
                    {vid.duration}
                  </span>
                  <span className="absolute bottom-3 right-3 text-white/80 font-mono text-[11px] font-medium flex items-center gap-1">
                    <span>Part #{idx + 1}</span>
                  </span>
                </div>

                <h4 className="font-chunky font-bold text-lg text-[#632713] group-hover:text-[#EC6426] transition-colors mb-2 line-clamp-1">
                  {vid.title}
                </h4>
                <p className="font-sans text-xs text-[#632713]/75 font-medium leading-relaxed line-clamp-2">
                  {vid.description}
                </p>
              </div>

              <div className="pt-4 mt-4 border-t border-[#632713]/10 flex items-center justify-between text-xs font-chunky font-bold text-[#632713]">
                <span className="text-[#EC6426] group-hover:underline">Watch Video</span>
                <ExternalLink className="w-3.5 h-3.5 text-[#632713]/60 group-hover:text-[#EC6426] transition-colors" />
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};
