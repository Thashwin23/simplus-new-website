import { ArrowRight, ArrowRight2 } from "iconsax-react";
import React from "react";

export default function IntroCard() {
  return (
    <div className=" w-full h-screen bg-[#111B22] max-aboveIpad:p-10 pt-40 ">
      <div className="aboveIpad:max-w-312 mx-auto aboveIpad:p-10">
        <div className=" p-4 py-2 border-l-2 border-[#324CEA] text-lg">
          what we are not
        </div>

        {/* Carousel Content  */}
        <div className=" w-full flex justify-between mt-20">
          {/* Text Content  */}
          <div>
            {/* Title  */}
            <div className=" text-white text-4xl font-semibold ">
              We are not a <span className=" text-[#00CE67]">Casino</span>{" "}
            </div>

            {/* Description  */}
            <div className=" text-lg mt-5">
              Your business isn’t a game of dice, and we don’t treat it like
              one. At Simplus, we don’t leave things to chance or play with
              probabilities.{" "}
              <span className=" text-[#00CE67]">
                Every move we make is deliberate, data-driven, and designed to
                maximize outcomes
              </span>{" "}
              with clarity and control.
            </div>

            {/* Buttons  */}
            <div className=" flex gap-6 items-center mt-10">
              {/* Sign Up  */}
              <div className=" bg-[#00CE67] text-black font-semibold rounded-lg p-3 px-4 cursor-pointer">
                Sign Up
              </div>

              {/* Know More  */}
              <div className=" flex gap-2 items-center  cursor-pointer">
                <div>Know More</div>
                <div>
                    <ArrowRight color="white" size={20}/>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
