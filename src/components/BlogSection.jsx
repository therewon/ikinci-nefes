import React from 'react'
import { blogs } from '../assets/data'
import BlogImg from '../assets/blog-image.png'
import DateIcon from '../assets/date.svg'
import { FaArrowRight } from 'react-icons/fa'

const BlogSection = () => {
  return (
    <div className='mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 lg:py-12'>
      <h1 className='text-3xl sm:text-4xl lg:text-[40px] text-[#1B1B1B] mb-1.5'>Bloq və Məqalələr</h1>

      <div className='flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2 mb-6'>
        <p className='text-base sm:text-lg text-[#6B7280]'>Psixoloji sağlamlıq haqqında faydalı məlumatlar</p>
        <p className='font-medium text-[#4CAF50] cursor-pointer hover:opacity-80 transition-opacity whitespace-nowrap'>Hamısına bax →</p>
      </div>

      <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 lg:gap-8'>
        {blogs.map((item, index) => (
          <div key={index} className='rounded-2xl bg-white overflow-hidden flex flex-col'>
            <img src={BlogImg} alt="" className='w-full object-cover'/>
            <div className='px-4 sm:px-3.5 py-5 sm:py-6 flex flex-col flex-1'>
              <p className='font-semibold text-sm mb-3 flex items-center gap-1.5 text-[#6B7280]'>
                <img src={DateIcon} alt="" />
                {item.date}
              </p>
              <h4 className='font-semibold text-base sm:text-lg mb-3'>{item.title}</h4>
              <p className='text-[#6B7280] mb-5 text-sm sm:text-base flex-1'>{item.description}</p>
              <hr className='border-gray-300'/>
              <div className='pt-4 sm:pt-5'>
                <button className='flex py-2 gap-2 text-[#4CAF50] items-center hover:opacity-80 transition-opacity'>
                  Məqaləni oxu
                  <div className='rounded-full p-2 bg-[#E8F5E9]'>
                    <FaArrowRight />
                  </div>
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default BlogSection