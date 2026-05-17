import React, { useEffect, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { menu } from '../assets/data'
import { HiMenu, HiX } from 'react-icons/hi'
import { HiMagnifyingGlass } from 'react-icons/hi2'
import SearchIcon from '../assets/search-icon.png'

const Navbar = () => {
    const [mobileOpen, setMobileOpen] = useState(false)

    useEffect(() => {
        document.body.style.overflow = mobileOpen ? 'hidden' : ''
        return () => { document.body.style.overflow = '' }
    }, [mobileOpen])

    const close = () => setMobileOpen(false)

    return (
        <header className='bg-[#FDFEFD] border-b border-[#CCCCCC] relative z-50'>
            <div className='max-w-7xl mx-auto flex items-center justify-between lg:gap-14 py-2 px-4 sm:px-6 lg:px-8'>

                {/* ── Logo ── */}
                <Link to="/" onClick={close} className='shrink-0'>
                    <img src="/logo.png" alt="Logo" className='w-25 lg:w-37.5' />
                </Link>

                {/* ── Desktop Nav ── */}
               <nav className='hidden lg:flex w-full justify-between items-center gap-4 text-center'>
                    {menu.map((item) => (
                        <NavLink
                            key={item.path}
                            to={item.path}
                            className={({ isActive }) =>
                                isActive ? "text-[#F7941D] font-medium" : "text-[#6B7280] hover:text-[#1B1B1B] transition-colors"
                            }
                        >
                            {item.name}
                        </NavLink>
                    ))}
                </nav>

                {/* ── Right side ── */}
                <div className='flex items-center gap-1 sm:gap-2 shrink-0'>

                    {/* Language select — hidden on small screens */}
                    <select
                        className='hidden sm:block text-sm text-[#6B7280] bg-transparent border-b border-[#000000] px-2 py-1.5 cursor-pointer focus:outline-none focus:ring-1 focus:ring-[#4CAF50]'
                        aria-label='Dil seçimi'
                    >
                        <option value="az">AZ</option>
                    </select>


                    {/* CTA button */}
                    <button className='items-center bg-[#4CAF50] text-white rounded-2xl py-2 px-4 lg:px-5 text-sm font-medium whitespace-nowrap hover:bg-[#43A047] active:bg-[#388E3C] transition-colors'>
                        Seansa yazıl
                    </button>


                    {/* Hamburger — mobile only */}
                    <button
                        className='lg:hidden p-1.5 rounded-lg text-[#1B1B1B] hover:bg-[#F3F4F6] transition-colors ml-1'
                        onClick={() => setMobileOpen(!mobileOpen)}
                        aria-label='Menyunu aç/bağla'
                        aria-expanded={mobileOpen}
                    >
                        {mobileOpen ? <HiX size={22} /> : <HiMenu size={22} />}
                    </button>
                </div>
            </div>

            

            {/* ── Mobile Menu ── */}
            {mobileOpen && (
                <div className='lg:hidden absolute top-full left-0 w-full bg-[#E2F2E3] border-t border-[#CCCCCC] shadow-xl'>
                    <nav className='flex flex-col px-4 py-3 gap-1'>
                        {menu.map((item) => (
                            <NavLink
                                key={item.path}
                                to={item.path}
                                onClick={close}
                                className={({ isActive }) =>
                                    `py-3 px-4 rounded-xl text-sm font-medium transition-colors ${
                                        isActive
                                            ? 'bg-[#4CAF5018] text-[#2E7D32]'
                                            : 'text-[#6B7280] hover:bg-[#4CAF5010] hover:text-[#1B1B1B]'
                                    }`
                                }
                            >
                                {item.name}
                            </NavLink>
                        ))}
                    </nav>

                    {/* Mobile footer row */}
                    <div className='flex items-center justify-between px-4 py-3 border-t border-[#CCCCCC]/60'>
                        <select
                            className='text-sm text-[#6B7280] bg-transparent border border-[#CCCCCC] rounded-lg px-2 py-1.5 cursor-pointer focus:outline-none'
                            aria-label='Dil seçimi'
                        >
                            <option value="az">AZ</option>
                        </select>
                        <button className='bg-[#4CAF50] text-white rounded-2xl py-2 px-6 text-sm font-medium hover:bg-[#43A047] transition-colors'>
                            Seansa yazıl
                        </button>
                    </div>
                </div>
            )}
        </header>
    )
}

export default Navbar
