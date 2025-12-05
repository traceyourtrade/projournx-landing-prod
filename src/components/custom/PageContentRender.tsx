import { cn } from '@/lib/utils'
import React from 'react'

const PageContentRender = ({ data }: { data: LegalData }) => {
  return (
    <section className='flex flex-col gap-6 p-6 md:p-12 lg:p-24 justify-center align-middle'>
      <div className='text-center mb-12'>
        <h1 className='text-2xl md:text-3xl lg:4xl font-bold'>{data.title}</h1>
        <h3 className='text-sm md:text-md text-white/80 mt-2'>{data.subtitle}</h3>
      </div>
      <ul>
        {data.data.map((item, index) => (
          <li key={index} className={cn(
            'flex flex-col gap-6 mb-8',
            'border-t-3 pt-4 first:pt-0 first:border-0'
          )}>
            <h3 className={cn('text-lg md:text-xl lg:text-2xl font-semibold')}>{item.label}</h3>
            <p className='text-justify'>{item.description}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}

export default PageContentRender