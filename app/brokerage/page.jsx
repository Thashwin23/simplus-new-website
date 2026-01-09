"use client";

import React from "react";
import { motion } from "framer-motion";
import { FileText, Download, ArrowUpRight } from "lucide-react";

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
        {/* === Page Header === */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-12 md:mb-16 max-w-2xl"
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="h-1 w-10 bg-[#324CEA] rounded-full" />
            <span className="text-[#324CEA] font-bold tracking-widest text-xs uppercase">
              Transparency First
            </span>
          </div>
          <h1 className="text-4xl md:text-5xl font-black text-[#111B22] tracking-tight mb-4">
            Brokerage Structure
          </h1>
          <p className="text-gray-500 text-lg">
            Access detailed breakdowns of all charges, fees, and taxes
            associated with your trading and investment journey.
          </p>
        </motion.div>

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

// --- Sub-Component: Glossy PDF Card (No Link) ---
function PdfCard({ data }) {
  return (
    <motion.div
      variants={cardVariants}
      whileHover={{ y: -8 }}
      className="group relative bg-white rounded-[2rem] p-8 shadow-sm hover:shadow-[0_20px_40px_-15px_rgba(50,76,234,0.15)] border border-gray-100 hover:border-[#324CEA]/30 transition-all duration-300 flex flex-col justify-between h-full overflow-hidden cursor-default"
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

      {/* Bottom Action Section (Visual Only) */}
      <div className="relative z-10 mt-8 pt-6 border-t border-gray-100 group-hover:border-[#324CEA]/10 transition-colors duration-300 flex items-center justify-between">
        <span className="text-xs font-bold text-gray-400 group-hover:text-[#324CEA] uppercase tracking-widest transition-colors duration-300">
          View Document
        </span>

        <div className="relative w-8 h-8">
          {/* Initial Arrow */}
          <div className="absolute inset-0 flex items-center justify-center transition-all duration-300 group-hover:translate-x-4 group-hover:opacity-0">
            <ArrowUpRight className="w-5 h-5 text-gray-300" />
          </div>
          {/* Hover Download Icon */}
          <div className="absolute inset-0 flex items-center justify-center transition-all duration-300 -translate-x-4 opacity-0 group-hover:translate-x-0 group-hover:opacity-100">
            <Download className="w-5 h-5 text-[#324CEA]" />
          </div>
        </div>
      </div>
    </motion.div>
  );
}
