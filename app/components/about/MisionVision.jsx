"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Target, Lightbulb } from "lucide-react"; // Make sure to install lucide-react

export default function MissionVisionExpandable() {
  // 0 = neutral (equal split), 1 = mission active, 2 = vision active
  const [activeSection, setActiveSection] = useState(0);

  return (
    <section className="w-full bg-gray-50 py-24 px-4">
      <div className="max-w-5xl mx-auto">
        
        {/* SINGLE CARD CONTAINER */}
        <div 
          className="flex flex-col md:flex-row h-[600px] w-full bg-white rounded-[2.5rem] overflow-hidden shadow-2xl border border-gray-100"
          onMouseLeave={() => setActiveSection(0)}
        >
          
          {/* --- LEFT: MISSION --- */}
          <motion.div 
            className="relative h-full flex flex-col justify-center px-8 md:px-12 overflow-hidden cursor-pointer"
            // Layout animation: Changes flex-grow value
            animate={{ 
              flex: activeSection === 1 ? 2 : activeSection === 2 ? 0.8 : 1,
              backgroundColor: activeSection === 1 ? "#F0F4FF" : "#FFFFFF"
            }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
            onMouseEnter={() => setActiveSection(1)}
          >
            <div className="z-10 relative">
              <div className="w-12 h-12 bg-blue-100 rounded-2xl flex items-center justify-center mb-6 text-[#324CEA]">
                <Target size={24} />
              </div>
              <h3 className="text-3xl md:text-4xl font-bold text-[#111B22] mb-4">Mission</h3>
              <p className="text-gray-600 text-lg leading-relaxed max-w-md">
                It is a long established fact that a reader will be distracted by the readable content. 
                We strive for clarity and impact in every interaction.
              </p>
              
              {/* Extra content that appears only when hovered */}
              <motion.div
                 initial={{ opacity: 0, height: 0 }}
                 animate={{ opacity: activeSection === 1 ? 1 : 0, height: activeSection === 1 ? "auto" : 0 }}
                 className="mt-6 text-[#324CEA] font-medium"
              >
                 → Read our full manifesto
              </motion.div>
            </div>

            {/* Background Graphic Element */}
            <div className="absolute -bottom-10 -left-10 w-64 h-64 bg-blue-50 rounded-full blur-3xl opacity-50 pointer-events-none" />
          </motion.div>

          {/* --- RIGHT: VISION --- */}
          <motion.div 
            className="relative h-full flex flex-col justify-center px-8 md:px-12 overflow-hidden cursor-pointer border-t md:border-t-0 md:border-l border-gray-100"
            animate={{ 
              flex: activeSection === 2 ? 2 : activeSection === 1 ? 0.8 : 1,
              backgroundColor: activeSection === 2 ? "#F0FFF4" : "#FFFFFF"
            }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
            onMouseEnter={() => setActiveSection(2)}
          >
            <div className="z-10 relative">
              <div className="w-12 h-12 bg-green-100 rounded-2xl flex items-center justify-center mb-6 text-[#00CE67]">
                <Lightbulb size={24} />
              </div>
              <h3 className="text-3xl md:text-4xl font-bold text-[#111B22] mb-4">Vision</h3>
              <p className="text-gray-600 text-lg leading-relaxed max-w-md">
                Building a legacy that transcends generations. 
                We envision a future where technology serves humanity seamlessly.
              </p>

              {/* Extra content that appears only when hovered */}
              <motion.div
                 initial={{ opacity: 0, height: 0 }}
                 animate={{ opacity: activeSection === 2 ? 1 : 0, height: activeSection === 2 ? "auto" : 0 }}
                 className="mt-6 text-[#00CE67] font-medium"
              >
                 → View our roadmap
              </motion.div>
            </div>

            {/* Background Graphic Element */}
            <div className="absolute -top-10 -right-10 w-64 h-64 bg-green-50 rounded-full blur-3xl opacity-50 pointer-events-none" />
          </motion.div>

        </div>
      </div>
    </section>
  );
}