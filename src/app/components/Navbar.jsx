'use client'
import React from 'react'
import Link from 'next/link'
import { useState } from 'react'

const Navbar = () => {
  const [menuOpen, setmenuOpen] = useState(false)
  return (
    <nav className='bg-purple-500 text-white px-4 h-14 flex justify-between items-center sticky top-0 z-50'>

      {/* Logo */}
      <div className='font-bold text-xl'>
        <Link href="/">BitLinks</Link>
      </div>

      {/* Desktop Menu */}
      <ul className='hidden md:flex items-center gap-5'>
        <Link href="/"><li className='hover:font-bold'>Home</li></Link>
        <Link href="/about"><li className='hover:font-bold'>About</li></Link>
        <Link href="/shorten"><li className='hover:font-bold'>Shorten</li></Link>
        <Link href="/contact"><li className='hover:font-bold'>Contact Us</li></Link>

        <li className='flex gap-3 items-center'>
          <Link href="/shorten">
            <button className='bg-purple-800 hover:bg-purple-900 rounded-lg px-3 py-2 text-sm'>
              Try Now
            </button>
          </Link>

          <Link href="/github">
            <button className='bg-purple-800 hover:bg-purple-900 rounded-lg px-3 py-2 text-sm'>
              Github
            </button>
          </Link>
        </li>
      </ul>

      {/* Mobile Menu */}
      <div className='md:hidden'>
        <button onClick={() => setmenuOpen(!menuOpen)} className='text-2xl'>
          {menuOpen ? '✕' : '☰'}
        </button>
        <ul className={`flex flex-col items-center gap-5 text-white fixed top-14 right-0 h-screen bg-purple-500 px-15 transition-transform duration-300 z-50 ${menuOpen ? 'translate-x-0' : 'translate-x-full'}`}>
          <Link href="/"><li onClick={() => setmenuOpen(false)} className='hover:font-bold pt-5'>Home</li></Link>
          <Link href="/about"><li onClick={() => setmenuOpen(false)} className='hover:font-bold'>About</li></Link>
          <Link href="/shorten"><li onClick={() => setmenuOpen(false)} className='hover:font-bold'>Shorten</li></Link>
          <Link href="/contact"><li onClick={() => setmenuOpen(false)} className='hover:font-bold'>Contact Us</li></Link>

          <li className='flex flex-col items-center gap-5'>
            <Link href="/shorten">
              <button onClick={() => setmenuOpen(false)} className='bg-purple-800 hover:bg-purple-900 rounded-lg px-3 py-2 text-sm'>
                Try Now
              </button>
            </Link>

            <Link href="/github">
              <button onClick={() => setmenuOpen(false)} className='bg-purple-800 hover:bg-purple-900 rounded-lg px-3 py-2 text-sm'>
                Github
              </button>
            </Link>
          </li>
        </ul>
      </div>

    </nav>
  )
}

export default Navbar
