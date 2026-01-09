"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus, MessageCircleQuestion } from "lucide-react";

// --- Mock Data ---
const faqData = [
  {
    id: 1,
    q: "How does the investment verification process work?",
    a: "We verify your identity using PAN and Aadhaar details to ensure compliance with regulatory standards. This process is seamless and ensures your investments are secure.",
  },
  {
    id: 2,
    q: "Is my bank account information secure?",
    a: "Absolutely. We use industry-grade encryption (AES-256) to link your bank account. We do not store your banking login credentials, and the link is used solely for secure deposits and withdrawals.",
  },
  {
    id: 3,
    q: "Can I withdraw my money at any time?",
    a: "Yes, most of our investment plans offer high liquidity. You can request a withdrawal at any time, and the funds will be credited to your linked bank account within 1-3 business days.",
  },
  {
    id: 4,
    q: "What kind of returns can I expect?",
    a: "We aim for optimum returns by balancing risk and reward. While past performance is not a guarantee of future results, our philosophy focuses on beating inflation and generating long-term wealth.",
  },
  {
    id: 5,
    q: "Do you offer advisory services for beginners?",
    a: "Yes! Our platform is designed for both beginners and experts. We provide guided investment paths, educational resources, and behavioral coaching to help you avoid common financial pitfalls.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="w-full py-24 px-4 md:px-8 bg-white relative overflow-hidden font-sans">
      {/* --- 1. ANIMATED BACKGROUND BLOBS (Removes "Dullness") --- */}
      <div className="absolute inset-0 pointer-events-none">
        <motion.div
          animate={{
            x: [0, 100, 0],
            y: [0, -50, 0],
            scale: [1, 1.2, 1],
          }}
          transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
          className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#324CEA]/5 rounded-full blur-[100px]"
        />
        <motion.div
          animate={{
            x: [0, -80, 0],
            y: [0, 60, 0],
            scale: [1, 1.3, 1],
          }}
          transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
          className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-[#00CE67]/5 rounded-full blur-[120px]"
        />
      </div>

      <div className="max-w-[900px] mx-auto relative z-10">
        {/* --- Header --- */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gray-50 text-[#324CEA] text-[11px] font-extrabold uppercase tracking-[0.2em] border border-gray-100 mb-6 shadow-sm"
          >
            <MessageCircleQuestion className="w-4 h-4" />
            <span>Support</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-6xl font-black text-[#111B22] tracking-tighter mb-4"
          >
            Common{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#324CEA] to-blue-400">
              Questions
            </span>
          </motion.h2>
        </div>

        {/* --- FAQ List --- */}
        <div className="flex flex-col gap-4">
          {faqData.map((item, index) => (
            <FaqItem
              key={item.id}
              item={item}
              isOpen={openIndex === index}
              onToggle={() => setOpenIndex(openIndex === index ? null : index)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

/**
 * Single FAQ Item Component
 * Uses `layout` prop for smooth physics-based resizing
 */
function FaqItem({ item, isOpen, onToggle }) {
  return (
    <motion.div
      layout // KEY: Allows the card to animate its layout changes smoothly
      onClick={onToggle}
      initial={false}
      animate={{
        backgroundColor: isOpen ? "#FFFFFF" : "#F8F9FB",
        borderColor: isOpen ? "#324CEA" : "transparent",
        boxShadow: isOpen
          ? "0px 10px 40px -10px rgba(50, 76, 234, 0.15)"
          : "none",
      }}
      transition={{ duration: 0.3 }}
      className={`relative border-2 rounded-[1.5rem] overflow-hidden cursor-pointer group ${
        !isOpen && "hover:bg-gray-100"
      }`}
    >
      {/* Question Header */}
      <motion.div
        layout
        className="p-6 md:p-8 flex items-center justify-between gap-6"
      >
        <h3
          className={`text-lg md:text-xl font-bold leading-tight transition-colors duration-300 ${
            isOpen ? "text-[#324CEA]" : "text-[#111B22]"
          }`}
        >
          {item.q}
        </h3>

        {/* Animated Icon Button */}
        <div className="shrink-0 relative w-10 h-10">
          <motion.div
            className={`absolute inset-0 rounded-full flex items-center justify-center border-2 transition-colors duration-300 ${
              isOpen
                ? "bg-[#324CEA] border-[#324CEA] text-white"
                : "bg-white border-gray-200 text-gray-400 group-hover:border-[#324CEA]/50"
            }`}
          >
            <AnimatePresence mode="wait">
              {isOpen ? (
                <motion.div
                  key="minus"
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <Minus className="w-5 h-5" strokeWidth={3} />
                </motion.div>
              ) : (
                <motion.div
                  key="plus"
                  initial={{ rotate: 90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: -90, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <Plus className="w-5 h-5" strokeWidth={3} />
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </motion.div>

      {/* Answer Content */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
          >
            <div className="px-6 md:px-8 pb-8 pt-0">
              {/* Decorative Line */}
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: "100%" }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="h-[1px] bg-gradient-to-r from-[#324CEA]/20 to-transparent mb-4"
              />
              <p className="text-gray-600 text-base md:text-lg leading-relaxed font-medium">
                {item.a}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
