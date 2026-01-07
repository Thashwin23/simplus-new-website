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
    transition: { duration: 0.6, ease: "easeOut" }
  },
};

// Hover effect for the cards
const cardHoverVariants = {
  rest: { y: 0, boxShadow: "0 4px 20px rgba(0,0,0,0.03)" },
  hover: { 
    y: -5, 
    boxShadow: "0 20px 40px rgba(50,76,234,0.1)", // Subtle blue-tinted shadow
    borderColor: "rgba(50,76,234,0.3)", // Border turns slightly blue
    transition: { type: "spring", stiffness: 300, damping: 20 }
  }
};

export default function CustomerSatisfactionPolicy() {
  
  const policyPillars = [
    {
      icon: <PhoneOff className="w-6 h-6 text-[#324CEA]" />,
      title: "No Sales Team",
      desc: "We do not solicit business. No pesky calls, no begging for business."
    },
    {
      icon: <TrendingUp className="w-6 h-6 text-[#324CEA]" />,
      title: "No Speculation",
      desc: "We strictly avoid day trading, margin trading, derivatives, and commodities."
    },
    {
      icon: <Ban className="w-6 h-6 text-[#324CEA]" />,
      title: "No Hidden Agendas",
      desc: "No churning, no IPOs, no NFOs, and no flat transaction fees."
    },
    {
      icon: <ShieldCheck className="w-6 h-6 text-[#00CE67]" />, 
      title: "Client First",
      desc: "For us, the interest of the client comes first and last."
    }
  ];

  return (
    <section className="w-full py-24 px-6 md:px-12 bg-[#F8F9FA] overflow-hidden">
      <div className="max-w-[1400px] mx-auto">
        
        {/* --- SECTION HEADER --- */}
        <div className="mb-16 max-w-3xl">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex items-center gap-3 mb-4"
          >
            <div className="h-[2px] w-10 bg-[#324CEA]"></div>
            <span className="text-[#324CEA] font-bold tracking-[0.2em] uppercase text-xs">
              Our Ethos
            </span>
          </motion.div>
          
          <motion.h2 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-4xl md:text-5xl font-bold text-[#111B22] tracking-tight leading-tight"
          >
            Our Customer <br /> Satisfaction Policy.
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-start">
          
          {/* --- LEFT COLUMN: THE MANIFESTO --- */}
          <motion.div 
            className="lg:col-span-7 prose prose-lg max-w-none text-[#111B22]/80 font-light leading-relaxed space-y-8"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
          >
            <motion.p variants={itemVariants}>
              <strong className="text-[#111B22] font-semibold">We have no sales team.</strong> We have never had one. We will never have one. We do not solicit business. There never have been and never will be pesky calls from our office to anyone, much less unknown individuals, begging for business.
            </motion.p>
            
            <motion.p variants={itemVariants}>
              We get references from our existing clients. We will not hesitate to terminate a business relationship with a client if the need arises.
            </motion.p>
            
            {/* Highlighted Box with Scale Animation */}
            <motion.div 
              variants={itemVariants}
              whileHover={{ scale: 1.01 }} // Subtle expansion on hover
              className="bg-white p-8 rounded-2xl border-l-4 border-[#324CEA] shadow-sm my-8 relative overflow-hidden group"
            >
              {/* Subtle background decoration */}
              <div className="absolute top-0 right-0 w-24 h-24 bg-[#324CEA]/5 rounded-bl-full -mr-4 -mt-4 transition-transform group-hover:scale-150 duration-700"></div>
              
              <p className="italic text-[#111B22] font-medium m-0 relative z-10">
                "We do not do day trading, margin trading, derivatives and commodities. We do not entertain speculators. We have never done mutual fund New Fund Offers (NFO) even when the mutual fund NFO racket was at its height."
              </p>
            </motion.div>

            <motion.p variants={itemVariants}>
              We do not do equity Initial Public Offers (IPO) too. We do not churn mutual fund and equity portfolios. We do not charge for guidance. We welcomed the abolition of mutual fund entry loads. We do not collect flat mutual fund transaction fees.
            </motion.p>

            {/* The Closing Question & Answer */}
            <motion.div variants={itemVariants} className="pt-6 border-t border-gray-200">
              <h3 className="text-2xl font-bold text-[#111B22] mb-4">
                Can a firm like ours exist without customer satisfaction?
              </h3>
              <p className="text-lg">
                Our service standards are very simple and have been consistent in the past. For us, <span className="text-[#324CEA] font-bold bg-[#324CEA]/10 px-2 py-1 rounded">the interest of the client comes first and last.</span>
              </p>
            </motion.div>
          </motion.div>

          {/* --- RIGHT COLUMN: PILLAR CARDS --- */}
          <div className="lg:col-span-5">
            <motion.div 
              className="grid grid-cols-1 gap-6 sticky top-24"
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              {policyPillars.map((item, idx) => (
                <motion.div
                  key={idx}
                  variants={itemVariants}
                  // Apply specific hover interaction
                  initial="rest"
                  whileHover="hover"
                  animate="rest"
                >
                  <motion.div
                    variants={cardHoverVariants}
                    className="bg-white p-6 rounded-2xl border border-gray-100 flex items-start gap-5 cursor-default"
                  >
                    {/* Icon Container with subtle animation on card hover */}
                    <motion.div 
                      className="p-3 bg-gray-50 rounded-xl shrink-0"
                      variants={{
                        rest: { rotate: 0, scale: 1 },
                        hover: { rotate: [0, -10, 10, 0], scale: 1.1, transition: { duration: 0.5 } }
                      }}
                    >
                      {item.icon}
                    </motion.div>
                    
                    <div>
                      <h4 className="text-lg font-bold text-[#111B22] mb-1 group-hover:text-[#324CEA] transition-colors">
                        {item.title}
                      </h4>
                      <p className="text-sm text-gray-500 leading-relaxed">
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