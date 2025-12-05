import React from "react";

import Image from "next/image";

import { ShineBorder } from "@/components/ui/shineBorder";
import { NumberTicker } from "@/components/ui/number-ticker"
import {
  Modal,
  ModalBody,
  ModalContent,
  ModalTrigger,
} from "@/components/ui/animated-modal";

import { GlowingButton } from "@/components/custom";
import { FlameIcon, PlayIcon } from "@/components/common/svgIcons";

import { analyticsData } from "@/helpers/constants";

import { cn } from "@/lib/utils";

const HeroRightScreenSection = () => (
  <div className="relative">
    <Image
      src="/images/dashboard_screen.png"
      alt="ProJournX Application Dashboard"
      width={800}
      height={520}
      priority
      className="relative"
    />
  </div>
);

const HomeHero = () => {
  return (
    <section
      className="grid grid-cols-1 md:grid-cols-2 relative md:px-12"
      id="trace-your-trade-hero"
    >
      <Modal>
        <div
          className="flex flex-col gap-4 justify-start items-center md:items-start py-5 px-5 md:min-h-top-hero overflow-x-hidden"
        >
          <span
            className="blured-border-rounded px-5 py-2 border-primary/30 bg-primary/5 text-secondary mt-30"
          >
            ✨Advanced Trade Analytics Platform
          </span>
          <h1
            className="text-2xl md:text-4xl lg:text-5xl font-extrabold text-center md:text-left"
          >
            Turn Every <span className="text-secondary">Trade</span>
            <br />
            into a Lesson
          </h1>
          <h3 className="md:text-3xl lg:text-4xl text-gray-500 font-semibold text-center">
            Every Lesson Into <span className="text-green-600">Profit</span>
          <div className="md:hidden">
            <HeroRightScreenSection />
          </div>
          </h3>
          <p className="text-[14px] text-gray-400 text-center md:text-left">
            The most advanced trade journaling and performance analytics
            platform designed specifically for serious traders. Auto-sync your
            trades, analyze your performance, and accelerate your growth.
          </p>
          <div className="flex gap-4 w-full justify-center md:justify-start">
            <GlowingButton
              variant="primary"
              shadowColor="white"
              className="text-sm text-white rounded-full md:text-md"
              icon={<FlameIcon />}
            >
              <span>Start Journaling</span>
            </GlowingButton>
            <ModalTrigger className="overflow-visible p-0 m-0 outline-none">
              <GlowingButton
                variant="primary"
                shadowColor="transperent"
                className="text-sm relative text-white rounded-full md:text-md bg-black dark:bg-black hover:bg-black dark:hover:bg-black"
                icon={<PlayIcon className="text-primary" />}
              >
                <ShineBorder
                  shineColor={["#A07CFE", "#FE8FB5", "#FFBE7B"]}
                  borderWidth={1.5}
                />
                <span>Watch Demo</span>
              </GlowingButton>
            </ModalTrigger>
          </div>
          <div className="flex justify-between w-full md:w-4/5 md:absolute md:bottom-10 lg:relative lg:bottom-0 xl:px-7">
            {analyticsData?.map((data, _index) => (
              <div
                className="flex flex-col items-center justify-center text-center"
                key={_index + data?.key}
              >
                <h4 className={cn("font-bold text-lg uppercase", data?.color)}>
                  <NumberTicker
                    value={data?.value}
                    className={cn("font-bold text-lg uppercase", data?.color)}
                  />{data.symbol}
                </h4>
                <p className="text-sm w-30">{data?.description}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="hidden md:flex justify-start items-start min-h-top-hero mt-35">
          <HeroRightScreenSection />
        </div>
        <ModalBody>
          <ModalContent>
            <div className="flex justify-center items-center">
              Video will be rendered here
            </div>
          </ModalContent>
        </ModalBody>
      </Modal>
    </section>
  );
};

export default HomeHero;
