import React from 'react'
import { BsTelephone } from 'react-icons/bs'
import { CiMail } from 'react-icons/ci'
import { FiFacebook, FiInstagram, FiLinkedin, FiMail } from 'react-icons/fi'
import { GrLocation } from 'react-icons/gr'

const Footer = () => {
  return (
    <div className='bg-[#DCEFDD] py-16'>
        <div className='mx-auto max-w-7xl'> 
            <div className='grid grid-cols-4 gap-12 mb-12'>
                <div>
                    <div className='flex gap-2 items-center mb-4'>
                        <p className='bg-[#66BB6A] text-white w-10 h-10 rounded-2xl flex items-center justify-center font-bold text-xl'>P</p>
                        <h4 className='font-bold text-lg'>Psixologiya Mərkəzi</h4>
                    </div>
                    <p className='text-[#4F6F64]'>Peşəkar psixoloji xidmətlər və dəstək. Sizin emosional sağlamlığınız bizim prioritetimizdir.</p>
                </div>
                <div>
                    <h4 className='font-semibold text-lg mb-4'>Keçidlər</h4>
                    <ul className='flex flex-col gap-2 text-[#4F6F64] text-sm '>
                        <li>Ana səhifə</li>
                        <li>Haqqımızda</li>
                        <li>Xidmətlər</li>
                        <li>Psixoloqlar</li>
                        <li>Testlər</li>
                        <li>Bloq</li>
                    </ul>
                </div>
                <div>
                    <h4 className='font-semibold text-lg mb-4'>Xidmətlər</h4>
                    <ul className='flex flex-col gap-2 text-[#4F6F64] text-sm '>
                        <li>Fərdi terapiya</li>
                        <li>Cütlük məsləhətləşməsi</li>
                        <li>Ailə terapiyası</li>
                        <li>Uşaq psixologiyası</li>
                    </ul>
                </div>
                <div>
                    <h4 className='font-semibold text-lg mb-4'>Əlaqə</h4>
                    <div className='text-[#4F6F64] text-sm flex flex-col gap-3'>
                        <p className='flex gap-2 items-center'><BsTelephone /> +994 50 123 45 67</p>
                        <p className='flex gap-2 items-center'><FiMail /> info@psixologiya.az</p>
                        <p className='flex gap-2 items-center'><GrLocation /> Bakı, Azərbaycan</p>
                        <div className='flex gap-3'>
                            <div className='bg-[#4CAF50] text-white rounded-full p-2'>
                                <FiFacebook />
                            </div>
                            <div className='bg-[#4CAF50] text-white rounded-full p-2'>
                                <FiInstagram />
                            </div>
                            <div className='bg-[#4CAF50] text-white rounded-full p-2'>
                                <FiLinkedin />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div className='border-t-2 border-[#4CAF504D] pt-8 flex justify-between text-[#4F6F64] text-sm'>
                <p>© 2026 Psixologiya Mərkəzi. Bütün hüquqlar qorunur.</p>
                <div className='flex gap-6'>
                    <p>Vakansiyalar</p>
                    <p>Gizlilik siyasəti</p>
                </div>
            </div>
        </div>  
    </div>
  )
}

export default Footer
