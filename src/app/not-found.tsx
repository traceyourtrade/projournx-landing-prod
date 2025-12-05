"use client";

import React, { useEffect } from 'react'

const Page = () => {
  useEffect(() => {
    document.title = "404 Not Found - ProJournX"

    window.scrollTo(0, 0);

    setTimeout(() => {
      document.title = "Redirecting to Home - ProJournX"
      window.location.href = "/";
    }, 3000);

    // Cleanup function to reset title if component unmounts before timeout

    return () => {
      document.title = "ProJournX | India's #1 Automated Trading Journal"
    }
  }, [])

  return (
    <div className='flex items-center justify-center min-h-screen'>
      <h1 className='text-6xl font-bold'>404</h1>
    </div>
  )
}

export default Page