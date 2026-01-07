"use client";
import React, { useEffect, useState } from "react";
import { Input } from "antd";
import { CiMail } from "react-icons/ci";
import { usePathname, useRouter } from "next/navigation";

const Footer = () => {
  const router = useRouter();
  const send = (link) => {
    router.push(link);
  };

  let pathname = usePathname();
  const [showFooter, setShowFooter] = useState(false);

  useEffect(() => {
    if (pathname == "/") {
      setShowFooter(false);
    } else {
      setShowFooter(true);
    }
  }, [pathname]);

  return (
    <>
      {showFooter && (
        <>
          <footer className="bg-themeDarkGray text-gray-300 py-16 px-4 sm:px-8 lg:px-16 z-10 relative">
            <div className="aboveIpad:max-w-312 mx-auto aboveIpad:p- relative text-[#F6F7F8] border- ">
              <div className="container mx-auto">
                {/* Top Section */}
                {/* <div className="flex flex-col lg:flex-row justify-between border- border-gray-700 pb-12 mb-12">
                  <div className="mb-8 lg:mb-0 lg:w-1/2 pr-8">
                    <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4 leading-tight">
                      Let's Make Something Great Work Together
                    </h2>
                    <p className="text-lg text-gray-400">
                      It is a long established fact that a reader will be
                      distracted by the readable content of a page when looking.
                    </p>
                  </div>
                  {/* <div className="lg:w-1/2 lg:pl-8">
                <h3 className="text-xl font-semibold text-white mb-4">
                  Stay Up To Date
                </h3>
                <div className="flex flex-col sm:flex-row gap-4">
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
                <p className="mt-4 text-gray-400">
                  Join our newsletter to get the latest updates & resources
                </p>
              </div> */}
                {/* </div> */} 

                {/* Bottom Section */}
                <div className="flex flex-col lg:flex-row justify-between border-t-1 border-[#F6F7F8]">
                  <div className="mb-8 lg:mb-0 lg:w-1/3">
                    {/* Logo and Tag line  */}
                    <div className=" mb-6">
                      <img
                        src="/assets/common/Logo2.png"
                        alt=""
                        className=" w-60 h-30 object-contain border-"
                      />
                      {/* <div className=" text-[0.6rem] text-white">
                        (Formerly Simplus Financial Consultancy Private Limited)
                      </div> */}
                      <div className=" text-[#83898D] text-lg mt-6">
                        An educated investor is a successful investor.{" "}
                      </div>
                    </div>

                    {/* CIN  */}
                    <p className="text-sm text-white">
                      CIN: <br /> U67190KA2011PTC058778
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 lg:w-2/3 mt-8 lg:mt-0 border-l-1 pl-10 pt-7 border-[#F6F7F8]">
                    <div>
                      {/* Address  */}
                      <div>
                        <h4 className="text-white font-semibold mb-4">
                          Address:
                        </h4>
                        <p className="text-gray-400 text-sm">
                          No. 269, Ground Floor,
                          <br />
                          12th Cross, 9th Main, 2nd Block, Jayanagar,
                          <br />
                          Bangalore - 560 011,
                          <br />
                          Karnataka, India
                        </p>
                      </div>

                      {/* Contact  */}
                      <div className=" mt-10">
                        <h4 className="text-white font-semibold mb-4">
                          Contact:
                        </h4>
                        <p className="text-gray-400 text-sm">
                          + 91 93792 15250,
                          <br />
                          0824 - 4281155
                          <br />
                          contact@simpluswealth.com
                        </p>
                      </div>
                    </div>

                    {/* Quick Links  */}
                    <div>
                      <h4 className="text-white font-semibold mb-4">
                        Quick Links:
                      </h4>
                      <ul className="space-y-2 text-sm">
                        <li>
                          <div
                            onClick={() => send("/")}
                            className="text-gray-400 hover:text-white cursor-pointer"
                          >
                            Home
                          </div>
                        </li>
                        <li>
                          <div
                            onClick={() => send("/about")}
                            className="text-gray-400 hover:text-white cursor-pointer"
                          >
                            About Us
                          </div>
                        </li>
                        <li>
                          <div
                            onClick={() => send("/philosophy")}
                            className="text-gray-400 hover:text-white cursor-pointer"
                          >
                            Our Philosophy
                          </div>
                        </li>
                        <li>
                          <a
                            href="/brokerage"
                            className="text-gray-400 hover:text-white"
                          >
                            Brokerage Structure
                          </a>
                        </li>
                        <li>
                          <a
                            href="/disclosures"
                            className="text-gray-400 hover:text-white"
                          >
                            Disclosures
                          </a>
                        </li>
                        <li>
                          <a
                            href="#"
                            className="text-gray-400 hover:text-white"
                          >
                            Member Login
                          </a>
                        </li>
                      </ul>
                    </div>

                    {/* Legal  */}
                    <div>
                      <h4 className="text-white font-semibold mb-4">Legal:</h4>
                      <ul className="space-y-2 text-sm">
                        <li>
                          <a
                            href="#"
                            className="text-gray-400 hover:text-white"
                          >
                            Disclaimer
                          </a>
                        </li>
                        <li>
                          <a
                            href="#"
                            className="text-gray-400 hover:text-white"
                          >
                            Privacy Policy
                          </a>
                        </li>
                        <li>
                          <a
                            href="#"
                            className="text-gray-400 hover:text-white"
                          >
                            Terms & Conditions
                          </a>
                        </li>
                        <li>
                          <a
                            href="#"
                            className="text-gray-400 hover:text-white"
                          >
                            Help & Support
                          </a>
                        </li>
                        <li>
                          <a
                            href="#"
                            className="text-gray-400 hover:text-white"
                          >
                            Security
                          </a>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </footer>
          <div className="bg-[#D9D9D9] text-gray-800 p-10 z-10 relative">
            <div className="aboveIpad:max-w-312 mx-auto aboveIpad:p- relative text-themeDarkGray border- text-sm  ">
              <span className=" font-medium ">
                ©2021–2025 Simplus Wealth Private Limited. All Rights Reserved.
              </span>{" "}
              <br /> <br />
              We act as mutual fund distributors registered with AMFI
              (ARN-XXXXX). We do not provide portfolio management services or
              fee-based investment advisory services. Mutual fund investments
              are subject to market risks. Read all scheme-related documents
              carefully before investing. <br /> <br />
              Past performance is not indicative of future results. The value of
              your investments may go up or down, and you may receive back less
              than you invest. Nothing on this website should be construed as a
              promise, guarantee or assurance of any level of return, or as a
              solicitation to buy or sell any specific financial product.
            </div>
          </div>
        </>
      )}
    </>
  );
};

export default Footer;
