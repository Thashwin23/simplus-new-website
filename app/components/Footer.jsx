import { Input } from "antd";
import { CiMail } from "react-icons/ci";
import React from "react";

export default function Footer() {
  return (
    <div className=" w-full min-h-screen bg-themeDarkGray max-aboveIpad:p-10 pt- overflow-hidden relative border- z-10 ">
      <div className="aboveIpad:max-w-312 mx-auto aboveIpad:p- relative text-[#F6F7F8] border- mt-10">
        {/* Header  */}
        <div className=" grid grid-cols-12 gap-20  ">
          {/* Left  */}
          <div className=" border- w-full col-span-6">
            <div className=" text-4xl font-semibold text-[#F6F7F8] leading-13">
              Let’s Make Something <br /> Great Work Together
            </div>
            <div className=" text-[#83898D] text-xl mt-7">
              It is a long established fact that a reader will be distracted by
              the readable content of a page when looking.
            </div>
          </div>

          {/* Right - Sign Up  */}
          <div className="shrink-0 border- w-full col-span-6 ">
            <div className=" text-lg font-medium mb-4">Stay Up to Date</div>
            <div className=" flex gap-2 items-center border-">
              <Input
                className=" !bg-[#2E4759] !border-none !border-transparent !p-3  !text-white !shadow-none "
                prefix={<CiMail size={25} color="#96A3AC" />}
                placeholder="Enter Your Email"
                classNames={{
                  input:
                    "placeholder:text-semibold! placeholder:text-[#F6F7F8]!",
                }}
              />
              <div className=" bg-[#D9D9D9] cursor-pointer text-themeDarkGray font-medium p-3 rounded-xl shrink-0">
                Subscribe Now
              </div>
            </div>
            <div className=" text-[#83898D] mt-3 text-lg">
              Join our newsletter to get the latest updates & resources
            </div>
          </div>
        </div>

        {/* Logo and Links  */}
        <div className=" w-full grid grid-cols-12 mt-10 border-2">
          {/* Logo  */}
          <div className=" col-span-5">
            <img
              src="/assets/common/Logo2.png"
              alt=""
              className=" w-60 h-30 object-contain border-"
            />
            <div className=" text-[0.6rem] text-white">
              (Formerly Simplus Financial Consultancy Private Limited)
            </div>
            <div className=" text-[#83898D] text-lg mt-6">
              An educated investor is a successful investor.{" "}
            </div>
          </div>

          {/* Links  */}
          <div className=" col-span-7 grid grid-cols-3  gap-5"></div>
        </div>
      </div>
    </div>
  );
}
