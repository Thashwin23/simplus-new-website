"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  GraduationCap,
  Award,
  BookOpen,
  Quote,
  X,
  Linkedin,
  Globe,
  ExternalLink,
} from "lucide-react";
import { createPortal } from "react-dom";
import { ArrowRight } from "iconsax-react";

// --- DATA CONFIGURATION ---

// 1. Mentors & Knowledge Associates
const knowledgeAssociatesData = [
  {
    name: "Gerard Colaco",
    role: "Mentor",
    // Special link
    specialLink: {
      label: "Partner - Colaco & Aranha",
      url: "https://colacoaranha.in/",
    },
    image: "/assets/teams/Gerard Colaco - Mentor.jpg",
    bio: "Guiding principles and ethical standards for long-term wealth preservation.",
  },
  {
    name: "Reginald Aranha",
    role: "Mentor",
    // ADDED LINK HERE
    specialLink: {
      label: "Partner - Colaco & Aranha",
      url: "https://colacoaranha.in/",
    },
    image: "/assets/teams/Reginald Aranha - Mentor.jpg",
    bio: "Expertise in strategic financial planning and legacy management.",
  },
];

// 2. Mentors & Training Associates
// 2. Mentors & Training Associates (UPDATED DATA STRUCTURE)
const trainingAssociatesData = [
  {
    name: "Amit Trivedi",
    role: "Mentor & Trainer",
    image: "/assets/teams/Amit Trivedi - Mentor & Trainer.jpg",
    objectPosition: "center 40%",
    hasModal: true,
    // SEPARATED DATA FOR BETTER DESIGN
    bioIntro:
      "Amit Trivedi is a renowned figure in the Indian financial training landscape. With over two decades of experience, he has conducted workshops for thousands of investors and distributors across the country.",
    quote: "Investing is simple, but not easy.",
    education: [
      "Masters in Commerce",
      "All India Rank Holder in ICWA",
      "CFA Charterholder (USA)",
    ],
    research: [
      "Riding The Roller Coaster – Lessons from financial market cycles",
      "The Psychology of Money – Understanding investor behavior",
      "Authored 5+ best-selling books on personal finance",
    ],
    awards: [
      "Visiting Faculty at IIM Ahmedabad",
      "Keynote Speaker at 50+ Financial Summits",
      "Trainer for NISM Certification Exams",
    ],
  },
  {
    name: "Harish Rao",
    role: "Mentor & Trainer",
    image: "/assets/teams/Harish Rao - Mentor & Trainer.jpg",
    hasModal: true,
    bioIntro:
      "Harish Rao is a veteran in the financial services industry with a career spanning over 25 years. He has held senior leadership positions in top Asset Management Companies (AMCs).",
    quote: "Process over Prediction.",
    education: ["MBA in Finance", "Certified Financial Planner"],
    research: [
      "Instrumental in shaping distribution networks in South India",
      "Specialist in simplifying complex market dynamics",
    ],
    awards: [
      "Top Performer Award at HDFC AMC",
      "Mentor to 1000+ Financial Advisors",
    ],
  },
];

const leadershipData = [
  {
    name: "Deepak K Rao",
    role: "Founder & Director",
    image: "/assets/teams/Deepak K Rao - Founder & Director.jpg",
    bio: "Visionary leader with over 20 years of expertise in wealth management.",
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
    bio: "Ensuring seamless client experiences and leading the service team.",
  },
  {
    name: "Nireeksha Karkera",
    role: "Client Service",
    image: "/assets/teams/Nireeksha Karkera - Client Service.jpg",
    bio: "Committed to resolving client queries efficiently.",
  },
  {
    name: "Pooja J Poojary",
    role: "Client Service",
    image: "/assets/teams/Pooja J Poojary - Client Service.jpg",
    bio: "Focused on delivering precise and timely support.",
  },
  {
    name: "Revathi Rajasekar",
    role: "Client Service",
    image: "/assets/teams/Revathi Rajasekar - Client Service.jpg",
    bio: "Passionate about building strong relationships.",
  },
];

const techPartnersData = [
  {
    name: "Tikanga Private Limited",
    role: "Technology Partner",
    image:
      "https://framerusercontent.com/images/ked7LYSWzWQ9IrFeiMNjDqeIb3k.png?scale-down-to=512",
    bio: "Building MVPs and scaling products.",
    objectPosition: "center center",
  },
];

const consultantsData = [
  {
    name: "Lizzel",
    role: "IT Consultant",
    image: "/assets/teams/Lizzel.jpeg",
    bio: "Strategic technology consulting.",
  },
];

// --- ANIMATION VARIANTS ---
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const modalVariants = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.3 } },
  exit: { opacity: 0, scale: 0.95, transition: { duration: 0.2 } },
};

export default function OurTeam() {
  const [selectedMember, setSelectedMember] = useState(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const renderModal = () => (
    <AnimatePresence>
      {selectedMember && (
        <div className="fixed inset-0 z-[99999] flex items-center justify-center p-4 md:p-6">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-[#0a0f14]/60 backdrop-blur-md"
            onClick={() => setSelectedMember(null)}
          />

          {/* Modal Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="relative w-full max-w-6xl bg-white rounded-[2rem] overflow-hidden shadow-2xl z-[100000] flex flex-col md:flex-row max-h-[90vh]"
          >
            {/* Close Button */}
            <button
              onClick={() => setSelectedMember(null)}
              className="absolute top-4 right-4 z-[100001] p-2 rounded-full bg-gray-100 text-gray-500 hover:bg-[#324CEA] hover:text-white transition-all shadow-sm"
            >
              <X size={20} />
            </button>

            {/* --- LEFT SIDEBAR: PROFILE & EDUCATION --- */}
            <div className="w-full md:w-[380px] bg-[#111B22] flex flex-col p-8 md:p-10 text-white shrink-0 overflow-y-auto custom-scrollbar">
              {/* Profile Image */}
              <div className="relative w-40 h-40 md:w-48 md:h-48 rounded-[2rem] overflow-hidden shadow-2xl mb-6 border-4 border-white/5 mx-auto md:mx-0">
                <Image
                  src={selectedMember.image}
                  alt={selectedMember.name}
                  fill
                  className="object-cover"
                  style={{
                    objectPosition: selectedMember.objectPosition || "center",
                  }}
                />
              </div>

              <h3 className="text-2xl md:text-3xl font-bold mb-1">
                {selectedMember.name}
              </h3>
              <p className="text-[#324CEA] font-bold text-sm uppercase tracking-widest mb-8">
                {selectedMember.role}
              </p>

              {/* EDUCATION SECTION (Moved to Sidebar) */}
              {selectedMember.education && (
                <div className="mt-4 mb-8">
                  <div className="flex items-center gap-2 mb-4 text-white/50 text-xs font-bold uppercase tracking-widest">
                    <GraduationCap size={16} />
                    <span>Education</span>
                  </div>
                  <ul className="space-y-4">
                    {selectedMember.education.map((edu, idx) => (
                      <li key={idx} className="flex gap-4 relative">
                        {/* Timeline Line */}
                        {idx !== selectedMember.education.length - 1 && (
                          <div className="absolute left-[5px] top-6 bottom-[-16px] w-px bg-white/10" />
                        )}
                        <div className="w-2.5 h-2.5 rounded-full bg-[#324CEA] mt-2 shrink-0 shadow-[0_0_10px_#324CEA]" />
                        <span className="text-gray-300 text-sm leading-relaxed font-light">
                          {edu}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Social Links */}
              <div className="mt-auto pt-6 border-t border-white/10 flex gap-4">
                {/* Mock Socials if not provided */}
                <button className="p-2 rounded-lg bg-white/5 hover:bg-[#324CEA] transition-colors">
                  <Linkedin size={18} />
                </button>
                <button className="p-2 rounded-lg bg-white/5 hover:bg-[#324CEA] transition-colors">
                  <Globe size={18} />
                </button>
              </div>
            </div>

            {/* --- RIGHT SIDE: BIO GRID --- */}
            <div className="flex-1 overflow-y-auto p-8 md:p-12 bg-gray-50/50">
              <div className="max-w-3xl mx-auto space-y-8">
                {/* 1. Bio Intro (Big Typography) */}
                <div>
                  <h4 className="text-xs font-black text-[#324CEA] uppercase tracking-[0.2em] mb-4 flex items-center gap-2">
                    <span className="w-8 h-px bg-[#324CEA]"></span> Biography
                  </h4>
                  <p className="text-xl md:text-2xl text-[#111B22] font-medium leading-relaxed">
                    {selectedMember.bioIntro}
                  </p>
                </div>

                {/* 2. Quote Block */}
                {selectedMember.quote && (
                  <div className="relative p-8 rounded-3xl bg-white border border-gray-100 shadow-sm overflow-hidden">
                    <Quote className="absolute top-4 right-6 text-gray-100 w-16 h-16 rotate-180" />
                    <p className="relative z-10 text-lg font-serif italic text-gray-600">
                      "{selectedMember.quote}"
                    </p>
                  </div>
                )}

                {/* 3. Bento Grid for Research & Awards */}
                <div className="grid md:grid-cols-2 gap-6">
                  {/* Research Column */}
                  {selectedMember.research && (
                    <div className="space-y-4">
                      <div className="flex items-center gap-2 text-[#111B22] font-bold text-sm uppercase tracking-wide">
                        <BookOpen size={18} className="text-[#324CEA]" />
                        <span>Research & Works</span>
                      </div>
                      {selectedMember.research.map((item, idx) => (
                        <div
                          key={idx}
                          className="p-5 bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow group"
                        >
                          <p className="text-sm text-gray-600 leading-relaxed group-hover:text-[#111B22] transition-colors">
                            {item}
                          </p>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Awards Column */}
                  {selectedMember.awards && (
                    <div className="space-y-4">
                      <div className="flex items-center gap-2 text-[#111B22] font-bold text-sm uppercase tracking-wide">
                        <Award size={18} className="text-[#324CEA]" />
                        <span>Recognition</span>
                      </div>
                      {selectedMember.awards.map((item, idx) => (
                        <div
                          key={idx}
                          className="p-5 bg-[#324CEA]/5 rounded-2xl border border-[#324CEA]/10 hover:bg-[#324CEA]/10 transition-colors"
                        >
                          <p className="text-sm text-[#111B22] font-medium leading-relaxed">
                            {item}
                          </p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );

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

        {/* --- COMBINED MENTORS SECTION --- */}
        <div className="mb-24">
          <h2 className="text-2xl md:text-3xl font-bold text-[#111B22] mb-12 border-b border-gray-100 pb-4">
            Mentors & Associates
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Left: Knowledge Associates (VARIANT: OVERLAY) */}
            <div>
              <h3 className="text-[#324CEA] font-bold text-sm uppercase tracking-widest mb-8 flex items-center gap-3">
                <span className="w-8 h-px bg-[#324CEA]"></span>
                Knowledge Associates
              </h3>
              <div className="grid sm:grid-cols-2 gap-8">
                {knowledgeAssociatesData.map((member, i) => (
                  <TeamCard
                    key={i}
                    member={member}
                    variant="overlay" // Slide up gradient + internal link
                    onSelect={() => {}}
                  />
                ))}
              </div>
            </div>

            {/* Right: Training Associates (VARIANT: OVERLAY) */}
            <div>
              <h3 className="text-[#324CEA] font-bold text-sm uppercase tracking-widest mb-8 flex items-center gap-3">
                <span className="w-8 h-px bg-[#324CEA]"></span>
                Training Associates
              </h3>
              <div className="grid sm:grid-cols-2 gap-8">
                {trainingAssociatesData.map((member, i) => (
                  <TeamCard
                    key={i}
                    member={member}
                    variant="overlay" // Slide up gradient + modal
                    onSelect={setSelectedMember}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Other Sections (VARIANT: ZOOM - No overlay, just image scale) */}
        <SectionGrid
          title="Leadership"
          data={leadershipData}
          cardVariant="zoom"
        />
        <SectionGrid
          title="Client Service Team"
          data={clientServiceData}
          cardVariant="zoom"
        />

        {/* Bottom Split */}
        <div className="mt-24 border-t border-gray-100 pt-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
            <SectionGrid
              title="Technology Partners"
              data={techPartnersData}
              isNested
              cardVariant="zoom"
            />
            <SectionGrid
              title="IT Consultants"
              data={consultantsData}
              isNested
              cardVariant="zoom"
            />
          </div>
        </div>
      </div>

      {/* --- MODAL FOR TRAINERS --- */}
      {mounted && createPortal(renderModal(), document.body)}
    </div>
  );
}

// --- UPDATED TEAM CARD ---
function TeamCard({ member, onSelect, variant = "zoom" }) {
  const [isHovered, setIsHovered] = useState(false);
  const imgPosition = member.objectPosition || "center top";
  const isTechPartner = member.role === "Technology Partner";
  const isOverlay = variant === "overlay";

  // Smaller Image Height: h-[280px]
  return (
    <motion.div
      variants={cardVariants}
      className="w-full max-w-[280px] bg-white rounded-2xl overflow-hidden shadow-[0_4px_20px_rgb(0,0,0,0.04)] border border-gray-100 hover:shadow-[0_12px_30px_rgb(50,76,234,0.12)] transition-all duration-300 group shrink-0 cursor-pointer"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={() => member.hasModal && onSelect(member)}
    >
      <div
        className={`relative w-full h-80 overflow-hidden ${
          isTechPartner ? "bg-gray-900" : "bg-gray-50"
        }`}
      >
        <motion.div
          className="w-full h-full"
          // ZOOM ANIMATION: Applies to both variants
          animate={{ scale: isHovered ? 1.05 : 1 }}
          transition={{ duration: 0.5 }}
        >
          <Image
            src={member.image}
            alt={member.name}
            fill
            className={isTechPartner ? "object-contain p-10" : "object-cover"}
            style={{ objectPosition: imgPosition }}
          />
        </motion.div>

        {/* OVERLAY: Only render if variant is 'overlay' */}
        {isOverlay && (
          <motion.div
            initial={{ y: "100%" }}
            animate={{ y: isHovered ? 0 : "100%" }}
            transition={{ duration: 0.4, ease: "easeInOut" }}
            // Full fade gradient
            className="absolute inset-0 bg-linear-to-t from-black/95 via-[#111B22]/95 to-[#111B22]/90 p-6 flex flex-col justify-end text-center pb-20"
          >
            <p className="text-white text-sm leading-relaxed font-medium">
              {member.bio}
            </p>

            {/* Modal Link (Trainers) */}
            {member.hasModal && (
              <span className="mt-4 text-blue-300 text-xs font-bold uppercase tracking-widest flex items-center justify-center gap-1">
                Read Story <ArrowRight size={14} />
              </span>
            )}

            {/* SPECIAL LINK (Gerald & Reginald) - INSIDE GRADIENT */}
            {member.specialLink && (
              <a
                href={member.specialLink.url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-2 text-white hover:text-[#324CEA] text-xs font-bold tracking-wide uppercase group/link border border-white/20 px-3 py-2 rounded-full hover:bg-white transition-all"
                onClick={(e) => e.stopPropagation()}
              >
                {member.specialLink.label}
                <ExternalLink size={12} />
              </a>
            )}
          </motion.div>
        )}
      </div>

      <div className="p-5 text-center relative bg-white z-20 border-t border-gray-50 min-h-[100px] flex flex-col justify-center">
        <h4 className="text-lg font-bold text-[#111B22] mb-1 group-hover:text-[#324CEA] transition-colors">
          {member.name}
        </h4>
        <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">
          {member.role}
        </p>

        {/* Note: Special Link removed from here for overlay variants */}
      </div>
    </motion.div>
  );
}

// --- HELPER FOR OTHER SECTIONS ---
function SectionGrid({ title, data, isNested = false, cardVariant = "zoom" }) {
  if (!data || data.length === 0) return null;
  const gridClasses = isNested
    ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-2"
    : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4";

  return (
    <div className={isNested ? "mb-0 w-full" : "mb-20 w-full"}>
      <div className="flex items-center gap-4 mb-10">
        {!isNested && <div className="h-px w-8 bg-[#324CEA]"></div>}
        <h3 className="text-xl md:text-2xl font-bold text-[#111B22]">
          {title}
        </h3>
        <div className="h-px flex-1 bg-gray-100"></div>
      </div>
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className={`grid gap-8 ${gridClasses} justify-items-start`}
      >
        {data.map((member, index) => (
          <TeamCard
            key={index}
            member={member}
            variant={cardVariant}
            onSelect={() => {}}
          />
        ))}
      </motion.div>
    </div>
  );
}
