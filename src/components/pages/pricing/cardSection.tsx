"use client";

import React, { useRef, useState } from "react";

import { PricingCard } from "./card";

import { pricingPlans } from "@/helpers/constants";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

const CardSection = () => {
  const [isYearly, setIsYearly] = React.useState(false);

  return (
    <section className="flex justify-center items-center my-10 gap-5 flex-col">
      <SimpleSwitch setSwitchState={setIsYearly} />
      <div className="flex flex-col gap-6 md:gap-0 md:flex-row py-10 w-full justify-center items-center">
        {pricingPlans.map((plan, index) => (
          <PricingCard key={index} plan={plan} isYearly={isYearly} />
        ))}
      </div>
    </section>
  );
};

export default CardSection;

export function SimpleSwitch({
  setSwitchState,
}: {
  setSwitchState: (state: boolean) => void;
}) {
  const ref = useRef<HTMLButtonElement>(null);

  const [backdropPosition, setBackdropPosition] = useState({
    left: 0,
    width: 0,
    opacity: 0,
    height: 0,
  });

  const handleClick = (
    event: React.MouseEvent<HTMLButtonElement>,
    state: boolean
  ) => {
    const data = (event.target as HTMLButtonElement).getBoundingClientRect();
    setSwitchState(state);
    setBackdropPosition({
      left: (event.target as HTMLButtonElement).offsetLeft,
      width: data.width,
      opacity: 1,
      height: data.height,
    });
  };

  React.useEffect(() => {
    if (ref.current) {
      const data = ref.current.getBoundingClientRect();
      setBackdropPosition({
        left: ref.current.offsetLeft,
        width: data.width,
        opacity: 1,
        height: data.height,
      });
    }
  }, [ref]);

  return (
    <div className="relative bg-gray-700 rounded-full flex items-center">
      <motion.div
        className={`absolute top-0 h-full bg-primary rounded-full transition-transform duration-300 ease-in-out `}
        animate={backdropPosition}
      ></motion.div>
      <button
        ref={ref}
        onClick={(e) => handleClick(e, false)}
        className={cn("py-2 text-sm font-medium w-24 z-10 cursor-pointer")}
      >
        MONTHLY
      </button>
      <button
        onClick={(e) => handleClick(e, true)}
        className={cn("py-2 text-sm font-medium w-24 z-10 cursor-pointer")}
      >
        YEARLY
      </button>
    </div>
  );
}
