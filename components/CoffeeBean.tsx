"use client";

import React from "react";

interface CoffeeBeanProps {
  className?: string;
  size?: number;
  rotation?: number;
}

export const CoffeeBean: React.FC<CoffeeBeanProps> = ({
  className = "",
  size = 32,
  rotation = 0,
}) => {
  return (
    <svg
      width={size}
      height={size * 1.3}
      viewBox="0 0 40 52"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`drop-shadow-[0_4px_6px_rgba(99,39,19,0.35)] ${className}`}
      style={{ transform: `rotate(${rotation}deg)` }}
    >
      <defs>
        <radialGradient
          id={`beanGrad-${rotation}`}
          cx="35%"
          cy="30%"
          r="70%"
          fx="30%"
          fy="25%"
        >
          <stop offset="0%" stopColor="#7A341E" />
          <stop offset="60%" stopColor="#632713" />
          <stop offset="100%" stopColor="#3A1408" />
        </radialGradient>
        <linearGradient id={`creviceGrad-${rotation}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#250B04" />
          <stop offset="100%" stopColor="#4A1809" />
        </linearGradient>
      </defs>

      {/* Realistic Oval Bean Body */}
      <path
        d="M20 2 C32 2 38 14 38 26 C38 40 30 50 20 50 C9 50 2 40 2 26 C2 13 9 2 20 2 Z"
        fill={`url(#beanGrad-${rotation})`}
      />

      {/* Surface Highlight */}
      <path
        d="M12 6 C16 4 23 4 26 7 C18 9 10 16 9 26 C9 15 10 9 12 6 Z"
        fill="#FFFFFF"
        opacity="0.15"
      />

      {/* Center S-Curve Crevice / Cleft */}
      <path
        d="M20 6 Q24 16 18 26 Q13 36 21 46"
        stroke={`url(#creviceGrad-${rotation})`}
        strokeWidth="3.2"
        strokeLinecap="round"
      />

      {/* Inner Crevice Highlight */}
      <path
        d="M21 7 Q25 17 19 26 Q14 35 22 45"
        stroke="#FDE3CF"
        strokeWidth="0.8"
        opacity="0.25"
        strokeLinecap="round"
      />
    </svg>
  );
};
