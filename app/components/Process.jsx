import React from "react";

export default function Process() {
  return (
    <div className=" w-full h-auto bg-black max-aboveIpad:p-10 pt- border- z-10 relative py-30 ">
      <div className="aboveIpad:max-w-312 mx-auto aboveIpad:p-10 relative grid grid-cols-24  gap-10">
        {/* Screen shots  */}
        <div className=" col-span-10 rounded-2xl w-[90%] h-120 bg-linear-to-br from-red-500 to-blue-500 sticky top-36 left-0 p-5">
          <img
            src="https://cdn.prod.website-files.com/66d6a25ba3bc1b022680b482/675011f90a98c4f3e63dac23_Group%201009002492.webp"
            className=" w-full h-full objext-cover rounded-2xl"
          />
        </div>

        {/* Steps Indicator  */}
        <div className="border- col-span-2 flex justify-center items-center relative">
          {/* line  */}
          {/* here  */}
          <div className=" w-[1.3px] h-full bg-gray-500"></div>

          {/* Steps Number  */}
          <div className=" absolute w-full h-full">
            {/* Card 1  */}
            <div className=" h-90 w-full">
              <div className=" p-3 text-white bg-black w-full text-center pt-1">
                01
              </div>
            </div>

            {/* Card -2  */}
            <div className=" h-90 w-full">
              <div className=" p-3 text-white bg-black w-full text-center pt-1">
                02
              </div>
            </div>

            {/* Card 3  */}
            <div className=" h-90 w-full">
              <div className=" p-3 text-white bg-black w-full text-center pt-1">
                03
              </div>
            </div>
          </div>
        </div>

        {/* Steps Details  */}
        <div className=" w-full border- col-span-12">
          {/* Step 1 Card */}
          <div className=" text-gray-300 min-h-90 border-">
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
          </div>

          {/* Step 2 Card */}
          <div className=" text-gray-300  min-h-90">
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
          </div>

          {/* Step 3 Card */}
          <div className=" text-gray-300 min-h-90">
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
          </div>
        </div>
      </div>
    </div>
  );
}
