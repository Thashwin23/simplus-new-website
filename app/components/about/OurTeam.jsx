"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  X,
  ExternalLink,
  GraduationCap,
  Award,
  BookOpen,
  Quote,
  Linkedin,
  Globe,
  Briefcase,
  FileText,
  Target,
  MapPin,
  Users,
} from "lucide-react";
import { createPortal } from "react-dom";

// --- DATA CONFIGURATION ---

// 1. Mentors & Knowledge Associates
const knowledgeAssociatesData = [
  {
    name: "Gerard Colaco",
    // role: "Mentor",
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
    // role: "Mentor",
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
const trainingAssociatesData = [
  {
    name: "Amit Trivedi",
    // role: "Author, Speaker & Trainer",
    image: "/assets/teams/Amit Trivedi - Mentor & Trainer.jpg",
    objectPosition: "center 40%",
    bio: "Author, Speaker and Trainer with more than 3 decades of experience.",
    hasModal: true,
    // AMIT: Education Left, Content Right
    bioIntro:
      "Amit Trivedi has more than 3 decades of professional experience in capital markets. He has trained more than 5,00,000 participants through over 2,100 workshops.",
    social: "@AmitMTrivedi",
    website: "www.amittrivedi.in",
    positions: [
      "Adjunct Faculty – NISM",
      "Visiting Faculty – IIM Jammu",
      "Guest Faculty – IIM Mumbai",
      "Independent Director, Wealth First Portfolio Managers",
    ],
    // LEFT SIDE
    education: ["BE (Instrumentation and Control)", "MBA (Marketing)"],
    // RIGHT SIDE
    books: [
      "Riding the Roller Coaster",
      "Moneywise – Perspectives for Women",
      "The Price of Ignorance",
      "Our Two Cents – Real People, Real Stories",
    ],
    research: [
      "Exploring Childhood Trauma’s Impact on Financial Well-Being",
      "The Impact of Financial Well-Being on Subjective Well-Being",
    ],
    awards: [
      "50 Glorious Gujaratis (2019)",
      "India’s 25 best finance teachers (2021)",
      "Guru Gaurav Puraskar (2023)",
    ],
  },
  {
    name: "Harish Rao",
    bio: "Co-Founder and Director at OSAT Knowledge with over 1700 training sessions.",

    // role: "Co-Founder & D",
    image: "/assets/teams/Harish Rao - Mentor & Trainer.jpg",
    hasModal: true,
    // HARISH: Milestones Right, Prof Background Left
    bioIntro:
      "Harish Rao is a Co-Founder and Director at OSAT Knowledge, one of India’s premier Investment and Personal Finance Education initiatives.",
    expertise:
      "His extensive experience gives him an excellent understanding of the practice of Investment Advisory across the investing populace of India.",

    // LEFT SIDE (Professional Background acting as Education/Creds)
    education: [
      "Co-Founder - OSAT Knowledge",
      "Ex-National Head (Institutional) - Franklin Templeton AMC",
      "10+ Years at Franklin Templeton",
    ],

    // RIGHT SIDE (Milestones moved here)
    milestones: [
      {
        label: "Training Programs",
        value: "1700+",
        desc: "Conducted for leading AMCs & Banks",
        icon: Users,
      },
      {
        label: "Locations Covered",
        value: "160+",
        desc: "Across India",
        icon: MapPin,
      },
      {
        label: "Investor Programs",
        value: "200+",
        desc: "Education & Awareness Sessions",
        icon: Target,
      },
    ],

    clients:
      "Leading Asset Management Cos, Banks, Investment Firms, and Media houses.",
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
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-[#0a0f14]/60 backdrop-blur-md"
            onClick={() => setSelectedMember(null)}
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="relative w-full max-w-6xl bg-white rounded-[2rem] overflow-hidden shadow-2xl z-[100000] flex flex-col md:flex-row max-h-[90vh]"
          >
            <button
              onClick={() => setSelectedMember(null)}
              className="absolute top-4 right-4 z-[100001] p-2 rounded-full bg-gray-100 text-gray-500 hover:bg-[#324CEA] hover:text-white transition-all shadow-sm"
            >
              <X size={20} />
            </button>

            {/* --- LEFT SIDEBAR --- */}
            <div className="w-full md:w-[400px] bg-[#111B22] flex flex-col p-8 md:p-12 text-white shrink-0 overflow-y-auto custom-scrollbar border-r border-white/5">
              <div className="relative w-40 h-40 md:w-56 md:h-56 rounded-[2rem] overflow-hidden shadow-2xl mb-8 border-4 border-white/5 mx-auto md:mx-0">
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

              {/* TEXT SIZE UPDATE: Larger Name */}
              <h3 className="text-3xl md:text-4xl font-bold mb-2 leading-tight">
                {selectedMember.name}
              </h3>
              <p className="text-[#324CEA] font-bold text-base uppercase tracking-widest mb-10 leading-relaxed">
                {selectedMember.role}
              </p>

              {/* LEFT SIDEBAR: LISTS */}
              {selectedMember.education && (
                <div className="space-y-8">
                  <div>
                    {/* TEXT SIZE UPDATE: Larger Header */}
                    <div className="flex items-center gap-2 mb-4 text-white/50 text-sm font-bold uppercase tracking-widest">
                      <GraduationCap size={18} />
                      <span>Background & Credentials</span>
                    </div>
                    <ul className="space-y-5">
                      {selectedMember.education.map((edu, idx) => (
                        <li key={idx} className="flex gap-4 relative">
                          {idx !== selectedMember.education.length - 1 && (
                            <div className="absolute left-[5px] top-6 bottom-[-16px] w-px bg-white/10" />
                          )}
                          <div className="w-2.5 h-2.5 rounded-full bg-[#324CEA] mt-2.5 shrink-0 shadow-[0_0_10px_#324CEA]" />
                          {/* TEXT SIZE UPDATE: Base text size for lists */}
                          <span className="text-gray-300 text-base leading-relaxed font-light">
                            {edu}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}

              <div className="mt-auto pt-10 border-t border-white/10 flex flex-col gap-4">
                {selectedMember.website && (
                  <a
                    href={`https://${selectedMember.website}`}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-3 text-gray-400 text-sm hover:text-[#324CEA] transition-colors"
                  >
                    <Globe size={18} /> {selectedMember.website}
                  </a>
                )}
                {selectedMember.social && (
                  <div className="flex items-center gap-3 text-gray-400 text-sm">
                    <Linkedin size={18} /> {selectedMember.social}
                  </div>
                )}
              </div>
            </div>

            {/* --- RIGHT SIDE: DETAILED CONTENT --- */}
            <div className="flex-1 overflow-y-auto p-8 md:p-14 bg-gray-50/50">
              <div className="max-w-4xl space-y-12">
                {/* Bio Intro */}
                <div>
                  <h4 className="text-sm font-black text-[#324CEA] uppercase tracking-[0.2em] mb-5 flex items-center gap-2">
                    <span className="w-8 h-px bg-[#324CEA]"></span> Overview
                  </h4>
                  {/* TEXT SIZE UPDATE: Larger Bio Intro */}
                  <p className="text-xl md:text-2xl text-[#111B22] font-medium leading-relaxed">
                    {selectedMember.bioIntro}
                  </p>
                  {selectedMember.expertise && (
                    /* TEXT SIZE UPDATE: Larger Body Text */
                    <p className="mt-5 text-lg text-gray-600 leading-relaxed">
                      {selectedMember.expertise}
                    </p>
                  )}
                </div>

                {/* KEY MILESTONES (Harish) */}
                {selectedMember.milestones && (
                  <div>
                    <div className="flex items-center gap-2 text-[#111B22] font-bold text-sm uppercase tracking-wide mb-6">
                      <Target size={20} className="text-[#324CEA]" />
                      <span>Key Milestones</span>
                    </div>
                    <div className="grid md:grid-cols-3 gap-5">
                      {selectedMember.milestones.map((m, idx) => (
                        <div
                          key={idx}
                          className="p-6 bg-white rounded-2xl border border-gray-100 shadow-sm flex flex-col items-center text-center"
                        >
                          <div className="w-12 h-12 bg-emerald-70 rounded-full flex items-center justify-center mb-4">
                            <m.icon size={24} className="text-[#324CEA] " />
                          </div>
                          {/* TEXT SIZE UPDATE: Huge Numbers */}
                          <h4 className="text-3xl md:text-4xl font-bold text-[#111B22] mb-1">
                            {m.value}
                          </h4>
                          <p className="text-base font-bold text-gray-700">
                            {m.label}
                          </p>
                          <p className="text-sm text-gray-500 mt-2">{m.desc}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Positions Held */}
                {selectedMember.positions && (
                  <div>
                    <div className="flex items-center gap-2 text-[#111B22] font-bold text-sm uppercase tracking-wide mb-6">
                      <Briefcase size={20} className="text-[#324CEA]" />
                      <span>Positions & Roles</span>
                    </div>
                    <div className="grid md:grid-cols-2 gap-4">
                      {selectedMember.positions.map((pos, idx) => (
                        <div
                          key={idx}
                          className="p-5 bg-white rounded-xl border border-gray-100 shadow-sm"
                        >
                          {/* TEXT SIZE UPDATE: Larger Item Text */}
                          <p className="text-base md:text-lg text-gray-700 font-medium">
                            {pos}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Books */}
                {selectedMember.books && (
                  <div>
                    <div className="flex items-center gap-2 text-[#111B22] font-bold text-sm uppercase tracking-wide mb-6">
                      <BookOpen size={20} className="text-[#324CEA]" />
                      <span>Authored Books</span>
                    </div>
                    <div className="space-y-4">
                      {selectedMember.books.map((book, idx) => (
                        <div
                          key={idx}
                          className="flex items-start gap-5 p-5 bg-white rounded-xl border border-gray-100 shadow-sm hover:border-[#324CEA]/30 transition-colors"
                        >
                          <span className="text-[#324CEA] font-serif font-bold italic text-2xl">
                            “
                          </span>
                          {/* TEXT SIZE UPDATE: Larger Item Text */}
                          <p className="text-base md:text-lg text-gray-700 leading-relaxed pt-1">
                            {book}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Research & Papers */}
                {selectedMember.research && (
                  <div>
                    <div className="flex items-center gap-2 text-[#111B22] font-bold text-sm uppercase tracking-wide mb-6">
                      <FileText size={20} className="text-[#324CEA]" />
                      <span>Research & Papers</span>
                    </div>
                    <div className="space-y-5">
                      {selectedMember.research.map((paper, idx) => (
                        <div
                          key={idx}
                          className="pl-5 border-l-4 border-[#324CEA] py-1"
                        >
                          {/* TEXT SIZE UPDATE: Larger Item Text */}
                          <p className="text-base md:text-lg text-gray-700 leading-relaxed">
                            {paper}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Awards */}
                {selectedMember.awards && (
                  <div>
                    <div className="flex items-center gap-2 text-[#111B22] font-bold text-sm uppercase tracking-wide mb-6">
                      <Award size={20} className="text-[#324CEA]" />
                      <span>Awards & Recognition</span>
                    </div>
                    <div className="grid gap-4">
                      {selectedMember.awards.map((award, idx) => (
                        <div
                          key={idx}
                          className="flex items-center gap-4 p-5 bg-amber-50/50 rounded-xl border border-amber-100"
                        >
                          <Award
                            size={20}
                            className="text-amber-500 shrink-0"
                          />
                          {/* TEXT SIZE UPDATE: Larger Item Text */}
                          <p className="text-base md:text-lg text-gray-800 font-medium">
                            {award}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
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

  // Logic to identify Gerard & Reginald (Knowledge Associates)
  const isKnowledgeAssociate = member.specialLink && !member.hasModal;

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

        {isOverlay && (
          <motion.div
            initial={{ y: "100%" }}
            animate={{ y: isHovered ? 0 : "100%" }}
            transition={{ duration: 0.4, ease: "easeInOut" }}
            className="absolute inset-0 bg-linear-to-t from-black/95 via-[#111B22]/95 to-[#111B22]/90 p-6 flex flex-col justify-center items-center text-center"
          >
            {/* CONDITION: If it's Gerard/Reginald, only show the Name as a link.
                Otherwise, show the standard Bio + Modal link.
            */}
            {isKnowledgeAssociate ? (
              <a
                href={member.specialLink.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-white text-xl font-bold hover:text-[#324CEA] transition-colors flex items-center gap-2 group/link"
                onClick={(e) => e.stopPropagation()}
              >
                {member.name}
                <ExternalLink
                  size={18}
                  className="opacity-50 group-hover/link:opacity-100"
                />
              </a>
            ) : (
              <>
                <p className="text-white text-sm leading-relaxed font-medium">
                  {member.bio}
                </p>

                {member.hasModal && (
                  <span className="mt-4 text-gray-300 text-xs font-bold uppercase tracking-widest hover:text-white flex items-center justify-center gap-1">
                    Read Story <ArrowRight size={14} />
                  </span>
                )}
              </>
            )}
          </motion.div>
        )}
      </div>

      <div className="p-5 text-center relative bg-white z-20 border-t border-gray-50 min-h-[100px] flex flex-col justify-center">
        <h4 className="text-lg font-bold text-[#111B22] mb-1 group-hover:text-[#324CEA] transition-colors">
          {member.name}
        </h4>
        {/* The "Mentor" text remains on the base card, but is hidden in the overlay for these two */}
        <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">
          {member.role}
        </p>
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
