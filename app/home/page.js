"use client";
import Count from "../components/Count";
import HowWeDo from "../components/HowWeDo";
import Process from "../components/Process";
import IntroCard from "../components/Intro/IntroCard";
import ExpectedReturns from "../components/ExpectedReturn";

export default function Home() {
  return (
    <div className="">
      <IntroCard />
      {/* <ProblemVS /> */}
      {/* <Focus /> */}
      <HowWeDo />
      <Count />
      <Process />
      {/* <DetailedProcess /> */}
      <ExpectedReturns />
    </div>
  );
}
