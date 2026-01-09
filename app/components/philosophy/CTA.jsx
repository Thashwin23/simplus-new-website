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

// --- Updated Local Images ---
const images = [
  "/assets/investments/investor-profile.png",
  "/assets/investments/link-bank-account.png",
  "/assets/investments/new-investment.png",
];

export default function Process() {
  const containerRef = useRef(null);
  const [activeStep, setActiveStep] = useState(1);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    damping: 20,
    mass: 0.1,
    stiffness: 100,
  });

  useEffect(() => {
    const unsubscribe = smoothProgress.on("change", (latest) => {
      // Adjusted thresholds for tighter, centered activation
      if (latest < 0.4) {
        setActiveStep(1);
      } else if (latest < 0.7) {
        setActiveStep(2);
      } else {
        setActiveStep(3);
      }
    });
    return () => unsubscribe();
  }, [smoothProgress]);

  return (
    // Reduced vertical padding from py-24 to py-16
    <section className="bg-[#111B22] relative py-16 md:py-20">
      {/* Premium Background Mesh */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-[10%] left-[-10%] w-[40vw] h-[40vw] bg-[#324CEA]/5 rounded-full blur-[120px]" />
        <div className="absolute bottom-[20%] right-[-5%] w-[30vw] h-[30vw] bg-[#00CE67]/5 rounded-full blur-[100px]" />
      </div>

      <div className="max-w-[1400px] mx-auto px-6 md:px-12 relative z-10">
        {/* --- HEADING SECTION --- */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-16 md:pl-8 border-l-4 border-[#324CEA]"
        >
          <span className="block text-[#324CEA] font-bold tracking-[0.3em] text-xs uppercase mb-4">
            How it works
          </span>
          <h2 className="text-5xl md:text-6xl font-bold text-white tracking-tight leading-[1.1]">
            Seamless Investing <br />
            <span className="text-gray-500">in 3 Simple Steps.</span>
          </h2>
        </motion.div>

        {/* --- CONTENT CONTAINER --- */}
        <div
          ref={containerRef}
          className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start"
        >
          {/* --- LEFT COLUMN: STICKY IMAGE --- */}
          <div className="lg:col-span-6 hidden lg:flex sticky top-[20vh] h-[60vh] items-center justify-center">
            {/* Professional Image Container */}
            <div className="relative w-full aspect-square max-h-[550px] rounded-[2.5rem] p-3 border border-white/10 bg-white/5 backdrop-blur-2xl shadow-2xl ring-1 ring-white/5">
              {/* Inner Frame */}
              <div className="relative w-full h-full rounded-[2rem] overflow-hidden bg-[#0d141b] border border-white/5">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={activeStep}
                    src={images[activeStep - 1]}
                    alt={`Step ${activeStep}`}
                    initial={{ opacity: 0, scale: 1.05, filter: "blur(8px)" }}
                    animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                    exit={{ opacity: 0, scale: 0.98, filter: "blur(4px)" }}
                    transition={{ duration: 0.5, ease: "easeInOut" }}
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                </AnimatePresence>

                {/* Subtle Gradient Overlay for Depth */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#111B22]/80 via-transparent to-transparent pointer-events-none" />
              </div>
            </div>
          </div>

          {/* --- RIGHT COLUMN: SCROLLABLE CONTENT --- */}
          <div className="lg:col-span-6 lg:pl-12">
            <div className="flex flex-col pb-[10vh]">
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
    // Reduced Height: Brings items closer together for less scrolling
    <div className="h-[60vh] flex flex-col justify-center">
      <motion.div
        animate={{
          opacity: isActive ? 1 : 0.15,
          x: isActive ? 0 : 20,
          scale: isActive ? 1 : 0.98,
        }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        className={`relative pl-8 border-l-[3px] transition-colors duration-500 ${
          isActive ? "border-[#324CEA]" : "border-white/5"
        }`}
      >
        {/* 1. Number */}
        <div className="flex items-center gap-4 mb-4">
          <span
            className={`text-6xl md:text-7xl font-light tracking-tighter transition-colors duration-500 ${
              isActive
                ? "text-transparent bg-clip-text bg-gradient-to-b from-[#324CEA] to-[#324CEA]/50"
                : "text-white/10"
            }`}
          >
            {data.number}
          </span>
        </div>

        {/* 2. Tag */}
        <div className="text-[#00CE67] font-bold text-xs tracking-[0.2em] uppercase mb-3 flex items-center gap-3">
          <span
            className={`block w-12 h-[1px] transition-all duration-500 ${
              isActive ? "bg-[#00CE67]" : "bg-white/10 w-4"
            }`}
          ></span>
          {data.tag}
        </div>

        {/* 3. Title */}
        <h3
          className={`text-3xl md:text-4xl font-bold mb-4 leading-tight tracking-tight transition-colors duration-500 ${
            isActive ? "text-white" : "text-white/40"
          }`}
        >
          {data.title}
        </h3>

        {/* 4. Description */}
        <p className="text-gray-400 text-lg mb-6 leading-relaxed font-light max-w-lg">
          {data.desc}
        </p>

        {/* 5. Footer / Button */}
        {data.hasButton ? (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: isActive ? 1 : 0, y: isActive ? 0 : 10 }}
          >
            <p className="text-white text-sm capitalize font-medium mb-5 opacity-80">
              {data.footer}
            </p>

            <button className="group relative px-8 py-3 bg-transparent border border-[#324CEA] text-white rounded-full text-xs font-bold uppercase tracking-widest overflow-hidden transition-all hover:border-[#00CE67] hover:shadow-[0_0_20px_rgba(0,206,103,0.3)]">
              <span className="relative z-10 group-hover:text-[#111B22] transition-colors duration-300">
                Go to App
              </span>
              <div className="absolute inset-0 bg-[#00CE67] -translate-x-full group-hover:translate-x-0 transition-transform duration-300 ease-out" />
            </button>
          </motion.div>
        ) : (
          <div className="flex items-center gap-3 text-gray-300 text-sm font-bold tracking-wider uppercase opacity-80">
            <div
              className={`w-2 h-2 rounded-full transition-all duration-500 ${
                isActive
                  ? "bg-[#324CEA] shadow-[0_0_10px_#324CEA]"
                  : "bg-gray-700"
              }`}
            />
            {data.footer}
          </div>
        )}
      </motion.div>
    </div>
  );
}
