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
      if (latest < 0.3) {
        setActiveStep(1);
      } else if (latest < 0.65) {
        setActiveStep(2);
      } else {
        setActiveStep(3);
      }
    });
    return () => unsubscribe();
  }, [smoothProgress]);

  return (
    <section className="bg-[#111B22] relative py-24 md:py-32 hidden md:block">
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
          className="mb-24 md:pl-8 border-l-4 border-[#324CEA]"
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
          className="  grid grid-cols-1 lg:grid-cols-12 gap-12 items-start"
        >
          {/* --- LEFT COLUMN: STICKY IMAGE --- */}
          <div className="lg:col-span-6 hidden lg:flex sticky top-[20vh] h-[60vh] items-center justify-center">
            {/* Professional Image Container with Hover Effects */}
            <motion.div
              className="relative w-full aspect-square max-h-[550px] rounded-[2.5rem] p-3 border border-white/10 bg-white/5 backdrop-blur-2xl shadow-2xl ring-1 ring-white/5 overflow-hidden group cursor-pointer"
              whileHover={{
                scale: 1.02,
                boxShadow: "0 25px 50px -12px rgba(50, 76, 234, 0.25)",
              }}
              transition={{ duration: 0.4, ease: "easeOut" }}
            >
              {/* Inner Frame */}
              <div className="relative w-full h-full rounded-[2rem] overflow-hidden bg-[#0d141b] border border-white/5">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={activeStep}
                    src={images[activeStep - 1]}
                    alt={`Step ${activeStep}`}
                    initial={{ opacity: 0, scale: 1.05, filter: "blur(8px)" }}
                    animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                    exit={{ opacity: 0, scale: 0.95, filter: "blur(4px)" }}
                    transition={{ duration: 0.6, ease: "easeInOut" }}
                    className="absolute  w-full h-full object-fill  z-10"
                    onError={(e) => {
                      e.currentTarget.style.display = "none";
                    }}
                  />
                </AnimatePresence>

                {/* Subtle Gradient Overlay for Depth */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#111B22]/20 via-transparent to-transparent pointer-events-none z-20" />

                {/* --- HOVER ANIMATION: GLOSS SWEEP --- */}
                {/* This div sweeps across the image on hover */}
                <motion.div
                  className="absolute inset-0 w-[200%] h-full bg-gradient-to-r from-transparent via-white/10 to-transparent -skew-x-12 pointer-events-none z-30"
                  initial={{ x: "-150%" }}
                  whileHover={{
                    x: "150%",
                    transition: { duration: 1.2, ease: "easeInOut" },
                  }}
                />
              </div>
            </motion.div>
          </div>

          {/* --- RIGHT COLUMN: SCROLLABLE CONTENT --- */}
          <div className="lg:col-span-6 lg:pl-12">
            <div className="flex flex-col pb-[20vh]">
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
    <div className="h-[80vh] flex flex-col justify-center">
      <motion.div
        animate={{
          opacity: isActive ? 1 : 0.2,
          x: isActive ? 0 : 20,
          scale: isActive ? 1 : 0.95,
        }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className={`relative pl-8 border-l-[3px] transition-colors duration-500 ${
          isActive ? "border-[#324CEA]" : "border-white/5"
        }`}
      >
        {/* 1. Number */}
        <div className="flex items-center gap-4 mb-6">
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
        <div className="text-[#00CE67] font-bold text-xs tracking-[0.2em] uppercase mb-4 flex items-center gap-3">
          <span
            className={`block w-12 h-[1px] transition-all duration-500 ${
              isActive ? "bg-[#00CE67]" : "bg-white/10 w-4"
            }`}
          ></span>
          {data.tag}
        </div>

        {/* 3. Title */}
        <h3
          className={`text-3xl md:text-5xl font-bold mb-6 leading-tight tracking-tight transition-colors duration-500 ${
            isActive ? "text-white" : "text-white/40"
          }`}
        >
          {data.title}
        </h3>

        {/* 4. Description */}
        <p className="text-gray-400 text-lg md:text-xl mb-8 leading-relaxed font-light max-w-lg">
          {data.desc}
        </p>

        {/* 5. Footer / Button */}
        {data.hasButton ? (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: isActive ? 1 : 0, y: isActive ? 0 : 10 }}
          >
            <p className="text-white text-sm capitalize font-medium mb-6 opacity-80">
              {data.footer}
            </p>

            <button className="group relative px-8 py-4 bg-transparent border border-[#324CEA] text-white rounded-full text-xs font-bold uppercase tracking-widest overflow-hidden transition-all hover:border-[#00CE67] hover:shadow-[0_0_20px_rgba(0,206,103,0.3)]">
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
