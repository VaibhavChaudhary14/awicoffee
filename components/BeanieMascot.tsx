"use client";

import React from "react";

interface BeanieMascotProps {
  className?: string;
  size?: number; // width in px
  color?: string; // stroke color, default "#0D4D31"
  variant?: "reading" | "sipping" | "portrait";
}

export const BeanieMascot: React.FC<BeanieMascotProps> = ({
  className = "",
  size = 120,
  color = "#0D4D31",
  variant = "reading",
}) => {
  if (variant === "sipping" || variant === "portrait") {
    // Bust portrait of the character holding a steaming coffee cup
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`select-none ${className}`}
      >
        {/* Steam rising */}
        <path d="M72 40 C70 32 76 26 73 20" stroke={color} strokeWidth="2" strokeLinecap="round" />
        <path d="M78 42 C76 34 82 28 80 22" stroke={color} strokeWidth="2" strokeLinecap="round" />

        {/* Knit Beanie */}
        <path
          d="M32 38 C32 20 44 14 55 14 C66 14 74 20 74 38 Z"
          fill="none"
          stroke={color}
          strokeWidth="2.8"
          strokeLinejoin="round"
        />
        {/* Beanie texture lines */}
        <path d="M42 16 L42 38" stroke={color} strokeWidth="1.5" />
        <path d="M54 14 L54 38" stroke={color} strokeWidth="1.5" />
        <path d="M64 16 L64 38" stroke={color} strokeWidth="1.5" />
        {/* Beanie folded cuff */}
        <path
          d="M28 38 C28 36 34 35 54 35 C74 35 78 36 78 38 C78 41 74 42 54 42 C34 42 28 41 28 38 Z"
          fill="#FFFBF5"
          stroke={color}
          strokeWidth="2.5"
        />

        {/* Face & Hair */}
        {/* Hair bangs */}
        <path d="M33 42 C38 46 44 45 48 43" stroke={color} strokeWidth="2.2" strokeLinecap="round" />
        {/* Cheerful eye */}
        <path d="M50 48 Q54 45 57 48" stroke={color} strokeWidth="2.2" strokeLinecap="round" />
        {/* Nose */}
        <path d="M60 51 C59 53 57 54 55 54" stroke={color} strokeWidth="2" strokeLinecap="round" />
        {/* Smile */}
        <path d="M53 59 Q57 61 62 58" stroke={color} strokeWidth="2.2" strokeLinecap="round" />
        {/* Jawline & ear */}
        <path d="M33 45 C31 46 31 52 34 53 C34 62 42 70 55 70 C65 70 70 63 70 54" stroke={color} strokeWidth="2.5" fill="none" />

        {/* Hands holding Cup */}
        {/* Steaming Coffee Cup */}
        <path d="M64 56 L84 56 C84 68 78 74 72 74 C66 74 64 68 64 56 Z" fill="#FFFBF5" stroke={color} strokeWidth="2.4" />
        <ellipse cx="74" cy="56" rx="10" ry="2.5" fill="#FFFBF5" stroke={color} strokeWidth="2" />
        <path d="M84 60 C88 62 88 68 83 70" stroke={color} strokeWidth="2" strokeLinecap="round" />
        {/* Fingers wrapping cup */}
        <path d="M60 62 C62 60 66 61 66 66 L66 70" stroke={color} strokeWidth="2.4" strokeLinecap="round" />

        {/* Sweater shoulders */}
        <path d="M22 88 C25 76 38 74 48 76 L68 76 C78 74 88 78 92 88" stroke={color} strokeWidth="2.8" strokeLinecap="round" fill="none" />
      </svg>
    );
  }

  // Full illustration: Character sitting on chair reading book next to bistro table with steaming cup
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 140 140"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`select-none ${className}`}
    >
      {/* Bistro Table on the Right */}
      {/* Table Top */}
      <ellipse cx="112" cy="72" rx="18" ry="4" stroke={color} strokeWidth="2.6" fill="#FFFBF5" />
      {/* Table Stem */}
      <line x1="112" y1="76" x2="112" y2="124" stroke={color} strokeWidth="2.8" />
      {/* Table Base */}
      <path d="M98 124 C104 121 120 121 126 124" stroke={color} strokeWidth="3" strokeLinecap="round" />

      {/* Steaming Coffee Cup & Saucer on Table */}
      <ellipse cx="112" cy="69" rx="8" ry="2" stroke={color} strokeWidth="1.8" fill="#FFFBF5" />
      <path d="M106 63 L118 63 C118 67 116 69 112 69 C108 69 106 67 106 63 Z" stroke={color} strokeWidth="2" fill="#FFFBF5" />
      <path d="M118 64 C120 65 120 67 118 68" stroke={color} strokeWidth="1.5" />
      {/* Steam curves */}
      <path d="M110 58 C109 53 113 49 111 44" stroke={color} strokeWidth="1.8" strokeLinecap="round" />
      <path d="M115 59 C114 54 118 50 116 45" stroke={color} strokeWidth="1.8" strokeLinecap="round" />

      {/* Chair Backrest & Legs */}
      <path d="M26 62 L32 94 L30 126" stroke={color} strokeWidth="2.8" strokeLinecap="round" />
      <path d="M18 72 C22 68 34 68 36 72" stroke={color} strokeWidth="2.5" strokeLinecap="round" />
      <path d="M20 84 C24 80 34 80 38 84" stroke={color} strokeWidth="2.5" strokeLinecap="round" />
      <line x1="56" y1="96" x2="52" y2="126" stroke={color} strokeWidth="2.8" strokeLinecap="round" />

      {/* Mascot Sitting Down Reading Book */}
      {/* Beanie with knit texture */}
      <path
        d="M48 24 C48 12 56 8 64 8 C72 8 78 12 78 24 Z"
        stroke={color}
        strokeWidth="2.6"
        fill="#FFFBF5"
      />
      <line x1="56" y1="9" x2="56" y2="24" stroke={color} strokeWidth="1.4" />
      <line x1="64" y1="8" x2="64" y2="24" stroke={color} strokeWidth="1.4" />
      <line x1="71" y1="9" x2="71" y2="24" stroke={color} strokeWidth="1.4" />
      {/* Beanie Cuff */}
      <rect x="44" y="23" width="36" height="6" rx="3" stroke={color} strokeWidth="2.2" fill="#FFFBF5" />

      {/* Head profile looking down at book */}
      <path d="M49 29 C45 32 45 38 49 39" stroke={color} strokeWidth="1.8" />
      <path d="M50 30 C56 34 68 33 70 30" stroke={color} strokeWidth="2" strokeLinecap="round" />
      {/* Eye looking down */}
      <path d="M64 36 L68 38" stroke={color} strokeWidth="2.2" strokeLinecap="round" />
      {/* Nose */}
      <path d="M72 38 C74 40 73 42 71 42" stroke={color} strokeWidth="1.8" />
      {/* Gentle Smile */}
      <path d="M68 45 Q70 47 73 45" stroke={color} strokeWidth="1.8" strokeLinecap="round" />
      {/* Chin & Neck */}
      <path d="M70 48 C66 52 56 52 54 45" stroke={color} strokeWidth="2.2" />

      {/* Sweater Torso */}
      <path
        d="M48 54 C48 54 58 52 68 53 C76 54 80 62 76 78 C68 82 54 82 46 80 L48 54 Z"
        stroke={color}
        strokeWidth="2.8"
        strokeLinejoin="round"
        fill="#FFFBF5"
      />

      {/* Arms holding the open Book */}
      <path d="M50 58 C52 70 60 76 68 76" stroke={color} strokeWidth="2.6" strokeLinecap="round" fill="none" />
      <path d="M68 76 C72 74 76 74 80 75" stroke={color} strokeWidth="2.6" strokeLinecap="round" />

      {/* Open Book on Lap */}
      <path
        d="M66 74 L78 68 C80 67 84 67 86 70 L92 80 L80 84 C76 83 72 82 66 74 Z"
        stroke={color}
        strokeWidth="2.2"
        fill="#FFFBF5"
      />
      <line x1="80" y1="69" x2="84" y2="83" stroke={color} strokeWidth="1.8" />

      {/* Legs Sitting & Crossed Shoes */}
      {/* Trousers with roll cuffs */}
      <path
        d="M46 80 C46 86 52 92 68 92 L88 92 C94 92 98 96 96 108 L86 108 L84 96 L62 96 C50 96 44 90 44 82"
        stroke={color}
        strokeWidth="2.8"
        strokeLinejoin="round"
        fill="#FFFBF5"
      />
      {/* Trouser cuffs */}
      <rect x="85" y="108" width="12" height="4" rx="1.5" stroke={color} strokeWidth="2" fill="#FFFBF5" />
      <rect x="74" y="106" width="12" height="4" rx="1.5" stroke={color} strokeWidth="2" fill="#FFFBF5" />
      {/* Shoes / Clogs */}
      <path
        d="M87 112 C91 112 102 112 105 117 C106 121 98 122 88 122 L86 114 Z"
        stroke={color}
        strokeWidth="2.4"
        fill={color}
      />
      <path
        d="M74 110 C78 110 86 110 89 115 C90 119 82 120 74 120 L72 112 Z"
        stroke={color}
        strokeWidth="2.4"
        fill={color}
      />
    </svg>
  );
};
