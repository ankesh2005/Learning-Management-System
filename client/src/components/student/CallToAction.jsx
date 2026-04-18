import React from 'react'
import { assets } from '../../assets/assets'

const CallToAction = () => {
  return (
    <div className='flex items-center flex-col gap-4 pb-24 pt-10 px-8 md:px-0'>
      <h1 className='text-xl md:text-4xl text-gray-800 font-semibold'>Learn Anything, Anytime, Anywhere.</h1>
      <p className='text-gray-500 sm:text-sm'>Take the next step in your learning journey. Join our LMS today to access interactive courses, track your progress, and achieve your goals with ease. Empower your education — start now!</p>
      <div className='flex items-center mt-4  font-medium gap-6'>
        <button className='px-10 py-3 rounded-md text-white bg-blue-600'>Get Started</button>
        <button className='flex items-center gap-2'>Learn More <img src={assets.arrow_icon} alt="arrow_icon" /></button>
      </div>
    </div>
  )
}

export default CallToAction