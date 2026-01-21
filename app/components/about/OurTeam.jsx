"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  Star,
  ShieldCheck,
  X,
  ExternalLink,
} from "lucide-react";

// --- DATA CONFIGURATION ---

// 1. Mentors & Knowledge Associates
const knowledgeAssociatesData = [
  {
    name: "Gerard Colaco",
    role: "Mentor",
    // Special link property for Gerard
    specialLink: {
      label: "Partner - Colaco & Aranha, Mangalore",
      url: "https://colacoaranha.in/",
    },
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

// 2. Mentors & Training Associates (With Modal Data)
const trainingAssociatesData = [
  {
    name: "Amit Trivedi",
    role: "Mentor & Trainer",
    image: "/assets/teams/Amit Trivedi - Mentor & Trainer.jpg",
    bio: "Renowned financial trainer specializing in behavioral finance.",
    objectPosition: "center 40%",
    hasModal: true,
    fullBio: `Amit Trivedi is a renowned figure in the Indian financial training landscape. With over two decades of experience, he has conducted workshops for thousands of investors and distributors across the country.

His expertise lies in Behavioral Finance—understanding why investors make irrational money decisions and how to correct them. He is the author of several best-selling books on personal finance and serves as a visiting faculty member at premier management institutes.

Amit believes that 'Investing is simple, but not easy,' and his mission is to bridge the gap between financial complexity and investor understanding.`,
  },
  {
    name: "Harish Rao",
    role: "Mentor & Trainer",
    image: "/assets/teams/Harish Rao - Mentor & Trainer.jpg",
    bio: "Expert mentor guiding the team through complex market dynamics.",
    hasModal: true,
    fullBio: `Harish Rao is a veteran in the financial services industry with a career spanning over 25 years. He has held senior leadership positions in top Asset Management Companies (AMCs) and has been instrumental in shaping distribution networks in South India.

A master strategist, Harish specializes in simplifying complex market dynamics for the common investor. He is a sought-after speaker at industry forums and a mentor to countless financial advisors.

His core philosophy revolves around 'Process over Prediction'—teaching investors to trust a disciplined investment process rather than trying to predict market movements.`,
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
    image:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400",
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
            {/* Left: Knowledge Associates */}
            <div>
              <h3 className="text-[#324CEA] font-bold text-sm uppercase tracking-widest mb-8 flex items-center gap-3">
                <span className="w-8 h-[1px] bg-[#324CEA]"></span>
                Knowledge Associates
              </h3>
              <div className="grid sm:grid-cols-2 gap-8">
                {knowledgeAssociatesData.map((member, i) => (
                  <TeamCard
                    key={i}
                    member={member}
                    onSelect={() => {}} // No modal for these
                  />
                ))}
              </div>
            </div>

            {/* Right: Training Associates */}
            <div>
              <h3 className="text-[#324CEA] font-bold text-sm uppercase tracking-widest mb-8 flex items-center gap-3">
                <span className="w-8 h-[1px] bg-[#324CEA]"></span>
                Training Associates
              </h3>
              <div className="grid sm:grid-cols-2 gap-8">
                {trainingAssociatesData.map((member, i) => (
                  <TeamCard
                    key={i}
                    member={member}
                    onSelect={setSelectedMember} // Trigger Modal
                  />
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* --- COLACO & ARANHA SECTION --- */}
        {/* <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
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
                Mangalore, which keeps things clear, honest and simple.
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
        </motion.div> */}

        {/* Other Sections */}
        <SectionGrid title="Leadership" data={leadershipData} />
        <SectionGrid title="Client Service Team" data={clientServiceData} />

        {/* Bottom Split */}
        <div className="mt-24 border-t border-gray-100 pt-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
            <SectionGrid
              title="Technology Partners"
              data={techPartnersData}
              isNested
            />
            <SectionGrid
              title="IT Consultants"
              data={consultantsData}
              isNested
            />
          </div>
        </div>
      </div>

      {/* --- MODAL FOR TRAINERS --- */}
      <AnimatePresence>
        {selectedMember && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
              onClick={() => setSelectedMember(null)}
            />

            <motion.div
              variants={modalVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="relative w-full max-w-4xl bg-white rounded-[2rem] overflow-hidden shadow-2xl z-10 flex flex-col md:flex-row max-h-[90vh]"
            >
              <button
                onClick={() => setSelectedMember(null)}
                className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white md:text-[#111B22] hover:bg-[#324CEA] hover:text-white transition-colors"
              >
                <X size={24} />
              </button>

              {/* Modal Image */}
              <div className="w-full md:w-2/5 h-64 md:h-auto relative">
                <Image
                  src={selectedMember.image}
                  alt={selectedMember.name}
                  fill
                  className="object-cover"
                  style={{
                    objectPosition: selectedMember.objectPosition || "center",
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent md:hidden" />
                <div className="absolute bottom-4 left-4 text-white md:hidden">
                  <h3 className="text-2xl font-bold">{selectedMember.name}</h3>
                  <p className="text-[#324CEA] font-bold">
                    {selectedMember.role}
                  </p>
                </div>
              </div>

              {/* Modal Content */}
              <div className="w-full md:w-3/5 p-8 md:p-12 overflow-y-auto bg-white">
                <div className="hidden md:block mb-8">
                  <h3 className="text-3xl md:text-4xl font-bold text-[#111B22] mb-2">
                    {selectedMember.name}
                  </h3>
                  <p className="text-[#324CEA] font-bold text-lg uppercase tracking-wide">
                    {selectedMember.role}
                  </p>
                </div>

                <div className="prose prose-lg text-gray-600 leading-relaxed whitespace-pre-line">
                  {selectedMember.fullBio}
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

// --- UPDATED TEAM CARD ---
function TeamCard({ member, onSelect }) {
  const [isHovered, setIsHovered] = useState(false);
  const imgPosition = member.objectPosition || "center top";
  const isTechPartner = member.role === "Technology Partner";

  // Smaller Image Height: h-[320px] -> h-[280px]
  return (
    <motion.div
      variants={cardVariants}
      className="w-full max-w-[280px] bg-white rounded-2xl overflow-hidden shadow-[0_4px_20px_rgb(0,0,0,0.04)] border border-gray-100 hover:shadow-[0_12px_30px_rgb(50,76,234,0.12)] transition-all duration-300 group flex-shrink-0 cursor-pointer"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={() => member.hasModal && onSelect(member)}
    >
      <div
        className={`relative w-full h-[320px] overflow-hidden ${isTechPartner ? "bg-gray-900" : "bg-gray-50"}`}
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

        {/* Overlay for Bio on Hover */}
        <motion.div
          initial={{ y: "100%" }}
          animate={{ y: isHovered ? 0 : "100%" }}
          transition={{ duration: 0.4, ease: "easeInOut" }}
          // UPDATED: 'to-[#111B22]/90' ensures it is fully faded/covered at the top
          className="absolute inset-0 bg-gradient-to-t from-black/95 via-[#111B22]/95 to-[#111B22]/90 p-6 flex flex-col justify-end text-center pb-20"
        >
          <p className="text-white text-sm leading-relaxed font-medium">
            {member.bio}
          </p>
          {member.hasModal && (
            // UPDATED: 'text-blue-300' ensures the link is light blue and visible
            <span className="mt-4 text-blue-300 text-xs font-bold uppercase tracking-widest flex items-center justify-center gap-1">
              Read Story <ArrowRight size={14} />
            </span>
          )}
        </motion.div>
      </div>

      <div className="p-5 text-center relative bg-white z-20 border-t border-gray-50 min-h-[100px] flex flex-col justify-center">
        <h4 className="text-lg font-bold text-[#111B22] mb-1 group-hover:text-[#324CEA] transition-colors">
          {member.name}
        </h4>
        <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">
          {member.role}
        </p>

        {/* SPECIAL LINK FOR GERALD */}
        {member.specialLink && (
          <a
            href={member.specialLink.url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[10px] font-bold text-[#324CEA] hover:underline flex items-center justify-center gap-1 mt-1"
            onClick={(e) => e.stopPropagation()} // Prevent card click
          >
            {member.specialLink.label} <ExternalLink size={10} />
          </a>
        )}
      </div>
    </motion.div>
  );
}

// --- HELPER FOR OTHER SECTIONS ---
function SectionGrid({ title, data, isNested = false }) {
  if (!data || data.length === 0) return null;
  const gridClasses = isNested
    ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-2"
    : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4";

  return (
    <div className={isNested ? "mb-0 w-full" : "mb-20 w-full"}>
      <div className="flex items-center gap-4 mb-10">
        {!isNested && <div className="h-[1px] w-8 bg-[#324CEA]"></div>}
        <h3 className="text-xl md:text-2xl font-bold text-[#111B22]">
          {title}
        </h3>
        <div className="h-[1px] flex-1 bg-gray-100"></div>
      </div>
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className={`grid gap-8 ${gridClasses} justify-items-start`}
      >
        {data.map((member, index) => (
          <TeamCard key={index} member={member} onSelect={() => {}} />
        ))}
      </motion.div>
    </div>
  );
}
