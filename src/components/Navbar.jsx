import React, { useEffect, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { menu } from '../assets/data'

const Navbar = () => {
    const [status, setStatus] = useState(false)




    useEffect(() => {



    }, [status])

    return (
        <div className='bg-[#E2F2E3] border-b border-[#CCCCCC]'>
            <div className='max-w-7xl mx-auto flex justify-between items-center py-2 gap-8'>
                <Link to="/">
                    <img src="/logo.png" alt="" className='max-w-37.5' />
                </Link>
                <nav className='grid grid-cols-7 w-full justify-between items-center gap-4 text-center'>
                    {menu.map((item) => (
                        <NavLink
                            key={item.path}
                            to={item.path}
                            className={({ isActive }) =>
                                isActive ? "text-[#1B1B1B]" : "text-[#6B7280]"
                            }
                        >
                            {item.name}
                        </NavLink>
                    ))}
                </nav>
                <button className='bg-[#4CAF50] text-white rounded-2xl py-2.5 px-6 max-h-11 whitespace-nowrap'>Seansa yazıl</button>
            </div>
        </div>
    )
}

export default Navbar
