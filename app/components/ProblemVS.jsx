import React from "react";

export default function ProblemVS() {
  return (
    <div className=" w-full min-h-screen bg-[#F6F7F8] max-aboveIpad:p-10 pt- overflow-hidden relative border- z-10 ">
      <div className="aboveIpad:max-w-312 mx-auto aboveIpad:p-10 relative">
        <div className=" p-4 py-2 border-l-2 border-[#324CEA] text-lg text-[#111B22] mt-10">
          problem vs solution
        </div>

        {/* Two Cards  */}
        <div className=" w-full rounded-xl overflow-hidden mt-20 ">
          {/* Card 1  */}
          <div className=" bg-[#EBEBEB] p-6 text-[#111B22] relative pb-20 ">
            <div className=" font-semibold text-xl">Problem</div>
            <div className=" mt-5 aboveIpad:max-w-[60%]">
              Today, the world’s personal financial services industry suffers
              from a frightening complexity, dangerous lack of ethics,
              high-pressure selling and grave disregard for investor interest.
            </div>

            {/* Image  */}
            <img
              src="/assets/problemvs/bulb1.png"
              className=" w-50 h-50 object-contain absolute top-[-40] right-10 rotate-[180deg]"
            />
          </div>

          {/* Card 2  */}
          <div className=" bg-[#111B22] p-6 text-[#EBEBEB] relative pb-20 ">
            <div className=" font-semibold text-xl">Solution</div>
            <div className=" mt-5 aboveIpad:max-w-[60%]">
              Common investors require ethical quality investment advice that is
              simple, effective, easily understood and easily remembered.
            </div>

            {/* Image  */}
            <img
              src="/assets/problemvs/bulb2.png"
              className=" w-60 h-60 object-contain absolute bottom-[-50] right-5"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
