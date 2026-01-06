"use client"; // Required for Framer Motion

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";

// --- DATA CONFIGURATION ---
const founders = [
  {
    name: "Deepak K Rao",
    role: "Founder & Director",
    image: "/assets/teams/Deepak K Rao - Founder & Director.jpg",
    bio: "Visionary leader with over 20 years of expertise in wealth management and strategic planning.",
  },
  {
    name: "Padmashree Jain",
    role: "Director",
    image: "/assets/teams/Padmashree Jain - Director.jpg",
    bio: "Driving operational excellence and fostering a culture of client-centric service.",
  },
];

const mentors = [
  {
    name: "Amit Trivedi",
    role: "Mentor & Trainer",
    image: "/assets/teams/Amit Trivedi - Mentor & Trainer.jpg",
    bio: "Renowned financial trainer specializing in behavioral finance and investment psychology.",
  },
  {
    name: "Harish Rao",
    role: "Mentor & Trainer",
    image: "/assets/teams/Harish Rao - Mentor & Trainer.jpg",
    bio: "Expert mentor guiding the team through complex market dynamics and strategies.",
  },
];

const teamMembers = [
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

// --- ANIMATION VARIANTS ---
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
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

// Variants strictly for the Image Hover Interaction
const imageHoverVariants = {
  rest: { scale: 1, filter: "grayscale(10%)" },
  hover: { 
    scale: 1.1, 
    filter: "grayscale(0%)",
    transition: { duration: 0.5, ease: "easeOut" }
  },
};

const overlayVariants = {
  rest: { y: "100%" }, // Hidden below
  hover: { 
    y: 0, // Slides up
    transition: { duration: 0.4, ease: [0.33, 1, 0.68, 1] } // Smooth cubic-bezier
  },
};

export default function OurTeam() {
  return (
    <div className="w-full min-h-screen bg-white max-md:p-4 max-aboveIpad:p-10 pb-20 overflow-hidden relative z-10">
      <div className="max-w-7xl mx-auto relative mt-10">
        
        {/* Main Title */}
        <div className="mb-12 border-l-4 border-[#324CEA] pl-6">
          <h2 className="text-4xl font-bold text-[#111B22]">Our Team</h2>
          <p className="text-gray-500 mt-2 text-lg">
            The people behind Simplus Wealth
          </p>
        </div>

        <SectionGrid title="Mentors & Trainers" data={mentors} />
        <SectionGrid title="Leadership" data={founders} />
        <SectionGrid title="Client Service Team" data={teamMembers} />

      </div>
    </div>
  );
}

// --- SUB-COMPONENTS ---

function SectionGrid({ title, data }) {
  if (!data || data.length === 0) return null;

  return (
    <div className="mb-16">
      <div className="flex items-center gap-4 mb-8">
        <h3 className="text-2xl font-semibold text-[#111B22]">{title}</h3>
        <div className="h-[1px] flex-1 bg-gradient-to-r from-gray-300 to-transparent"></div>
      </div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 justify-items-center"
      >
        {data.map((member, index) => (
          <TeamCard key={index} member={member} />
        ))}
      </motion.div>
    </div>
  );
}

function TeamCard({ member }) {
  return (
    <motion.div
      variants={cardVariants}
      // Standard Card Lift (Happens anywhere you hover on the card)
      whileHover={{ y: -8, transition: { duration: 0.3 } }}
      className="w-full max-w-[300px] bg-white rounded-2xl overflow-hidden shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100 hover:shadow-[0_8px_30px_rgb(50,76,234,0.12)] transition-shadow duration-300"
    >
      {/* --- IMAGE CONTAINER --- 
         This is where the specific hover logic lives now.
         The 'initial', 'animate', and 'whileHover' here are ISOLATED to this div.
      */}
      <motion.div 
        className="relative w-full h-[320px] overflow-hidden bg-gray-100 cursor-pointer"
        initial="rest"
        whileHover="hover" // Only triggers "hover" variant when mouse is ON THIS DIV
        animate="rest"
      >
        {/* Background Image */}
        <motion.div 
          className="relative w-full h-full"
          variants={imageHoverVariants}
        >
          <Image
            src={member.image}
            alt={member.name}
            fill
            className="object-cover object-top"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        </motion.div>
        
        {/* Sliding Overlay (Controlled by parent image container hover) */}
        <motion.div 
          variants={overlayVariants}
          className="absolute inset-0 bg-gradient-to-t from-[#111B22] via-[#111B22]/95 to-[#324CEA]/80 p-6 flex flex-col justify-center items-center text-center z-10"
        >
          <h4 className="text-white text-xl font-bold mb-2">
            {member.name}
          </h4>
          <div className="w-8 h-1 bg-white/30 rounded-full mb-3"></div>
          <p className="text-gray-200 text-sm leading-relaxed font-medium">
            {member.bio}
          </p>
        </motion.div>
      </motion.div>

      {/* --- TEXT CONTENT ---
         Hovering here will NOT trigger the image overlay.
      */}
      <div className="p-6 text-center relative bg-white z-20">
        <h4 className="text-xl font-bold text-[#111B22] mb-1">
          {member.name}
        </h4>
        <p className="text-sm font-medium text-gray-500 uppercase tracking-wider">
          {member.role}
        </p>
      </div>
    </motion.div>
  );
}