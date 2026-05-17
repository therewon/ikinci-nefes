import React, { useState } from 'react'
import { terapefts, therapists } from '../assets/data'
import TherapistImg from '../assets/therapist-image.png'
import StarIcon from '../assets/star-icon.png'
import { FaArrowRight } from 'react-icons/fa'
import { IoFilter } from 'react-icons/io5'

const TherapistsSection = ({count}) => {
  const [show, isShow] = useState(false)
  const [active, setActive] = useState('Hamısı')
  return (
    <div className='mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 lg:py-12.5'>
      <h1 className='text-3xl sm:text-4xl lg:text-[40px] text-[#1B1B1B] mb-2'>Mütəxəssislər</h1>
      <p className='text-base sm:text-lg text-[#6B7280] mb-6'>Sizin ehtiyaclarınıza uyğun psixoloji xidmətlər</p>


      <div className='flex flex-wrap gap-2 mb-6'>
        {terapefts.map((item, index) => (
          <div
            key={index}
            onClick={() => setActive(item)}
            className={`
            py-2 px-3 border rounded-3xl text-sm cursor-pointer transition-colors
            ${active === item
                ? 'text-[#F7941D] border-[#F7941D]'
                : 'border-[#E0E0E0] text-[#6B7280] hover:bg-[#F7941D] hover:text-white'
              }
          `}
          >
            {item}
          </div>
        ))}
      </div>

      {/* Cards Grid */}
      <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6 lg:gap-8 mb-6'>
        {therapists.filter((item,index)=> index <= count).map((item, index) => (
          <div key={index} className='rounded-3xl overflow-hidden bg-white '>
            <img src={TherapistImg} alt="" className='w-full h-42.5 object-cover object-top block' />
            <div className='p-4 sm:p-6'>
              <h4 className='font-semibold text-lg mb-3'>{item.name}</h4>
              <p className='text-[#4CAF50] text-sm mb-3'>&bull; {item.specialty}</p>
              <p className='text-[#6B7280] text-sm border-b border-[#E0E0E080] w-fit'>
                {item.experience} il təcrübə
              </p>
              <button className='flex gap-2 bg-[#81C7840D] text-[#4CAF50] w-full border border-[#4CAF50] rounded-xl py-3 items-center justify-center mt-3 hover:bg-[#4CAF5015] transition-colors text-sm sm:text-base'>
                Profilə bax <FaArrowRight />
              </button>
            </div>
          </div>
        ))}
      </div>
      <div className='flex justify-end'>
        <button className='font-medium text-[#4CAF50]'>Hamısına bax →</button>
      </div>
    </div>
  )
}

export default TherapistsSection