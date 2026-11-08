"use client";

import React from "react";

interface FlokiesMascotProps {
  className?: string;
  size?: number;
  color?: string;
}

export const FlokiesMascot: React.FC<FlokiesMascotProps> = ({
  className = "",
  size = 64,
  color = "#632713",
}) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      {/* Retro 1945 Coffee Mascot: Cartoon Character Carrying Oversized Steaming Cup */}
      {/* Steam lines */}
      <path
        d="M62 18 Q60 12 64 8"
        stroke={color}
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <path
        d="M70 16 Q68 10 72 6"
        stroke={color}
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <path
        d="M78 19 Q76 13 80 9"
        stroke={color}
        strokeWidth="2.5"
        strokeLinecap="round"
      />

      {/* Mascot Cap / Beret */}
      <ellipse cx="28" cy="42" rx="7" ry="3.5" fill={color} />
      <circle cx="27" cy="40" r="1.5" fill="#FDE3CF" />

      {/* Mascot Head / Face */}
      <circle cx="28" cy="46" r="6" fill="#FFF8F2" stroke={color} strokeWidth="2.5" />
      {/* Nose */}
      <path
        d="M26 46 Q24 47 26 48"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
      />
      {/* Eye dot */}
      <circle cx="30" cy="45" r="1" fill={color} />

      {/* Oversized Steaming Coffee Cup */}
      {/* Cup Body */}
      <path
        d="M50 42 L84 42 C84 42 85 64 74 68 C66 71 58 70 54 62 L50 42 Z"
        fill="#FFF8F2"
        stroke={color}
        strokeWidth="3"
        strokeLinejoin="round"
      />
      {/* Cup Rim Top */}
      <ellipse cx="67" cy="42" rx="17" ry="4" fill="#F8A91F" stroke={color} strokeWidth="2.5" />
      {/* Coffee liquid surface */}
      <ellipse cx="67" cy="42" rx="14" ry="2.5" fill="#632713" />

      {/* Cup Handle */}
      <path
        d="M84 46 C90 48 91 58 83 61"
        stroke={color}
        strokeWidth="2.8"
        strokeLinecap="round"
        fill="none"
      />

      {/* Mascot Arms Hugging / Carrying the Cup */}
      {/* Hands holding the cup underside */}
      <path
        d="M34 50 Q44 56 56 59"
        stroke={color}
        strokeWidth="3.2"
        strokeLinecap="round"
        fill="none"
      />
      {/* Palm / Fingers */}
      <path
        d="M54 58 C56 55 58 55 58 61"
        stroke={color}
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <path
        d="M57 58 C59 55 61 56 61 62"
        stroke={color}
        strokeWidth="2.5"
        strokeLinecap="round"
      />

      {/* Mascot Body & Walking Legs */}
      {/* Torso */}
      <path
        d="M29 52 L35 68"
        stroke={color}
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      {/* Front walking leg */}
      <path
        d="M35 68 L42 82 L48 83"
        stroke={color}
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      {/* Shoe front */}
      <path
        d="M45 83 C49 83 51 86 48 87 C44 87 41 86 42 83"
        fill={color}
      />

      {/* Back walking leg */}
      <path
        d="M33 68 L25 80 L18 84"
        stroke={color}
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      {/* Shoe back */}
      <path
        d="M17 84 C15 85 14 88 19 88 C22 88 23 85 20 84"
        fill={color}
      />
    </svg>
  );
};
