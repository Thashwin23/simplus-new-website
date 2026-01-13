"use client";
import React from "react";
import { motion } from "framer-motion";

export default function VideoSection() {
  return (
    // 1. Background: Dark Cinematic Gradient
    <section className="w-full py-28 pb-14 md:py-24 relative overflow-hidden bg-gradient-to-b from-[#111B22] via-[#0D1419] to-[#111B22]">
      {/* 2. Ambient Light Glow (Behind the video) */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[80%] bg-[#324CEA]/20 blur-[120px] rounded-full opacity-60 pointer-events-none" />

      <div className="container mx-auto px-4 md:px-8 relative z-10">
        {/* Video Wrapper */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="relative w-full max-w-7xl mx-auto aspect-video rounded-2xl md:rounded-3xl overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.5)] border border-white/10"
        >
          {/* Updated Video Source: 
             Shows a discussion between two professionals (senior and junior) 
             reviewing documents in a glass office cabin.
          */}
          <video
            className="w-full h-full object-cover"
            // Verified Pexels Link: "Businessmen Having A Meeting In The Office"
            src="https://videos.pexels.com/video-files/3254008/3254008-uhd_3840_2160_25fps.mp4"
            autoPlay
            loop
            muted
            playsInline
            controls
            preload="auto"
          >
            Your browser does not support the video tag.
          </video>

          {/* Subtle Overlay */}
          <div className="absolute inset-0 pointer-events-none shadow-[inset_0_0_100px_rgba(0,0,0,0.3)] rounded-2xl md:rounded-3xl" />
        </motion.div>
      </div>
    </section>
  );
}
