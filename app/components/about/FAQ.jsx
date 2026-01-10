"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";

// --- Data (Kept same as before) ---
const faqData = [
  {
    id: 1,
    q: "Who is Simplus?",
    a: "Simplus is a financial consulting company; we provide simple, practical guidance rooted in knowledge and ethical practices. We are associates of Colaco & Aranha – a reputed investment services firm in Mangalore.",
  },
  {
    id: 2,
    q: "Who are your clients?",
    a: "We serve only retail clients, not institutional investors. We offer only qualitative, long-term investment solutions, with no room for speculation or quick success schemes.",
  },
  {
    id: 3,
    q: "How can you help me?",
    a: "We can help you assess and draw up a plan for meeting your family’s financial objectives.",
  },
  {
    id: 4,
    q: "What processes do you follow?",
    a: "Our operations are ethical, transparent and follow well-planned, systematic processes. Before signing-up with a customer, we acquaint him or her with our guidance policy and business philosophy, and share introductory reading material. Only after the customer has read the information and is convinced about working with us, do we initiate the next steps.",
  },
  {
    id: 5,
    q: "How can I truly benefit from your practical, ethical guidance?",
    a: "Adhere to the plan suggested, review it periodically, and most importantly, don’t tinker with it due to peer-pressure or the temptation of making a quick buck. Remember, the plans are designed to fulfill a particular goal and at a particular time.",
  },
];

// --- NEW: Entrance Animation Variants ---
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15, // Delay between items appearing
      delayChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30, scale: 0.98 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="w-full py-24 px-4 md:px-8 bg-white relative overflow-hidden font-sans">
      {/* --- Ambient Background --- */}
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

      <div className="max-w-[1300px] mx-auto relative z-10">
        {/* --- Header (Strict Layout Kept) --- */}
        <div className="relative pl-6 md:pl-8 border-l-4 border-[#324CEA] mb-16">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="block text-[#324CEA] font-bold tracking-[0.3em] text-xs uppercase mb-4">
              Support
            </span>
            <h1 className="text-5xl md:text-7xl font-bold text-[#111B22] leading-[0.9] tracking-tighter">
              Common <br /> Questions.
            </h1>
          </motion.div>
        </div>

        {/* --- FAQ List Container with Stagger Animation --- */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="flex flex-col gap-5 max-w-[950px]"
        >
          {faqData.map((item, index) => (
            <FaqItem
              key={item.id}
              item={item}
              isOpen={openIndex === index}
              onToggle={() => setOpenIndex(openIndex === index ? null : index)}
            />
          ))}
        </motion.div>
      </div>
    </section>
  );
}

/**
 * Single FAQ Item Component with Leaf Style & Animation
 */
function FaqItem({ item, isOpen, onToggle }) {
  return (
    <motion.div
      layout
      variants={itemVariants} // Apply entrance animation variant
      onClick={onToggle}
      initial={false}
      animate={{
        backgroundColor: isOpen ? "#FFFFFF" : "#F8F9FB",
        borderColor: isOpen ? "#324CEA" : "transparent",
        boxShadow: isOpen
          ? "0px 15px 40px -10px rgba(50, 76, 234, 0.15)"
          : "none",
      }}
      whileHover={{ scale: isOpen ? 1 : 1.01, y: isOpen ? 0 : -2 }} // Subtle hover lift when closed
      transition={{ duration: 0.3 }}
      // NEW: Leaf Style Border Radius (TL/BR small, TR/BL large)
      className={`relative border-2 rounded-tl-2xl rounded-br-2xl rounded-tr-[3.5rem] rounded-bl-[3.5rem] overflow-hidden cursor-pointer group transition-all ${
        !isOpen && "hover:bg-[#F0F2F5] hover:border-gray-200"
      }`}
    >
      {/* Question Header */}
      <motion.div
        layout
        className="p-6 md:p-8 flex items-center justify-between gap-6"
      >
        <h3
          className={`text-lg md:text-xl font-bold leading-tight transition-colors duration-300 pr-8 ${
            isOpen
              ? "text-[#324CEA]"
              : "text-[#111B22] group-hover:text-[#324CEA]"
          }`}
        >
          {item.q}
        </h3>

        {/* Animated Icon Button */}
        <div className="shrink-0 relative w-12 h-12">
          <motion.div
            className={`absolute inset-0 rounded-full flex items-center justify-center border-2 transition-all duration-300 ${
              isOpen
                ? "bg-[#324CEA] border-[#324CEA] text-white rotate-180 shadow-md shadow-[#324CEA]/30"
                : "bg-white border-gray-200 text-gray-400 group-hover:border-[#324CEA] group-hover:text-[#324CEA] group-hover:bg-[#324CEA]/5"
            }`}
          >
            {/* Using just Minus and rotating the container is smoother than swapping icons */}
            <Minus
              className="w-5 h-5 transition-transform duration-300"
              strokeWidth={3}
            />
            {/* Absolute Plus icon that fades out when open */}
            <motion.div
              initial={{ opacity: 1, rotate: 90 }}
              animate={{ opacity: isOpen ? 0 : 1, rotate: isOpen ? 0 : 90 }}
              transition={{ duration: 0.3 }}
              className="absolute inset-0 flex items-center justify-center"
            >
              <Minus className="w-5 h-5" strokeWidth={3} />
            </motion.div>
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
            transition={{ duration: 0.4, ease: [0.04, 0.62, 0.23, 0.98] }} // Smoother spring-like ease
          >
            <div className="px-6 md:px-8 pb-8 pt-0 relative z-10">
              {/* Decorative subtle background shape for open state */}
              <div className="absolute bottom-0 left-0 w-full h-24 bg-gradient-to-t from-[#324CEA]/5 to-transparent -z-10 opacity-50 pointer-events-none rounded-bl-[3.5rem]" />

              {/* Decorative Line */}
              <motion.div
                initial={{ width: 0, opacity: 0 }}
                animate={{ width: "100%", opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="h-[1px] bg-gradient-to-r from-[#324CEA]/30 via-[#324CEA]/10 to-transparent mb-5"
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
