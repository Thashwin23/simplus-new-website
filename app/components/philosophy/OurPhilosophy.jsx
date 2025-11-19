import React from "react";
import Image from "next/image"; // Make sure to import Image from next/image

export default function OurPhilosophy() {
  return (
    // I've adjusted the height based on your previous feedback, removing min-h-screen
    <div className=" w-full bg-white max-md:p-4 max-aboveIpad:p-10  py-16 overflow-hidden relative z-10 ">
      <div className="aboveIpad:max-w-312 mx-auto aboveIpad:p-10 relative">
        <div className=" p-4 py-2 border-l-2 border-[#324CEA] text-lg text-[#111B22] mt-10">
          Our Business Philosopy
        </div>

        {/* Card Container */}
        <div className=" w-full bg-white max-md:p-0 border- max-md:pb-4 border-black p-8 rounded-xl overflow-hidden mt-10 grid grid-cols-12 gap-8 ">
          {/* Image (Left Column) */}
          <div className="col-span-12 md:col-span-5 flex items-center max-h-120">
            <img
              // NOTE: Replace this with the path to your image
              src="https://images.pexels.com/photos/1770809/pexels-photo-1770809.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"
              alt="Our philosophy abstract art"
              className="w-full h-full object-cover rounded-lg shadow-md"
            />
          </div>

          {/* Details (Right Column) */}
          <div className="col-span-12 border- border-black md:col-span-7 flex flex-col justify-centers h-fit">
            {/* Title */}
            <h2 className="text-3xl font-semibold text-gray-900 leading-tight max-md:w-[90%]">
              We Simplify The Way You Pay. Our Platform Offers Fast, Secure, And
              Convenient Payment Solutions, Allowing.
            </h2>

            {/* Paragraphs */}
            <div className="mt-6 space-y-4 text-gray-700 max-md:max-w-[90%]">
              <p>
                The human mind is a wonderful servant, but a dangerous master.
              </p>
              <p>
                We understand how hard you work to earn and save money, and the
                many sacrifices that go into building your life savings. Those
                savings represent years of effort, discipline and deferred
                gratification. They deserve to be treated with respect, clarity
                and integrity.
              </p>
              <p>
                We respect your life savings and handle them with great care and
                a strong sense of responsibility. We work only with clients who
                are willing to understand and accept our investment philosophy.
                We take on new clients only when they are comfortable with this
                approach.
              </p>
            </div>

            {/* Buttons */}
            <div className="mt-8 flex items-center gap-6">
              {/* "Learn More" Button */}
              <button className="bg-gray-800 text-white px-6 py-2 rounded-lg font-medium transition-colors hover:bg-gray-700">
                Learn More
              </button>

              {/* "Reading List" Link */}
              <a
                href="#"
                className="flex items-center gap-2 text-gray-800 font-medium hover:text-gray-600 transition-colors"
              >
                <span>Reading List</span>
                {/* Arrow SVG */}
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-4 w-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M17 8l4 4m0 0l-4 4m4-4H3"
                  />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
