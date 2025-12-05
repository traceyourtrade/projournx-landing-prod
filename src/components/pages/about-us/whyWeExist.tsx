import React from 'react'

import { whyWeExist } from '@/helpers/constants';

import { WhyWeExistCard } from './cards';

const WhyWeExist = () => {
  return (
    <section className="flex flex-col gap-5 w-full justify-center items-center text-black dark:text-white my-10">
      <h2 className="text-2xl md:text-4xl font-bold">Why We Exist?</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {whyWeExist.map((item) => (
          <WhyWeExistCard key={item.title} data={item} />
        ))}
      </div>
    </section>
  )
}

export default WhyWeExist