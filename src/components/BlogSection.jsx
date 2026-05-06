import React from 'react'
import { blogs } from '../assets/data'
import BlogImg from '../assets/blog-image.png'
import DateIcon from '../assets/date.svg'
import { FaArrowRight } from 'react-icons/fa'

const BlogSection = () => {
  return (
    <div className='mx-auto max-w-7xl py-12.5'>
      <h1 className='text-[40px] text-[#1B1B1B] mb-1.5'>Bloq və Məqalələr</h1>
      <div className='flex justify-between mb-6'>
        <p className='text-lg text-[#6B7280]'>Psixoloji sağlamlıq haqqında faydalı məlumatlar</p>
        <p className='font-medium text-[#4CAF50]'>Hamısına bax →</p>
      </div>
      <div className='grid grid-cols-3 gap-8'>
        {
            blogs.map((item,index)=> (
                <div key={index} className='rounded-2xl bg-white overflow-hidden'>
                    <img src={BlogImg} alt="" className='w-full'/>
                    <div className='px-3.5 py-6'>
                        <p className='font-semibold text-sm mb-3.5'>
                            <img src={DateIcon} alt="" />
                            {item.date}
                        </p>
                        <h4 className='font-semibold text-lg mb-3.5'>{item.title}</h4>
                        <p className='text-[#6B7280] mb-5'>{item.description}</p>
                        <hr className='border-gray-300'/>
                    <div className='pt-5'>
                        <button className='flex py-2 gap-2 text-[#4CAF50] items-center'>
                            Məqaləni oxu
                            <div className='rounded-full p-2 bg-[#E8F5E9]'>
                                <FaArrowRight />
                            </div>
                        </button>
                    </div>
                    </div>
                    
                </div>
            ))
        }
      </div>
    </div>
  )
}

export default BlogSection
