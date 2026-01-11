"use client";

import React from "react";
import { motion } from "framer-motion";
import { FileText, ArrowUpRight } from "lucide-react";

// --- Mock Data ---
const pdfData = [
  {
    name: "Equity Brokerage",
    description: "Detailed structure for all equity trading charges.",
    tag: "POPULAR",
  },
  {
    name: "Futures & Options",
    description: "Brokerage details for F&O (Derivatives) segments.",
  },
  {
    name: "Commodity Charges",
    description: "Complete charge list for commodity trading.",
  },
  {
    name: "Currency Derivatives",
    description: "Fee structure for currency (FX) derivatives.",
  },
  {
    name: "Depository (DP) Charges",
    description: "All Depository Participant charges explained.",
  },
  {
    name: "Mutual Fund Fees",
    description: "Fee schedule for mutual fund investments.",
  },
];

// --- Animation Variants ---
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: "spring", stiffness: 50, damping: 20 },
  },
};

export default function BrokeragePage() {
  return (
    <div className="min-h-screen bg-[#F0F2F5] relative font-sans overflow-hidden">
      {/* Background Ambience (Glossy Top Fade) */}
      <div className="absolute top-0 left-0 w-full h-[500px] bg-gradient-to-b from-white to-transparent pointer-events-none" />

      {/* Subtle Mesh Gradients */}
      <div className="absolute top-[-10%] right-[-5%] w-[600px] h-[600px] bg-[#324CEA]/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-[10%] left-[-10%] w-[500px] h-[500px] bg-[#00CE67]/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-[1400px] mx-auto px-6 md:px-12 pt-32 md:pt-40 pb-20 relative z-10">
        {/* === UPDATED: Left-Border Split Header === */}
        <div className="mb-20 flex flex-col lg:flex-row lg:items-end justify-between gap-10 border-b border-gray-200 pb-10">
          <div className="relative pl-6 md:pl-8 border-l-[6px] border-[#324CEA]">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <span className="block text-[#324CEA] font-bold tracking-[0.3em] text-xs uppercase mb-4">
                Transparency First
              </span>
              <h1 className="text-5xl md:text-7xl font-bold text-[#111B22] leading-[0.9] tracking-tighter">
                Brokerage <br /> Structure.
              </h1>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="max-w-xl"
          >
            <p className="text-xl md:text-2xl text-gray-500 font-light leading-relaxed">
              Clear, upfront pricing with no hidden costs.{" "}
              <span className="text-[#111B22] font-medium">
                Detailed breakdowns
              </span>{" "}
              of all charges, fees, and taxes for your investment journey.
            </p>
          </motion.div>
        </div>
        {/* === END Header === */}

        {/* === Card Grid === */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {pdfData.map((pdf, index) => (
            <PdfCard key={index} data={pdf} />
          ))}
        </motion.div>
      </div>
    </div>
  );
}

// --- Sub-Component: Glossy PDF Card (View Only) ---
function PdfCard({ data }) {
  return (
    <motion.div
      variants={cardVariants}
      whileHover={{ y: -8 }}
      className="group relative bg-white rounded-[2rem] p-8 shadow-sm hover:shadow-[0_20px_40px_-15px_rgba(50,76,234,0.15)] border border-gray-100 hover:border-[#324CEA]/30 transition-all duration-300 flex flex-col justify-between h-full overflow-hidden cursor-pointer"
    >
      {/* Decorative Gradient Shine on Hover */}
      <div className="absolute inset-0 bg-gradient-to-br from-white via-transparent to-[#324CEA]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

      {/* Top Section */}
      <div className="relative z-10">
        <div className="flex justify-between items-start mb-6">
          {/* Glassy Icon Container */}
          <div className="w-14 h-14 rounded-2xl bg-[#F8F9FB] border border-gray-200 group-hover:bg-[#324CEA] group-hover:border-[#324CEA] transition-colors duration-300 flex items-center justify-center text-[#324CEA] group-hover:text-white shadow-inner">
            <FileText className="w-7 h-7" strokeWidth={2} />
          </div>

          {/* Optional Tag */}
          {data.tag && (
            <span className="px-3 py-1 bg-[#00CE67]/10 text-[#00CE67] text-[10px] font-bold tracking-wider uppercase rounded-full border border-[#00CE67]/20">
              {data.tag}
            </span>
          )}
        </div>

        <h3 className="text-xl font-bold text-[#111B22] mb-2 group-hover:text-[#324CEA] transition-colors duration-300">
          {data.name}
        </h3>
        <p className="text-gray-500 text-sm leading-relaxed">
          {data.description}
        </p>
      </div>

      {/* Bottom Action Section (View Only) */}
      <div className="relative z-10 mt-8 pt-6 border-t border-gray-100 group-hover:border-[#324CEA]/10 transition-colors duration-300 flex items-center justify-between">
        <span className="text-xs font-bold text-gray-400 group-hover:text-[#324CEA] uppercase tracking-widest transition-colors duration-300">
          View Details
        </span>

        {/* Action Button */}
        <div className="w-10 h-10 rounded-full bg-gray-50 border border-gray-100 flex items-center justify-center group-hover:bg-[#324CEA] group-hover:border-[#324CEA] transition-all duration-300">
          <ArrowUpRight className="w-5 h-5 text-gray-400 group-hover:text-white transition-colors duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </div>
      </div>
    </motion.div>
  );
}
