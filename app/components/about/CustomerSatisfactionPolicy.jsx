"use client";

import React from "react";
import { motion } from "framer-motion";
import { ShieldCheck, PhoneOff, TrendingUp, Ban } from "lucide-react";

// --- ANIMATION VARIANTS ---

// Orchestrates the timing of children elements
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15, // Delay between each child
      delayChildren: 0.2,
    },
  },
};

// The animation for individual text blocks/cards
const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

// Hover effect for the cards
const cardHoverVariants = {
  rest: { y: 0, boxShadow: "0 4px 20px rgba(0,0,0,0.03)" },
  hover: {
    y: -5,
    boxShadow: "0 20px 40px rgba(50,76,234,0.1)", // Subtle blue-tinted shadow
    borderColor: "rgba(50,76,234,0.3)", // Border turns slightly blue
    transition: { type: "spring", stiffness: 300, damping: 20 },
  },
};

export default function CustomerSatisfactionPolicy() {
  const policyPillars = [
    {
      icon: <PhoneOff className="w-6 h-6 text-[#324CEA]" />,
      title: "No Sales Team",
      desc: "We do not solicit business. No pesky calls, no begging for business.",
    },
    {
      icon: <TrendingUp className="w-6 h-6 text-[#324CEA]" />,
      title: "No Speculation",
      desc: "We strictly avoid day trading, margin trading, derivatives, and commodities.",
    },
    {
      icon: <Ban className="w-6 h-6 text-[#324CEA]" />,
      title: "No Hidden Agendas",
      desc: "No churning, no IPOs, no NFOs, and no flat transaction fees.",
    },
    {
      icon: <ShieldCheck className="w-6 h-6 text-[#00CE67]" />,
      title: "Client First",
      desc: "For us, the interest of the client comes first and last.",
    },
  ];

  return (
    <section className="w-full py-24 px-6 md:px-12 bg-[#F8F9FA] overflow-hidden font-sans">
      <div className="max-w-[1300px] mx-auto">
        {/* --- SECTION HEADER (STRICT STYLE) --- */}
        <div className="relative pl-6 md:pl-8 border-l-4 border-[#324CEA] mb-16">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="block text-[#324CEA] font-bold tracking-[0.3em] text-xs uppercase mb-4">
              Our Ethos
            </span>
            <h1 className="text-5xl md:text-7xl font-bold text-[#111B22] leading-[0.9] tracking-tighter">
              Customer <br /> Satisfaction.
            </h1>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-start">
          {/* --- LEFT COLUMN: THE MANIFESTO --- */}
          <motion.div
            className="lg:col-span-7 prose prose-lg max-w-none text-gray-600 font-normal leading-relaxed space-y-8"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
          >
            <motion.p variants={itemVariants}>
              <strong className="text-[#111B22] font-bold text-xl block mb-2">
                We have no sales team.
              </strong>
              We have never had one. We will never have one. We do not solicit
              business. There never have been and never will be pesky calls from
              our office to anyone, much less unknown individuals, begging for
              business.
            </motion.p>

            <motion.p variants={itemVariants}>
              We get references from our existing clients. We will not hesitate
              to terminate a business relationship with a client if the need
              arises.
            </motion.p>

            {/* Highlighted Quote Box */}
            <motion.div
              variants={itemVariants}
              className="bg-white p-8 rounded-[2rem] border border-gray-100 shadow-xl shadow-[#324CEA]/5 relative overflow-hidden group"
            >
              {/* Quote Icon Background */}
              <div className="absolute top-4 right-6 text-9xl font-serif text-[#324CEA]/5 pointer-events-none select-none">
                "
              </div>

              <p className="italic text-[#111B22] font-medium m-0 relative z-10 text-lg">
                We do not do day trading, margin trading, derivatives and
                commodities. We do not entertain speculators. We have never done
                mutual fund New Fund Offers (NFO) even when the mutual fund NFO
                racket was at its height.
              </p>
            </motion.div>

            <motion.p variants={itemVariants}>
              We do not do equity Initial Public Offers (IPO) too. We do not
              churn mutual fund and equity portfolios. We do not charge for
              guidance. We welcomed the abolition of mutual fund entry loads. We
              do not collect flat mutual fund transaction fees.
            </motion.p>

            {/* The Closing Question & Answer */}
            <motion.div
              variants={itemVariants}
              className="pt-8 border-t border-gray-200"
            >
              <h3 className="text-2xl font-bold text-[#111B22] mb-4">
                Can a firm like ours exist without customer satisfaction?
              </h3>
              <p className="text-lg">
                Our service standards are very simple and have been consistent
                in the past. For us,{" "}
                <span className="text-[#324CEA] font-bold bg-[#324CEA]/10 px-2 py-1 rounded">
                  the interest of the client comes first and last.
                </span>
              </p>
            </motion.div>
          </motion.div>

          {/* --- RIGHT COLUMN: PILLAR CARDS (STICKY) --- */}
          <div className="lg:col-span-5">
            <motion.div
              className="grid grid-cols-1 gap-5 sticky top-24"
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              {policyPillars.map((item, idx) => (
                <motion.div
                  key={idx}
                  variants={itemVariants}
                  initial="rest"
                  whileHover="hover"
                  animate="rest"
                >
                  <motion.div
                    variants={cardHoverVariants}
                    className="bg-white p-6 rounded-2xl border border-gray-100 flex items-start gap-5 cursor-default transition-all duration-300"
                  >
                    {/* Icon Container with animation */}
                    <motion.div
                      className="w-12 h-12 flex items-center justify-center bg-gray-50 rounded-xl shrink-0 group-hover:bg-[#324CEA]/10 transition-colors"
                      variants={{
                        rest: { rotate: 0, scale: 1 },
                        hover: {
                          rotate: [0, -10, 10, 0],
                          scale: 1.1,
                          transition: { duration: 0.4 },
                        },
                      }}
                    >
                      {item.icon}
                    </motion.div>

                    <div>
                      <h4 className="text-lg font-bold text-[#111B22] mb-1 group-hover:text-[#324CEA] transition-colors">
                        {item.title}
                      </h4>
                      <p className="text-sm text-gray-500 leading-relaxed font-medium">
                        {item.desc}
                      </p>
                    </div>
                  </motion.div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
