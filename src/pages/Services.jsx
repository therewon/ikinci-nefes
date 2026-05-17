import React from 'react'
import ServiceSection from '../components/ServiceSection'

const Services = () => {
  return (
    <div className='bg-[#F8FAF8]'>
      <ServiceSection />

      <section className='py-12.5 max-w-7xl mx-auto'>
          <div className='border border-[#B6B6B6DB] p-12.5 flex items-center flex-col rounded-2xl'>
            <h2 className='font-medium text-[32px] text-[#364153] mb-8'>İlk Addımı <span className='text-[#4CAF50]'>Atın</span></h2>
            <p className='font-medium text-xl text-[#4A5565] mb-8 w-1/2 text-center'>Psixoloqlarımızla görüşün və özünüzə uyğun terapiya planı qurub dəyişikliyə başlayın</p>
            <div className='flex gap-6 mb-8'>
              <button className='text-white bg-[#4CAF50] py-2.5 px-6 rounded-xl text-medium text-lg'>Seansa yazıl</button>
              <a href='tel:+994123456789' className='border-[1.59px] border-[#4CAF5080] py-2.5 px-6 rounded-xl text-[#43A047] font-medium text-lg'>+994 12 345 67 89</a>
            </div>
            <div className='pt-3 text-center w-full border-t-[1.59px] border-[#E5E7EB]'>
              <p className='mb-2 text-[#4A5565]'>Sualınız var?</p>
              <a href="mailto:info@psixologiya.az" className='font-medium text-lg text-[#4CAF50]'>info@psixologiya.az</a>
            </div>
          </div>
      </section>
    </div>
  )
}

export default Services
