import React from 'react';

import { pillInformationTradeStories } from "@/helpers/constants"

import { PillCard } from "./Cards"
import TestimonialCarousel from "./TestimonalCard"

import { testimonials } from '@/helpers/constants/landingPage';
import { cn } from '@/lib/utils';

const TradeData = [
  {
    key: "trades-analyzed",
    value: "500K+",
    label: "Trades Analyzed",
      color: "text-secondary"
  },
  {
    key: "better-performance",
    value: "32%",
    label: "Better Performance after journaling",
    color: "text-green-600"
  },
  {
    key: "active-traders",
    value: "5K+",
    label: "Active Traders",
    color: "text-secondary"
  },
  {
    key: "journals-created",
    value: "10K+",
    label: "Journals Created",
    color: "text-green-600"
  }
] as const;

const TradeStories = () => {
  return  (
    <section className='flex flex-col ' id='how-it-works'>
      <PillCard {...pillInformationTradeStories}
        classNames={{
          highlightRight: "bg-gradient-to-r from-blue-600 to-blue-500 bg-clip-text text-transparent"
        }}
      />
      <div className='flex overflow-x-scroll gap-[24px] px-4 md:px-12 w-full py-8 lg:py-16 lg:px-12 justify-start no-scrollbar'>
        <TestimonialCarousel testimonals={[...testimonials]} />
      </div>
      <div className='flex flex-wrap justify-center md:justify-around gap-8 md:gap-16 lg:gap-24 px-4 w-full'>
        {TradeData.map((data, _index) => (
            <div
              className="flex flex-col items-center justify-center text-center"
              key={_index + data?.key}
            >
              <h4 className={cn("font-bold text-2xl uppercase", data?.color)}>
                {data?.value}
              </h4>
              <p className="text-sm w-30">{data?.label}</p>
            </div>
        ))}
      </div>
    </section>
  )
}

export default TradeStories;