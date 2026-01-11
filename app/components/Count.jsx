"use client";

import React from "react";
import CountUp from "react-countup";

export default function Count() {
  return (
    <div className="bg-[#111B22] w-full py-16 md:py-24 px-6 relative font-sans border-y border-white/5">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-12 md:gap-8 justify-evenly items-center">
        {/* --- Item 1: Years of Experience --- */}
        <StatItem end={20} label="Years of Experience" suffix="+" />

        {/* --- Item 2: Wealth Managed --- */}
        {/* Divider for mobile visuals (optional) */}
        <div className="w-12 h-[1px] bg-white/10 md:hidden" />

        <StatItem end={250} label="Wealth Managed" suffix=" Cr+" start={200} />

        <div className="w-12 h-[1px] bg-white/10 md:hidden" />

        {/* --- Item 3: Active Investors --- */}
        <StatItem end={1500} label="Active Investors" suffix="+" start={1000} />
      </div>
    </div>
  );
}

// --- Reusable Sub-Component ---
function StatItem({ start = 0, end, label, suffix = "" }) {
  return (
    <div className="group relative flex flex-col items-center justify-center cursor-default text-center">
      {/* Number Section - Highlighted & Big */}
      <div className="font-bold text-4xl md:text-7xl text-white tracking-tight transition-all duration-300 group-hover:text-[#00CE67] group-hover:scale-105">
        <CountUp
          start={start}
          end={end}
          enableScrollSpy={true}
          duration={2.5}
          separator=","
        />
        <span className="text-3xl md:text-6xl ml-1 text-[#324CEA] group-hover:text-[#00CE67] transition-colors">
          {suffix}
        </span>
      </div>

      {/* Text Label - Small, Dull & Uppercase */}
      <div className="mt-2 md:mt-4 text-xs md:text-sm font-medium text-gray-500 uppercase tracking-[0.2em] group-hover:text-gray-300 transition-colors duration-300">
        {label}
      </div>
    </div>
  );
}
