"use client";
import Image from "next/image";
import IntroCard from "./components/Intro/IntroCard";
import ProblemVS from "./components/ProblemVS";
import Focus from "./components/Foucus";
import HowWeDo from "./components/HowWeDo";
import Count from "./components/Count";
import Footer from "./components/Footer";
import Process from "./components/Process";
import DetailedProcess from "./components/DetailedProcess";
import ExpectedReturns from "./components/ExpectedReturn";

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
      {/* <ExpectedReturns /> */}
    </div>
  );
}
