import React from 'react'
import HeroImage from '../assets/hero-image.png'
import { SlArrowRight } from 'react-icons/sl'
import Line from '../assets/line.svg'

const Hero = () => {
  return (
    <div className='bg-[#F3F9F4] w-full pt-10 lg:pt-14 pb-14'>
      <div className='mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 items-center gap-8 lg:gap-0'>

        {/* Text Content */}
        <div className='flex flex-col gap-6 lg:gap-10 text-center lg:text-left items-center lg:items-start'>
          <h1 className='relative font-bold text-4xl sm:text-5xl lg:text-[56px] leading-tight bg-linear-to-r from-[#4CAF50] to-[#FF9800] bg-clip-text text-transparent'>
            İkinci Nəfəsinizi <br className='hidden sm:block' /> Tapın
            <img src={Line} alt="" className='absolute -bottom-4 left-0 hidden lg:block'/>
          </h1>

          <p className='font-light text-base sm:text-lg lg:text-xl text-[#3C3C3C] max-w-md lg:max-w-none leading-relaxed'>
            Uşaqlar və böyüklər üçün peşəkar psixoloji məsləhət. Təhlükəsiz, məxfi və effektiv terapiya xidmətləri ilə həyatınızı dəyişdirin.
          </p>

          <div className='flex flex-col sm:flex-row gap-3 sm:gap-4 w-full sm:w-auto'>
            <button className='bg-[#4CAF50] text-white rounded-2xl py-3.5 sm:py-4 px-6 sm:px-8 flex items-center justify-center gap-2 hover:bg-[#43A047] active:bg-[#388E3C] transition-colors text-sm sm:text-base'>
              Seansa yazıl <SlArrowRight size={12} />
            </button>
            <button className='bg-white rounded-2xl py-3.5 sm:py-4 px-6 sm:px-8 hover:bg-gray-50 active:bg-gray-100 transition-colors text-sm sm:text-base border border-[#E5E7EB]'>
              Testə başla
            </button>
          </div>
        </div>

        {/* Hero Image */}
        <div className='flex justify-center lg:justify-end relative'>
          <img
            src={HeroImage}
            alt="hero-img"
            className='w-full max-w-70 sm:max-w-sm md:max-w-md lg:max-w-full object-contain'
          />
        </div>

      </div>
    </div>
  )
}

export default Hero