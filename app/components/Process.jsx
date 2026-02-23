"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";
import { createPortal } from "react-dom";
import { X } from "lucide-react";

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
  const [activeStep, setActiveStep] = useState(1);
  const [isLoginPortalPending, setIsLoginPortalPending] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const renderComingSoonModal = () => (
    <AnimatePresence>
      {isLoginPortalPending && (
        <div className="fixed inset-0 z-[999999] flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-[#0a0f14]/40 backdrop-blur-[2px]"
            onClick={() => setIsLoginPortalPending(false)}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            className="relative w-full max-w-xs bg-white rounded-xl shadow-2xl z-[1000000] p-12 text-center"
          >
            <button
              onClick={() => setIsLoginPortalPending(false)}
              className="absolute top-3 right-3 text-gray-400 hover:text-gray-700 transition-colors"
            >
              <X size={18} />
            </button>
            <p className="text-[#111B22] font-bold text-lg">
              Will be updated soon
            </p>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );

  return (
    <section className="bg-[#111B22] relative hidden md:block font-sans">
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-[10%] left-[-10%] w-[40vw] h-[40vw] bg-[#324CEA]/5 rounded-full blur-[120px]" />
        <div className="absolute bottom-[20%] right-[-5%] w-[30vw] h-[30vw] bg-[#00CE67]/5 rounded-full blur-[100px]" />
      </div>

      <div className="max-w-[1400px] mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* LEFT COLUMN */}
          <div className="lg:col-span-6 hidden lg:flex flex-col sticky top-0 h-screen justify-center py-10 pr-12">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="mb-10 pl-6 border-l-4 border-[#324CEA]"
            >
              <span className="block text-[#324CEA] font-bold tracking-[0.3em] text-xs uppercase mb-4">
                How it works
              </span>
              <h2 className="text-5xl lg:text-6xl font-bold text-white tracking-tight leading-[1.1]">
                Seamless Investing <br />
                <span className="text-gray-500">in 3 Simple Steps.</span>
              </h2>
            </motion.div>

            <motion.div
              className="relative w-full h-[500px] rounded-[2.5rem] border border-white/10 bg-[#0d141b] shadow-2xl ring-1 ring-white/5 overflow-hidden group cursor-pointer"
              whileHover={{
                scale: 1.02,
                boxShadow: "0 25px 50px -12px rgba(50, 76, 234, 0.25)",
              }}
              transition={{ duration: 0.4, ease: "easeOut" }}
            >
              <AnimatePresence mode="wait">
                <motion.img
                  key={activeStep}
                  src={images[activeStep - 1]}
                  alt={`Step ${activeStep}`}
                  initial={{ opacity: 0, scale: 1.05 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.5, ease: "easeInOut" }}
                  className="absolute inset-0 w-full h-full object-cover z-10"
                />
              </AnimatePresence>
              <div className="absolute inset-0 bg-gradient-to-t from-[#111B22]/50 via-transparent to-transparent pointer-events-none z-20" />
            </motion.div>
          </div>

          {/* RIGHT COLUMN */}
          <div className="lg:col-span-6 lg:pl-8">
            <div className="flex flex-col">
              {processSteps.map((step) => (
                <StepCard
                  key={step.id}
                  data={step}
                  isActive={activeStep === step.id}
                  setActiveStep={setActiveStep}
                  onOpenModal={() => setIsLoginPortalPending(true)} // Passed to sub-component
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      {mounted && createPortal(renderComingSoonModal(), document.body)}
    </section>
  );
}

function StepCard({ data, isActive, setActiveStep, onOpenModal }) {
  const ref = useRef(null);
  const isInView = useInView(ref, {
    margin: "-50% 0px -50% 0px",
    amount: "some",
  });

  useEffect(() => {
    if (isInView) {
      setActiveStep(data.id);
    }
  }, [isInView, data.id, setActiveStep]);

  return (
    <div ref={ref} className="h-screen flex flex-col justify-center pt-32">
      <motion.div
        animate={{
          opacity: isActive ? 1 : 0.3,
          x: isActive ? 0 : 20,
          scale: isActive ? 1 : 0.95,
        }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className={`relative pl-8 border-l-[3px] transition-colors duration-500 ${
          isActive ? "border-[#324CEA]" : "border-white/5"
        }`}
      >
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

        <div className="text-[#00CE67] font-bold text-xs tracking-[0.2em] uppercase mb-4 flex items-center gap-3">
          <span
            className={`block w-12 h-[1px] transition-all duration-500 ${isActive ? "bg-[#00CE67]" : "bg-white/10 w-4"}`}
          ></span>
          {data.tag}
        </div>

        <h3
          className={`text-3xl md:text-5xl font-bold mb-6 leading-tight tracking-tight transition-colors duration-500 ${isActive ? "text-white" : "text-white/40"}`}
        >
          {data.title}
        </h3>

        <p className="text-gray-400 text-lg md:text-xl mb-8 leading-relaxed font-light max-w-lg">
          {data.desc}
        </p>

        {data.hasButton ? (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: isActive ? 1 : 0, y: isActive ? 0 : 10 }}
          >
            <button
              onClick={onOpenModal}
              className="group relative px-8 py-4 bg-transparent border border-[#324CEA] text-white rounded-full text-xs font-bold uppercase tracking-widest overflow-hidden transition-all hover:border-[#00CE67] hover:shadow-[0_0_20px_rgba(0,206,103,0.3)]"
            >
              <span className="relative z-10 group-hover:text-[#111B22] transition-colors duration-300">
                Go to App
              </span>
              <div className="absolute inset-0 bg-[#00CE67] -translate-x-full group-hover:translate-x-0 transition-transform duration-300 ease-out" />
            </button>
          </motion.div>
        ) : (
          <p
            className={`text-sm text-gray-500 max-w-sm transition-opacity duration-500 ${isActive ? "opacity-100" : "opacity-0"}`}
          >
            {data.footer}
          </p>
        )}
      </motion.div>
    </div>
  );
}
