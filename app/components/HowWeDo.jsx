import React from "react";

export default function HowWeDo() {
  return (
    <div className=" w-full min-h-screen bg-[#F6F7F8] max-aboveIpad:p-10 pt- overflow-hidden relative border- z-10 ">
      <div className="aboveIpad:max-w-312 mx-auto aboveIpad:p-10 relative">
        <div className=" p-4 py-2 border-l-2 border-[#324CEA] text-lg text-[#111B22] mt-10">
          How we do it?
        </div>

        {/* Two Cards  */}
        <div className=" w-full rounded-xl overflow-hidden mt-20 grid grid-cols-12 gap-4 ">
          {/* --------------Row 1----------------  */}
          {/* Card 1  */}
          <div className=" bg-[#C5C6C6] p-6 text-black text-xl col-span-8  relative min-h-60">Invest Early</div>

          {/* Card 2  */}
          <div className=" bg-[#C5C6C6] p-6 text-black text-xl col-span-4  relative min-h-60">Invest Regularly</div>

           {/* --------------Row 2----------------  */}
          {/* Card 1  */}
          <div className=" bg-[#C5C6C6] p-6 text-black text-xl col-span-6  relative min-h-60">Invest for Long-Term</div>

          {/* Card 2  */}
          <div className=" bg-[#C5C6C6] p-6 text-black text-xl col-span-6  relative min-h-60">Keep it Simple</div>

           {/* --------------Row 3----------------  */}
          {/* Card 1  */}
          <div className=" bg-[#C5C6C6] p-6 text-black text-xl col-span-4  relative min-h-60">Do Less</div>

          {/* Card 2  */}
          <div className=" bg-[#C5C6C6] p-6 text-black text-xl col-span-8  relative min-h-60">Manage your Stupidity</div>
        </div>
      </div>
    </div>
  );
}
