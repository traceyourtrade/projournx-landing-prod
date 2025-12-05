"use client";

import React, { useRef, useEffect, useState } from "react";
import { motion } from "motion/react";

import { AnimatedGradientText } from "@/components/ui/animated-gradient-text";

import { getAllAtOncePlace as steps } from "@/helpers/constants";

const Pipeline = () => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [activeStep, setActiveStep] = useState(0);
  const [progressHeight, setProgressHeight] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current) return;

      const rect = containerRef.current.getBoundingClientRect();
      const containerTop = rect.top + window.scrollY;
      const containerHeight = rect.height;

      const scrollY = window.scrollY;
      const relativeY = scrollY - containerTop;

      if (relativeY >= 0 && relativeY <= containerHeight - window.innerHeight) {
        const stepIndex = Math.round(relativeY / window.innerHeight);
        const clampedIndex = Math.min(steps.length - 1, Math.max(0, stepIndex));

        setActiveStep(clampedIndex);
        setProgressHeight(((clampedIndex + 1) / steps.length) * 100);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setProgressHeight(((activeStep + 1) / steps.length) * 100);
  }, [activeStep]);

  return (
    <>
      <section
        ref={containerRef}
        className="relative w-full pl-12 hidden md:block pt-12 h-screen"
        style={{ height: `${steps.length * 100}vh` }}
      >
        {/* <div className="grid grid-cols-1 md:grid-cols-2 sticky top-0 h-screen"> */}
        <div className="flex flex-grow gap-12 sticky top-0 h-screen">
          {/* LEFT: progress bar */}
          <div className="relative flex flex-col justify-center pl-8 py-16 md:max-w-max lg:min-w-1/4">
            <div className="mb-12">
              <div className="text-black dark:text-white font-semibold text-lg tracking-wide uppercase">
                Get all your Stats in
              </div>
              <AnimatedGradientText className="text-3xl md:text-4xl lg:text-5xl font-bold leading-tight">
                ONE PLACE
              </AnimatedGradientText>
            </div>

            <div className="flex gap-8">
              <div className="relative w-8 flex-shrink-0">
                <div className="absolute left-3 w-0.5 h-full bg-gray-800"></div>

                {/* progress line */}
                <div
                  className="absolute left-3 w-1 rounded-full bg-gradient-to-b from-primary to-secondary transition-all duration-700 ease-in-out"
                  style={{ height: (activeStep === 3) ? `calc(${progressHeight}% - 30px)` : (activeStep === 4) ? `calc(${progressHeight}%)` : `calc(${progressHeight}% - 40px)` }} //here
                ></div>

                {/* glowing effect */}
                <div
                  className="absolute left-2 w-4 bg-gradient-to-b from-primary/20 to-secondary/20 blur-sm transition-all duration-700 ease-in-out"
                  style={{ height: (activeStep === 3) ? `calc(${progressHeight}% - 30px)` : (activeStep === 4) ? `calc(${progressHeight}%)` : `calc(${progressHeight}% - 40px)` }}
                ></div>

                {/* moving indicator */}
                <div
                  className="absolute left-1 w-6 h-6 transition-all duration-700 ease-in-out"
                  style={{
                    top: (activeStep === 3) ? `calc(${Math.min(progressHeight, 100)}% - 30px)` : (activeStep === 4) ? `${Math.min(progressHeight, 100)}%` : `calc(${Math.min(progressHeight, 100)}% - 40px)`,
                    transform: "translateY(-50%)",
                  }}
                >
                  <img
                    alt="trace_yout_trade_timeline_image"
                    src="/images/logo_square.png"
                  />
                </div>
              </div>

              {/* Steps */}
              <div className="space-y-8 flex-1 pl-12">
                {steps.map((step, index) => (
                  <div
                    key={index}
                    onClick={() => setActiveStep(index)}
                    className={`transition-all duration-500 cursor-pointer ${index === activeStep
                      ? "opacity-100 scale-105 translate-x-2"
                      : "opacity-40 hover:opacity-70"
                      }`}
                  >
                    <h3
                      className={`text-xl md:text-2xl font-semibold mb-2 transition-colors duration-300 ${index === activeStep ? "text-white" : "text-gray-400"
                        }`}
                    >
                      {step.title}
                    </h3>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* RIGHT: content */}
          <div className="overflow-hidden">
            <div
              className="transition-transform duration-500"
              style={{
                transform: `translateY(-${activeStep * 100}vh)`,
              }}
            >
              {steps.map((step, i) => (
                <div
                  key={i}
                  className="h-screen flex items-end pt-20 justify-center relative md:translate-x-15 md:-translate-y-20 lg:scale-110 lg:bottom-15 lg:translate-y-0 lg:translate-x-20"
                >
                  <motion.img
                    initial={{ opacity: 0, translateY: 20 }}
                    whileInView={{ opacity: 1, translateY: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.3 }}
                    src={step?.image}
                    className="relative bottom-0 left-0 w-[80%] aspect-video"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
      <div className="flex-col-center p-6 md:hidden gap-4">
        <motion.img
          initial={{ opacity: 0, translateY: 20 }}
          whileInView={{ opacity: 1, translateY: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          src={steps[0]?.image}
          className="min-w-4/5 p-3 blured-border-rounded border-2 rounded-lg"
        />
        <div className="flex flex-col items-center gap-3">
          {steps?.map((step, _) => (
            <div
              key={step?.title?.toLowerCase().split(" ").join("-")}
              className="flex flex-col text-left"
            >
              <h4 className="text-2xl font-bold">{step?.title}</h4>
              <p className="text-gray-100/60">
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Modi,
                dolorum?
              </p>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default Pipeline;
