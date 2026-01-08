"use client";
import Count from "../components/Count";
import HowWeDo from "../components/HowWeDo";
import Process from "../components/Process";
import IntroCard from "../components/Intro/IntroCard";
import ExpectedReturns from "../components/ExpectedReturn";
import ProcessForMobile from "../components/ProcessForMobile";
import HowWeWork from "../components/HowWeWork";
import PartnerSlider from "../components/LogoPartners";

export default function Home() {
  return (
    <div className="">
      <IntroCard />
      {/* <ProblemVS /> */}
      {/* <Focus /> */}
      <HowWeDo />
      <Count />
      <HowWeWork/>
      <Process />
      <ProcessForMobile />
      <PartnerSlider/>
      {/* <DetailedProcess /> */}
      {/* <ExpectedReturns /> */}
    </div>
  );
}
