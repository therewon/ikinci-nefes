import React from 'react'
import { services } from '../assets/data'
import ServiceImg from '../assets/service-section-image.png'
import { FiArrowUpRight } from 'react-icons/fi'

const ServiceSection = () => {
  return (
    <div className='mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 lg:py-12'>
      <h1 className='text-3xl sm:text-4xl lg:text-[40px] text-[#1B1B1B] mb-2'>Xidmətlərimiz</h1>
      
      <div className='flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2 mb-6'>
        <p className='text-base sm:text-lg text-[#6B7280]'>Sizin ehtiyaclarınıza uyğun psixoloji xidmətlər</p>
        <p className='font-medium text-[#4CAF50] cursor-pointer hover:opacity-80 transition-opacity whitespace-nowrap'>Hamısına bax →</p>
      </div>

      <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 lg:gap-8'>
        {services.map((item, index) => (
          <div className='rounded-3xl bg-white p-6 sm:p-8 border-b-2 border-[#F7941D]' key={index}>
            <img src={ServiceImg} alt="" className='w-full rounded-2xl mb-3'/>
            <h4 className='font-semibold text-lg sm:text-2xl mb-1 text-[#4CAF50]'>{item.title}</h4>
            <p className='text-[#6B7280] mb-6 text-sm sm:text-base'>{item.description}</p>
            <button className='flex justify-between w-full text-[#4CAF50] font-medium text-sm hover:opacity-80 transition-opacity mt-auto'>
              Ətraflı öyrən <FiArrowUpRight />
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}

export default ServiceSection