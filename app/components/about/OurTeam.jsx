"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, X, ExternalLink, Globe, Linkedin } from "lucide-react";
import { createPortal } from "react-dom";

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
const trainingAssociatesData = [
  {
    name: "Amit Trivedi",
    role: "Mentor & Trainer",
    image: "/assets/teams/Amit Trivedi - Mentor & Trainer.jpg",
    bio: "Author, Speaker and Trainer with more than 3 decades of experience.",
    objectPosition: "center 40%",
    hasModal: true,
    website: "www.amittrivedi.in",
    social: "@AmitMTrivedi",
    fullBio: `Profile of Amit Trivedi
Author, Speaker and Trainer
Adjunct Faculty – National Institute of Securities Markets (NISM)
Visiting Faculty – IIM Jammu
Guest Faculty – IIM Mumbai
Independent Director, Wealth First Portfolio Managers Ltd

More than 3 decades of professional experience in capital markets.
Trained more than 5,00,000 participants through over 2,100 workshops. Participants include employees of regulatory bodies; employees of AMCs, insurance companies, banks and distribution firms; MFDs; RIAs; students and general public.

Written over 1,000 articles for mainstream media. Authored the following books:
• Riding the Roller Coaster – Lessons from financial market cycles we repeatedly forget
• Moneywise – Perspectives for Women – co-authored with Kiran Telang, Financial Planner
• The Price of Ignorance – A financial wake-up call
• Our Two Cents – Real People, Real Stories – co-authored with Mohini K Mahadevia
• Also co-authored Series V-A, and Series V-B certification exam workbooks for NISM.

Involved in various projects with National Institute of Securities Markets (NISM) including development of certification programs for the intermediaries. On the examination committee for the following NISM Series X-A, Series X-B and Series XVII Certification Examinations.

Research work:
• Co-author of the following research papers:
o “Exploring Childhood Trauma’s Impact on Women's Financial Well-Being” jointly with Ruhi Pabari and Dr. Gunjan Y. Trivedi. The paper was presented at the 4th International Conference on Harmony in Innovation: Navigating Global Business Landscapes Through Emerging Technologies and Dynamic Management Strategies at the Dr D Y Patil B-School, Pune. It was also published in the conference proceedings booklet.
o “The Impact of Financial Well-Being on Subjective Well-Being – Exploring the Mediating Effects of Resilience and Loneliness” jointly with Ruhi Pabari and Dr. Gunjan Y. Trivedi. The paper was presented at the 2nd International Finance and Accounting Conference at IIM, Jammu

Awards and recognition:
• Chosen by Chitralekha magazine as 50 Glorious Gujaratis for the year 2019
• Recognised as among India’s 25 best finance teachers 2021 by Association of International Wealth Management of India
• Awarded the inaugural Guru Gaurav Puraskar at the Artha Mitra Gurukulam National Conference 2023 for contribution in the field of education and knowledge.

Educational qualifications: BE (Instrumentation and Control); MBA (Marketing)`,
  },
  {
    name: "Harish Rao",
    role: "Mentor & Trainer",
    image: "/assets/teams/Harish Rao - Mentor & Trainer.jpg",
    bio: "Co-Founder and Director at OSAT Knowledge with over 1700 training sessions.",
    hasModal: true,
    fullBio: `Harish Rao is a Co-Founder and Director at OSAT Knowledge. OSAT Knowledge is one of India’s premier Investment and Personal Finance Education initiatives.

After working for over a decade with Franklin Templeton AMC, where his last held position was National Head – Institutional Business and PMS, he started on his own in 2008.

He has conducted over 1700 training and mentoring programmes for leading Asset Management Cos, Banks and Investment Firms at over 160 locations across India. This has given him an excellent understanding of the practice of Investment Advisory across the investing populace of India. 

He has also addressed over 200 Investor Education and Awareness Programmes in partnership with several leading Asset Management Cos and Media houses.`,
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
            className="absolute inset-0 bg-[#0a0f14]/50 backdrop-blur-sm"
            onClick={() => setSelectedMember(null)}
          />

          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.95 }}
            className="relative w-full max-w-5xl bg-white rounded-3xl overflow-hidden shadow-[0_35px_60px_-15px_rgba(0,0,0,0.5)] z-[100000] flex flex-col md:flex-row h-auto max-h-[90vh] md:max-h-[600px]"
          >
            <button
              onClick={() => setSelectedMember(null)}
              className="absolute top-4 right-4 z-[100001] p-2 rounded-full bg-white/10 text-white md:bg-gray-100 md:text-gray-500 hover:bg-[#324CEA] hover:text-white transition-all shadow-lg"
            >
              <X size={20} />
            </button>

            {/* Left Side: Dark Sidebar */}
            <div className="w-full md:w-[320px] bg-[#111B22] flex flex-col p-8 items-center text-center justify-center border-r border-white/5 shrink-0">
              <div className="relative w-32 h-32 md:w-44 md:h-44 rounded-2xl overflow-hidden shadow-2xl mb-6 border-2 border-white/10">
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
              <h3 className="text-xl md:text-2xl font-bold text-white mb-1">
                {selectedMember.name}
              </h3>
              <p className="text-[#324CEA] font-bold text-xs md:text-sm uppercase tracking-widest mb-6">
                {selectedMember.role}
              </p>

              <div className="w-full space-y-3 pt-6 border-t border-white/10 hidden md:block">
                {selectedMember.website && (
                  <div className="flex items-center gap-3 text-gray-400 text-xs justify-center hover:text-white transition-colors">
                    <Globe size={14} className="text-[#324CEA]" />
                    <a
                      href={`https://${selectedMember.website}`}
                      target="_blank"
                      rel="noreferrer"
                    >
                      {selectedMember.website}
                    </a>
                  </div>
                )}
                {selectedMember.social && (
                  <div className="flex items-center gap-3 text-gray-400 text-xs justify-center mr-4">
                    <Linkedin size={14} className="text-[#324CEA]" />
                    <span className="truncate max-w-[150px]">
                      {selectedMember.social}
                    </span>
                  </div>
                )}
              </div>
            </div>

            {/* Right Side: Clean Bio & Aligned Points */}
            <div className="flex-1 overflow-y-auto p-8 md:p-12 bg-white scrollbar-thin scrollbar-thumb-gray-200">
              <div className="max-w-2xl">
                <div className="flex items-center gap-3 mb-10">
                  <span className="h-px w-8 bg-[#324CEA]/30"></span>
                  <h4 className="text-[10px] md:text-xs font-black text-[#324CEA] uppercase tracking-[0.4em]">
                    Expert Biography
                  </h4>
                </div>

                <div className="text-gray-600 leading-relaxed text-sm md:text-base space-y-6 font-normal">
                  {selectedMember.fullBio.split("\n").map((line, index) => {
                    const trimmedLine = line.trim();
                    if (!trimmedLine)
                      return <div key={index} className="h-2" />;

                    // 1. STYLE MAIN HEADINGS
                    const isMainHeading =
                      trimmedLine === "Research work:" ||
                      trimmedLine === "Awards and recognition:" ||
                      trimmedLine === "Educational qualifications:" ||
                      trimmedLine.startsWith("Profile of");

                    if (isMainHeading) {
                      return (
                        <p
                          key={index}
                          className="text-[#111B22] font-bold text-lg md:text-xl pt-6 mb-3 flex items-center gap-3"
                        >
                          <span className="w-1.5 h-6 bg-[#324CEA] rounded-full"></span>
                          {trimmedLine}
                        </p>
                      );
                    }

                    // 2. STYLE BULLET POINTS (Proper Alignment)
                    if (
                      trimmedLine.startsWith("•") ||
                      trimmedLine.startsWith("o")
                    ) {
                      return (
                        <div key={index} className="flex gap-4 pl-2 group">
                          <span className="text-[#324CEA] font-bold mt-1 group-hover:scale-125 transition-transform">
                            •
                          </span>
                          <p className="flex-1 text-gray-600">
                            {trimmedLine.replace(/^[•o]\s*/, "")}
                          </p>
                        </div>
                      );
                    }

                    // 3. REGULAR PARAGRAPHS
                    return (
                      <p
                        key={index}
                        className="whitespace-pre-line text-gray-600 leading-relaxed"
                      >
                        {line}
                      </p>
                    );
                  })}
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
