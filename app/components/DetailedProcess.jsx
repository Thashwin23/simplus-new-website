"use client"; // Required for Framer Motion and hooks

import React, { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion"; // Import motion for animation

// Data for our solutions
const solutions = [
  {
    id: 1,
    title: "Solution 1",
    text: "This is the content for Solution 1. Explain the process, features, or benefits here.",
    bgColor: "bg-gray-800",
  },
  {
    id: 2,
    title: "Solution 2",
    text: "This is the content for Solution 2. It slides into view when you click the button.",
    bgColor: "bg-blue-500",
  },
  {
    id: 3,
    title: "Solution 3",
    text: "This is the content for Solution 3. Each card can have unique content and styles.",
    bgColor: "bg-green-500",
  },
  {
    id: 4,
    title: "Solution 4",
    text: "This is the content for Solution 4. This is the last item in the slider.",
    bgColor: "bg-blue-600",
  },
];

export default function DetailedProcess() {
  const [ActiveSolution, setActiveSolution] = useState(1);
  const [xOffset, setXOffset] = useState(0);

  // Refs for measuring elements
  const viewportRef = useRef(null);
  const sliderRef = useRef(null);
  const cardRefs = useRef([]);

  // --- Animation Logic (Pixel-based) ---
  useEffect(() => {
    const calculateOffset = () => {
      const viewport = viewportRef.current;
      const slider = sliderRef.current;
      const targetCard = cardRefs.current[ActiveSolution - 1]; // 0-indexed

      if (!viewport || !slider || !targetCard) return;

      let offset = 0;
      // Get the computed style of the viewport to read its padding
      const viewportStyle = window.getComputedStyle(viewport);
      const viewportPaddingLeft = parseFloat(viewportStyle.paddingLeft);
      const viewportPaddingRight = parseFloat(viewportStyle.paddingRight);

      // Special case for the last card (flush-right)
      if (ActiveSolution === solutions.length) {
        // Use clientWidth for inner width (inside padding)
        const viewportInnerWidth = viewport.clientWidth;
        const sliderWidth = slider.scrollWidth;
        
        // --- FIX for Solution 4 ---
        // We need the *visible content width*, which is the clientWidth minus padding
        const visibleContentWidth = viewportInnerWidth - viewportPaddingLeft - viewportPaddingRight;
        offset = -(sliderWidth - visibleContentWidth);
        
      } else {
        // Standard case (align card to left)
        // offsetLeft is the card's position relative to the slider
        offset = -targetCard.offsetLeft;
      }
      setXOffset(offset);
    };

    // Calculate on load and when ActiveSolution changes
    calculateOffset();

    // Recalculate on window resize
    window.addEventListener('resize', calculateOffset);
    return () => window.removeEventListener('resize', calculateOffset);
  }, [ActiveSolution]); // Re-run when the active solution changes
  // --- End Animation Logic ---

  return (
    <div className=" w-full min-h-screen bg-[#F6F7F8] pt- overflow-hidden relative border- z-10 py-10 md:py-20">
      <div className="aboveIpad:max-w-312 mx-auto md:p-10 relative">
        <div className="p-4 py-2 border-l-2 border-[#324CEA] text-lg text-[#111B22] mt-10 mx-4 md:mx-0">
          Process
        </div>

        <div className=" mt-10 text-gray-700 text-lg max-w-2xl mx-4 md:mx-0">
          In three or four steps we explain the whole process of getting onto
          our app from login to making a transaction.
        </div>

        {/* Solutions Container  */}
        <div className=" w-full rounded-2xl overflow-hidden mt-14 shadow-lg bg-gray-400 ">
          
          {/* Solution Buttons (Now responsive) */}
          <div className="flex flex-wrap justify-evenly items-center p-4 md:p-6 gap-3 md:gap-4 bg-gray-400 border- border-gray-200">
            {solutions.map((solution) => (
              // Use <button> for accessibility
              <button
                key={solution.id}
                className={`rounded-xl font-medium cursor-pointer p-3 px-4 md:px-5 shrink-0 transition-all duration-300 text-sm md:text-base
                  ${
                    ActiveSolution === solution.id
                      ? "bg-gray-700 text-white shadow-md"
                      : "bg-gray-400 text-gray-800 hover:bg-gray-500"
                  }
                `}
                onClick={() => setActiveSolution(solution.id)}
              >
                {solution.title}
              </button>
            ))}
          </div>

          {/* Card Viewport - This div creates the "window" */}
          <div
            className="w-full overflow-hidden p-6 md:p-8"
            ref={viewportRef}
          >
            {/* Sliding Strip - This div moves left and right */}
            <motion.div
              // --- FIX for Solution 2 ---
              // Add `position: relative` to ensure `offsetLeft` is
              // calculated relative to this slider strip.
              className="flex gap-4 md:gap-6 relative" // Use gap for spacing
              ref={sliderRef}
              animate={{ x: xOffset }} // Animate to the pixel offset
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
            >
              {/* Render all the solution cards */}
              {solutions.map((solution, index) => (
                <div
                  key={solution.id}
                  // Assign ref to the array
                  ref={(el) => (cardRefs.current[index] = el)}
                  // Responsive card width
                  className="w-11/12 md:w-10/12 flex-shrink-0"
                >
                  <div
                    className={`h-80 md:h-96 rounded-2xl ${solution.bgColor} p-6 md:p-8 text-white shadow-xl flex flex-col justify-center`}
                  >
                    <h3 className="text-2xl md:text-3xl font-bold">
                      {solution.title}
                    </h3>
                    <p className="mt-4 text-base md:text-lg text-gray-200">
                      {solution.text}
                    </p>
                  </div>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}


