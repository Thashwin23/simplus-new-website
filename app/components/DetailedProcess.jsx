import React, { useState } from "react";

export default function DetailedProcess() {
  const [ActiveSolution, setActiveSolution] = useState(1);
  return (
    <div className=" w-full min-h-screen bg-[#F6F7F8] max-aboveIpad:p-10 pt- overflow-hidden relative border- z-10 ">
      <div className="aboveIpad:max-w-312 mx-auto aboveIpad:p-10 relative">
        <div className=" p-4 py-2 border-l-2 border-[#324CEA] text-lg text-[#111B22] mt-10">
          Process
        </div>

        <div className=" mt-10 text-gray-700">
          In three or four steps we explain the whole process of getting onto
          our app from login to making a transaction.
        </div>

        {/* Solutions Conatiner  */}
        <div className=" w-full rounded-xl overflow-hidden mt-20 grid grid-cols-12 gap-4 bg-[#D9D9D9] ">
          {/* Solution Buttons  */}
          <div className=" flex justify-evenly items-center">
            {/* Button 1  */}
            <div className=" rounded-xl bg-gray-600 text-gray-100 font-medium cursor-pointer p-3 shrink-0">
              Solution 1
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
