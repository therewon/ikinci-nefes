import React from 'react'
import { therapists } from '../assets/data'
import TherapistImg from '../assets/therapist-image.png'
import StarIcon from '../assets/star-icon.png'
import { FaArrowRight } from 'react-icons/fa'

const TherapistsSection = () => {
  return (
    <div className='mx-auto max-w-7xl'>
      <h1 className='text-[40px] text-[#1B1B1B] mb-1.5'>Terapiya xidmətləri</h1>
      <div className='flex gap-1.75 mb-6'>
        <div className='py-3 px-4.25 border border-[#F7941D] rounded-3xl text-[#F7941D] text-sm'>Psixoloji Sağlamlıq</div>
        <div className='py-3 px-4.25 border border-[#F7941D] rounded-3xl text-[#F7941D] text-sm'>Psixoloji Sağlamlıq</div>
        <div className='py-3 px-4.25 border border-[#F7941D] rounded-3xl text-[#F7941D] text-sm'>Psixoloji Sağlamlıq</div>
        <div className='py-3 px-4.25 border border-[#F7941D] rounded-3xl text-[#F7941D] text-sm'>Psixoloji Sağlamlıq</div>
      </div>
      <div className='grid grid-cols-4 gap-8'>
        {
            therapists.map((item,index)=> (
                <div key={index} className='rounded-2xl overflow-hidden bg-white'>
                    <img src={TherapistImg} alt="" className='w-full'/>
                    <div className='p-6'>
                        <h4 className='font-semibold text-lg mb-3'>{item.name}</h4>
                        <p className='text-[#4CAF50] text-sm mb-3'>&bull; {item.specialty}</p>
                        <div className='flex items-center mb-4.5'>
                            <p className='flex gap-0.5 border-r border-[#E0E0E0] pr-4 items-center'>
                                <img src={StarIcon} alt="" className='w-4 h-4'/>
                                {item.rating}
                            </p>
                            <p className='pl-4 text-[#6B7280] text-sm'>
                                {item.experience} il təcrübə
                            </p>
                        </div>
                        <hr className='border-[#E0E0E0]'/>
                        <button className='flex gap-2 bg-[#81C7840D] text-[#4CAF50] w-full rounded-xl py-3 items-center justify-center mt-3'>Profilə bax <FaArrowRight /></button>
                    </div>
                </div>
            ))
        }
      </div>
    </div>
  )
}

export default TherapistsSection
