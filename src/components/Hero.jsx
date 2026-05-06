import React from 'react'
import HeroImage from '../assets/hero-image.png'
import { SlArrowRight } from 'react-icons/sl'
import Line from '../assets/hero-line.png'
import Vector from '../assets/hero-vector.png'

const Hero = () => {
  return (
    <div className='bg-linear-to-b from-[#E8F5E9] to-[#C8E6C9] w-full pt-14.5'>
      <div className='mx-auto max-w-7xl grid grid-cols-5 justify-between items-center'>
        <div className='flex flex-col gap-10 col-span-2'>
            <h1 className='font-bold text-[56px] flex flex-col text-[#2E7D32]'>
                <span className='relative inline-block'><span className='z-10'>İkinci</span> <img src={Vector} alt="" className='absolute -top-4 -left-10 opacity-30 pointer-events-none z-0'/></span> 
                <span className='text-[#FF6900]'>Nəfəsinizi</span>
                <span className='text-[72px] relative'>Tapın <img src={Line} className='absolute bottom-2' alt="" /></span>
            </h1>
            <p className='font-light text-xl text-[#3C3C3C]'>Elmi əsaslı testlərimizlə psixoloji vəziyyətinizi qiymətləndirin və nəticənizə uyğun dəstək alın.</p>
            <div className='flex gap-4'>
                <button className='bg-[#4CAF50] text-white rounded-2xl py-4.5 px-8 flex items-center gap-2'>Seansa yazıl <SlArrowRight size={12}/></button>
                <button className='bg-white rounded-2xl py-4.5 px-8'>Testə başla</button>
            </div>
        </div>
        <div className='col-span-3'>
            <img src={HeroImage} alt="hero-img" className='w-full'/>
        </div>
      </div>
    </div>
  )
}

export default Hero
