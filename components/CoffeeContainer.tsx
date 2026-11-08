"use client";

import React from "react";
import { Product, PRODUCTS } from "@/data/products";

interface CoffeeContainerProps {
  product?: Product;
}

export const CoffeeContainer: React.FC<CoffeeContainerProps> = ({ product }) => {
  const currentProduct = product || PRODUCTS[0];

  return (
    <div className="relative w-full h-full flex items-center justify-center pointer-events-none select-none">
      {/* Premium Forest Green Takeaway Cup Matching Physical Brand Identity Mockup */}
      <svg
        viewBox="0 0 240 330"
        className="w-[88%] h-[88%] max-h-[320px] object-contain drop-shadow-[0_20px_35px_rgba(13,77,49,0.35)]"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          {/* Forest Green Cup Body Gradient (#0D4D31 to #083321) */}
          <linearGradient id="forestCupBody" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#083321" />
            <stop offset="35%" stopColor="#0D4D31" />
            <stop offset="70%" stopColor="#0D4D31" />
            <stop offset="100%" stopColor="#062618" />
          </linearGradient>

          {/* Warm Cream Rim / Lid */}
          <linearGradient id="creamLid" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFFBF5" />
            <stop offset="50%" stopColor="#F5EBD7" />
            <stop offset="100%" stopColor="#E4D4B6" />
          </linearGradient>

          {/* Subtle Surface Sheen */}
          <linearGradient id="cupHighlight" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.25" />
            <stop offset="30%" stopColor="#FFFFFF" stopOpacity="0.05" />
            <stop offset="100%" stopColor="#000000" stopOpacity="0.25" />
          </linearGradient>
        </defs>

        {/* 1. Paper / Compostable Cream Sip Lid */}
        {/* Lid Top Oval */}
        <ellipse cx="120" cy="46" rx="66" ry="13" fill="url(#creamLid)" />
        {/* Lid Rim Collar */}
        <path
          d="M54 46 C54 51 84 55 120 55 C156 55 186 51 186 46 L184 41 C184 37 156 34 120 34 C84 34 56 37 56 41 Z"
          fill="url(#creamLid)"
          filter="drop-shadow(0 3px 5px rgba(0,0,0,0.15))"
        />
        <ellipse cx="120" cy="41" rx="62" ry="10" fill="#FFFBF5" />
        {/* Sip Hole Recess */}
        <ellipse cx="120" cy="38" rx="14" ry="4" fill="#E4D4B6" />
        <ellipse cx="120" cy="38" rx="6" ry="2" fill="#0D4D31" />

        {/* 2. Forest Green Cup Body (#0D4D31) */}
        <path
          d="M60 48 L76 280 C77 288 86 295 96 295 L144 295 C154 295 163 288 164 280 L180 48 Z"
          fill="url(#forestCupBody)"
        />

        {/* Cup Surface Highlight Layer */}
        <path
          d="M60 48 L76 280 C77 288 86 295 96 295 L144 295 C154 295 163 288 164 280 L180 48 Z"
          fill="url(#cupHighlight)"
        />

        {/* 3. Original AWI Wordmark (White on Forest Green) from Brand Identity */}
        <image
          href="/brand/awi-logo-white.png"
          x="75"
          y="78"
          width="90"
          height="70"
          preserveAspectRatio="xMidYMid meet"
        />

        {/* Active Product Tag Pill in Saffron #D1944A */}
        <rect x="85" y="152" width="70" height="13" rx="6.5" fill="#D1944A" />
        <text
          x="120"
          y="161.5"
          textAnchor="middle"
          fill="#083321"
          fontSize="6.5"
          fontWeight="bold"
          fontFamily="monospace"
          letterSpacing="0.06em"
        >
          {(currentProduct?.name || "MATHURA BLEND").toUpperCase()}
        </text>

        {/* 4. Secondary Brand Asset: Beanie Mascot Line-art on Cup Bottom */}
        <g transform="translate(85, 178) scale(0.65)" stroke="#F5EBD7" strokeWidth="2.2" fill="none">
          {/* Beanie */}
          <path d="M34 36 C34 22 44 16 54 16 C64 16 72 22 72 36 Z" strokeLinejoin="round" />
          <path d="M30 36 C30 34 36 33 54 33 C72 33 76 34 76 36 C76 38 72 39 54 39 C36 39 30 38 30 36 Z" />
          {/* Face */}
          <path d="M50 46 Q53 43 56 46" strokeLinecap="round" />
          <path d="M52 56 Q56 58 60 55" strokeLinecap="round" />
          {/* Steaming Coffee Cup */}
          <path d="M62 52 L78 52 C78 62 74 66 69 66 C64 66 62 62 62 52 Z" />
          <path d="M68 47 C67 43 71 39 69 35" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M73 48 C72 44 76 40 74 36" strokeWidth="1.6" strokeLinecap="round" />
          {/* Shoulders */}
          <path d="M26 80 C28 68 40 66 48 68 L64 68 C72 66 82 70 86 80" strokeLinecap="round" />
        </g>
      </svg>
    </div>
  );
};
