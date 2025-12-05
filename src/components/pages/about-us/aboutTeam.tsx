import React from 'react'


import { TeamsInfoCards } from './cards';

import { teamDataList } from '@/helpers/constants';

const AboutTeam = () => {
  return (
    <section id='about-team' className='flex flex-col justify-center items-center my-10 gap-5'>
      <h4 className='font-bold text-3xl'>Meet Our <span className='text-secondary'>Team</span></h4>
      <TeamsInfoCards data={teamDataList[0]} size='large' avatar={{ type: 'gradient' }} />
      <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
        {teamDataList.slice(1).map((item, _index) => (
          <TeamsInfoCards key={item.name + _index} data={item} size='small'/>
        ))}
      </div>
    </section>
  )
}

export default AboutTeam  