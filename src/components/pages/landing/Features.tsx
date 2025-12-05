"use client";

import React, { useRef, useState, useEffect } from "react";

import { motion } from "framer-motion";

import { AnimatedGradientText } from "@/components/ui/animated-gradient-text";
import { ShineBorder } from "@/components/ui/shineBorder";
import { AnimatedShinyText } from "@/components/ui/animated-shiny-text";
import { InfiniteMovingCards } from "@/components/ui/infinite-moving-cards";

import { tradeYourTradeFeatures } from "@/helpers/constants/landingPage";

const Features = () => {
  const [backdropPosition, setBackdropPosition] = useState({
    left: 0,
    width: 0,
    opacity: 1,
    height: 0,
  });
  const [currentView, setCurrentView] = useState<TradeYourTradeFeatures>(
    tradeYourTradeFeatures[0]
  );
  const [hoveredView, setHoveredView] = useState<TradeYourTradeFeatures | null>(
    null
  );
  const [lastClickedIndex, setLastClickedIndex] = useState(0);
  const [isInitialized, setIsInitialized] = useState(false);

  const linkVariants = {
    hover: {
      scale: 1.05,
      transition: { type: "spring", stiffness: 400, damping: 30 },
    },
  } as const;

  return (
    <section>
      <div className="flex-col-center justify-center my-6 md:my-10 md:p-10 lg:p-20 gap-0 md:gap-10">
        <div className="flex justify-between px-6 w-full">
          <AnimatedGradientText className="text-3xl md:text-4xl lg:text-6px font-extrabold">
            Features
          </AnimatedGradientText>
          <button className="relative blured-border-rounded hover-scale px-3 py-2">
            <ShineBorder
              shineColor={["#A07CFE", "#FE8FB5", "#FFBE7B"]}
              borderWidth={1.5}
            />
            <AnimatedShinyText>Explore more</AnimatedShinyText>
          </button>
        </div>
        {/* Desktop Navigation */}
        <div className="hidden md:block">
        <div className="flex items-center justify-between border-2 rounded-full shadow-xl/20 shadow-white/15 relative p-1 bg-white/10 w-full">
          <motion.div
            animate={backdropPosition}
            className="absolute z-0 w-36 rounded-full h-9 bg-[rgba(255,255,255,0.01)] bg-gradient-to-br from-[rgba(255,255,255,0.19)] via-[rgba(85,85,85,0.19)] to-[rgba(0,0,0,0.19)] pointer-events-none"
          >
            <div className="relative inset-x-0 w-full h-full rounded-full">
              <ShineBorder
                shineColor={["#A07CFE", "#FE8FB5", "#FFBE7B"]}
                borderWidth={1}
              />
            </div>
          </motion.div>
          {tradeYourTradeFeatures.map((feature, index) => {
            const ref = useRef<HTMLDivElement>(null);

            useEffect(() => {
              if (index === 0 && ref.current && !isInitialized) {
                const data = ref.current.getBoundingClientRect();
                setBackdropPosition({
                  left: ref.current.offsetLeft,
                  width: data.width,
                  opacity: 1,
                  height: data.height,
                });
                setIsInitialized(true);
              }
            }, [index, isInitialized]);

            return (
              <motion.div
                ref={ref}
                data-index={index}
                key={feature.title.split(" ").join("-")}
                whileHover="hover"
                variants={linkVariants}
                className="transition-colors duration-200 px-[7px] lg:px-8 py-2 rounded-md text-[10px] lg:text-sm font-medium relative overflow-hidden min-w-min text-white mix-blend-difference cursor-pointer"
                onMouseEnter={() => {
                  if (!ref.current) return;
                  const data = ref?.current?.getBoundingClientRect();
                  setBackdropPosition({
                    left: ref?.current?.offsetLeft,
                    width: data?.width,
                    opacity: 1,
                    height: data?.height,
                  });
                  setHoveredView(feature);
                }}
                onMouseLeave={() => {
                  const lastClickedRef = document.querySelector(
                    `[data-index="${lastClickedIndex}"]`
                  ) as HTMLDivElement;
                  if (lastClickedRef) {
                    const data = lastClickedRef.getBoundingClientRect();
                    setBackdropPosition({
                      left: lastClickedRef.offsetLeft,
                      width: data?.width,
                      opacity: 1,
                      height: data?.height,
                    });
                  }
                  setHoveredView(null);
                }}
              >
                <motion.span className="relative z-10 cursor-pointer">
                  <button
                    className="cursor-pointer"
                    onClick={() => {
                      setCurrentView(feature);
                      setLastClickedIndex(index);
                      setHoveredView(null);
                      if (ref.current) {
                        const data = ref.current.getBoundingClientRect();
                        setBackdropPosition({
                          left: ref.current.offsetLeft,
                          width: data?.width,
                          opacity: 1,
                          height: data?.height,
                        });
                      }
                    }}
                  >
                    {feature?.title}
                  </button>
                </motion.span>
              </motion.div>
            );
          })}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-16 px-6 md:px-10 lg:px-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2 }}
            className="flex flex-col justify-center"
          >
            <motion.h3
              className="text-2xl md:text-3xl lg:text-4xl font-bold mb-6 text-white"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.15 }}
            >
              {hoveredView ? hoveredView.title : currentView.title}
            </motion.h3>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.1 }}
              className="text-sm"
            >
              {hoveredView ? hoveredView.description : currentView.description}
            </motion.div>
          </motion.div>
          <motion.div
            className="flex items-center justify-center"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.2 }}
          >
            <motion.img
              src={hoveredView ? hoveredView.image : currentView.image}
              alt={hoveredView ? hoveredView.title : currentView.title}
              className="w-full h-auto max-w-lg rounded-lg shadow-2xl"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.15 }}
            />
          </motion.div>
        </div>
        </div>
        <InfiniteMovingCards
          items={[...tradeYourTradeFeatures]}
          className="block md:hidden my-4"
          speed="normal"
        />
      </div>
    </section>
  );
};

export default Features;
