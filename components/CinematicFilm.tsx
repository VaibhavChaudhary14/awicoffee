"use client";

import React, { useState, useRef, useEffect } from "react";
import { motion, useScroll, useTransform, useSpring, AnimatePresence } from "framer-motion";
import { Coffee, ArrowRight, Sparkles, ShoppingBag, Eye, Check, Flame, Sliders, Droplets, Compass } from "lucide-react";
import { PRODUCTS, Product } from "@/data/products";
import { useCart } from "@/context/CartContext";

export const CinematicFilm: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { addToCart } = useCart();
  const [selectedProduct, setSelectedProduct] = useState<Product>(PRODUCTS[0]);
  const [filterTag, setFilterTag] = useState<string>("All");
  const [addedId, setAddedId] = useState<string | null>(null);

  // Scroll tracking across the pinned film container (approx 550vh of continuous journey)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  // Scene Opacity and Transform Mappings
  // SCENE 1: DISCOVER (0.00 - 0.18)
  const discoverOpacity = useTransform(smoothProgress, [0, 0.12, 0.18], [1, 1, 0]);
  const discoverY = useTransform(smoothProgress, [0, 0.18], [0, -80]);
  const discoverScale = useTransform(smoothProgress, [0, 0.18], [1, 0.9]);

  // SCENE 2: GRIND (0.16 - 0.36)
  const grindOpacity = useTransform(smoothProgress, [0.16, 0.22, 0.32, 0.38], [0, 1, 1, 0]);
  const grindY = useTransform(smoothProgress, [0.16, 0.22, 0.38], [60, 0, -60]);
  const hopperBeansY = useTransform(smoothProgress, [0.18, 0.30], [-100, 20]);
  const burrSeparation = useTransform(smoothProgress, [0.24, 0.32], [0, 35]);
  const groundsStreamHeight = useTransform(smoothProgress, [0.26, 0.36], [0, 240]);
  const groundsStreamOpacity = useTransform(smoothProgress, [0.26, 0.30, 0.35, 0.38], [0, 1, 1, 0]);

  // SCENE 3: ROAST (0.35 - 0.54)
  const roastOpacity = useTransform(smoothProgress, [0.35, 0.40, 0.50, 0.55], [0, 1, 1, 0]);
  const roastY = useTransform(smoothProgress, [0.35, 0.40, 0.55], [60, 0, -60]);
  const drumRotation = useTransform(smoothProgress, [0.36, 0.54], [0, 360]);
  const thermalGlowScale = useTransform(smoothProgress, [0.38, 0.46, 0.54], [0.8, 1.25, 0.9]);

  // SCENE 4: POUR (0.52 - 0.72)
  const pourOpacity = useTransform(smoothProgress, [0.52, 0.58, 0.68, 0.73], [0, 1, 1, 0]);
  const pourY = useTransform(smoothProgress, [0.52, 0.58, 0.73], [60, 0, -60]);
  const kettleSpoutX = useTransform(smoothProgress, [0.53, 0.60], [80, 0]);
  const waterStreamHeight = useTransform(smoothProgress, [0.56, 0.66], [0, 160]);
  const coffeeBloomScale = useTransform(smoothProgress, [0.58, 0.68], [0.85, 1.15]);
  const carafeDripOpacity = useTransform(smoothProgress, [0.60, 0.66], [0, 1]);

  // SCENE 5: SIP (0.70 - 0.88)
  const sipOpacity = useTransform(smoothProgress, [0.70, 0.75, 0.84, 0.89], [0, 1, 1, 0]);
  const sipY = useTransform(smoothProgress, [0.70, 0.75, 0.89], [60, 0, -60]);
  const cupScale = useTransform(smoothProgress, [0.71, 0.77], [0.8, 1]);
  const steamOpacity = useTransform(smoothProgress, [0.74, 0.80, 0.86], [0, 0.85, 0.3]);
  const cremaRipple = useTransform(smoothProgress, [0.73, 0.82], [0.95, 1.05]);

  // SCENE 6: FIND YOUR COFFEE (0.86 - 1.00)
  const findOpacity = useTransform(smoothProgress, [0.86, 0.92, 1], [0, 1, 1]);
  const findY = useTransform(smoothProgress, [0.86, 0.92], [60, 0]);

  // Active scene tracker for bottom progress bar
  const [currentSceneIndex, setCurrentSceneIndex] = useState(0);

  useEffect(() => {
    return smoothProgress.on("change", (latest) => {
      if (latest < 0.18) setCurrentSceneIndex(0);
      else if (latest < 0.36) setCurrentSceneIndex(1);
      else if (latest < 0.54) setCurrentSceneIndex(2);
      else if (latest < 0.72) setCurrentSceneIndex(3);
      else if (latest < 0.88) setCurrentSceneIndex(4);
      else setCurrentSceneIndex(5);
    });
  }, [smoothProgress]);

  const sceneMilestones = [
    { label: "DISCOVER", code: "01" },
    { label: "GRIND", code: "02" },
    { label: "ROAST", code: "03" },
    { label: "POUR", code: "04" },
    { label: "SIP", code: "05" },
    { label: "FIND YOUR CUP", code: "06" },
  ];

  // Filter products for Section 6
  const filteredProducts =
    filterTag === "All"
      ? PRODUCTS
      : PRODUCTS.filter((p) => p.category.includes(filterTag) || p.beanType === filterTag);

  const handleQuickAdd = (p: Product) => {
    addToCart(p);
    setAddedId(p.id);
    setTimeout(() => setAddedId(null), 1500);
  };

  return (
    <div ref={containerRef} className="relative w-full h-[620vh] bg-[#FDE3CF] text-[#632713]">
      {/* Sticky Film Viewport (Pins full-screen while scrolling through the 6 stages) */}
      <div className="sticky top-0 left-0 w-full h-screen overflow-hidden flex flex-col justify-between p-6 md:p-12 z-20">
        {/* Subtle Background Watermark Typography (Inspired by Reference 'PLAY / PURVEYOR') */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden z-0">
          <motion.span
            style={{
              opacity: useTransform(smoothProgress, [0, 0.18, 0.36, 0.54, 0.72, 0.88, 1], [0.08, 0.08, 0.08, 0.08, 0.08, 0.08, 0.05]),
              scale: useTransform(smoothProgress, [0, 1], [1, 1.25]),
            }}
            className="font-chunky text-[22vw] leading-none uppercase font-bold text-[#632713] whitespace-nowrap tracking-tighter"
          >
            {sceneMilestones[currentSceneIndex]?.label || "AWI"}
          </motion.span>
        </div>

        {/* Ambient Top Film HUD (Header Bar inside Film) */}
        <div className="relative z-30 flex items-center justify-between w-full max-w-[1360px] mx-auto border-b border-[#632713]/10 pb-3">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl bg-[#632713] flex items-center justify-center text-[#FDE3CF]">
              <Coffee className="w-4 h-4 text-[#F8A91F]" />
            </div>
            <div className="flex flex-col">
              <span className="font-chunky text-sm font-bold text-[#632713] uppercase tracking-wider">
                AWI COFFEE FILM
              </span>
              <span className="font-mono text-[9px] text-[#EC6426] font-bold tracking-widest uppercase">
                SCENE {sceneMilestones[currentSceneIndex]?.code} / 06 • {sceneMilestones[currentSceneIndex]?.label}
              </span>
            </div>
          </div>

          {/* Stepper Progress Bar */}
          <div className="hidden sm:flex items-center gap-2">
            {sceneMilestones.map((s, idx) => (
              <div
                key={s.code}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  currentSceneIndex === idx
                    ? "w-10 bg-[#EC6426]"
                    : currentSceneIndex > idx
                    ? "w-4 bg-[#632713]"
                    : "w-4 bg-[#632713]/20"
                }`}
              />
            ))}
          </div>

          {/* Direct Jump to Product Discovery CTA */}
          <a
            href="#find-cup"
            className="px-4 py-1.5 rounded-full bg-[#FFF8F2] border-2 border-[#632713] text-[#632713] font-chunky text-xs font-bold hover:bg-[#632713] hover:text-[#F8A91F] transition-all shadow-sm flex items-center gap-1.5"
          >
            <span>Skip to Catalogue</span>
            <ArrowRight className="w-3.5 h-3.5 text-[#EC6426]" />
          </a>
        </div>

        {/* ========================================================================= */}
        {/* SCENE 01: DISCOVER (0% - 18%)                                             */}
        {/* ========================================================================= */}
        <motion.div
          style={{ opacity: discoverOpacity, y: discoverY, scale: discoverScale }}
          className="absolute inset-0 pointer-events-none z-10 flex items-center justify-center p-6 md:p-12"
        >
          <div className="w-full max-w-[1360px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-center pointer-events-auto">
            {/* Left Narrative */}
            <div className="lg:col-span-6 flex flex-col items-start">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#EC6426]/15 border border-[#EC6426]/30 font-mono text-xs font-bold text-[#632713] uppercase tracking-wider mb-4">
                <span>STAGE 01 • DISCOVER INDONESIAN TERROIRS</span>
              </div>
              <h2 className="font-chunky text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-[#632713] leading-[1.02] mb-5">
                A Legacy Brewed <br />
                <span className="text-[#EC6426] underline decoration-[#F8A91F] decoration-wavy decoration-2 underline-offset-8">
                  To Be Discovered.
                </span>
              </h2>
              <p className="font-sans text-base sm:text-lg text-[#632713]/85 leading-relaxed max-w-lg mb-8 font-medium">
                Discover Indonesian coffee through generations of experience, craftsmanship and origin. From grandfather Jio’s coal drum in Binjai 1945 to high-altitude volcanic harvests across the archipelago.
              </p>
              <div className="flex items-center gap-4">
                <a
                  href="#coffee"
                  className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[#632713] text-[#FDE3CF] font-chunky text-sm sm:text-base font-bold shadow-chunky hover:bg-[#EC6426] transition-all cursor-pointer group"
                >
                  <span>Explore AWI Coffee</span>
                  <div className="w-6 h-6 rounded-full bg-[#EC6426] text-white flex items-center justify-center group-hover:translate-x-1 transition-transform">
                    <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                </a>
              </div>
            </div>

            {/* Right Hero Visual with Floating Coffee Beans */}
            <div className="lg:col-span-6 relative flex items-center justify-center min-h-[380px]">
              {/* Concentric Brand Sunburst */}
              <div className="w-72 sm:w-96 h-72 sm:h-96 rounded-full bg-[#EC6426] shadow-2xl flex items-center justify-center relative overflow-hidden">
                <div className="absolute inset-4 rounded-full border-4 border-dashed border-[#F8A91F]/60 animate-spin-slow" />
                <div className="absolute inset-10 rounded-full bg-gradient-to-tr from-[#632713]/40 to-transparent" />
              </div>

              {/* Central Floating Bag/Cup Visual */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute z-20 flex flex-col items-center"
              >
                <div className="w-48 h-64 sm:w-56 sm:h-72 rounded-3xl bg-[#FFF8F2] border-3 border-[#632713] shadow-chunky flex flex-col justify-between p-5 text-center">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[9px] font-bold px-2 py-0.5 rounded-full bg-[#EC6426] text-white uppercase">
                      PEABERRY 1945
                    </span>
                    <span className="font-mono text-xs font-bold text-[#632713]">Rp 154k</span>
                  </div>
                  <div className="w-20 h-20 rounded-full bg-[#632713] mx-auto flex items-center justify-center text-[#FDE3CF] shadow-inner">
                    <Coffee className="w-10 h-10 text-[#F8A91F]" />
                  </div>
                  <div>
                    <h3 className="font-chunky text-xl font-bold text-[#632713]">King Jantan</h3>
                    <p className="font-mono text-[10px] text-[#EC6426] font-bold">Sumatra Peaberry Grade 1</p>
                  </div>
                </div>
              </motion.div>

              {/* Drifting Coffee Beans in 3D Space */}
              {[
                { top: "10%", left: "12%", size: 36, delay: 0 },
                { top: "75%", left: "8%", size: 44, delay: 1 },
                { top: "15%", right: "12%", size: 40, delay: 1.5 },
                { top: "70%", right: "10%", size: 32, delay: 0.5 },
              ].map((b, i) => (
                <motion.div
                  key={i}
                  animate={{ y: [0, -15, 0], rotate: [0, 15, 0] }}
                  transition={{ duration: 5 + i, repeat: Infinity, ease: "easeInOut", delay: b.delay }}
                  style={{ top: b.top, left: (b as any).left, right: (b as any).right, width: b.size, height: b.size }}
                  className="absolute z-30 pointer-events-none drop-shadow-lg"
                >
                  <svg viewBox="0 0 40 40" className="w-full h-full fill-[#632713]">
                    <ellipse cx="20" cy="20" rx="18" ry="12" transform="rotate(-30 20 20)" fill="#632713" />
                    <path d="M 12 8 Q 20 20 28 32" stroke="#F8A91F" strokeWidth="2.5" fill="none" />
                  </svg>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* ========================================================================= */}
        {/* SCENE 02: GRIND (18% - 36%)                                               */}
        {/* ========================================================================= */}
        <motion.div
          style={{ opacity: grindOpacity, y: grindY }}
          className="absolute inset-0 pointer-events-none z-10 flex items-center justify-center p-6 md:p-12"
        >
          <div className="w-full max-w-[1360px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-center pointer-events-auto">
            {/* Left Narrative */}
            <div className="lg:col-span-5 flex flex-col items-start">
              <span className="font-mono text-xs font-bold text-[#EC6426] uppercase tracking-wider mb-2">
                STAGE 02 • MECHANICAL PRECISION
              </span>
              <h2 className="font-chunky text-4xl sm:text-6xl font-bold tracking-tight text-[#632713] leading-[1.05] mb-4">
                Every Great Cup <br />
                <span className="text-[#EC6426]">Begins Here.</span>
              </h2>
              <p className="font-sans text-base text-[#632713]/85 leading-relaxed font-medium mb-6">
                Before water touches the bean, the cellular geometry must be unlocked. Calibrated burrs shear rather than crush, preventing bitter fines and ensuring pristine extraction clarity.
              </p>
              <div className="space-y-2 font-mono text-xs text-[#632713] bg-[#FFF8F2] p-4 rounded-2xl border-2 border-[#632713] shadow-chunky-sm w-full max-w-sm">
                <div className="flex justify-between border-b border-[#632713]/10 pb-1">
                  <span className="text-[#632713]/60">Burr Geometry:</span>
                  <span className="font-bold">64mm Hardened Steel</span>
                </div>
                <div className="flex justify-between border-b border-[#632713]/10 pb-1">
                  <span className="text-[#632713]/60">Micron Calibration:</span>
                  <span className="font-bold">250μm (Espresso) to 750μm</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#632713]/60">Destoning Standard:</span>
                  <span className="font-bold text-[#EC6426]">100% Pneumatic Cleaned</span>
                </div>
              </div>
            </div>

            {/* Right: The Iconic Coffee Grinder Visualization (Matches Reference Frame 060-090) */}
            <div className="lg:col-span-7 relative flex flex-col items-center justify-center min-h-[460px]">
              {/* Falling Whole Beans entering hopper */}
              <motion.div
                style={{ y: hopperBeansY }}
                className="absolute -top-12 z-20 flex gap-4 pointer-events-none"
              >
                {[1, 2, 3, 4, 5].map((idx) => (
                  <motion.div
                    key={idx}
                    animate={{ rotate: [0, 360] }}
                    transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                    className="w-8 h-8 drop-shadow-md"
                  >
                    <svg viewBox="0 0 32 32" className="w-full h-full fill-[#45190B]">
                      <ellipse cx="16" cy="16" rx="14" ry="10" transform="rotate(-25 16 16)" fill="#632713" />
                      <path d="M 8 6 Q 16 16 24 26" stroke="#F8A91F" strokeWidth="2" fill="none" />
                    </svg>
                  </motion.div>
                ))}
              </motion.div>

              {/* The Grinder Machine Body */}
              <div className="relative w-64 sm:w-72 bg-[#FFF8F2] border-3 border-[#632713] rounded-3xl p-6 shadow-chunky z-10 flex flex-col items-center">
                {/* Transparent Bean Hopper with visible beans */}
                <div className="relative w-44 h-36 rounded-2xl border-2 border-[#632713] bg-[#FDE3CF]/40 overflow-hidden flex items-end justify-center p-2 mb-4 shadow-inner">
                  <div className="absolute top-2 left-2 px-2 py-0.5 rounded-full bg-[#EC6426] text-white font-mono text-[9px] font-bold">
                    HOPPER: 100% PEABERRY
                  </div>
                  {/* Bean pile texture */}
                  <div className="w-full h-24 bg-gradient-to-t from-[#632713] to-[#8C5848] rounded-b-xl flex flex-wrap gap-1 p-2 items-center justify-center overflow-hidden">
                    <span className="font-mono text-[9px] text-[#FDE3CF] font-bold">GILING BASAH</span>
                  </div>
                </div>

                {/* Adjustment Collar & Grind Dial */}
                <div className="w-full py-2 px-4 rounded-xl bg-[#632713] text-[#FDE3CF] flex items-center justify-between mb-4 border border-[#F8A91F]/30">
                  <Sliders className="w-4 h-4 text-[#F8A91F]" />
                  <span className="font-mono text-xs font-bold tracking-widest text-[#F8A91F]">DIAL: 2.4 ESPRESSO</span>
                  <span className="w-2.5 h-2.5 rounded-full bg-[#25D366] animate-pulse" />
                </div>

                {/* Burr Chamber with Separating Casing (Animated via scroll) */}
                <div className="relative w-full h-20 flex items-center justify-center">
                  <motion.div
                    style={{ x: useTransform(burrSeparation, (v) => -v) }}
                    className="w-16 h-16 rounded-xl bg-[#632713] border-2 border-[#632713] flex items-center justify-center text-[#F8A91F] font-mono text-xs font-bold shadow-md"
                  >
                    BURR L
                  </motion.div>
                  <div className="w-10 h-10 rounded-full bg-[#EC6426] border-2 border-[#632713] flex items-center justify-center text-white z-10 shadow-lg">
                    ⚙
                  </div>
                  <motion.div
                    style={{ x: burrSeparation }}
                    className="w-16 h-16 rounded-xl bg-[#632713] border-2 border-[#632713] flex items-center justify-center text-[#F8A91F] font-mono text-xs font-bold shadow-md"
                  >
                    BURR R
                  </motion.div>
                </div>
              </div>

              {/* Ground Coffee Cascading Shower (Matches Reference Frame 090-120) */}
              <motion.div
                style={{ height: groundsStreamHeight, opacity: groundsStreamOpacity }}
                className="w-32 bg-gradient-to-b from-[#632713] via-[#8C5848] to-[#45190B] rounded-b-3xl shadow-lg flex flex-col items-center justify-center overflow-hidden border-x-2 border-b-2 border-[#632713] z-20"
              >
                <div className="w-full h-full bg-[radial-gradient(#F8A91F_1px,transparent_1px)] [background-size:8px_8px] opacity-70" />
                <span className="font-mono text-[9px] font-bold text-[#FDE3CF] tracking-widest uppercase">
                  UNIFORM MICRONS
                </span>
              </motion.div>
            </div>
          </div>
        </motion.div>

        {/* ========================================================================= */}
        {/* SCENE 03: ROAST (35% - 54%)                                               */}
        {/* ========================================================================= */}
        <motion.div
          style={{ opacity: roastOpacity, y: roastY }}
          className="absolute inset-0 pointer-events-none z-10 flex items-center justify-center p-6 md:p-12"
        >
          <div className="w-full max-w-[1360px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-center pointer-events-auto">
            {/* Left Narrative */}
            <div className="lg:col-span-5 flex flex-col items-start">
              <span className="font-mono text-xs font-bold text-[#EC6426] uppercase tracking-wider mb-2">
                STAGE 03 • PROBAT DRUM ROASTING
              </span>
              <h2 className="font-chunky text-4xl sm:text-6xl font-bold tracking-tight text-[#632713] leading-[1.05] mb-4">
                Crafted Through <br />
                <span className="text-[#EC6426]">Generations.</span>
              </h2>
              <p className="font-sans text-base text-[#632713]/85 leading-relaxed font-medium mb-6">
                From our roots in Binjai to a coffee business built across generations. Precision German drum engineering provides exact Rate-of-Rise heat curves to unlock dense caramel sweetness without scorched astringency.
              </p>
              <div className="p-4 rounded-2xl bg-[#FFF8F2] border-2 border-[#632713] shadow-chunky-sm w-full max-w-sm space-y-2">
                <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#632713]">
                  <Flame className="w-4 h-4 text-[#EC6426]" />
                  <span>German PROBAT Industrial Drum</span>
                </div>
                <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#632713]">
                  <Sparkles className="w-4 h-4 text-[#F8A91F]" />
                  <span>Dual Pneumatic Gravity Destoning</span>
                </div>
              </div>
            </div>

            {/* Right: Tumbling Drum & Thermal Bean Vortex */}
            <div className="lg:col-span-7 relative flex items-center justify-center min-h-[440px]">
              {/* Thermal Glow Halo */}
              <motion.div
                style={{ scale: thermalGlowScale }}
                className="absolute w-80 h-80 rounded-full bg-gradient-to-tr from-[#EC6426] via-[#F8A91F] to-transparent opacity-30 blur-3xl"
              />

              {/* Roasting Drum Cylinder with Rotating Slats */}
              <div className="relative w-72 sm:w-88 h-72 sm:h-88 rounded-full bg-[#45190B] border-4 border-[#632713] shadow-2xl flex items-center justify-center overflow-hidden">
                <motion.div
                  style={{ rotate: drumRotation }}
                  className="absolute inset-4 rounded-full border-4 border-dashed border-[#F8A91F]/40"
                />
                <div className="absolute inset-10 rounded-full border-2 border-[#EC6426]/50" />

                {/* Center Viewing Glass with Glowing Roasted Beans */}
                <div className="relative w-36 h-36 rounded-full bg-[#632713] border-3 border-[#F8A91F] flex flex-col items-center justify-center p-3 text-center shadow-inner">
                  <Flame className="w-8 h-8 text-[#EC6426] animate-pulse" />
                  <span className="font-mono text-xs font-bold text-[#F8A91F] mt-1">208°C CRACK</span>
                  <span className="font-mono text-[9px] text-[#FDE3CF]">FIRST CRACK DROP</span>
                </div>
              </div>

              {/* Tumbling Roasted Beans orbiting the roaster */}
              {[0, 60, 120, 180, 240, 300].map((deg, i) => (
                <motion.div
                  key={i}
                  animate={{ rotate: 360 }}
                  transition={{ duration: 12 + i * 2, repeat: Infinity, ease: "linear" }}
                  style={{ width: "100%", height: "100%", position: "absolute" }}
                >
                  <div
                    style={{ transform: `rotate(${deg}deg) translate(170px) rotate(-${deg}deg)` }}
                    className="w-10 h-7 rounded-full bg-[#45190B] border border-[#F8A91F]/40 shadow-md flex items-center justify-center"
                  >
                    <div className="w-0.5 h-4 bg-[#F8A91F]/70 rounded-full" />
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* ========================================================================= */}
        {/* SCENE 04: POUR (52% - 72%)                                                */}
        {/* ========================================================================= */}
        <motion.div
          style={{ opacity: pourOpacity, y: pourY }}
          className="absolute inset-0 pointer-events-none z-10 flex items-center justify-center p-6 md:p-12"
        >
          <div className="w-full max-w-[1360px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-center pointer-events-auto">
            {/* Left Narrative */}
            <div className="lg:col-span-5 flex flex-col items-start">
              <span className="font-mono text-xs font-bold text-[#EC6426] uppercase tracking-wider mb-2">
                STAGE 04 • MANUAL EXTRACTION
              </span>
              <h2 className="font-chunky text-4xl sm:text-6xl font-bold tracking-tight text-[#632713] leading-[1.05] mb-4">
                Let the Origin <br />
                <span className="text-[#EC6426]">Speak.</span>
              </h2>
              <p className="font-sans text-base text-[#632713]/85 leading-relaxed font-medium mb-6">
                Every origin has a character. Every cup tells a story. Hot mineral water meets fresh roasted grounds, blooming with carbon dioxide release and slowly dripping into the glass carafe below.
              </p>
              <div className="p-4 rounded-2xl bg-[#FFF8F2] border-2 border-[#632713] shadow-chunky-sm w-full max-w-sm space-y-1 font-mono text-xs text-[#632713]">
                <div className="flex justify-between">
                  <span className="text-[#632713]/60">Water Temp:</span>
                  <span className="font-bold">92°C Highland Spring</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#632713]/60">Brew Ratio:</span>
                  <span className="font-bold">1:15 (18g to 270g)</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#632713]/60">Extraction Time:</span>
                  <span className="font-bold text-[#EC6426]">2m 45s Total Drip</span>
                </div>
              </div>
            </div>

            {/* Right: V60 Dripper, Kettle Spout & Carafe Drip (Matches Reference Frame 160-190) */}
            <div className="lg:col-span-7 relative flex flex-col items-center justify-center min-h-[460px]">
              {/* Gooseneck Kettle Spout entering from upper right */}
              <motion.div
                style={{ x: kettleSpoutX }}
                className="absolute top-4 right-12 z-30 pointer-events-none drop-shadow-xl"
              >
                <svg width="120" height="80" viewBox="0 0 120 80" fill="none">
                  <path d="M 120 10 Q 70 10 50 35 L 45 60" stroke="#632713" strokeWidth="8" strokeLinecap="round" />
                  <path d="M 120 10 Q 70 10 50 35 L 45 60" stroke="#F8A91F" strokeWidth="3" strokeLinecap="round" />
                </svg>
              </motion.div>

              {/* Clear Water Stream Pouring down */}
              <motion.div
                style={{ height: waterStreamHeight }}
                className="w-1.5 bg-gradient-to-b from-white/90 via-[#F8A91F]/80 to-[#632713] rounded-full shadow-md z-20 mb-2"
              />

              {/* Ceramic V60 Dripper with Blooming Coffee Bed */}
              <div className="relative w-56 h-36 bg-[#FFF8F2] border-3 border-[#632713] rounded-t-3xl shadow-chunky flex flex-col items-center justify-center p-4 z-10">
                <span className="font-mono text-[9px] font-bold text-[#632713]/70 uppercase tracking-wider mb-1">
                  CERAMIC V60 DRIPPER
                </span>
                {/* Blooming Coffee Bed */}
                <motion.div
                  style={{ scale: coffeeBloomScale }}
                  className="w-36 h-16 rounded-full bg-[#45190B] border-2 border-[#EC6426] flex items-center justify-center shadow-inner"
                >
                  <span className="font-mono text-[10px] text-[#F8A91F] font-bold">BLOOMING CO2</span>
                </motion.div>
              </div>

              {/* Drip Stream from dripper to carafe */}
              <motion.div
                style={{ opacity: carafeDripOpacity }}
                className="w-2 h-16 bg-gradient-to-b from-[#45190B] to-[#632713] rounded-full z-10"
              />

              {/* Glass Coffee Carafe */}
              <div className="w-64 h-36 rounded-b-3xl border-3 border-[#632713] bg-[#FDE3CF]/60 backdrop-blur-sm p-4 flex flex-col justify-end items-center shadow-chunky z-10">
                <div className="w-full h-20 rounded-b-2xl bg-gradient-to-t from-[#632713] to-[#8C5848] flex items-center justify-center">
                  <span className="font-mono text-xs font-bold text-[#FDE3CF]">FRESHLY EXTRACTED BREW</span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* ========================================================================= */}
        {/* SCENE 05: SIP (70% - 88%)                                                 */}
        {/* ========================================================================= */}
        <motion.div
          style={{ opacity: sipOpacity, y: sipY }}
          className="absolute inset-0 pointer-events-none z-10 flex items-center justify-center p-6 md:p-12"
        >
          <div className="w-full max-w-[1360px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-center pointer-events-auto">
            {/* Left Narrative */}
            <div className="lg:col-span-5 flex flex-col items-start">
              <span className="font-mono text-xs font-bold text-[#EC6426] uppercase tracking-wider mb-2">
                STAGE 05 • SENSORY SIP
              </span>
              <h2 className="font-chunky text-4xl sm:text-6xl font-bold tracking-tight text-[#632713] leading-[1.05] mb-4">
                A World of Flavour. <br />
                <span className="text-[#EC6426]">One Cup at a Time.</span>
              </h2>
              <p className="font-sans text-base text-[#632713]/85 leading-relaxed font-medium mb-6">
                The golden crema surface meets the palate with silky viscosity. Subtle cedar aromatics, molasses sweetness, and wild honey balance in unhurried harmony.
              </p>
              <div className="flex flex-wrap gap-2">
                {["Velvety Body", "Dark Cocoa", "Cedar Sweetness", "Halal Certified"].map((tag) => (
                  <span key={tag} className="px-3 py-1 rounded-full bg-[#FFF8F2] border-2 border-[#632713] font-mono text-xs font-bold text-[#632713]">
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Right: Giant Handcrafted Ceramic Coffee Cup with Crema and Steam (Matches Reference Frame 240) */}
            <div className="lg:col-span-7 relative flex flex-col items-center justify-center min-h-[460px]">
              {/* Rising Steam Wisps */}
              <motion.div
                style={{ opacity: steamOpacity }}
                animate={{ y: [0, -30, 0], opacity: [0.3, 0.8, 0.3] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                className="w-24 h-16 flex justify-around pointer-events-none mb-1"
              >
                <div className="w-2 h-14 bg-gradient-to-t from-white/70 to-transparent rounded-full blur-[2px]" />
                <div className="w-2 h-16 bg-gradient-to-t from-white/70 to-transparent rounded-full blur-[2px]" />
                <div className="w-2 h-12 bg-gradient-to-t from-white/70 to-transparent rounded-full blur-[2px]" />
              </motion.div>

              {/* Large Ceramic Coffee Cup Body */}
              <motion.div
                style={{ scale: cupScale }}
                className="relative w-72 sm:w-88 h-64 sm:h-76 bg-[#FFF8F2] border-4 border-[#632713] rounded-b-[4.5rem] shadow-chunky flex flex-col justify-between p-6 items-center overflow-hidden"
              >
                {/* Cup Rim & Liquid Surface with Crema Ripple */}
                <motion.div
                  style={{ scale: cremaRipple }}
                  className="w-full h-24 rounded-full bg-gradient-to-r from-[#632713] via-[#8C5848] to-[#45190B] border-3 border-[#F8A91F] flex items-center justify-center shadow-inner"
                >
                  <div className="w-3/4 h-12 rounded-full border border-dashed border-[#F8A91F]/60 flex items-center justify-center">
                    <span className="font-mono text-[10px] text-[#F8A91F] font-bold">GOLDEN TIGER CREMA</span>
                  </div>
                </motion.div>

                {/* Cup Center AWI Crest Badge */}
                <div className="flex flex-col items-center">
                  <div className="w-10 h-10 rounded-xl bg-[#632713] flex items-center justify-center text-[#F8A91F] mb-1">
                    <Coffee className="w-5 h-5" />
                  </div>
                  <span className="font-chunky text-base font-bold text-[#632713] uppercase tracking-wider">
                    AWI COFFEE
                  </span>
                  <span className="font-mono text-[9px] text-[#EC6426] font-bold tracking-widest">
                    BINJAI • EST. 1945
                  </span>
                </div>

                <div className="w-full flex justify-between text-[10px] font-mono font-bold text-[#632713]/60 pt-2 border-t border-[#632713]/10">
                  <span>SERVED HOT 65°C</span>
                  <span>100% ARABICA COOP</span>
                </div>
              </motion.div>
            </div>
          </div>
        </motion.div>

        {/* ========================================================================= */}
        {/* SCENE 06: FIND YOUR COFFEE (86% - 100%)                                   */}
        {/* ========================================================================= */}
        <motion.div
          id="find-cup"
          style={{ opacity: findOpacity, y: findY }}
          className="absolute inset-0 pointer-events-none z-10 flex items-center justify-center p-6 md:p-12 overflow-y-auto"
        >
          <div className="w-full max-w-[1360px] mx-auto pointer-events-auto flex flex-col items-center my-auto">
            {/* Header */}
            <div className="text-center max-w-2xl mb-6">
              <span className="font-mono text-xs font-bold text-[#EC6426] uppercase tracking-wider block mb-1">
                STAGE 06 • INTERACTIVE PRODUCT DISCOVERY
              </span>
              <h2 className="font-chunky text-3xl sm:text-5xl font-bold tracking-tight text-[#632713]">
                Find Your <span className="text-[#EC6426]">Perfect Cup.</span>
              </h2>
              <p className="font-sans text-xs sm:text-sm text-[#632713]/80 mt-1 font-medium">
                Select any coffee lot arranged around our heritage cup to inspect roast notes, process, and order directly.
              </p>
            </div>

            {/* Category Filter Pills */}
            <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-3 mb-8">
              {["All", "Single Origin", "Signature", "Arabica", "Blend"].map((tag) => (
                <button
                  key={tag}
                  onClick={() => setFilterTag(tag)}
                  className={`px-4 py-1.5 rounded-full font-chunky text-xs font-bold transition-all cursor-pointer shrink-0 ${
                    filterTag === tag
                      ? "bg-[#632713] text-[#F8A91F] shadow-chunky-sm"
                      : "bg-[#FFF8F2] text-[#632713] border-2 border-[#632713]/20 hover:border-[#632713]"
                  }`}
                >
                  {tag}
                </button>
              ))}
            </div>

            {/* Central Cup & Orbital Product Cards Layout (Matches Reference Frame 285) */}
            <div className="relative w-full max-w-5xl flex flex-col lg:flex-row items-center justify-between gap-6">
              {/* Left Orbiting Cards */}
              <div className="flex-1 w-full space-y-3">
                {filteredProducts.slice(0, 2).map((p) => {
                  const isSelected = selectedProduct.id === p.id;
                  return (
                    <div
                      key={p.id}
                      onClick={() => setSelectedProduct(p)}
                      className={`p-4 rounded-2xl border-2 transition-all cursor-pointer flex items-center justify-between gap-3 ${
                        isSelected
                          ? "bg-[#632713] text-[#FDE3CF] border-[#632713] shadow-chunky-sm scale-102"
                          : "bg-[#FFF8F2] text-[#632713] border-[#632713]/20 hover:border-[#632713]"
                      }`}
                    >
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <span className={`font-mono text-[9px] font-bold px-2 py-0.5 rounded-full uppercase ${isSelected ? "bg-[#EC6426] text-white" : "bg-[#632713]/10 text-[#632713]"}`}>
                            {p.roastLevel}
                          </span>
                          <span className="font-mono text-[10px] font-bold opacity-80">{p.origin}</span>
                        </div>
                        <h4 className="font-chunky text-lg font-bold">{p.name}</h4>
                        <p className={`font-sans text-xs line-clamp-1 ${isSelected ? "text-[#FDE3CF]/80" : "text-[#632713]/70"}`}>
                          {p.notes.join(" • ")}
                        </p>
                      </div>
                      <span className="font-chunky text-base font-bold shrink-0">{p.formattedPrice}</span>
                    </div>
                  );
                })}
              </div>

              {/* Center Anchor: The Iconic Ceramic Cup */}
              <div className="w-56 h-56 rounded-full bg-[#FFF8F2] border-4 border-[#632713] shadow-chunky flex flex-col items-center justify-center p-4 text-center shrink-0 relative overflow-hidden">
                <div className="w-24 h-24 rounded-full bg-gradient-to-tr from-[#632713] to-[#8C5848] border-2 border-[#F8A91F] flex items-center justify-center text-white mb-2 shadow-inner">
                  <Coffee className="w-10 h-10 text-[#F8A91F]" />
                </div>
                <h4 className="font-chunky text-base font-bold text-[#632713] leading-tight">
                  {selectedProduct.name}
                </h4>
                <span className="font-mono text-[10px] text-[#EC6426] font-bold">
                  {selectedProduct.formattedPrice}
                </span>

                <button
                  onClick={() => handleQuickAdd(selectedProduct)}
                  className="mt-2 px-4 py-1 rounded-full bg-[#632713] hover:bg-[#EC6426] text-[#FDE3CF] font-chunky text-[11px] font-bold transition-colors cursor-pointer"
                >
                  {addedId === selectedProduct.id ? "Added!" : "Add to Order +"}
                </button>
              </div>

              {/* Right Orbiting Cards */}
              <div className="flex-1 w-full space-y-3">
                {filteredProducts.slice(2, 4).map((p) => {
                  const isSelected = selectedProduct.id === p.id;
                  return (
                    <div
                      key={p.id}
                      onClick={() => setSelectedProduct(p)}
                      className={`p-4 rounded-2xl border-2 transition-all cursor-pointer flex items-center justify-between gap-3 ${
                        isSelected
                          ? "bg-[#632713] text-[#FDE3CF] border-[#632713] shadow-chunky-sm scale-102"
                          : "bg-[#FFF8F2] text-[#632713] border-[#632713]/20 hover:border-[#632713]"
                      }`}
                    >
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <span className={`font-mono text-[9px] font-bold px-2 py-0.5 rounded-full uppercase ${isSelected ? "bg-[#EC6426] text-white" : "bg-[#632713]/10 text-[#632713]"}`}>
                            {p.roastLevel}
                          </span>
                          <span className="font-mono text-[10px] font-bold opacity-80">{p.origin}</span>
                        </div>
                        <h4 className="font-chunky text-lg font-bold">{p.name}</h4>
                        <p className={`font-sans text-xs line-clamp-1 ${isSelected ? "text-[#FDE3CF]/80" : "text-[#632713]/70"}`}>
                          {p.notes.join(" • ")}
                        </p>
                      </div>
                      <span className="font-chunky text-base font-bold shrink-0">{p.formattedPrice}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Bottom Interactive HUD: Scroll Cue & Progress Indicator */}
        <div className="relative z-30 flex items-center justify-between w-full max-w-[1360px] mx-auto pt-3 border-t border-[#632713]/10 text-xs font-mono font-bold text-[#632713]/70">
          <div className="flex items-center gap-2">
            <span className="text-[#EC6426]">↓</span>
            <span>SCROLL TO ADVANCE CONTINUOUS BRAND FILM</span>
          </div>
          <span>AWI COFFEE • 1945 HERITAGE EXPERIENCE</span>
        </div>
      </div>
    </div>
  );
};
