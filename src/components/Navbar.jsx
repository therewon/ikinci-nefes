import React, { useEffect, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { menu } from '../assets/data'
import { HiMenu, HiX } from 'react-icons/hi'
import { HiMagnifyingGlass } from 'react-icons/hi2'
import SearchIcon from '../assets/search-icon.png'

const Navbar = () => {
    const [mobileOpen, setMobileOpen] = useState(false)
    const [searchOpen, setSearchOpen] = useState(false)

    useEffect(() => {
        document.body.style.overflow = mobileOpen ? 'hidden' : ''
        return () => { document.body.style.overflow = '' }
    }, [mobileOpen])

    const close = () => setMobileOpen(false)

    return (
        <header className='bg-[#FDFEFD] border-b border-[#CCCCCC] relative z-50'>
            <div className='max-w-7xl mx-auto flex items-center justify-between gap-4 py-2 px-4 sm:px-6 lg:px-8'>

                {/* ── Logo ── */}
                <Link to="/" onClick={close} className='shrink-0'>
                    <img src="/logo.png" alt="Logo" className='' />
                </Link>

                {/* ── Desktop Nav ── */}
               <nav className='hidden lg:grid grid-cols-7 w-full justify-between items-center gap-4 text-center'>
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

                    {/* Search button */}
                    <button
                        onClick={() => setSearchOpen(!searchOpen)}
                        className='p-2 rounded-lg text-[#6B7280] hover:text-[#1B1B1B] hover:bg-[#F3F4F6] transition-colors'
                        aria-label='Axtar'
                    >
                        <img src={SearchIcon} alt="" className='w-5 h-5' />
                    </button>

                    {/* CTA button */}
                    <button className='hidden sm:inline-flex items-center bg-[#4CAF50] text-white rounded-2xl py-2 px-4 lg:px-5 text-sm font-medium whitespace-nowrap hover:bg-[#43A047] active:bg-[#388E3C] transition-colors'>
                        Seansa yazıl
                    </button>

                    {/* Mobile CTA — compact */}
                    <button className='sm:hidden inline-flex items-center bg-[#4CAF50] text-white rounded-xl py-1.5 px-3 text-xs font-medium whitespace-nowrap hover:bg-[#43A047] transition-colors'>
                        Yazıl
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

            {/* ── Search bar — expands below header ── */}
            {searchOpen && (
                <div className='border-t border-[#CCCCCC] px-4 sm:px-6 lg:px-8 py-3 bg-[#FDFEFD]'>
                    <div className='max-w-7xl mx-auto'>
                        <div className='flex items-center gap-2 bg-[#F3F4F6] rounded-xl px-4 py-2.5'>
                            <img src={SearchIcon} alt="" className='w-4 h-4 shrink-0 opacity-50' />
                            <input
                                autoFocus
                                type="text"
                                placeholder='Axtar...'
                                className='flex-1 bg-transparent text-sm text-[#1B1B1B] placeholder-[#9CA3AF] outline-none'
                            />
                            <button
                                onClick={() => setSearchOpen(false)}
                                className='text-[#9CA3AF] hover:text-[#1B1B1B] transition-colors'
                            >
                                <HiX size={16} />
                            </button>
                        </div>
                    </div>
                </div>
            )}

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
