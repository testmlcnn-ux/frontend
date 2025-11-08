import React from 'react'
import { assets } from '../assets/assets_frontend/assets'

const Header = () => {
  return (
    <div className='flex flex-col md:flex-row flex-wrap bg-gradient-to-br from-primary via-primary to-blue-600 dark:from-accent dark:via-accent dark:to-orange-600 rounded-2xl px-6 md:px-10 lg:px-20 shadow-2xl overflow-hidden relative'>

      {/* Background decoration */}
      <div className='absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2'></div>
      <div className='absolute bottom-0 left-0 w-72 h-72 bg-white/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2'></div>

      {/* ---------- Left Side ---------- */}
      <div className='md:w-1/2 flex flex-col items-start justify-center gap-6 py-10 m-auto md:py-[10vw] md:mb-[30px] relative z-10'>
        <p className='text-3xl md:text-4xl lg:text-5xl text-white font-bold leading-tight md:leading-tight lg:leading-tight animate-fade-in'>
          Book Appointment <br /> 
          <span className='text-blue-100'>With Trusted Doctors</span>
        </p>
        <div className='flex flex-col md:flex-row items-center gap-4 text-white/90 text-sm md:text-base font-light'>
          <img className='w-32 md:w-36 drop-shadow-lg' src={assets.group_profiles} alt="Trusted patients" />
          <p className='leading-relaxed'>
            Simply browse through our extensive list of trusted doctors, <br className='hidden sm:block' /> 
            schedule your appointment hassle-free.
          </p>
        </div>
        <a 
          className='flex items-center gap-2 bg-white px-8 py-4 rounded-full text-gray-700 text-sm font-semibold m-auto md:m-0 hover:scale-105 hover:shadow-xl transition-all duration-300 transform hover:bg-gray-50 group' 
          href="#speciality"
        >
          Book appointment
          <img className='w-3 transition-transform duration-300 group-hover:translate-x-1' src={assets.arrow_icon} alt="Arrow" />
        </a>
      </div>

      {/* ----------Right Side ---------- */}
      <div className='md:w-1/2 relative z-10'>
        <div className='relative'>
          <img 
            className='w-full md:absolute bottom-0 h-auto rounded-lg shadow-2xl transform hover:scale-105 transition-transform duration-500' 
            src={assets.header_img} 
            alt="Healthcare professional" 
          />
        </div>
      </div>

    </div>
  )
}

export default Header