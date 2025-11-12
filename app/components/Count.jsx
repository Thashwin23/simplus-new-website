import React from "react";
import CountUp from "react-countup";

export default function Count() {
  return (
    <div className="  bg-themeDarkGray w-full p-6 z-11 relative ">
      <div className=" max-md:flex-col max-md:gap-20 max-md:py-10 aboveIpad:max-w-312 mx-auto aboveIpad:p-10 relative flex gap-4 justify-evenly items-center">
        {/* Years of Experience  */}
        <div className=" flex justify-center items-center flex-col text-[#D9D9D9]">
          <div className="font-bold text-4xl shrink-0">
            {" "}
            <CountUp start={10} end={20} className=" " enableScrollSpy={true} />
            +
          </div>

          <div className=" text-2xl mt-3 font-medium shrink-0">
            Years of Experience{" "}
          </div>
        </div>

        {/* Average Returns  */}
        {/* <div className=" flex justify-center items-center flex-col text-[#D9D9D9]">
          <div className="font-bold text-4xl shrink-0">
            <CountUp start={6} end={14} className=" " enableScrollSpy={true} />
            .6%
          </div>

          <div className=" text-2xl mt-3 font-medium shrink-0">
            Average Returns
          </div>
        </div> */}

        {/* Wealth Managed  */}
        <div className=" flex justify-center items-center flex-col text-[#D9D9D9]">
          <div className="font-bold text-4xl shrink-0">
            <CountUp
              start={210}
              end={250}
              className=" "
              enableScrollSpy={true}
            />
            + Cr
          </div>

          <div className=" text-2xl mt-3 font-medium shrink-0">
            Wealth Managed
          </div>
        </div>

        {/* Active Investors */}
        <div className=" flex justify-center items-center flex-col text-[#D9D9D9]">
          <div className="font-bold text-4xl shrink-0">
            <CountUp
              start={1400}
              end={1500}
              className=" "
              enableScrollSpy={true}
            />
            +
          </div>

          <div className=" text-2xl mt-3 font-medium shrink-0">
            Active Investors
          </div>
        </div>
      </div>
    </div>
  );
}
