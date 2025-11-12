import React from "react";
import Image from "next/image"; // Import Image if you have the asset
import { ArrowRight } from "iconsax-react";
import CountUp from "react-countup";

export default function CTA() {
  return (
    <div className=" w-full bg-gray-200 max-md:p-4 max-aboveIpad:p-10  py-16 overflow-hidden relative z-10 ">
      <div className="aboveIpad:max-w-312 mx-auto aboveIpad:p-10 relative">
        {/* Section Header */}
        <div className=" p-4 py-2 border-l-2 border-[#324CEA] text-lg text-[#111B22] mt-10">
          CTA
        </div>
        {/* Main CTA Content Grid */}
        {/* We'll use a 2-column grid, stacking on mobile and splitting on large screens */}
        <div className="w-full mt-10 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* --- Left Column (Text & Stats) --- */}
          <div className="flex flex-col">
            {/* Heading */}
            <h2 className="text-4xl lg:text-5xl font-semibold text-gray-900 leading-tight">
              Brighten your wallet with smarter safer credit tools
            </h2>

            {/* Subtext */}
            <p className="mt-6 text-gray-600 max-w-lg">
              Lorem ipsum dolor sit amet consectetur amet ullamcorper atsit eros
              risus eget tristique diam imperdiet. Eleifend et porttitor amet.
            </p>

            {/* "Get started" Button */}
            <button className="mt-10 bg-black text-white px-6 py-3 rounded-full flex items-center justify-between w-50 cursor-pointer group">
              <span>Get started now</span>
              <span className="w-8 h-8 bg-white rounded-full flex items-center justify-center transition-transform duration-300 group-hover:translate-x-1">
                {/* Arrow Icon */}
                <ArrowRight size={20} color="black" />
              </span>
            </button>

            {/* Stats Section */}
            <div className="mt-16 flex items-center gap-12">
              <div className="stat-item">
                <p className="text-4xl font-semibold text-gray-900">
                  <CountUp
                    start={0}
                    end={5}
                    className=" "
                    enableScrollSpy={true}
                  />
                  .9m
                </p>
                <p className="text-gray-600">Daily transactions</p>
              </div>
              <div className="stat-item">
                <p className="text-4xl font-semibold text-gray-900"><CountUp
                    start={0}
                    end={6}
                    className=" "
                    enableScrollSpy={true}
                  />.5%</p>
                <p className="text-gray-600">Cashback return</p>
              </div>
            </div>
          </div>

          {/* --- Right Column (Image) --- */}
          <div className="flex items-center justify-center w-full h-full min-h-[400px]">
            {/* This is a placeholder. 
              Replace this div with your <Image /> component when you have the asset.
            */}
            <div className="w-full max-w-md h-[500px] bg-black rounded-2xl relative overflow-hidden flex justify-center pt-8 shadow-2xl">
              {/* Phone Mockup */}
              <div className="w-10/12 h-5/6 bg-white rounded-t-3xl p-4">
                <p className="text-xs text-gray-500">Total transaction</p>
                <p className="text-3xl font-bold text-black">$3592.00</p>
              </div>
              {/* Card Mockup */}
              <div className="absolute bottom-0 w-11/12 h-2/3 bg-blue-500 rounded-t-xl p-4 flex flex-col justify-between">
                <div className="w-10 h-8 bg-yellow-400 rounded-md ml-auto"></div>
                <div>
                  <p className="text-white text-lg">1234 5678 9123 4567</p>
                  <p className="text-white text-sm">John Smith</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
