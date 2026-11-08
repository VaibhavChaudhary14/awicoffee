"use client";

import React from "react";
import Image from "next/image";

interface AwiLogoProps {
  className?: string;
  color?: string; // default "#0D4D31" Forest Green, or "#FFFFFF" for white
  size?: number; // width in px, default 140
  withCoffeeText?: boolean;
}

export const AwiLogo: React.FC<AwiLogoProps> = ({
  className = "",
  color = "#0D4D31",
  size = 140,
}) => {
  const isWhite =
    color.toLowerCase() === "#ffffff" ||
    color.toLowerCase() === "white" ||
    color.toLowerCase() === "#f5ebbd7" ||
    color.toLowerCase() === "#f5ebd7" ||
    color.toLowerCase().includes("fff");

  const logoSrc = isWhite
    ? "/brand/awi-logo-white.png"
    : "/brand/awi-logo-transparent.png";

  const height = Math.round((size * 160) / 207);

  return (
    <div
      style={{ width: `${size}px`, height: `${height}px` }}
      className={`relative inline-flex items-center justify-center select-none ${className}`}
    >
      <img
        src={logoSrc}
        alt="AWI Coffee"
        width={size}
        height={height}
        className="w-full h-full object-contain filter drop-shadow-sm select-none"
        loading="eager"
      />
    </div>
  );
};
