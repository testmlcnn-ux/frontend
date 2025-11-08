import React, { useContext, useState, useEffect, useRef } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import { assets } from '../assets/assets_frontend/assets'
import { AppContext } from '../context/AppContext';

const Navbar = () => {

  const navigate = useNavigate();
  const { token, setToken, userData, darkMode, toggleDarkMode } = useContext(AppContext)
  const [showMenu, setShowMenu] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);
  const dropdownRef = useRef(null);

  const logout = () => {
    setToken(false)
    localStorage.removeItem('token')
    setShowDropdown(false)
  }

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setShowDropdown(false)
      }
    }

    if (showDropdown) {
      document.addEventListener('mousedown', handleClickOutside)
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [showDropdown])

  return (
    <>
      <div className='flex items-center justify-between text-sm py-4 mb-5 border-b border-b-gray-300 dark:border-b-gray-700 bg-white dark:bg-dark-card sticky top-0 z-10 backdrop-blur-sm bg-white/95 dark:bg-dark-card/95'>
      <img 
        onClick={() => navigate('/')} 
        className='w-44 cursor-pointer transition-transform duration-300 hover:scale-105' 
        src={assets.logo} 
        alt="Logo" 
      />
      <ul className='hidden md:flex items-start gap-6 font-medium'>
        <NavLink to='/' className={({ isActive }) => isActive ? 'text-primary dark:text-accent' : 'text-gray-700 dark:text-gray-300 hover:text-primary dark:hover:text-accent transition-colors'}>
          <li className='py-1 relative group'>
            HOME
            <span className='absolute bottom-0 left-0 w-0 h-0.5 bg-primary dark:bg-accent transition-all duration-300 group-hover:w-full'></span>
          </li>
        </NavLink>

        <NavLink to='/doctors' className={({ isActive }) => isActive ? 'text-primary dark:text-accent' : 'text-gray-700 dark:text-gray-300 hover:text-primary dark:hover:text-accent transition-colors'}>
          <li className='py-1 relative group'>
            ALL DOCTORS
            <span className='absolute bottom-0 left-0 w-0 h-0.5 bg-primary dark:bg-accent transition-all duration-300 group-hover:w-full'></span>
          </li>
        </NavLink>

        <NavLink to='/about' className={({ isActive }) => isActive ? 'text-primary dark:text-accent' : 'text-gray-700 dark:text-gray-300 hover:text-primary dark:hover:text-accent transition-colors'}>
          <li className='py-1 relative group'>
            ABOUT
            <span className='absolute bottom-0 left-0 w-0 h-0.5 bg-primary dark:bg-accent transition-all duration-300 group-hover:w-full'></span>
          </li>
        </NavLink>

        <NavLink to='/contact' className={({ isActive }) => isActive ? 'text-primary dark:text-accent' : 'text-gray-700 dark:text-gray-300 hover:text-primary dark:hover:text-accent transition-colors'}>
          <li className='py-1 relative group'>
            CONTACT
            <span className='absolute bottom-0 left-0 w-0 h-0.5 bg-primary dark:bg-accent transition-all duration-300 group-hover:w-full'></span>
          </li>
        </NavLink>
      </ul>

      <div className='flex items-center gap-4'>
        {/* Theme Toggle Button */}
        <button
          onClick={toggleDarkMode}
          className='p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-primary dark:focus:ring-accent'
          aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
        >
          {darkMode ? (
            <svg className='w-6 h-6 text-yellow-400' fill='currentColor' viewBox='0 0 20 20'>
              <path fillRule='evenodd' d='M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 0zm-.464 4.95l.707.707a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414zm2.12-10.607a1 1 0 010 1.414l-.706.707a1 1 0 11-1.414-1.414l.707-.707a1 1 0 011.414 0zM17 11a1 1 0 100-2h-1a1 1 0 100 2h1zm-7 4a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zM5.05 6.464A1 1 0 106.465 5.05l-.708-.707a1 1 0 00-1.414 1.414l.707.707zm1.414 8.486l-.707.707a1 1 0 01-1.414-1.414l.707-.707a1 1 0 011.414 1.414zM4 11a1 1 0 100-2H3a1 1 0 000 2h1z' clipRule='evenodd' />
            </svg>
          ) : (
            <svg className='w-6 h-6 text-gray-700 dark:text-gray-300' fill='currentColor' viewBox='0 0 20 20'>
              <path d='M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z' />
            </svg>
          )}
        </button>

        {
          token && userData
            ? <div className='relative' ref={dropdownRef}>
              <div 
                className='flex items-center gap-2 cursor-pointer'
                onClick={() => setShowDropdown(!showDropdown)}
              >
                <img className='w-10 h-10 rounded-full object-cover border-2 border-primary/20 dark:border-accent/20 transition-all duration-300 hover:border-primary dark:hover:border-accent' src={userData.image} alt="User" />
                <img 
                  className={`w-2.5 transition-transform duration-300 ${showDropdown ? 'rotate-180' : ''} filter dark:invert`} 
                  src={assets.dropdown_icon} 
                  alt="Dropdown" 
                />
              </div>
              {showDropdown && (
                <div className='absolute top-full right-0 mt-2 text-base font-medium text-gray-600 dark:text-gray-300 z-20'>
                  <div className='min-w-48 bg-white dark:bg-dark-card rounded-lg shadow-xl flex flex-col gap-2 p-3 border border-gray-200 dark:border-gray-700'>
                    <p 
                      onClick={() => {
                        navigate('/my-profile')
                        setShowDropdown(false)
                      }} 
                      className='hover:bg-primary/10 dark:hover:bg-accent/20 hover:text-primary dark:hover:text-accent cursor-pointer px-4 py-2 rounded-md transition-all duration-200'
                    >
                      My Profile
                    </p>
                    <p 
                      onClick={() => {
                        navigate('/my-appointments')
                        setShowDropdown(false)
                      }} 
                      className='hover:bg-primary/10 dark:hover:bg-accent/20 hover:text-primary dark:hover:text-accent cursor-pointer px-4 py-2 rounded-md transition-all duration-200'
                    >
                      My Appointments
                    </p>
                    <hr className='my-1 border-gray-200 dark:border-gray-700' />
                    <p 
                      onClick={logout} 
                      className='hover:bg-red-50 dark:hover:bg-red-900/20 hover:text-red-600 dark:hover:text-red-400 cursor-pointer px-4 py-2 rounded-md transition-all duration-200'
                    >
                      Logout
                    </p>
                  </div>
                </div>
              )}
            </div>
            : <button 
                onClick={() => navigate('/login')} 
                className='bg-primary dark:bg-accent hover:bg-primary/90 dark:hover:bg-accent/90 text-white px-8 py-3 rounded-full font-medium hidden md:block transition-all duration-300 transform hover:scale-105 active:scale-95 shadow-md hover:shadow-lg'
              >
                Create Account
              </button>
        }

        <img 
          onClick={() => setShowMenu(true)} 
          className={`w-6 md:hidden cursor-pointer transition-transform duration-300 hover:scale-110 ${showMenu ? 'opacity-0 pointer-events-none' : 'opacity-100'} filter dark:invert`}
          src={assets.menu_icon} 
          alt="Menu" 
        />
      </div>
      </div>

      {/* ---------- Mobile Menu Overlay and Menu ---------- */}
      {showMenu && (
        <>
          {/* Backdrop */}
          <div 
            className='fixed inset-0 bg-black/50 z-40 md:hidden'
            onClick={() => setShowMenu(false)}
          />
          
          {/* Mobile Menu */}
          <div className='fixed inset-0 w-full h-full md:hidden z-50 overflow-y-auto bg-white dark:bg-dark-card transition-all duration-300 ease-in-out'>
            <div className='flex items-center justify-between px-5 py-6 border-b border-gray-200 dark:border-gray-700 sticky top-0 bg-white dark:bg-dark-card z-10'>
              <img className='w-36' src={assets.logo} alt="Logo" />
              <div className='flex items-center gap-3'>
                {/* Theme Toggle in Mobile Menu */}
                <button
                  onClick={toggleDarkMode}
                  className='p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors duration-200'
                  aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
                >
                  {darkMode ? (
                    <svg className='w-6 h-6 text-yellow-400' fill='currentColor' viewBox='0 0 20 20'>
                      <path fillRule='evenodd' d='M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 0zm-.464 4.95l.707.707a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414zm2.12-10.607a1 1 0 010 1.414l-.706.707a1 1 0 11-1.414-1.414l.707-.707a1 1 0 011.414 0zM17 11a1 1 0 100-2h-1a1 1 0 100 2h1zm-7 4a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zM5.05 6.464A1 1 0 106.465 5.05l-.708-.707a1 1 0 00-1.414 1.414l.707.707zm1.414 8.486l-.707.707a1 1 0 01-1.414-1.414l.707-.707a1 1 0 011.414 1.414zM4 11a1 1 0 100-2H3a1 1 0 000 2h1z' clipRule='evenodd' />
                    </svg>
                  ) : (
                    <svg className='w-6 h-6 text-gray-700' fill='currentColor' viewBox='0 0 20 20'>
                      <path d='M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z' />
                    </svg>
                  )}
                </button>
                <img 
                  className='w-7 cursor-pointer transition-transform duration-300 hover:rotate-90 filter dark:invert' 
                  onClick={() => setShowMenu(false)} 
                  src={assets.cross_icon} 
                  alt="Close" 
                />
              </div>
            </div>

            <ul className='flex flex-col items-center gap-2 mt-5 px-5 text-lg font-medium pb-8'>
              <NavLink onClick={() => setShowMenu(false)} to='/' className={({ isActive }) => isActive ? 'text-primary dark:text-accent' : 'text-gray-700 dark:text-gray-300'}>
                <p className='px-4 py-3 rounded-lg hover:bg-primary/10 dark:hover:bg-accent/20 hover:text-primary dark:hover:text-accent transition-all duration-200 w-full text-center'>HOME</p>
              </NavLink>
              <NavLink onClick={() => setShowMenu(false)} to='/doctors' className={({ isActive }) => isActive ? 'text-primary dark:text-accent' : 'text-gray-700 dark:text-gray-300'}>
                <p className='px-3 py-3 rounded-lg hover:bg-primary/10 dark:hover:bg-accent/20 hover:text-primary dark:hover:text-accent transition-all duration-200 w-full text-center'>ALL DOCTORS</p>
              </NavLink>
              <NavLink onClick={() => setShowMenu(false)} to='/about' className={({ isActive }) => isActive ? 'text-primary dark:text-accent' : 'text-gray-700 dark:text-gray-300'}>
                <p className='px-3 py-3 rounded-lg hover:bg-primary/10 dark:hover:bg-accent/20 hover:text-primary dark:hover:text-accent transition-all duration-200 w-full text-center'>ABOUT</p>
              </NavLink>
              <NavLink onClick={() => setShowMenu(false)} to='/contact' className={({ isActive }) => isActive ? 'text-primary dark:text-accent' : 'text-gray-700 dark:text-gray-300'}>
                <p className='px-3 py-3 rounded-lg hover:bg-primary/10 dark:hover:bg-accent/20 hover:text-primary dark:hover:text-accent transition-all duration-200 w-full text-center'>CONTACT</p>
              </NavLink>
            </ul>
          </div>
        </>
      )}
    </>
  )
}

export default Navbar