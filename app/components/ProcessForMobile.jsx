"use client";

// 1. Import useState, useMotionValueEvent
import React, { useRef, useState } from "react";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";

export default function ProcessForMobile() {
  // 2. Create the state variable
  const [activeStep, setActiveStep] = useState(1);
  const ref = useRef(null);

  // This useScroll hook is correct. It tracks the scroll progress
  // of the text container (the 'ref' element).
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start center", "end center"],
  });

  const Images = [
    "https://cdn.prod.website-files.com/66d6a25ba3bc1b022680b482/673c8c15c1c5f4360d91f348_Group%201000001864%20(1)%20(2).webp",
    "https://cdn.prod.website-files.com/66d6a25ba3bc1b022680b482/675011fdb28eb4eb17e26990_Group%201000001864-p-800.webp",
    "https://cdn.prod.website-files.com/66d6a25ba3bc1b022680b482/675011f90a98c4f3e63dac23_Group%201009002492.webp",
  ];

  // 3. Use the useMotionValueEvent hook
  // This listens for changes to scrollYProgress
  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    // 'latest' is the current progress from 0 to 1
    if (latest < 0.33) {
      // We are in the first 1/3 of the scroll
      setActiveStep(1);
    } else if (latest < 0.66) {
      // We are in the second 1/3 of the scroll
      setActiveStep(2);
    } else {
      // We are in the final 1/3 of the scroll
      setActiveStep(3);
    }
  });

  return (
    <div className="lg:hidden w-full h-auto bg-black max-md:p-4 max-aboveIpad:p-10  pt- border- z-10 relative py-30! ">
      <div className="aboveIpad:max-w-312 mx-auto aboveIpad:p-10 relative grid grid-cols-24  gap-20">
        {/* Screen shots  */}
        {/* <div className=" col-span-10 rounded-2xl w-[90%] h-130 bg-gradient-to-r from-[#3A41C8] via-[#8E2DE2] to-[#42F5B0] sticky top-36 left-0 p-5">
          <img
            src={Images[activeStep - 1]}
            className=" w-full h-full objext-cover rounded-2xl"
          />
        </div> */}

        {/* Steps Indicator  */}
        <div className="border- col-span-4 flex justify-center items-center relative">
          {/* line  */}
          <div className=" w-[1.3px] h-full bg-gray-500 relative overflow-hidden">
            <motion.div
              className="w-full h-full bg-white"
              style={{ scaleY: scrollYProgress, transformOrigin: "top" }}
            />
          </div>

          {/* Steps Number 
              4. This visual feedback logic stays the same
          */}
          <div className=" absolute w-full h-full ">
            {/* Card 1  */}
            <div className=" h-200 w-full">
              <div
                className={`p-3 bg-black w-full text-center pt-1 transition-colors ${
                  activeStep === 1 ? "text-white" : "text-gray-600"
                }`}
              >
                01
              </div>
            </div>

            {/* Card -2  */}
            <div className=" h-200 w-full">
              <div
                className={`p-3 bg-black w-full text-center pt-1 transition-colors ${
                  activeStep === 2 ? "text-white" : "text-gray-600"
                }`}
              >
                02
              </div>
            </div>

            {/* Card 3  */}
            <div className=" h-200 w-full">
              <div
                className={`p-3 bg-black w-full text-center pt-1 transition-colors ${
                  activeStep === 3 ? "text-white" : "text-gray-600"
                }`}
              >
                03
              </div>
            </div>
          </div>
        </div>

        {/* Steps Details 
            5. Attach the ref here (as before)
        */}
        <div ref={ref} className=" w-full border- col-span-18">
          {/* 6. These are now regular divs. No motion props needed. */}

          {/* Step 1 Card */}
          <div className=" text-gray-300 h-200 border-">
            <div className=" bg-clip-text bg-linear-to-br from-gray-600 via-white to-gray-600 text-lg ">
              $14M FUND RAISED IN INITAIL STATE
            </div>
            <div className=" text-gray-300 mt-4 font-medium text-3xl">
              Recent Financial Transactions
            </div>
            <div className=" text-lg mt-4 text-gray-200">
              Lorem ipsum dolor sit amet consectetur Ornare elementum aenean Sed
              volutpat nunc nisi quis ipsum adipiscing Neque sagittis
            </div>
            <div className=" text-lg text-white mt-4">
              Latest Financial Transactions <br /> Summary Report
            </div>

            {/* Image  */}
            <ImageRender url={Images[0]} key={Images[0]} />
          </div>

          {/* Step 2 Card */}
          <div className=" text-gray-300  min-h-200! border-">
            <div className=" bg-clip-text bg-linear-to-br from-gray-600 via-white to-gray-600 text-lg ">
              Payments Processed Instantly
            </div>
            <div className=" text-gray-300 mt-4 font-medium text-3xl">
              Instant processing of payments
            </div>
            <div className=" text-lg mt-4 text-gray-200">
              Lorem ipsum dolor sit amet consectetur Ornare elementum aenean Sed
              volutpat nunc nisi quis ipsum adipiscing Neque sagittis
            </div>
            <div className=" text-lg text-white mt-4">
              Instant processing makes <br /> business smoother and faster
            </div>

            {/* Image  */}
            <ImageRender url={Images[1]} key={Images[1]} />
          </div>

          {/* Step 3 Card */}
          <div className=" text-gray-300 h-200">
            <div className=" bg-clip-text bg-linear-to-br from-gray-600 via-white to-gray-600 text-lg ">
              The pricing makes budgeting easy
            </div>
            <div className=" text-gray-300 mt-4 font-medium text-3xl">
              Predictable pricing for transactions
            </div>
            <div className=" text-lg mt-4 text-gray-200">
              Lorem ipsum dolor sit amet consectetur Ornare elementum aenean Sed
              volutpat nunc nisi quis ipsum adipiscing Neque sagittis
            </div>
            <div className=" text-lg text-white mt-4 capitalize">
              predictable pricing <br /> makes budgeting easier
            </div>

            {/* Image  */}
            <ImageRender url={Images[2]} key={Images[2]} />

            {/* Button  */}
            <div className="bg-gradient-to-br from-[#3A41C8] via-[#8E2DE2] to-[#42F5B0] text-white rounded-xl cursor-pointer mt-10 w-fit p-3 px-4">
              Go to App
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

const ImageRender = ({ url }) => {
  return (
    <div className=" col-span-10 rounded-2xl w-60 h-80 md:w-80 md:h-110 bg-gradient-to-r from-[#3A41C8] via-[#8E2DE2] to-[#42F5B0] p-5 mt-5">
      <img
        src={url}
        className=" w-full h-full object-cover rounded-2xl border-"
      />
    </div>
  );
};
