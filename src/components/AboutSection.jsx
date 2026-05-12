import React from 'react'
import Komanda from '../assets/komanda.png'
import ServicesImg from '../assets/services-image.png'
import AboutImg from '../assets/about-image.png'

const services = [
  {
    title: 'Fərdi Psixoterapiya',
    desc: 'Şəxsi inkişaf və emosional rifahınız üçün fərdi yanaşma ilə peşəkar dəstək.',
  },
  {
    title: 'Qrup Terapiyası',
    desc: 'Oxşar çətinlikləri yaşayan insanlarla birlikdə böyümək və şəfa tapmaq imkanı.',
  },
]

const AboutSection = () => {
  return (
    <section className='mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 lg:py-16'>

      {/* Header */}
      <div className='mb-8 lg:mb-10'>
        <h1 className='text-3xl sm:text-4xl lg:text-[40px] font-semibold text-[#1B1B1B] mb-2 leading-tight'>
          Haqqımızda
        </h1>
        <p className='text-[#6B7280] text-base sm:text-lg'>
          Psixoloji sağlamlığınız üçün ən yaxşı seçim
        </p>
      </div>

      {/* Content grid */}
      <div className='flex flex-col lg:flex-row items-center gap-8 lg:gap-12 relative'>

        {/* Decorative gradient blob */}
        <div className='hidden lg:block absolute -bottom-10 left-1/2 -translate-x-1/2 w-72 h-72 bg-[#4CAF50]/10 rounded-full blur-3xl -z-10 pointer-events-none' />

        {/* Image */}
        <div className='w-full lg:w-1/2 shrink-0'>
          <img
            src={AboutImg}
            alt="Haqqımızda"
            className='w-full h-56 sm:h-72 lg:h-auto object-cover rounded-2xl shadow-sm'
          />
        </div>

        {/* Text content */}
        <div className='w-full lg:w-1/2 flex flex-col gap-6'>
          <div>
            <h4 className='font-semibold text-xl sm:text-2xl text-[#1B1B1B] mb-3 leading-snug'>
              Həqiqi insanlar, həqiqi nəticələr təqdim edirlər
            </h4>
            <p className='text-[#4A5565] text-sm sm:text-base leading-relaxed'>
              Psixologiya mərkəzimiz Azərbaycanda ən yüksək keyfiyyətli psixoloji xidmətlər
              təqdim etməyi hədəf alıb. Komandamız peşəkar psixoloq, psixoterapevt və
              məsləhətçilərdən ibarətdir.
            </p>
          </div>

          {/* Service cards */}
          <div className='flex flex-col sm:flex-row lg:flex-col gap-4'>
            {services.map((service, i) => (
              <div
                key={i}
                className='flex items-start gap-3 bg-[#F9FAFB] rounded-xl p-4'
              >
                <img
                  src={ServicesImg}
                  alt=""
                  className='w-10 h-10 sm:w-11 sm:h-11 shrink-0 mt-0.5 object-contain'
                />
                <div>
                  <h6 className='text-[#101828] font-semibold text-base mb-1'>
                    {service.title}
                  </h6>
                  <p className='text-[#4A5565] text-sm leading-relaxed'>
                    {service.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default AboutSection