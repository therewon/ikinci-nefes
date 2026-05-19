import React from 'react'
import {psychologyTests} from '../assets/data'
import ServiceImage from '../assets/services-image.png'
import ClockImg from '../assets/clock.svg'
import DocImg from '../assets/doc.svg'
import { FaArrowDown, FaArrowRight } from 'react-icons/fa'
import { Link, Outlet } from 'react-router-dom'

const Tests = () => {
  return (
    <div className='bg-[#F8FAF8]'>
      <section className='max-w-7xl mx-auto py-12.5'>
        <h1 className='text-3xl sm:text-4xl lg:text-[40px] text-[#1B1B1B] mb-2'>Psixoloji Testlər</h1>
        <p className='text-base sm:text-lg text-[#6B7280] mb-8'>Özünüzü daha yaxşı tanıyın və inkişaf yollarını müəyyənləşdirin</p>
        <div className='grid grid-cols-3 gap-8 mb-6'>
          {
            psychologyTests.map((item, index)=> (
              <div key={index} className='border-b-2 border-[#F7941D] p-9 bg-white rounded-2xl'>
                <div className='flex justify-between items-start mb-6'>
                  <img src={ServiceImage} alt="" />
                  <p className='font-semibold text-xs text-[#4CAF50] py-1 px-3 bg-[#F6FBF6] rounded-2xl'>PULSUZ</p>
                </div>
                <h4 className='mb-3 font-semibold text-xl text-[#364153]'>{item.title}</h4>
                <p className='text-[#6B7280] text-[15px] mb-12'>{item.description}</p>
                <div className='flex gap-3 items-start pb-6 border-b border-[#E0E0E080] mb-6'>
                  <p className='font-medium text-sm text-[#364153] py-2.5 px-3 bg-[#F6FBF6] rounded-2xl flex gap-0.5'>
                    <img src={ClockImg} alt="" /> {item.duration}
                  </p>
                  <p className='font-medium text-sm text-[#364153] py-2.5 px-3 bg-[#F6FBF6] rounded-2xl flex gap-0.5'>
                    <img src={DocImg} alt="" /> {item.questions}
                  </p>
                </div>
              <Link to={item.path} className='w-full py-3 border rounded-2xl border-[#4CAF50] bg-[#F8FCF8] text-[#4CAF50] font-medium flex gap-2 items-center justify-center'>Testə başla <FaArrowRight /></Link>
              </div>
            ))
          }
        </div>
          <div className='flex justify-end'>
            <p className='font-medium text-[#4CAF50] flex gap-3 items-center'>
              Daha çox
              <FaArrowDown />
            </p>
          </div>
      </section>
      <Outlet />
    </div>
  )
}

export default Tests
