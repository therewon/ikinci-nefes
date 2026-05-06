import React from 'react'
import { tests } from '../assets/data'
import ServicesImg from '../assets/services-image.png'
import DocumentImg from '../assets/doc.svg'
import ClockImg from '../assets/clock.svg'
import { FaArrowRight } from 'react-icons/fa'

const TestSection = () => {
  return (
    <div className='mx-auto max-w-7xl py-12.5'>
      <h1 className='text-[40px] text-[#1B1B1B] mb-1.5'>Psixoloji Testlər</h1>
      <div className='flex justify-between mb-6'>
        <p className='text-lg text-[#6B7280]'>Özünüzü daha yaxşı tanıyın və inkişaf yollarını müəyyənləşdirin</p>
        <p className='font-medium text-[#4CAF50]'>Hamısına bax →</p>
      </div>
      <div className='grid grid-cols-3 gap-8'>
        {
            tests.map((item,index)=> (
                <div key={index} className='p-8 bg-white rounded-2xl border-b-2 border-[#F7941D]'>
                    <div className='flex items-start justify-between mb-6'>
                        <img src={ServicesImg} className='w-17.5' alt="" />
                        <p className='text-[#4CAF50] font-semibold text-sm bg-[#F6FBF6] rounded-xl px-3 py-0.5'>PULSUZ</p>
                    </div>
                    <h4 className='font-semibold text-xl text-[#1B1B1B] mb-3'>{item.title}</h4>
                    <p className='text-[#6B7280] mb-6.25'>{item.description}</p>
                    <div className='flex gap-3 w-full border-b pb-6 border-[#E0E0E080]'>
                        <button className='flex text-sm whitespace-nowrap gap-2 font-medium bg-[#F6FBF6] rounded-xl px-3 py-2'>
                            <img src={ClockImg} alt="" />
                            {item.duration}
                        </button>
                        <button className='flex text-sm whitespace-nowrap gap-2 font-medium bg-[#F6FBF6] rounded-xl px-3 py-2'>
                            <img src={DocumentImg} alt="" />
                            {item.questions} sual
                        </button>
                    </div>
                    <button className='rounded-2xl w-full py-4.5 flex justify-center items-center gap-2 text-white bg-[#4CAF50]'>
                        Testə başla <FaArrowRight />
                    </button>
                </div>
            ))
        }
      </div>
    </div>
  )
}

export default TestSection
