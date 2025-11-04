import React from "react";
import Image from "next/image"; // Make sure to import Image from next/image

export default function WhoAreWe() {
  return (
    <div className=" w-full min-h-screen bg-[white] max-md:p-4 max-aboveIpad:p-10  aboveIpad:p-10 pt- overflow-hidden relative border- border-black z-10 ">
      <div className="aboveIpad:max-w-312 mx-auto aboveIpad:p-10 relative">
        <div className=" p-4 py-2 border-l-2 border-[#324CEA] text-lg text-[#111B22] mt-10">
          Who are we?
        </div>

        {/* Title  */}
        <div className=" text-gray-800 font-medium text-4xl mt-15">
          We Simplify The Way You Pay. Our Platform Offers Fast, Secure, And
          Convenient Payment Solutions, Allowing You To Send And Receive Money
          Effortlessly
        </div>

        {/* Description and Image  */}
        <div className=" border- border-black w-full grid grid-cols-12 gap-10 mt-10">
          {/* Description  */}
          <div className="col-span-12 aboveIpad:col-span-7 flex flex-col">
            <ul className=" max-md:w-[80%] list-disc max-md:pl-4 pl-5 space-y-6 text-gray-700 text-lg">
              <li>
                Empower you to understand, identify and plan to fulfill your
                financial goals. It's your money and you should take an active
                interest in managing it; we merely guide you in the right
                direction.
              </li>
              <li>
                Guide you based on your needs and not ratings, short-lived
                market trends, etc. We know that one size doesn't fit all. Our
                primary objective is to help you define your own financial needs
                and plan according to them.
              </li>
              <li>
                Plan for the long-term. We do not undertake short-term
                speculative investments, margin trading, intra-day trading, etc.
                We do not support clients with such requirements.
              </li>
            </ul>
          </div>

          {/* Image Container */}
          <div className="col-span-12 aboveIpad:col-span-5 flex items-center justify-center relative">
            <Image
              src="/assets/about/whoAreWe/img1.png" // <-- REPLACE THIS PATH
              alt="Payment app interface on mobile phones"
              width={600} // Estimated width
              height={720} // Estimated height
              className="object-contain"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
