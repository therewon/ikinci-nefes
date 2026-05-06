import React from 'react'
import Komanda from '../assets/komanda.png'

const AboutSection = () => {
  return (
    <div className='mx-auto max-w-7xl py-8'>
        <h1 className='text-[40px] text-[#1B1B1B] mb-6'>Haqqımızda</h1>
        <div className='flex justify-between gap-5'>
            <div className='text-[#6B7280] w-1/2 flex flex-col gap-4'>
                <p>İkinci Nəfəs psixologiya mərkəzi 2015-ci ildə bir arzunun reallaşması ilə yaranıb. Məqsədimiz hər bir insana keyfiyyətli və əlçatan psixoloji yardım təqdim etmək idi.</p>
                <p>Bu gün biz 15-dən çox sertifikatlı psixoloq, 2500-dən artıq xoşbəxt müştəri və 8000-dən çox uğurlu seansla Azərbaycanın aparıcı psixologiya mərkəzlərindən biriyik.</p>
                <p>Komandamız davamlı təhsil alır, beynəlxalq təcrübələri öyrənir və ən müasir terapevtik metodları tətbiq edir. Hər bir insanın özünəməxsus olduğuna inanır və fərdi yanaşma tətbiq edirik.</p>
            </div>
            <div className='w-1/2'>
                <img src={Komanda} alt="" />
            </div>
        </div>
    </div>
  )
}

export default AboutSection
