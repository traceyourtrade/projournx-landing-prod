import { InvertedCommaLeft } from "@/components/common/svgIcons";
import React from "react";

const Hero = () => {
  return (
    <section className="flex flex-col gap-5 w-full justify-center items-center text-black dark:text-white my-10">
      <h2 className="text-2xl md:text-4xl font-bold">Who We Are?</h2>
      <div className="flex flex-col-reverse lg:flex-row w-[95%] lg:max-w-[70%] bg-primary/10 p-4 md:p-8 lg:p-14 rounded-lg justify-between items-center gap-10">
        <div className="flex flex-col gap-5">
          <p>
            Automated. Optimised. Designed for Traders. At Traceyourtrade, we
            believe that every trade deserves to be remembered, refined, and
            reflected upon not lost in the noise of numbers.
          </p>
          <p>
            Founded by seasoned trader and mentor Mr. Himanshu Parwal,
            Traceyourtrade was born from a simple but powerful realization: Most
            traders don’t fail due to bad strategies they fail due to poor
            discipline and lack of trade journaling.
          </p>
          <div className="relative py-5">
            <InvertedCommaLeft 
              className="w-8 h-8 inline mr-2 absolute top-0 left-0 opacity-50 -z-1"
            />
            <p className="font-bold text-xl">Success is not final, failure is not fatal:<br/> keep going.</p>
          </div>
        </div>
        <img
          src="/images/about.png"
          alt="Hero Image"
          className="md:inline w-full h-64 lg:w-64 object-contain rounded-2xl"
        />
      </div>
    </section>
  );
};

export default Hero;
