"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2, Star, ShieldCheck } from "lucide-react";

// --- DATA CONFIGURATION ---
const mentorsAssociatesData = [
  {
    name: "Gerard Colaco",
    role: "Mentor",
    image: "/assets/teams/Gerard Colaco - Mentor.jpg",
    bio: "Guiding principles and ethical standards for long-term wealth preservation.",
  },
  {
    name: "Reginald Aranha",
    role: "Mentor",
    image: "/assets/teams/Reginald Aranha - Mentor.jpg",
    bio: "Expertise in strategic financial planning and legacy management.",
  },
];

const mentorsTrainersData = [
  {
    name: "Amit Trivedi",
    role: "Mentor & Trainer",
    image: "/assets/teams/Amit Trivedi - Mentor & Trainer.jpg",
    bio: "Renowned financial trainer specializing in behavioral finance and investment psychology.",
    objectPosition: "center 40%",
  },
  {
    name: "Harish Rao",
    role: "Mentor & Trainer",
    image: "/assets/teams/Harish Rao - Mentor & Trainer.jpg",
    bio: "Expert mentor guiding the team through complex market dynamics and strategies.",
  },
];

const leadershipData = [
  {
    name: "Deepak K Rao",
    role: "Founder & Director",
    image: "/assets/teams/Deepak K Rao - Founder & Director.jpg",
    bio: "Visionary leader with over 20 years of expertise in wealth management and strategic planning.",
    objectPosition: "center center",
  },
  {
    name: "Padmashree Jain",
    role: "Director",
    image: "/assets/teams/Padmashree Jain - Director.jpg",
    bio: "Driving operational excellence and fostering a culture of client-centric service.",
  },
];

const clientServiceData = [
  {
    name: "Deeksha Shetty",
    role: "Head - Client Service",
    image: "/assets/teams/Deeksha Shetty - Head - Client Service.jpg",
    bio: "Ensuring seamless client experiences and leading the service team with dedication.",
  },
  {
    name: "Nireeksha Karkera",
    role: "Client Service",
    image: "/assets/teams/Nireeksha Karkera - Client Service.jpg",
    bio: "Committed to resolving client queries efficiently and maintaining high service standards.",
  },
  {
    name: "Pooja J Poojary",
    role: "Client Service",
    image: "/assets/teams/Pooja J Poojary - Client Service.jpg",
    bio: "Focused on delivering precise and timely support to our valued clients.",
  },
  {
    name: "Revathi Rajasekar",
    role: "Client Service",
    image: "/assets/teams/Revathi Rajasekar - Client Service.jpg",
    bio: "Passionate about building strong relationships and ensuring client satisfaction.",
  },
];

const techPartnersData = [
  {
    name: "Tikanga Private Limited",
    role: "Technology Partner",
    image:
      "https://framerusercontent.com/images/ked7LYSWzWQ9IrFeiMNjDqeIb3k.png?scale-down-to=512",
    bio: "We help startups and product-first businesses build MVPs, scale products, and turn bold ideas into market-ready solutions.",
    objectPosition: "center center",
  },
];

const consultantsData = [
  {
    name: "Lizzel",
    role: "IT Consultant",
    image:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400",
    bio: "Strategic technology consulting to optimize digital workflows.",
  },
];

// --- ANIMATION VARIANTS ---
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.1,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: "spring", stiffness: 50, damping: 20 },
  },
};

const imageHoverVariants = {
  rest: { scale: 1, filter: "grayscale(10%)" },
  hover: {
    scale: 1.05,
    filter: "grayscale(0%)",
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

const overlayVariants = {
  rest: { y: "100%" },
  hover: {
    y: 0,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
  },
};

const titleVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

export default function OurTeam() {
  return (
    <div className="w-full min-h-screen bg-white pb-20 overflow-hidden relative z-10 font-sans">
      <div className="max-w-[1400px] mx-auto relative mt-20 px-6 md:px-12">
        {/* --- MAIN HEADER --- */}
        <div className="mb-20 flex flex-col lg:flex-row lg:items-end justify-between gap-6 md:gap-10 border-b border-gray-100 pb-10">
          <div className="relative pl-6 md:pl-8 border-l-[6px] border-[#324CEA]">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <span className="block text-[#324CEA] font-bold tracking-[0.25em] text-sm uppercase mb-3 md:mb-4">
                The People
              </span>
              <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold text-[#111B22] leading-[1.1] tracking-tight">
                Our <br /> Team.
              </h1>
            </motion.div>
          </div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="max-w-xl"
          >
            <p className="text-base md:text-2xl text-gray-500 font-light leading-relaxed">
              Meet the minds behind the mission.{" "}
              <span className="text-[#111B22] font-medium">
                A collective of experts
              </span>{" "}
              dedicated to securing your financial legacy.
            </p>
          </motion.div>
        </div>

        {/* 1. Mentors & Associates */}
        <SectionGrid
          title="Mentors & Associates"
          data={mentorsAssociatesData}
        />

        {/* --- COLACO & ARANHA SECTION --- */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="bg-[#F8F9FA] rounded-[2rem] md:rounded-[3rem] p-6 md:p-14 mb-24 border border-gray-100 relative overflow-hidden shadow-lg"
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-[#324CEA]/5 rounded-bl-full pointer-events-none" />

          <div className="relative z-10">
            <div className="mb-10 max-w-3xl">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-8 h-[2px] bg-[#324CEA]"></div>
                <span className="text-[#324CEA] font-bold tracking-widest text-sm uppercase">
                  Strategic Partners
                </span>
              </div>
              <h2 className="text-2xl md:text-4xl font-bold text-[#111B22] mb-6">
                Colaco & Aranha
              </h2>
              <p className="text-gray-600 text-base md:text-xl leading-relaxed">
                Colaco & Aranha is a reputed investment services firm in
                Mangalore, which keeps things clear, honest and simple. Since
                1985, the firm has been:
              </p>
            </div>

            <div className="grid lg:grid-cols-2 gap-8 md:gap-12">
              <div className="bg-white p-6 md:p-8 rounded-3xl shadow-sm border border-gray-100">
                <ul className="space-y-6">
                  <li className="flex gap-4">
                    <div className="w-10 h-10 rounded-full bg-[#324CEA]/10 flex items-center justify-center text-[#324CEA] shrink-0">
                      <Star className="w-5 h-5" />
                    </div>
                    <p className="text-gray-700 text-base md:text-lg leading-relaxed">
                      Providing simple, practical, ethical guidance solely based
                      on the single most important criterion:{" "}
                      <strong className="text-[#111B22]">
                        the client’s interest.
                      </strong>
                    </p>
                  </li>
                  <li className="flex gap-4">
                    <div className="w-10 h-10 rounded-full bg-[#324CEA]/10 flex items-center justify-center text-[#324CEA] shrink-0">
                      <ShieldCheck className="w-5 h-5" />
                    </div>
                    <p className="text-gray-700 text-base md:text-lg leading-relaxed">
                      Empowering common investors through financial literacy and
                      financial responsibility.
                    </p>
                  </li>
                </ul>

                <div className="mt-8 pt-6 border-t border-gray-100">
                  <a
                    href="https://colacoaranha.in/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-[#324CEA] hover:text-[#1e2a9e] text-sm font-bold tracking-wide uppercase group"
                  >
                    Visit Website
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </a>
                </div>
              </div>

              <div>
                <h3 className="text-lg md:text-xl font-bold text-[#111B22] mb-6">
                  The firm’s guidance services are:
                </h3>
                <ul className="space-y-4">
                  {[
                    "Based on expertise, which is constantly upgraded. The firm is equipped to handle most problems a common investor could face.",
                    "Not just competent but also honest. It’s always ‘client-first’.",
                    "Focussed on quality-driven and long-term investors. The firm does not entertain speculators.",
                    "Completely non-intrusive. No sales calls. No referral requests. In fact, Colaco & Aranha has never had a marketing team.",
                    "Professional, transparent and accountable.",
                  ].map((item, idx) => (
                    <li key={idx} className="flex gap-4 items-start group">
                      <CheckCircle2 className="w-5 h-5 text-[#324CEA] mt-1 shrink-0 group-hover:scale-110 transition-transform" />
                      <span className="text-gray-600 leading-relaxed text-base">
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Sections */}
        <SectionGrid title="Mentors & Trainers" data={mentorsTrainersData} />
        <SectionGrid title="Leadership" data={leadershipData} />
        <SectionGrid title="Client Service Team" data={clientServiceData} />

        {/* --- BOTTOM SPLIT SECTION --- */}
        <div className="mt-24 border-t border-gray-100 pt-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
            <SectionGrid
              title="Technology Partners"
              data={techPartnersData}
              isNested={true}
            />
            <SectionGrid
              title="IT Consultants"
              data={consultantsData}
              isNested={true}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

// --- UPDATED SECTIONGRID WITH STRICT WIDTH MATCHING ---

function SectionGrid({ title, data, isNested = false }) {
  if (!data || data.length === 0) return null;

  // KEY FIX:
  // If NOT nested: lg:grid-cols-4 (4 items per row across full width)
  // If Nested: lg:grid-cols-2 (2 items per row across HALF width)
  //
  // Math:
  // Full screen / 4 = 25% width per card
  // Half screen / 2 = 25% width per card
  // This ensures the visual width of cards is identical in both sections.

  const gridClasses = isNested
    ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-2"
    : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4";

  return (
    <div className={isNested ? "mb-0 w-full" : "mb-20 w-full"}>
      <motion.div
        variants={titleVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-50px" }}
        className="flex items-center gap-4 mb-10"
      >
        {!isNested && <div className="h-[1px] w-8 bg-[#324CEA]"></div>}
        <h3 className="text-xl md:text-2xl font-bold text-[#111B22]">
          {title}
        </h3>
        <div className="h-[1px] flex-1 bg-gray-100"></div>
      </motion.div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className={`grid gap-8 ${gridClasses} justify-items-start`}
      >
        {data.map((member, index) => (
          <TeamCard key={index} member={member} />
        ))}
      </motion.div>
    </div>
  );
}

// --- TEAM CARD COMPONENT (Unchanged) ---
function TeamCard({ member }) {
  const [isClicked, setIsClicked] = useState(false);
  const imgPosition = member.objectPosition || "center top";
  const isTechPartner = member.role === "Technology Partner";

  const handleInteraction = (state) => {
    setIsClicked(state);
  };

  return (
    <motion.div
      variants={cardVariants}
      // Fixed max-width ensures they never grow larger than 320px
      className="w-full max-w-[320px] bg-white rounded-2xl overflow-hidden shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100 hover:shadow-[0_12px_40px_rgb(50,76,234,0.15)] transition-all duration-300 relative group flex-shrink-0"
      onMouseEnter={() => handleInteraction(true)}
      onMouseLeave={() => handleInteraction(false)}
      onClick={() => handleInteraction(!isClicked)}
      onTouchStart={() => handleInteraction(true)}
    >
      <motion.div
        className={`relative w-full h-[360px] overflow-hidden cursor-pointer ${
          isTechPartner ? "bg-gray-900" : "bg-gray-50"
        }`}
        initial="rest"
        animate={isClicked ? "hover" : "rest"}
      >
        <motion.div
          className={`relative w-full h-full ${
            isTechPartner
              ? "bg-gradient-to-br from-[#111B22] via-[#0B0F19] to-[#000000]"
              : ""
          }`}
          variants={imageHoverVariants}
        >
          <Image
            src={member.image}
            alt={member.name}
            fill
            unoptimized
            className={isTechPartner ? "object-contain p-12" : "object-cover"}
            style={{ objectPosition: imgPosition }}
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            onError={(e) => {
              e.target.src =
                "https://placehold.co/400x500/F3F4F6/A3A3A3?text=No+Image";
            }}
          />
        </motion.div>

        <motion.div
          variants={overlayVariants}
          className="absolute inset-0 bg-gradient-to-t from-black/95 via-[#111B22]/90 to-[#324CEA]/80 backdrop-blur-[6px] p-8 flex flex-col justify-center items-center text-center z-10 border-t border-white/5"
        >
          <h4 className="text-white text-xl font-bold mb-3 tracking-tight">
            {member.name}
          </h4>
          <div className="w-10 h-1 bg-[#324CEA] rounded-full mb-5 shadow-[0_0_10px_#324CEA]"></div>

          <p className="text-gray-200 text-base leading-relaxed font-medium drop-shadow-sm">
            {member.bio}
          </p>
        </motion.div>
      </motion.div>

      <div className="p-6 text-center relative bg-white z-20 border-t border-gray-50">
        <h4 className="text-xl font-bold text-[#111B22] mb-1 group-hover:text-[#324CEA] transition-colors">
          {member.name}
        </h4>
        <p className="text-sm font-bold text-gray-400 uppercase tracking-wider">
          {member.role}
        </p>
      </div>
    </motion.div>
  );
}
