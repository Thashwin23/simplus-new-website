import { ArrowRight } from "iconsax-react";
import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function IntroCard() {
  const Data = [
    {
      title: (
        <div className=" text-white text-2xl font-semibold ">
          <span className=" text-[#00CE67]">Casino</span>{" "}
        </div>
      ),
      description: (
        <div className=" text- mt-5">
          We do NOT want to provide you with costly entertainment & excitement
          but we NEVER take risk to your capital investment.
        </div>
      ),
      imglink: "/assets/introCard/img1.png",
    },
    {
      title: (
        <div className=" text-white text-2xl font-semibold ">
          <span className=" text-[#00CE67]">Magician</span>{" "}
        </div>
      ),
      description: (
        <div className=" text- mt-5">
          We can NOT make you rich over a night, but our focus is to earn
          Optimum Return (above average return with below average risk)
        </div>
      ),
      imglink: "/assets/introCard/img2.png",
    },
    {
      title: (
        <div className=" text-white text-2xl font-semibold ">
          <span className=" text-[#00CE67]">Astrologer</span>{" "}
        </div>
      ),
      description: (
        <div className=" text- mt-5">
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
    <div className=" w-full h-[63vh] bg-[#111B22] max-aboveIpad:p-10 pt-20 overflow-hidden relative border- z-10 ">
      <div className="aboveIpad:max-w-312 mx-auto aboveIpad:p-10 relative">
        <div className=" p-4 py-2 border-l-2 border-[#324CEA] text-">
          We are clear what not to do
        </div>

        {/* Carousel Content */}
        <div className=" w-full flex justify-between mt-5 relative border-">
          {/* Text Content */}
          <div className=" w-[50%] ">
            <AnimatePresence mode="wait">
              <div className="min-h-38 border-">
                {/* Title */}
                <div className=" flex gap-2 text-white text-2xl font-semibold">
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
                {Data[activeData].description}
              </div>
            </AnimatePresence>

            {/* Buttons */}
            <div className=" flex gap-6 items-center mt- relative z-3">
              <div className=" bg-[#00CE67] text-black font-semibold rounded-lg p-2 px-3 cursor-pointer">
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
        <div className=" w-[50%] shrink-0 flex justify-start items-center overflow-hidden absolute top-15 right-0 h-50 border-">
          <AnimatePresence mode="wait">
            <motion.img
              key={Data[activeData].imglink}
              src={Data[activeData].imglink}
              variants={fadeVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              className="w-100 h-60 object-contain rotate-[-20deg] border-"
            />
          </AnimatePresence>
        </div>
      </div>

      {/* Dots  */}
      <div className=" w-full absolute bottom-0 h-fit">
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
