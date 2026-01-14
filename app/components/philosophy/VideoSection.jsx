"use client";
import React from "react";
import { motion } from "framer-motion";

export default function VideoSection() {
  return (
    <section className="w-full h-screen relative overflow-hidden bg-[#111B22] pt-18">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 1 }}
        viewport={{ once: true }}
        className="w-full h-full relative"
      >
        <video
          className="w-full h-full object-cover"
          src="https://videos.pexels.com/video-files/3254008/3254008-uhd_3840_2160_25fps.mp4"
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          // 1. ENABLE CONTROLS (So user can Play/Pause/Seek)
          controls
          // 2. HIDE THREE DOTS MENU ITEMS:
          // 'nodownload' removes Download option
          // 'noremoteplayback' removes Cast option
          controlsList="nodownload noremoteplayback noplaybackrate"
          // 3. REMOVE PICTURE-IN-PICTURE (Often the last item in the dots menu)
          disablePictureInPicture
          // 4. DISABLE RIGHT CLICK (Prevents "Save Video As")
          onContextMenu={(e) => e.preventDefault()}
        >
          Your browser does not support the video tag.
        </video>
      </motion.div>
    </section>
  );
}
