import React from 'react'
import { assets } from '../../assets/assets'
import SearchBar from './SearchBar'
const Hero = () => {
  return (
    <div className='flex flex-col items-center justify-center w-full md:pt-32 pt-20 px-7 md:px-0 space-y-7 text-center bg-gradient-to-b from-cyan-100/70'>
      
      <h1 className='md:text-home-heading-large text-home-heading-small relative font-bold text-gray-900 max-w-3xl mx-auto'>
        Empower your learning journey. <span className='text-blue-600'>Anytime, anywhere</span> <img src={assets.sketch} alt="sketch" className='hidden md:block absolute -bottom-7 right-0' /> at your pace.
      </h1>
      <p className='md:block hidden text-gray-500 max-w-2xl mx-auto'>
        Discover a modern learning platform built to simplify education. Track progress, access interactive courses, and learn at your own pace with tools designed to keep you motivated and engaged.
      </p>
      <p className='md:hidden text-gray-500 max-w-sm mx-auto'>
        “Your skills, your pace, your success.”
      </p>
      <SearchBar />
    </div>
  )
}

export default Hero