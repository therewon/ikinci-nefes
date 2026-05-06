import React from 'react'
import HeroImage from '../assets/hero-image.png'
import { SlArrowRight } from 'react-icons/sl'
import Line from '../assets/hero-line.png'
import Vector from '../assets/hero-vector.png'

const Hero = () => {
  return (
    <div className='bg-linear-to-b from-[#E8F5E9] to-[#C8E6C9] w-full pt-10 lg:pt-14'>
      <div className='mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-5 justify-between items-center gap-8 lg:gap-0'>
        
        {/* Text Content */}
        <div className='flex flex-col gap-6 lg:gap-10 col-span-1 lg:col-span-2 text-center lg:text-left items-center lg:items-start'>
          <h1 className='font-bold text-4xl sm:text-5xl lg:text-[56px] flex flex-col text-[#2E7D32]'>
            <span className='relative inline-block'>
              <span className='z-10'>İkinci</span>
              <img src={Vector} alt="" className='absolute -top-4 -left-10 opacity-30 pointer-events-none z-0 hidden sm:block'/>
            </span>
            <span className='text-[#FF6900]'>Nəfəsinizi</span>
            <span className='text-5xl sm:text-[64px] lg:text-[72px] relative'>
              Tapın
              <img src={Line} className='absolute bottom-2 w-full' alt="" />
            </span>
          </h1>

          <p className='font-light text-base sm:text-lg lg:text-xl text-[#3C3C3C] max-w-md lg:max-w-none'>
            Elmi əsaslı testlərimizlə psixoloji vəziyyətinizi qiymətləndirin və nəticənizə uyğun dəstək alın.
          </p>

          <div className='flex flex-col sm:flex-row gap-3 sm:gap-4 w-full sm:w-auto'>
            <button className='bg-[#4CAF50] text-white rounded-2xl py-4 px-6 sm:px-8 flex items-center justify-center gap-2 hover:bg-[#43A047] transition-colors'>
              Seansa yazıl <SlArrowRight size={12}/>
            </button>
            <button className='bg-white rounded-2xl py-4 px-6 sm:px-8 hover:bg-gray-50 transition-colors'>
              Testə başla
            </button>
          </div>
        </div>

        {/* Hero Image */}
        <div className='col-span-1 lg:col-span-3 flex justify-center lg:justify-end'>
          <img 
            src={HeroImage} 
            alt="hero-img" 
            className='w-full max-w-sm sm:max-w-md lg:max-w-full'
          />
        </div>

      </div>
    </div>
  )
}

export default Hero