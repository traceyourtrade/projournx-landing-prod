"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Play } from "lucide-react";

import { MagicCard } from "@/components/ui/magic-card";
import { GlowingEffect } from "@/components/ui/glowing-effect";
import {
  Modal,
  ModalBody,
  ModalContent,
  ModalTrigger,
} from "@/components/ui/animated-modal";

import { GlowingButton } from "@/components/custom";

import { notebookSlides as slides } from "@/helpers/constants";

const NotebookCarousel: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
  };

  const slideVariants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 300 : -300,
      opacity: 0,
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1,
    },
    exit: (direction: number) => ({
      zIndex: 0,
      x: direction < 0 ? 300 : -300,
      opacity: 0,
    }),
  };

  const imageVariants = {
    enter: {
      opacity: 0,
      scale: 1.1,
    },
    center: {
      opacity: 1,
      scale: 1,
    },
    exit: {
      opacity: 0,
      scale: 0.9,
    },
  };

  return (
    <div className="text-white rounded-2xl relative overflow-hidden max-h-max md:overflow-visible bg-transparent max-w-[95svw] my-10 xl:mx-12">
      <GlowingEffect
        spread={40}
        glow={true}
        disabled={false}
        proximity={64}
        inactiveZone={0.1}
        borderWidth={3}
      />
      <MagicCard
        gradientSize={400}
        gradientColor="#fff"
        gradientFrom="rgba(255,255,255,0.2)"
        gradientTo="rgba(255,255,255,0.1)"
        gradientOpacity={0.001}
        className="p-0 min-w-[95svw] lg:min-w-[90svw]"
      >
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8 p-8 md:p-10">
            <div className="relative overflow-hidden">
              <AnimatePresence mode="wait" custom={currentSlide}>
                <motion.div
                  key={currentSlide}
                  custom={currentSlide}
                  variants={slideVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{
                    x: { type: "spring", stiffness: 300, damping: 30 },
                    opacity: { duration: 0.4 },
                  }}
                  className="space-y-6"
                >
                  <motion.h1
                    className="text-3xl md:text-4xl lg:text-5xl font-bold bg-gradient-to-r from-white to-purple-200 bg-clip-text text-transparent"
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.2 }}
                  >
                    {slides[currentSlide].title}
                  </motion.h1>

                  <motion.p
                    className="text-sm md:text-lg lg:text-xl text-gray-300 leading-relaxed max-w-2xl"
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.3 }}
                  >
                    {slides[currentSlide].description}
                  </motion.p>

                  <motion.div
                    className="grid grid-cols-1 sm:grid-cols-2 gap-4"
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.4 }}
                  >
                    {slides[currentSlide].features.map((feature, index) => (
                      <motion.div
                        key={feature}
                        className="flex items-center text-gray-200"
                        initial={{ x: -20, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        transition={{ delay: 0.5 + index * 0.1 }}
                      >
                        <span className="before:content-['●'] before:text-orange-400 before:mr-3 before:text-lg">
                          {feature}
                        </span>
                      </motion.div>
                    ))}
                  </motion.div>
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex space-x-3">
                {slides.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => goToSlide(index)}
                    className={`w-3 h-3 rounded-full transition-all duration-300 ${
                      index === currentSlide
                        ? "bg-orange-400 w-8"
                        : "bg-gray-600 hover:bg-gray-500"
                    }`}
                    aria-label={`Go to slide ${index + 1}`}
                  />
                ))}
              </div>

              <div className="flex space-x-4">
                <motion.button
                  onClick={prevSlide}
                  className="p-2 rounded-md bg-gray-800 hover:bg-gray-700 border border-gray-600 transition-colors"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  aria-label="Previous slide"
                >
                  <ChevronLeft className="w-5 h-5" />
                </motion.button>

                <motion.button
                  onClick={nextSlide}
                  className="p-2 rounded-md bg-gray-800 hover:bg-gray-700 border border-gray-600 transition-colors"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  aria-label="Next slide"
                >
                  <ChevronRight className="w-5 h-5" />
                </motion.button>
              </div>
            </div>

            {/* CTA Button */}
            <Modal>
              <ModalTrigger>
                <GlowingButton
                  variant="primary"
                  className="w-full sm:w-auto px-8 py-2 rounded-md font-semibold text-lg flex items-center justify-center space-x-2 hover-scale"
                >
                  <Play className="w-5 h-5" />
                  <span>Try Interactive Demo</span>
                </GlowingButton>
              </ModalTrigger>
              <ModalBody>
                <ModalContent>
                  <div className="flex justify-center items-center">
                    Video will be rendered here
                  </div>
                </ModalContent>
              </ModalBody>
            </Modal>
          </div>

          {/* Right Image */}
          <div className="hidden lg:block relative h-full overflow-hidden">
            <div className="absolute rounded-xl bottom-0 -right-30">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentSlide}
                  variants={imageVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.5, ease: "easeInOut" }}
                  className="aspect-video"
                >
                  <img
                    src={slides[currentSlide].image}
                    alt={slides[currentSlide].title}
                    className="w-full h-full object-cover overflow-visible"
                  />
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Decorative elements */}
            <div className="absolute -top-4 -right-4 w-24 h-24 bg-primary/20 rounded-full blur-xl" />
          </div>
          <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-secondary/20 rounded-full blur-xl" />
          <div className="absolute -top-24 left-60 w-62 h-62 bg-primary/20 rounded-full blur-xl" />
          <div className="absolute top-5 left-90 w-62 h-62 bg-secondary/10 rounded-full blur-xl" />
        </div>
      </MagicCard>
    </div>
  );
};

export default NotebookCarousel;
