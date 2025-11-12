import React from "react";
import Image from "next/image"; // Make sure to import Image from next/image

/**
 * --- Reusable Resource Card Component ---
 * This component displays the image and the overlay button.
 * You can move this to its own file (e.g., /components/ResourceCard.js) if you prefer.
 */
const ResourceCard = ({ imageSrc, altText }) => {
  return (
    // 'group' utility class allows us to style the button on card hover
    <div className="relative group rounded-2xl overflow-hidden shadow-lg transition-transform duration-300 ease-in-out hover:-translate-y-1 cursor-pointer">
      <img
        src={imageSrc}
        alt={altText}
        width={400} // Base width for optimization
        height={500} // Base height for aspect ratio
        className="w-full h-auto object-cover aspect-[4/5]" // Enforces a portrait-like 4:5 aspect ratio
      />

      {/* Overlay Arrow Button */}
      <button
        aria-label="Read more"
        className="absolute cursor-pointer bottom-4 right-4 w-12 h-12 bg-gray-100/90 rounded-full flex items-center justify-center backdrop-blur-sm transition-all duration-300 group-hover:scale-110 group-hover:bg-white"
      >
        {/* Arrow Icon SVG */}
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-6 w-6 text-gray-800"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M13 7l5 5-5 5M6 12h12"
          />
        </svg>
      </button>
    </div>
  );
};

// --- Main Section Component ---
export default function ResourcesAndBlogs() {
  return (
    <div className=" w-full bg-white max-md:p-4 max-aboveIpad:p-10  py-16 overflow-hidden relative z-10 ">
      <div className="aboveIpad:max-w-312 mx-auto aboveIpad:p-10 relative">
        
        {/* Section Header */}
        <div className=" p-4 py-2 border-l-2 border-[#324CEA] text-lg text-[#111B22] mt-10">
          Resources & Blogs
        </div>

        {/* Subtitle */}
        <p className="mt-4 text-gray-600">
          Categories display of the latest resource that is published on the
          website.
        </p>

        {/* Grid of Cards */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          
          {/* Card 1 - Replace src with your image */}
          <ResourceCard
            imageSrc="https://images.pexels.com/photos/1181406/pexels-photo-1181406.jpeg?auto=compress&cs=tinysrgb&w=800"
            altText="Blog post about creating wealth"
          />
          
          {/* Card 2 - Replace src with your image */}
          <ResourceCard
            imageSrc="https://images.pexels.com/photos/7979419/pexels-photo-7979419.jpeg?auto=compress&cs=tinysrgb&w=800"
            altText="Blog post about financial planning"
          />
          
          {/* Card 3 - Replace src with your image */}
          <ResourceCard
            imageSrc="https://images.pexels.com/photos/3184431/pexels-photo-3184431.jpeg?auto=compress&cs=tinysrgb&w=800"
            altText="Blog post about editing faster"
          />

        </div>
      </div>
    </div>
  );
}