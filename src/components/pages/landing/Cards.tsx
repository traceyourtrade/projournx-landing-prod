import React from "react";

import Link from "next/link";

import { GlowingEffect } from "@/components/ui/glowing-effect";

import { Link as LinkIcon } from "lucide-react";
import { cn } from "@/lib/utils";

const Cards = ({ index, data }: { index: number; data: HowItWorks | null }) => {
  if (!data) return;

  return (
    <div
      className="relative min-w-full max-w-full md:min-w-4/5 md:max-w-4/5 lg:min-w-[70%] 
    lg:max-w-[70%] bg-white/15 rounded-lg flex p-2 md:px-4 lg:px-8 lg:py-6"
    >
      <GlowingEffect
        borderWidth={2}
        spread={60}
        glow={true}
        disabled={false}
        proximity={64}
        inactiveZone={0.3}
      />
      <div className="flex-col-center gap-3 text-center px-3">
        <span className="text-3xl lg:text-4xl text-secondary font-bold">
          {String(index).padStart(2, "0")}
        </span>
        <Link
          href="#"
          className="bg-primary/30 text-center text-xl md:text-3xl lg:text-5xl p-[8px] md:p-2 lg:p-3 rounded-md cursor-pointer
            hover:bg-primary/40 hover-scale"
        >
          <LinkIcon />
        </Link>
      </div>
      <div className="flex gap-4 flex-col md:flex-row justify-center md:justify-start">
        <div className="md:max-w-[70%] flex flex-col justify-center md:px-3 lg:px-7 gap-2">
          <h4 className="font-bold text-md md:text-xl lg:text-2xl">
            {data?.title}
          </h4>
          <p className="text-gray-400/60 text-[10px] md:text-sm pr-2">
            {data?.description}
          </p>
        </div>
        <ul className="flex md:flex-col justify-start pl-3 md:p-0 md:justify-center gap-6 md:gap-2 text-[8px] md:text-sm p-0 lg:pl-5">
          {data?.pointers?.map((points, index) => (
            <li
              key={index + points}
              className="relative text-black dark:text-white
          before:absolute before:h-[8px] before:w-[8px] before:bg-secondary before:top-[50%]
          before:rounded-full before:-translate-y-[50%] before:-left-3 md:before:-left-3 lg:before:-left-4"
            >
              {points}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

interface PillCardComponentPropsType {
  classNames?: {
    highlightRight?: string;
    highlightLeft?: string;
  };
}

export const PillCard = ({
  pillText,
  highlight,
  description,
  classNames,
}: PillInformationType & PillCardComponentPropsType) => {
  return (
    <div className="flex flex-col items-center gap-4">
      <p className="px-2 bg-gray-400/20 text-[12px]/7 blured-border-rounded border-0">
        {pillText}
      </p>
      <h3
        className={cn(
          "text-xl md:text-3xl lg:text-5xl font-bold",
          classNames?.highlightLeft
        )}
      >
        {highlight?.left}{" "}
        <span className={cn("text-secondary", classNames?.highlightRight)}>{highlight?.right}</span>
      </h3>
      <p className="text-gray-400/80 text-center lg:w-[700px]">{description}</p>
    </div>
  );
};

export default Cards;
