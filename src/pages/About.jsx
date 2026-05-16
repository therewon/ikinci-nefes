import React from 'react'
import HeroImg from '../assets/about-page-hero.png'
import ServiceCard from '../assets/about-page-service-card.png'
import TeamImg from '../assets/head-pscologiest.png'
import NigarMammadova from '../assets/nigar.png'
import FuturePlan1 from '../assets/future-plan-1.png'
import FuturePlan2 from '../assets/future-plan-2.png'
import FuturePlan3 from '../assets/future-plan-3.png'

const About = () => {
  return (
    <div className='w-full bg-[#F8FAF8]'>
      <div className='max-w-7xl mx-auto'>
        <section>
          <div className='flex py-12.5 justify-between items-center'>
            <h1 className='text-[#4CAF50] text-[48px] font-bold'>Peşəkar Psixoloji Mərkəz</h1>
            <p className='text-[17px] border-l-3 border-[#F7941D] w-100 text-[#6B7280] pl-5'>İkinci Nəfəs Psixologiya Mərkəzi olaraq missiyamız hər kəsə keyfiyyətli və əlçatan psixoloji xidmətlər təqdim etməkdir. Biz insanların psixoloji sağlamlığını qorumaq üçün çalışırıq.</p>
          </div>
          <img src={HeroImg} alt="" className='w-full' />
        </section>
        <section className='py-12.5'>
          <h2 className='text-[40px] text-[#364153] mb-2'>Dəyərlərimiz</h2>
          <p className='text-[#4A5565] text-lg mb-8'>Hər gün işimizdə rəhbər tutduğumuz əsas prinsiplər</p>
          <div className='grid grid-cols-3  gap-4'>
            <div>
              <div className='px-6 py-9 border-2 border-[#E0E0E0] rounded-xl mb-4'>
                <h4 className='text-[24px] text-[#4CAF50] mb-5'>Məxfilik</h4>
                <p>Hər bir müştərimizin şəxsi məlumatları və sessiyaları tam təhlükəsizdir.</p>
              </div>
              <div className='px-6 py-9 border-2 border-[#E0E0E0] rounded-xl'>
                <h4 className='text-[24px] text-[#4CAF50] mb-5'>Empatiya</h4>
                <p>Hər kəsin unikal ehtiyaclarını anlayır və dəstək göstəririk.</p>
              </div>
            </div>
            <img src={ServiceCard} alt="" className='h-full' />
            <div>
              <div className='px-6 py-9 border-2 border-[#E0E0E0] rounded-2xl mb-4'>
                <h4 className='text-[24px] text-[#4CAF50] mb-5'>Elmi yanaşma</h4>
                <p>Hər müştərimizin real və davamlı dəyişikliklər əldə etməsinə çalışırıq.</p>
              </div>
              <div className='px-6 py-9 border-2 border-[#E0E0E0] rounded-xl'>
                <h4 className='text-[24px] text-[#4CAF50] mb-5'>Peşəkarlıq</h4>
                <p>Yalnız lisenziyalı və təcrübəli psixoloqlarla çalışırıq.</p>
              </div>
            </div>
          </div>
        </section>
        <section className='py-12.5'>
          <h2 className='text-[40px] text-[#364153] mb-2'>Komandamız</h2>
          <p className='text-[#4A5565] text-lg mb-8'>Təcrübəli və empatik psixoloqlarımız sizin yanınızdadır</p>
          <div className='flex jusitfy-between gap-8 items-center mb-6'>
            <div className='border border-[#B6B6B6DB] rounded-3xl'>
              <img src={TeamImg} alt="" className='w-full' />
              <div className='p-4'>
                <h4 className='text-[#F7941D] font-medium text-[32px] mb-1'>Təsisçi</h4>
                <h6 className='text-[#364153] font-medium text-xl mb-1'>Dr. Aynur Həsənova</h6>
                <p className='text-lg text-[#6B7280]'>20 illik təcrübə ilə Azərbaycanda psixologiya sahəsində aparıcı mütəxəssislərdən biri. İkinci Nəfəs Psixologiya Mərkəzini 2020-ci ildə yaradıb 2500+ insana kömək edib.</p>
              </div>
            </div>
            <div className='border border-[#B6B6B6DB] rounded-3xl'>
              <img src={TeamImg} alt="" className='w-full' />
              <div className='p-4'>
                <h4 className='text-[#F7941D] font-medium text-[32px] mb-1'>Baş Psixoloq</h4>
                <h6 className='text-[#364153] font-medium text-xl mb-1'>Dr. Aynur Həsənova</h6>
                <p className='text-lg text-[#6B7280]'>20 illik təcrübə ilə Azərbaycanda psixologiya sahəsində aparıcı mütəxəssislərdən biri. İkinci Nəfəs Psixologiya Mərkəzini 2020-ci ildə yaradıb 2500+ insana kömək edib.</p>
              </div>
            </div>
          </div>
          <div className='flex gap-8 justify-between pt-2.5'>
            {Array(4).fill().map((_, index) => (
              <div key={index} className="bg-white rounded-2xl border-b-2 border-[#F7941D]">
                <img src={NigarMammadova} alt="" className='w-full'/>
                <div className='p-6'>
                  <h2 className='font-medium text-xl text-[#364153] mb-2'>Dr. Nigar Məmmədova</h2>
                  <p className='text-[#4CAF50]'>Psixoloq</p>
                </div>
              </div>
            ))}
          </div>
        </section>
        <section className='py-12.5'>
          <h2 className='text-[40px] text-[#364153] mb-2'>Gələcək Tədbirlər</h2>
          <p className='text-[#4A5565] text-lg mb-8'>Mental sağlamlıq və psixoloji rifahın təmin edilməsi üçün mütəmadi seminar və təlimlərimiz keçirilir.</p>
          <div className='grid grid-cols-3 gap-8 justify-between items-center'>
            <div className='border border-[#B6B6B6DB] rounded-2xl overflow-hidden'>
              <img src={FuturePlan1} alt="" className='w-full'/>
              <div className='my-4 px-6'>
                  <h4 className='font-medium text-xl text-[#364153] mb-1'>Uşaqlarda emosional inkişaf</h4>
                  <p className='text-[#F7941D] font-bold mb-1'>Vebinar</p>
                  <p className='text-sm text-[#4A5565] mb-1'>15/05/2026 19:00</p>
                  <p className='text-sm text-[#364153] mb-4'>Uşaqlarda emosional inkişafın necə formalaşdığı və valideyn davranışlarının uşağın psixologiyasına təsiri mövzusunda tövsiyələr..</p>
                <button className='bg-[#F8FCF8] text-[#4CAF50] border border-[#4CAF50] w-full rounded-xl mb-2 py-3'>Qeydiyyat </button>
              </div>
            </div>
            <div className='border border-[#B6B6B6DB] rounded-2xl overflow-hidden'>
              <img src={FuturePlan2} alt="" className='w-full'/>
              <div className='my-4 px-6'>
                  <h4 className='font-medium text-xl text-[#364153] mb-1'>Sağlam münasibətlər</h4>
                  <p className='text-[#F7941D] font-bold mb-1'>Seminar</p>
                  <p className='text-sm text-[#4A5565] mb-1'>22/05/2026 18:30</p>
                  <p className='text-sm text-[#364153] mb-4'>Ailə daxilində ünsiyyət problemlərinin həlli və emosional bağlılıq hissinin formalaşması üzrə praktik məşğələ.</p>
                <button className='bg-[#F8FCF8] text-[#4CAF50] border border-[#4CAF50] w-full rounded-xl mb-2 py-3'>Qeydiyyat </button>
              </div>
            </div>
            <div className='border border-[#B6B6B6DB] rounded-2xl overflow-hidden'>
              <img src={FuturePlan3} alt="" className='w-full'/>
              <div className='my-4 px-6'>
                  <h4 className='font-medium text-xl text-[#364153] mb-1'>Motivasiya və özünüinkişaf</h4>
                  <p className='text-[#F7941D] font-bold mb-1'>Təlim</p>
                  <p className='text-sm text-[#4A5565] mb-1'>29/05/2026 20:00</p>
                  <p className='text-sm text-[#364153] mb-4'>Özünəinamı artırma yolları və motivasiyanın psixoloji mexanizmi haqqında interaktiv təlim proqramı.</p>
                <button className='bg-[#F8FCF8] text-[#4CAF50] border border-[#4CAF50] w-full rounded-xl mb-2 py-3'>Qeydiyyat </button>
              </div>
            </div>
          </div>
        </section>
        <section className='py-12.5'>
            <div className='border-l-30 border-r-30 border-[#F7941D] w-full bg-white flex justify-center items-center py-12 gap-6 rounded-2xl'>
              <div className='border-t-5 border-[#F7941D] py-3 w-1/5 text-center'>
                <h4 className='text-[#364153] font-bold text-[56px] mb-2'>12</h4>
                <p className='text-sm text-[#4A5565]'>İl təcrübə</p>
              </div>
              <div className='border-t-5 border-[#F7941D] py-3 w-1/5 text-center'>
                <h4 className='text-[#364153] font-bold text-[56px] mb-2'>1500+</h4>
                <p className='text-sm text-[#4A5565]'>Uğurlu müalicə</p>
              </div>
              <div className='border-t-5 border-[#F7941D] py-3 w-1/5 text-center'>
                <h4 className='text-[#364153] font-bold text-[56px] mb-2'>8</h4>
                <p className='text-sm text-[#4A5565]'>Peşəkar psixoloq</p>
              </div>
              <div className='border-t-5 border-[#F7941D] py-3 w-1/5 text-center'>
                <h4 className='text-[#364153] font-bold text-[56px] mb-2'>95%</h4>
                <p className='text-sm text-[#4A5565]'>Müştəri məmnuniyyəti</p>
              </div>
            </div>
        </section>
      </div>
    </div>
  )
}

export default About
