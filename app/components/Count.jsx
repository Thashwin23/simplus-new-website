import React from "react";
import CountUp from "react-countup";

export default function Count() {
  return (
    <div className="bg-themeDarkGray w-full px-2 p-6 z-10 relative ">
      <div className="max-md:flex-col max-md:gap-20 max-md:py-10 aboveIpad:max-w-312 mx-auto aboveIpad:p-10 relative flex gap-4 justify-evenly items-center">
        
        {/* --- Item 1: Years of Experience --- */}
        <StatItem 
          end={20} 
          label="Years of Experience" 
          suffix="+" 
        />

        {/* --- Item 2: Wealth Managed --- */}
        <StatItem 
          end={250} 
          label="Wealth Managed" 
          suffix=" Cr+" 
          start={210}
        />

        {/* --- Item 3: Active Investors --- */}
        <StatItem 
          end={1500} 
          label="Active Investors" 
          suffix="+" 
          start={1400}
        />

      </div>
    </div>
  );
}

// --- Reusable Sub-Component for Clean Code ---
function StatItem({ start = 0, end, label, suffix = "" }) {
  return (
    <div className="group relative flex flex-col items-center justify-center p-4 cursor-default">
      {/* Number Section */}
      <div className="font-bold text-5xl md:text-6xl text-[#D9D9D9] transition-colors duration-300 ease-in-out group-hover:text-[#59D99E]">
        <CountUp start={start} end={end} enableScrollSpy={true} duration={2.5} separator="," />
        <span className="text-4xl ml-1">{suffix}</span>
      </div>
 
      {/* Text Label */}
      <div className="text-xl md:text-2xl mt-3 font-normal text-[#D9D9D9] opacity-80 group-hover:opacity-100 transition-opacity duration-300">
        {label}
      </div>

      {/* Animated Underline */}
      <div className="absolute -bottom-2 left-1/2 h-[3px] w-0 bg-[#59D99E] -translate-x-1/2 transition-all duration-500 ease-out group-hover:w-1/2 rounded-full"></div>
    </div>
  );
}