"use client"; // Added for consistency, though not strictly needed here

import React from "react";

export default function ProblemVS() {
  return (
    // Responsive padding and min-height
    <div className=" w-full min-h-screen bg-[#F6F7F8] p-6 md:p-10 pt-20 md:pt-10 overflow-hidden relative border- z-10 ">
      <div className="aboveIpad:max-w-312 mx-auto relative">
        <div className=" p-4 py-2 border-l-2 border-[#324CEA] text-lg text-[#111B22] mt-10">
          Problem vs Solution
        </div>

        {/* Two Cards  */}
        <div className=" w-full rounded-xl overflow-hidden mt-10 md:mt-20 ">
          {/* Card 1  */}
          <div className=" bg-[#EBEBEB] p-6 md:p-8 text-[#111B22] relative pb-20 md:pb-20">
            <div className=" font-semibold text-xl md:text-2xl">Problem</div>
            {/* Responsive max-width */}
            <div className=" mt-5 w-full md:max-w-[60%] text-base md:text-lg">
              Today, the world’s personal financial services industry suffers
              from a frightening complexity, dangerous lack of ethics,
              high-pressure selling and grave disregard for investor interest.
            </div>

            {/* Responsive Image  */}
            <img
              src="/assets/problemvs/bulb1.png"
              alt="Problem bulb"
              // Responsive size and position
              className=" w-32 h-32 md:w-50 md:h-50 object-contain absolute top-2 right-2 md:top-[-40] md:right-10 rotate-[180deg]"
              onError={(e) => {
                // Fallback placeholder
                e.currentTarget.src = "https://placehold.co/200x200/EBEBEB/111B22?text=Img&rotate=180";
              }}
            />
          </div>

          {/* Card 2  */}
          <div className=" bg-[#111B22] p-6 md:p-8 text-[#EBEBEB] relative pb-20 md:pb-20">
            <div className=" font-semibold text-xl md:text-2xl">Solution</div>
            {/* Responsive max-width */}
            <div className=" mt-5 w-full md:max-w-[60%] text-base md:text-lg">
              Common investors require ethical quality investment advice that is
              simple, effective, easily understood and easily remembered.
            </div>

            {/* Responsive Image  */}
            <img
              src="/assets/problemvs/bulb2.png"
              alt="Solution bulb"
              // Responsive size and position
              className=" w-36 h-36 md:w-60 md:h-60 object-contain absolute bottom-2 right-2 md:bottom-[-50] md:right-5"
              onError={(e) => {
                // Fallback placeholder
                e.currentTarget.src = "https://placehold.co/240x240/111B22/EBEBEB?text=Img";
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
