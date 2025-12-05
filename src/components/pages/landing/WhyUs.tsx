import React from 'react';

import { pillInformationWhyUs } from "@/helpers/constants"

import { PillCard } from "./Cards"
import CompareCard from './CompareCard';

const WhyUs = () => {
  return  (
    <section className='flex flex-col ' id='how-it-works'>
      <PillCard {...pillInformationWhyUs} />
      <CompareCard />
    </section>
  )
}

export default WhyUs;