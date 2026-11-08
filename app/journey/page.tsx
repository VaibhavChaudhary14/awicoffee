"use client";

import React from "react";

export default function JourneyPage() {
  return (
    <div className="relative w-full h-screen bg-[#171b16] overflow-hidden">
      {/* Full-screen immersive 3D Journey experience with internal navigation */}
      <iframe
        src="/awi-coffee-3d-journey.html"
        title="AWI Coffee 3D Journey"
        className="w-full h-full border-0"
      />
    </div>
  );
}
