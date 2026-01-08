"use client";

import React, { useRef, useState, useEffect } from "react";
import { motion, useScroll, useSpring, AnimatePresence } from "framer-motion";

// --- Data Configuration ---
const processSteps = [
  {
    id: 1,
    number: "01",
    tag: "INVESTOR VERIFICATION",
    title: "Set Up Your Investor Profile",
    desc: "Provide your essential personal, tax, and financial details to create your investor profile.",
    footer:
      "This allows Simplus to verify your account and ensure every investment aligns with regulatory requirements",
  },
  {
    id: 2,
    number: "02",
    tag: "SECURE BANK LINKING",
    title: "Link Your Bank Account",
    desc: "Connect your bank account securely to enable seamless deposits, withdrawals, and SIP payments.",
    footer:
      "Your information is protected using industry-grade encryption and verification standards.",
  },
  {
    id: 3,
    number: "03",
    tag: "START INVESTING",
    title: "Make Your First Investment",
    desc: "Choose a plan or fund that fits your goals, review the details, and confirm your investment.",
    footer: "Once completed, your portfolio is live and ready to grow.",
    hasButton: true,
  },
];

const images = [
  "https://cdn.prod.website-files.com/66d6a25ba3bc1b022680b482/673c8c15c1c5f4360d91f348_Group%201000001864%20(1)%20(2).webp",
  "https://cdn.prod.website-files.com/66d6a25ba3bc1b022680b482/675011fdb28eb4eb17e26990_Group%201000001864-p-800.webp",
  "https://cdn.prod.website-files.com/66d6a25ba3bc1b022680b482/675011f90a98c4f3e63dac23_Group%201009002492.webp",
];

export default function Process() {
  const containerRef = useRef(null);
  const [activeStep, setActiveStep] = useState(1);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    damping: 15,
    mass: 0.27,
    stiffness: 55,
  });

  useEffect(() => {
    const unsubscribe = smoothProgress.on("change", (latest) => {
      // Adjusted thresholds for tighter scrolling
      if (latest < 0.5) {
        setActiveStep(1);
      } else if (latest < 0.6) {
        setActiveStep(2);
      } else {
        setActiveStep(3);
      }
    });
    return () => unsubscribe();
  }, [smoothProgress]);

  return (
    <section className="bg-[#111B22] relative p-16">
      {/* Premium Background Mesh */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-[10%] left-[-10%] w-[40vw] h-[40vw] bg-[#324CEA]/5 rounded-full blur-[100px]" />
        <div className="absolute bottom-[20%] right-[-5%] w-[30vw] h-[30vw] bg-[#00CE67]/5 rounded-full blur-[100px]" />
      </div>

      <div
        ref={containerRef}
        className="max-w-[1400px] mx-auto px-6 md:px-12 relative z-10"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* --- LEFT COLUMN: STICKY IMAGE --- */}
          <div className="lg:col-span-6 hidden lg:flex sticky top-[15vh] h-[70vh] items-center justify-center">
            {/* Professional Image Container with Padding & Double Border */}
            <div className="relative w-full aspect-square max-h-[550px] rounded-[2rem] p-3 border border-white/10 bg-white/5 backdrop-blur-2xl shadow-2xl ring-1 ring-white/5">
              {/* Inner Frame */}
              <div className="relative w-full h-full rounded-[1.5rem] overflow-hidden bg-[#0d141b] border border-white/5">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={activeStep}
                    src={images[activeStep - 1]}
                    alt={`Step ${activeStep}`}
                    initial={{ opacity: 0, scale: 1.05 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.5, ease: "easeOut" }}
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                </AnimatePresence>

                {/* Subtle Gradient Overlay for Depth */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#111B22]/50 to-transparent pointer-events-none" />
              </div>
            </div>
          </div>

          {/* --- RIGHT COLUMN: SCROLLABLE CONTENT --- */}
          <div className="lg:col-span-6">
            <div className="flex flex-col">
              {processSteps.map((step) => (
                <StepCard
                  key={step.id}
                  data={step}
                  isActive={activeStep === step.id}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// --- Sub-Component: Individual Text Step ---
function StepCard({ data, isActive }) {
  return (
    // Reduced height from min-h-screen to h-[70vh] to reduce space
    <div className="h-[70vh] flex flex-col justify-center">
      <motion.div
        animate={{
          opacity: isActive ? 1 : 0.2, // Lower opacity for inactive to make active pop
          x: isActive ? 0 : 30, // Subtle slide
          scale: isActive ? 1 : 0.98, // Subtle scale
        }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className={`group relative pl-8 border-l-2 ${
          isActive ? "border-[#324CEA]" : "border-white/5"
        }`}
      >
        {/* 1. Number */}
        <div className="flex items-center gap-4 mb-6">
          <span
            className={`text-6xl font-light tracking-tighter transition-colors duration-500 ${
              isActive
                ? "text-[#324CEA] drop-shadow-[0_0_15px_rgba(50,76,234,0.4)]"
                : "text-white/10"
            }`}
          >
            {data.number}
          </span>
        </div>

        {/* 2. Tag */}
        <div className="text-[#00CE67] font-bold text-xs tracking-[0.3em] uppercase mb-4 flex items-center gap-2">
          <span
            className={`block w-8 h-[1px] ${
              isActive ? "bg-[#00CE67]" : "bg-white/10"
            }`}
          ></span>
          {data.tag}
        </div>

        {/* 3. Title - Flashier Gradient */}
        <h3
          className={`text-4xl md:text-5xl font-bold mb-6 leading-tight tracking-tight ${
            isActive
              ? "bg-clip-text text-transparent bg-gradient-to-r from-white via-white to-white/70"
              : "text-white"
          }`}
        >
          {data.title}
        </h3>

        {/* 4. Description */}
        <p className="text-gray-400 text-lg mb-8 leading-relaxed font-light max-w-lg">
          {data.desc}
        </p>

        {/* 5. Footer / Button */}
        {data.hasButton ? (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: isActive ? 1 : 0, y: isActive ? 0 : 10 }}
          >
            <p className="text-white text-sm capitalize font-medium mb-4">
              {data.footer}
            </p>

            <button className="group/btn relative px-8 py-4 bg-transparent border border-[#324CEA] text-white rounded-full text-xs font-bold uppercase tracking-widest overflow-hidden transition-all hover:border-[#42F5B0]">
              <div className="absolute inset-0 bg-gradient-to-r from-[#3A41C8] via-[#8E2DE2] to-[#42F5B0] opacity-20 group-hover/btn:opacity-100 transition-opacity duration-300" />
              <span className="relative z-10">Go to App</span>
            </button>
          </motion.div>
        ) : (
          <div className="flex items-center gap-3 text-gray-300 text-xs font-bold tracking-wider uppercase">
            <div
              className={`w-2 h-2 rounded-full ${
                isActive
                  ? "bg-[#324CEA] shadow-[0_0_10px_#324CEA]"
                  : "bg-gray-600"
              }`}
            />
            {data.footer}
          </div>
        )}
      </motion.div>
    </div>
  );
}
