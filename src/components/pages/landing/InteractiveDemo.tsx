import React from 'react';

import { pillInformationInteractiveDemo } from "@/helpers/constants"

import { PillCard } from "./Cards"
import NotebookCarousel from './notebookCarousel';

const InteractiveDemo = () => {
  return  (
    <section className='flex flex-col' id='interactive-demo'>
      <PillCard {...pillInformationInteractiveDemo} />
      <div className='flex-col-center lg:p-12 w-full gap-3'>
        <NotebookCarousel />
      </div>
    </section>
  )
}

export default InteractiveDemo