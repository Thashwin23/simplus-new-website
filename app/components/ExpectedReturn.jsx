"use client"; // Required for Framer Motion

import React from "react";
import { motion } from "framer-motion"; // Import motion for animation

export default function ExpectedReturns() {
  return (
    <div className=" w-full min-h-screen bg-[#F6F7F8] pt- overflow-hidden relative border- z-10 py-10 md:py-2 md:pb-20 max-md:pb-30">
      <div className="aboveIpad:max-w-312 mx-auto md:p-10 relative">
        <div className="p-4 py-2 border-l-2 border-[#324CEA] text-lg text-[#111B22] mt-10 mx-4 md:mx-0">
          Expected Returns
        </div>

        <div className=" mt-10 text-gray-700 text-base md:text-lg max-w-2xl mx-4 md:mx-0">
          How much returns are we assuring to the customers/clients. In
          graphical representation
        </div>

        {/* New Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 mt-20 p-4 md:p-0 items-center">
          {/* Left Column: Text Content */}
          <div className="flex flex-col">
            <h2 className="text-4xl md:text-5xl font-bold text-[#111B22] leading-tight">
              We don't Promise <br /> returns we follow a <br /> process.
            </h2>
            <p className="mt-8 text-base md:text-lg text-gray-700 max-w-md">
              That doesn't mean we don't deliver results we do. Find out how?
            </p>
            <button className="mt-10 px-8 py-4 bg-[#111B22] text-white rounded-xl text-base md:text-lg font-medium hover:bg-gray-800 transition-colors self-start">
              Our Philosophy
            </button>
          </div>

          {/* Right Column: Bar Chart */}
          <div className="flex justify-center items-end h-80 md:h-96 relative pt-10 border-">
            {/* Horizontal Line */}
            <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-themeDarkGray mx-auto w-11/12 md:w-full max-w-sm z-1"></div>

            {/* Bar 1 (Light Gray) */}
            <motion.div
              className="w-24 md:w-32 bg-gray-300 mx-4 md:mx-6 rounded-t-lg relative flex items-end justify-center"
              initial={{ height: 0 }}
              // Animate from 0% to 70% of its parent's height
              whileInView={{ height: ["0%", "70%"] }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              // Changed: 'once' is set to false to animate every time
              viewport={{ once: false, amount: 0.6 }}
            >
              {/* Optional: Add a label inside if needed */}
            </motion.div>

            {/* Bar 2 (Dark) */}
            <motion.div
              className="w-24 md:w-32 bg-[#111B22] mx-4 md:mx-6 rounded-t-lg relative flex items-end justify-center"
              initial={{ height: 0 }}
              // Animate from 0% to 100% of its parent's height
              whileInView={{ height: ["0%", "100%"] }}
              transition={{ duration: 1.2, ease: "easeOut", delay: 0.2 }} // Slightly longer and delayed
              // Changed: 'once' is set to false to animate every time
              viewport={{ once: false, amount: 0.6 }}
            >
              {/* Optional: Add a label inside if needed */}
            </motion.div>

            {/* Description under the bars */}
            <p className="absolute bottom-[-80px] md:bottom-[-85px] left-1/2 -translate-x-1/2 text-themeDarkGray text-cente text-sm md:text-base 
                        w-11/12 md:w-full max-w-sm z-1">
              {" "}
              {/* Changed: Width classes now match the bar */}
              We can show our year on year results that we have achieved or any
              other metric that showcases our returns
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

