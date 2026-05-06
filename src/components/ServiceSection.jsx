import React from 'react'
import { services } from '../assets/data'
import ServiceImg from '../assets/services-image.png'
import { FiArrowUpRight } from 'react-icons/fi'

const ServiceSection = () => {
  return (
    <div className='mx-auto max-w-7xl py-12.5'>
      <h1 className='text-[40px] text-[#1B1B1B] mb-2'>Xidmətlərimiz</h1>
      <div className='flex justify-between mb-6'>
        <p className='text-lg text-[#6B7280]'>Sizin ehtiyaclarınıza uyğun psixoloji xidmətlər</p>
        <p className='font-medium text-[#4CAF50]'>Hamısına bax →</p>
      </div>
      <div className='grid grid-cols-3 gap-8'>
        {
            services.map((item,index)=> (
                <div className='rounded-xl bg-white p-8' key={index}>
                    <img src={ServiceImg} alt="" className='w-17.5 h-17.5 mb-8.5'/>
                    <h4 className='font-semibold text-xl mb-3'>{item.title}</h4>
                    <p className='text-[#6B7280] mb-5.5'>{item.description}</p>
                    <button className='flex justify-between w-full text-[#4CAF50]'>Ətraflı öyrən <FiArrowUpRight /></button>
                </div>
            ))
        }
      </div>
    </div>
  )
}

export default ServiceSection
