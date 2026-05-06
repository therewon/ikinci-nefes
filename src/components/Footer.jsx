import React from 'react'
import { BsTelephone } from 'react-icons/bs'
import { FiFacebook, FiInstagram, FiLinkedin, FiMail } from 'react-icons/fi'
import { GrLocation } from 'react-icons/gr'

const Footer = () => {
  return (
    <div className='bg-[#DCEFDD] py-10 md:py-16'>
      <div className='mx-auto max-w-7xl px-4 sm:px-6 lg:px-8'>
        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12 mb-10 md:mb-12'>
          
          {/* Logo & Description */}
          <div className='sm:col-span-2 lg:col-span-1'>
            <div className='flex gap-2 items-center mb-4'>
              <p className='bg-[#66BB6A] text-white w-10 h-10 rounded-2xl flex items-center justify-center font-bold text-xl'>P</p>
              <h4 className='font-bold text-lg'>Psixologiya Mərkəzi</h4>
            </div>
            <p className='text-[#4F6F64] text-sm leading-relaxed'>
              Peşəkar psixoloji xidmətlər və dəstək. Sizin emosional sağlamlığınız bizim prioritetimizdir.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className='font-semibold text-lg mb-4'>Keçidlər</h4>
            <ul className='flex flex-col gap-2 text-[#4F6F64] text-sm'>
              <li className='hover:text-[#4CAF50] cursor-pointer transition-colors'>Ana səhifə</li>
              <li className='hover:text-[#4CAF50] cursor-pointer transition-colors'>Haqqımızda</li>
              <li className='hover:text-[#4CAF50] cursor-pointer transition-colors'>Xidmətlər</li>
              <li className='hover:text-[#4CAF50] cursor-pointer transition-colors'>Psixoloqlar</li>
              <li className='hover:text-[#4CAF50] cursor-pointer transition-colors'>Testlər</li>
              <li className='hover:text-[#4CAF50] cursor-pointer transition-colors'>Bloq</li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className='font-semibold text-lg mb-4'>Xidmətlər</h4>
            <ul className='flex flex-col gap-2 text-[#4F6F64] text-sm'>
              <li className='hover:text-[#4CAF50] cursor-pointer transition-colors'>Fərdi terapiya</li>
              <li className='hover:text-[#4CAF50] cursor-pointer transition-colors'>Cütlük məsləhətləşməsi</li>
              <li className='hover:text-[#4CAF50] cursor-pointer transition-colors'>Ailə terapiyası</li>
              <li className='hover:text-[#4CAF50] cursor-pointer transition-colors'>Uşaq psixologiyası</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className='font-semibold text-lg mb-4'>Əlaqə</h4>
            <div className='text-[#4F6F64] text-sm flex flex-col gap-3'>
              <p className='flex gap-2 items-center'>
                <BsTelephone className='shrink-0' /> +994 50 123 45 67
              </p>
              <p className='flex gap-2 items-center'>
                <FiMail className='shrink-0' /> info@psixologiya.az
              </p>
              <p className='flex gap-2 items-center'>
                <GrLocation className='shrink-0' /> Bakı, Azərbaycan
              </p>
              <div className='flex gap-3 mt-1'>
                <div className='bg-[#4CAF50] text-white rounded-full p-2 hover:bg-[#43A047] cursor-pointer transition-colors'>
                  <FiFacebook />
                </div>
                <div className='bg-[#4CAF50] text-white rounded-full p-2 hover:bg-[#43A047] cursor-pointer transition-colors'>
                  <FiInstagram />
                </div>
                <div className='bg-[#4CAF50] text-white rounded-full p-2 hover:bg-[#43A047] cursor-pointer transition-colors'>
                  <FiLinkedin />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className='border-t-2 border-[#4CAF504D] pt-6 md:pt-8 flex flex-col sm:flex-row sm:justify-between items-center gap-4 text-[#4F6F64] text-sm text-center'>
          <p>© 2026 Psixologiya Mərkəzi. Bütün hüquqlar qorunur.</p>
          <div className='flex gap-4 sm:gap-6'>
            <p className='hover:text-[#4CAF50] cursor-pointer transition-colors'>Vakansiyalar</p>
            <p className='hover:text-[#4CAF50] cursor-pointer transition-colors'>Gizlilik siyasəti</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Footer