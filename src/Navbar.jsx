
import React, { useEffect, useState } from 'react'
import { NavLink } from 'react-router-dom'

const Navbar = () => {
  const [shadow, setShadow] = useState(false)

  useEffect(() => {
    const handleScroll = () => setShadow(window.scrollY > 10)

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const linkClass = ({ isActive }) =>
    `transition-colors duration-200 ${
      isActive
        ? 'text-blue-400'
        : 'text-gray-400 hover:text-white'
    }`

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 bg-[#080b12]/95 backdrop-blur-md border-b border-gray-800 transition-shadow ${
        shadow ? 'shadow-xl shadow-black/30' : ''
      }`}
    >
      <nav className="max-w-7xl mx-auto px-5 md:px-10 h-16 flex items-center justify-between">

        <NavLink to="/" className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-blue-600 flex items-center justify-center font-bold text-white text-lg">
            G
          </div>

          <div>
            <h1 className="text-white font-bold text-lg tracking-wide">
              GitScope
            </h1>
            <p className="text-gray-500 text-[10px] tracking-wider">
              DEVELOPER INTELLIGENCE
            </p>
          </div>
        </NavLink>

        <div className="flex items-center gap-5 sm:gap-8 text-sm font-medium">
          <NavLink to="/" end className={linkClass}>
            Home
          </NavLink>

          <NavLink to="/compare" className={linkClass}>
            Compare
          </NavLink>

          <NavLink to="/about" className={linkClass}>
            About
          </NavLink>

          <NavLink to="/contact" className={linkClass}>
            Contact
          </NavLink>
        </div>

      </nav>
    </header>
  )
}

export default Navbar
