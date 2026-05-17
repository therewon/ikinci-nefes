import React from 'react'
import TherapistsSection from '../components/TherapistsSection'

const Psychologists = () => {
  return (
    <div className='bg-[#F8FAF8]'>
      <TherapistsSection count={7}/>
      <section className='max-w-7xl mx-auto py-12.5'>
        <div className='bg-[#EDF7EE] py-21.25 flex flex-col items-center rounded-2xl'>
          <p className='font-medium text-[24px] mb-8 text-[#364153]'>Hazırsınız? İlk addımı atmaq üçün seansa yazılın</p>
          <button className='text-white bg-[#4CAF50] py-2.5 px-6 rounded-xl text-medium text-lg'>Seansa yazıl</button>
        </div>
      </section>
    </div>
  )
}

export default Psychologists
