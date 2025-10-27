import Image from "next/image";
import React, { useState, useRef } from "react";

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
    // 1. Removed min-h-screen, using padding for height
    <div className=" w-full bg-[#F6F7F8] max-aboveIpad:p-10 py-16 overflow-hidden relative z-10 ">
      <div className="aboveIpad:max-w-312 mx-auto aboveIpad:px-10 relative">
        {/* --- Video Player Container --- */}
        {/* Removed mt-16 */}
        <div className="w-full h-[65vh] mt-20 max-w-5xl mx-auto aspect-video relative rounded-2xl overflow-hidden shadow-lg border- border-red-500">
          {/* The HTML5 Video Element */}
          <video
            ref={videoRef}
            // 2. Added z-10 for stacking
            // 3. Added preload="metadata" to help load poster
            className="w-full h-full object-cover relative z-10"
            src="https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4"
            poster="https://images.pexels.com/photos/91227/pexels-photo-91227.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"
            onEnded={handleVideoEnd}
            controls={isPlaying}
            preload="metadata" // <-- ADDED
          >
            Your browser does not support the video tag.
          </video>

          {/* Thumbnail  */}
          <div className=" absolute w-full h-full inset-0 z-9">
            <img
              src="https://images.pexels.com/photos/91227/pexels-photo-91227.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"
              className=" w-full h-full object-cover"
              alt="Poster"
            />
          </div>

          {/* Custom Play Button Overlay */}
          {/* This renders only when isPlaying is false */}
          {!isPlaying && (
            <div
              // 2. Added z-20 to ensure it's on top of the video
              className="absolute inset-0 flex items-center justify-center cursor-pointer transition-opacity duration-300 z-20" // <-- ADDED Z-20
              onClick={handlePlay}
            >
              <button
                aria-label="Play video"
                className="w-20 h-20 bg-white bg-opacity-30 rounded-full flex items-center cursor-pointer justify-center backdrop-blur-sm transition-transform hover:scale-110"
              >
                {/* Play Triangle SVG Icon */}
                <svg
                  className="w-15 h-15 text-black mr-1"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                  style={{ transform: "translateX(2px)" }}
                >
                  <path d="M8 5v14l11-7z" />
                </svg>
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
