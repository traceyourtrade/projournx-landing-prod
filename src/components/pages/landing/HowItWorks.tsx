import React from 'react';

import { howItWorks, pillInformationHowItWorks } from "@/helpers/constants"

import Card, { PillCard } from "./Cards"

const HowItWorks = () => {
  return  (
    <section className='flex flex-col ' id='how-it-works'>
      <PillCard {...pillInformationHowItWorks} />
      <div className='flex-col-center p-4 w-full gap-3'>
        {howItWorks.map((howItWorkData, index) => (
          <Card index={index + 1} data={howItWorkData} key={index + howItWorkData?.id}/>
        ))}
      </div>
    </section>
  )
}

export default HowItWorks;