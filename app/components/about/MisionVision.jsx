import React from "react";

export default function MissionVision() {
  return (
    <div className="w-full bg-white py-16">
      <div className="max-w-280 mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Mission Card */}
          <div className="p-8 rounded-lg shadow-sm flex flex-col items-center text-center bg-[#EFEFEF] pb-0">
            <h3 className="text-xl font-medium text-gray-700  mb-4">Mission</h3>
            <p className=" text-gray-900 leading-relaxed mb-8 max-w-sm font-medium">
              It is a long established fact that a reader will be distracted by
              the readable content of a page when looking at its layout. Will be
              distracted by the readable content.
            </p>
            {/* Placeholder for an image/graphic */}
            <div className="w-60 h-69  bg-gray-500 rounded-t-lg mt-10"></div>
          </div>

          {/* Vision Card */}
          <div className="p-8 bg-gray-50 rounded-lg shadow-sm flex flex-col items-center text-center bg-[#EFEFEF] pb-0">
            <h3 className="text-xl font-medium text-gray-700 mb-4">Vision</h3>
            <p className="text-gray-900 font-medium leading-relaxed mb-8 max-w-sm">
              It is a long established fact that a reader will be distracted by
              the readable content of a page when looking at its layout. Will be
              distracted by the readable content.
            </p>
            {/* Placeholder for an image/graphic */}
            <div className="w-60 h-69  bg-gray-500 rounded-t-lg mt-10"></div>
          </div>
        </div>
      </div>
    </div>
  );
}
