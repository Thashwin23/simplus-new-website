"use client";

import React, { useState, useEffect } from "react";
import { createPortal } from "react-dom";
// import Link from "next/link"; // [UNCOMMENT THIS WHEN UPDATED]
import { motion, AnimatePresence } from "framer-motion";
import { FileText, ArrowUpRight, X } from "lucide-react";

// --- DATA CONFIGURATION ---
const pdfData = [
  { name: "Kotak", url: "/pdf-viewer?file=Kotak.pdf" },
  { name: "Sundaram", url: "/pdf-viewer?file=Sundaram.pdf" },
  { name: "TATA", url: "/pdf-viewer?file=TATA.pdf" },
  { name: "Nippon India", url: "/pdf-viewer?file=Nippon%20India.pdf" },
  { name: "Bandhan", url: "/pdf-viewer?file=Bandhan.pdf" },
  { name: "HDFC", url: "/pdf-viewer?file=HDFC.pdf" },
  {
    name: "Franklin Templeton",
    url: "/pdf-viewer?file=Franklin%20Templeton.pdf",
  },
  { name: "ICICI Prudential", url: "/pdf-viewer?file=ICICI%20Prudential.pdf" },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.2 },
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
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const renderModal = () => (
    <AnimatePresence>
      {isModalOpen && (
        <div className="fixed inset-0 z-[99999] flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-[#0a0f14]/60 backdrop-blur-sm"
            onClick={() => setIsModalOpen(false)}
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="relative w-full max-w-sm bg-white rounded-2xl overflow-hidden shadow-2xl z-[100000] p-10 text-center"
          >
            <button
              onClick={() => setIsModalOpen(false)}
              className="absolute top-3 right-3 p-1.5 rounded-full text-gray-400 hover:bg-gray-100 transition-colors"
            >
              <X size={18} />
            </button>

            <h3 className="text-xl font-bold text-[#111B22]">
              Will be updated soon
            </h3>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );

  return (
    <div className="min-h-screen bg-[#F0F2F5] relative font-sans overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-[500px] bg-gradient-to-b from-white to-transparent pointer-events-none" />

      <div className="max-w-[1400px] mx-auto px-6 md:px-12 pt-24 md:pt-40 pb-16 md:pb-20 relative z-10">
        {/* Header */}
        <div className="mb-12 md:mb-20 flex flex-col lg:flex-row lg:items-end justify-between gap-6 md:gap-10 border-b border-gray-200 pb-8 md:pb-10">
          <div className="relative pl-6 md:pl-8 border-l-[6px] border-[#324CEA]">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
            >
              <span className="block text-[#324CEA] font-bold tracking-[0.25em] text-[10px] md:text-xs uppercase mb-3">
                Transparency First
              </span>
              <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold text-[#111B22] leading-[1] md:leading-[0.9] tracking-tighter">
                Brokerage <br /> Structure.
              </h1>
            </motion.div>
          </div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-xl"
          >
            <p className="text-base md:text-2xl text-gray-500 font-light leading-relaxed">
              Clear, upfront pricing with no hidden costs.{" "}
              <span className="text-[#111B22] font-medium">
                Detailed breakdowns
              </span>{" "}
              of charges and fees.
            </p>
          </motion.div>
        </div>

        {/* Card Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {pdfData.map((pdf, index) => (
            <PdfCard
              key={index}
              data={pdf}
              onCardClick={() => setIsModalOpen(true)}
            />
          ))}
        </motion.div>
      </div>

      {mounted && createPortal(renderModal(), document.body)}
    </div>
  );
}

// --- SUB-COMPONENT: PDF CARD ---
function PdfCard({ data, onCardClick }) {
  return (
    /* [UNCOMMENT THE <Link> TAGS BELOW WHEN PDFS ARE READY] */
    /* <Link href={data.url} target="_blank" rel="noopener noreferrer"> */
    <motion.div
      onClick={onCardClick}
      variants={cardVariants}
      whileHover={{ y: -8 }}
      className="group relative bg-white rounded-[1.5rem] md:rounded-[2rem] p-6 md:p-8 shadow-sm border border-gray-100 hover:border-[#324CEA]/30 transition-all duration-300 flex flex-col justify-between h-full overflow-hidden cursor-pointer"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-white via-transparent to-[#324CEA]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

      <div className="relative z-10">
        <div className="mb-5 md:mb-6">
          <div className="w-12 h-12 md:w-14 md:h-14 rounded-xl md:rounded-2xl bg-[#F8F9FB] border border-gray-200 group-hover:bg-[#324CEA] group-hover:border-[#324CEA] transition-colors duration-300 flex items-center justify-center text-[#324CEA] group-hover:text-white shadow-inner">
            <FileText className="w-6 h-6 md:w-7 md:h-7" />
          </div>
        </div>
        <h3 className="text-lg md:text-xl font-bold text-[#111B22] mb-1 group-hover:text-[#324CEA] transition-colors">
          {data.name}
        </h3>
      </div>

      <div className="relative z-10 mt-6 md:mt-8 pt-5 md:pt-6 border-t border-gray-100 group-hover:border-[#324CEA]/10 flex items-center justify-between">
        <span className="text-[10px] md:text-xs font-bold text-gray-400 group-hover:text-[#324CEA] uppercase tracking-widest">
          View Structure
        </span>
        <div className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-gray-50 border border-gray-100 flex items-center justify-center group-hover:bg-[#324CEA] transition-all duration-300">
          <ArrowUpRight className="w-4 h-4 text-gray-400 group-hover:text-white" />
        </div>
      </div>
    </motion.div>
    /* </Link> */
  );
}
