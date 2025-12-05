import React from 'react'

import { HeroSection, WhyWeExist, AboutTeam, ReadyToTrade } from '@/components/pages/about-us';

const AboutUSPage = () => {
  return (
    <div className='flex flex-col'>
      <HeroSection />
      <WhyWeExist />
      <AboutTeam />
      <ReadyToTrade />
    </div>
  )
}

export default AboutUSPage