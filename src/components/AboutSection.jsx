import React from 'react'
import Komanda from '../assets/komanda.png'

const AboutSection = () => {
  return (
    <div className='mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 lg:py-12'>
      <h1 className='text-3xl sm:text-4xl lg:text-[40px] text-[#1B1B1B] mb-6'>Haqqımızda</h1>
      
      <div className='flex flex-col lg:flex-row justify-between gap-6 lg:gap-5'>
        
        {/* Text */}
        <div className='text-[#6B7280] w-full lg:w-1/2 flex flex-col gap-4 text-sm sm:text-base'>
          <p>İkinci Nəfəs psixologiya mərkəzi 2015-ci ildə bir arzunun reallaşması ilə yaranıb. Məqsədimiz hər bir insana keyfiyyətli və əlçatan psixoloji yardım təqdim etmək idi.</p>
          <p>Bu gün biz 15-dən çox sertifikatlı psixoloq, 2500-dən artıq xoşbəxt müştəri və 8000-dən çox uğurlu seansla Azərbaycanın aparıcı psixologiya mərkəzlərindən biriyik.</p>
          <p>Komandamız davamlı təhsil alır, beynəlxalq təcrübələri öyrənir və ən müasir terapevtik metodları tətbiq edir. Hər bir insanın özünəməxsus olduğuna inanır və fərdi yanaşma tətbiq edirik.</p>
        </div>

        {/* Image */}
        <div className='w-full lg:w-1/2'>
          <img src={Komanda} alt="Komanda" className='w-full h-auto rounded-xl object-cover' />
        </div>

      </div>
    </div>
  )
}

export default AboutSection