"use client";
import React, { useState, useRef } from "react";
import { motion } from "framer-motion";
import { Play } from "lucide-react"; // Using Lucide icon for cleaner SVG

export default function VideoSection() {
  const videoRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const handlePlay = () => {
    if (videoRef.current) {
      videoRef.current.play();
      setIsPlaying(true);
    }
  };

  const handleVideoEnd = () => {
    setIsPlaying(false);
    if (videoRef.current) {
      videoRef.current.currentTime = 0; // Reset video to start
    }
  };

  return (
    // 1. Background: Dark Cinematic Gradient
    <section className="w-full py-24 relative overflow-hidden bg-gradient-to-b from-[#111B22] via-[#0D1419] to-[#111B22]">
      {/* 2. Ambient Light Glow (Behind the video) */}
      {/* This creates that "YouTube Ambient Mode" feel */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[80%] bg-[#324CEA]/30 blur-[120px] rounded-full opacity-60 pointer-events-none" />

      {/* Container - Stretched wider (max-w-7xl) */}
      <div className="container mx-auto px-4 md:px-8 relative z-10">
        {/* Video Wrapper */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="relative w-full max-w-7xl mx-auto aspect-video rounded-3xl overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.5)] border border-white/10 group"
        >
          {/* The HTML5 Video Element */}
          <video
            ref={videoRef}
            className="w-full h-full object-cover"
            src="https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4"
            poster="https://images.pexels.com/photos/91227/pexels-photo-91227.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"
            onEnded={handleVideoEnd}
            controls={isPlaying}
            preload="metadata"
            playsInline
          >
            Your browser does not support the video tag.
          </video>

          {/* Custom Overlay (Title & Play Button) */}
          {/* Fades out when playing */}
          <div
            className={`absolute inset-0 bg-black/40 flex flex-col items-center justify-center transition-all duration-500 z-20 ${
              isPlaying ? "opacity-0 pointer-events-none" : "opacity-100"
            }`}
          >
            {/* Play Button - Glassmorphism Style */}
            <button
              onClick={handlePlay}
              className="relative group/btn"
              aria-label="Play video"
            >
              {/* Pulse Effect */}
              <div className="absolute inset-0 bg-white/30 rounded-full blur-xl scale-75 group-hover/btn:scale-110 transition-transform duration-500" />

              <div className="relative w-20 h-20 md:w-24 md:h-24 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center border border-white/30 shadow-2xl transition-transform duration-300 group-hover/btn:scale-105 group-hover/btn:bg-white/20">
                <Play className="w-8 h-8 md:w-10 md:h-10 text-white fill-white ml-1" />
              </div>
            </button>

            {/* Optional: Video Context Text */}
            <div className="mt-8 text-center px-4">
              <span className="inline-block py-1 px-3 rounded-full bg-[#324CEA]/20 border border-[#324CEA]/30 text-[#324CEA] text-xs font-bold tracking-widest uppercase mb-3 backdrop-blur-sm">
                Watch the Film
              </span>
              <h3 className="text-2xl md:text-4xl font-bold text-white tracking-tight drop-shadow-lg">
                Experience the Journey
              </h3>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
