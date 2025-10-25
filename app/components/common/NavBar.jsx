import React from "react";

export default function NavBar() {
  return (
    <div className=" bg-white p-2  px-6 flex justify-between items-center fixed top-0 left-0 w-full z-200 ">
      {/* Logo  */}
      <div className=" w-50 h-20 relative border- shrink-0 cursor-pointer  ">
        <img
          src={"/assets/common/logo.png"}
          className="object-contain w-full h-full"
        />
      </div>

      {/* Nav Bar  */}
      <div className=" w-fit h-full flex gap-15 items-center">
        <div className=" text-[#111B22] text-md cursor-pointer">About</div>
        <div className=" text-[#111B22] text-md cursor-pointer">Philosophy</div>
        <div className=" text-[#111B22] text-md cursor-pointer">Brokerage Structure</div>
        <div className=" text-[#111B22] text-md cursor-pointer">Disclosures</div>
        <div className=" text-white font-medium bg-[#111B22] p-3 rounded-lg cursor-pointer px-6">
          Member Login
        </div>
      </div>
    </div>
  );
}
