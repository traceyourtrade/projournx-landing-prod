"use client";

import { cn } from "@/lib/utils";
import Image from "next/image";

// import { BorderBeam } from "@/components/ui/border-beam";

export function CorousalCard({ data } : { data: TradeYourTradeFeatures }) {
  return (
    <div className="max-w-xs w-full group/card">
      <div
        className={cn(
          "relative",
          "cursor-pointer overflow-hidden relative card h-96 rounded-md shadow-xl mx-2 bg-primary/10 flex flex-col justify-between p-4",
        )}
      >
        {/* <BorderBeam 
          duration={6}
          delay={3}
          size={400}
          borderWidth={2}
          className="from-transparent via-blue-500 to-transparent"
        /> */}
        <div className="absolute w-full h-full top-0 left-0 transition duration-300 group-hover/card:bg-black opacity-60"></div>
        <div className="flex flex-row items-center space-x-4 z-10">
          <div className="flex flex-col">
            <p className="font-normal text-base text-gray-50 relative z-10">
              {data?.title}
            </p>
          </div>
        </div>
        <Image src={data.image} width={250} height={0} alt={data.title}/>
        <div className="text content">
          <h1 className="font-bold text-xl md:text-2xl text-gray-50 relative z-10">
            {data?.subtitle}
          </h1>
          <p className="font-normal text-sm text-gray-50 relative z-10 my-4">
            {data.description}
          </p>
        </div>
      </div>
    </div>
  );
}

export default CorousalCard