import React from "react";
import Image from "next/image"; // Make sure to import Image from next/image

export default function OurTeam() {
  return (
    <div className=" w-full min-h-screen bg-[white] max-md:p-4 max-aboveIpad:p-10  pt- overflow-hidden relative border- z-10 ">
      <div className="aboveIpad:max-w-312 mx-auto aboveIpad:p-10 relative">
        <div className=" p-4 py-2 border-l-2 border-[#324CEA] text-lg text-[#111B22] mt-10">
          Our Team
        </div>

        {/* Team Members Section */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 justify-items-center">
          {/* Card 1*/}
          <div className="w-78 h-100 bg-gray-200 rounded-lg shadow-md overflow-hidden p-3 flex flex-col items-center">
            {/* Image Placeholder */}
            <div className="w-full h-64 bg-gray-400 rounded-lg mb-4"></div>
          </div>

          {/* Card 2*/}
          <div className="w-78 h-100 bg-gray-200 rounded-lg shadow-md overflow-hidden p-3 flex flex-col items-center">
            {/* Image Placeholder */}
            <div className="w-full h-64 bg-gray-400 rounded-lg mb-4"></div>
          </div>
          {/* Card 3*/}
          <div className="w-78 h-100 bg-gray-200 rounded-lg shadow-md overflow-hidden p-3 flex flex-col items-center">
            {/* Image Placeholder */}
            <div className="w-full h-64 bg-gray-400 rounded-lg mb-4"></div>
          </div>
        </div>
      </div>
    </div>
  );
}
