import { ArrowRight } from "iconsax-react";
import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function IntroCard() {
  const Data = [
    {
      title: (
        <div className=" text-white text-4xl font-semibold ">
          <span className=" text-[#00CE67]">Casino</span>{" "}
        </div>
      ),
      description: (
        <div className=" text-lg mt-5">
          We do NOT want to provide you with costly entertainment & excitement
          but we NEVER take risk to your capital investment.
        </div>
      ),
      imglink: "/assets/introCard/img1.png",
    },
    {
      title: (
        <div className=" text-white text-4xl font-semibold ">
          <span className=" text-[#00CE67]">Magician</span>{" "}
        </div>
      ),
      description: (
        <div className=" text-lg mt-5">
          We can NOT make you rich over a night, but our focus is to earn
          Optimum Return (above average return with below average risk)
        </div>
      ),
      imglink: "/assets/introCard/img2.png",
    },
    {
      title: (
        <div className=" text-white text-4xl font-semibold ">
          <span className=" text-[#00CE67]">Astrologer</span>{" "}
        </div>
      ),
      description: (
        <div className=" text-lg mt-5">
          We can NOT predict stock market movements in the short term (in fact,
          nobody can!) but stock market always going up in the long term is an
          open secret.
        </div>
      ),
      imglink: "/assets/introCard/img3.png",
    },
  ];

  const [activeData, setActiveData] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveData((prev) => (prev === 2 ? 0 : prev + 1));
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const fadeVariants = {
    initial: { opacity: 0, y: 10 },
    animate: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
    exit: { opacity: 0, y: -10, transition: { duration: 0.4, ease: "easeIn" } },
  };

  return (
    <div className=" w-full h-screen md:max-lg:h-[60vh] lg:max-aboveIpad:h-auto max-aboveIpad:pb-30 bg-[#111B22] max-md:p-4 max-aboveIpad:p-8 !pt-40 overflow-hidden relative border- z-10 ">
      <div className="aboveIpad:max-w-312 mx-auto aboveIpad:p-10 relative">
        <div className=" p-4 py-2 border-l-2 border-[#324CEA] text-lg">
          We are clear what not to do
        </div>

        {/* Carousel Content */}
        <div className=" w-full flex justify-between mt-20 relative border-">
          {/* Text Content */}
          <div className=" max-md:w-full max-lg:w-[80%] w-[50%] z-10 ">
            <AnimatePresence mode="wait">
              <div className="min-h-38 border- max-md:min-h-70 w-full border-">
                {/* Title */}
                <div className=" max-md:flex-col flex border-  max-md:gap-2  gap-3 text-white text-4xl font-semibold ">
                  We are not a
                  <motion.div
                    key={activeData} // important for re-animation
                    variants={fadeVariants}
                    initial="initial"
                    animate="animate"
                    exit="exit"
                    className=""
                  >
                    {Data[activeData].title}
                  </motion.div>
                </div>

                {/* Description */}
                <div className=" max-lg:text-shadow-sm shadow-black ">{Data[activeData].description}</div>
              </div>
            </AnimatePresence>

            {/* Buttons */}
            <div className=" flex gap-6 items-center mt-10">
              <div className=" bg-[#00CE67] text-black font-semibold rounded-lg p-3 px-4 cursor-pointer">
                Sign Up
              </div>
              <div className=" flex gap-2 items-center cursor-pointer text-white">
                <div>Know More</div>
                <ArrowRight color="white" size={20} />
              </div>
            </div>
          </div>
        </div>
        {/* Image */}
        <div className=" max-md:opacity-[0.6] max-md:scale-[1.6] max-md:right-10  max-md:z-0  w-[50%] shrink-0 flex justify-center items-center overflow-hidden absolute top-10 right-0 h-100 border-">
          <AnimatePresence mode="wait">
            <motion.img
              key={Data[activeData].imglink}
              src={Data[activeData].imglink}
              variants={fadeVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              className="w-200 h-110 object-contain rotate-[-20deg] border-"
            />
          </AnimatePresence>
        </div>
      </div>

      {/* Dots  */}
      <div className=" w-full absolute max-md:bottom-20 max-aboveIpad:bottom-10  left-0 bottom-0 h-fit">
        <div className="aboveIpad:max-w-312 mx-auto aboveIpad:p-10 flex justify-center items-center gap-2 ">
          {/* Dot 1  */}
          <div
            className={`w-2 h-2 rounded-full shrink-0  ${
              activeData == 0 ? "bg-themeGreen" : " bg-[#32323E]"
            }`}
          />

          {/* Dot 2  */}
          <div
            className={`w-2 h-2 rounded-full shrink-0  ${
              activeData == 1 ? "bg-themeGreen" : " bg-[#32323E]"
            }`}
          />

          {/* Dot 3  */}
          <div
            className={`w-2 h-2 rounded-full shrink-0  ${
              activeData == 2 ? "bg-themeGreen" : " bg-[#32323E]"
            }`}
          />
        </div>
      </div>
    </div>
  );
}
