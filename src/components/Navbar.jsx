import React, { useEffect, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { menu } from '../assets/data'
import { HiMenu, HiX } from 'react-icons/hi'

const Navbar = () => {
    const [status, setStatus] = useState(false)

    useEffect(() => {
        if (status) {
            document.body.style.overflow = 'hidden'
        } else {
            document.body.style.overflow = ''
        }
        return () => { document.body.style.overflow = '' }
    }, [status])

    return (
        <div className='bg-[#E2F2E3] border-b border-[#CCCCCC] relative z-50'>
            <div className='max-w-7xl mx-auto flex justify-between items-center py-2 px-4 sm:px-6 lg:px-8 gap-8'>

                <Link to="/" onClick={() => setStatus(false)}>
                    <img src="/logo.png" alt="" className='max-w-32 sm:max-w-37.5' />
                </Link>

                {/* Desktop Nav */}
                <nav className='hidden lg:grid grid-cols-7 w-full justify-between items-center gap-4 text-center'>
                    {menu.map((item) => (
                        <NavLink
                            key={item.path}
                            to={item.path}
                            className={({ isActive }) =>
                                isActive ? "text-[#1B1B1B] font-medium" : "text-[#6B7280] hover:text-[#1B1B1B] transition-colors"
                            }
                        >
                            {item.name}
                        </NavLink>
                    ))}
                </nav>

                {/* Right side */}
                <div className='flex items-center gap-3'>
                    <button className='bg-[#4CAF50] text-white rounded-2xl py-2.5 px-5 sm:px-6 max-h-11 whitespace-nowrap text-sm sm:text-base hover:bg-[#43A047] transition-colors'>
                        Seansa yazıl
                    </button>

                    {/* Hamburger - mobile only */}
                    <button
                        className='lg:hidden text-[#1B1B1B] p-1'
                        onClick={() => setStatus(!status)}
                        aria-label='Menyunu aç/bağla'
                    >
                        {status ? <HiX size={26} /> : <HiMenu size={26} />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            {status && (
                <div className='lg:hidden absolute top-full left-0 w-full bg-[#E2F2E3] border-t border-[#CCCCCC] shadow-lg'>
                    <nav className='flex flex-col px-4 py-4 gap-1'>
                        {menu.map((item) => (
                            <NavLink
                                key={item.path}
                                to={item.path}
                                onClick={() => setStatus(false)}
                                className={({ isActive }) =>
                                    `py-3 px-4 rounded-xl text-sm font-medium transition-colors ${
                                        isActive
                                            ? "bg-[#4CAF5015] text-[#4CAF50]"
                                            : "text-[#6B7280] hover:bg-[#4CAF5010] hover:text-[#1B1B1B]"
                                    }`
                                }
                            >
                                {item.name}
                            </NavLink>
                        ))}
                    </nav>
                </div>
            )}
        </div>
    )
}

export default Navbar