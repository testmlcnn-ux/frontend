import React, { useContext, useState } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import { assets } from '../assets/assets_frontend/assets'
import { AppContext } from '../context/AppContext';

const Navbar = () => {

  const navigate = useNavigate();
  const { token, setToken, userData } = useContext(AppContext)
  const [showMenu, setShowMenu] = useState(false);

  const logout = () => {
    setToken(false)
    localStorage.removeItem('token')
  }

  return (
    <div className='flex items-center justify-between text-sm py-4 mb-5 border-b border-b-gray-300 bg-white sticky top-0 z-10 backdrop-blur-sm bg-white/95'>
      <img 
        onClick={() => navigate('/')} 
        className='w-44 cursor-pointer transition-transform duration-300 hover:scale-105' 
        src={assets.logo} 
        alt="Logo" 
      />
      <ul className='hidden md:flex items-start gap-6 font-medium'>
        <NavLink to='/' className={({ isActive }) => isActive ? 'text-primary' : 'text-gray-700 hover:text-primary transition-colors'}>
          <li className='py-1 relative group'>
            HOME
            <span className='absolute bottom-0 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full'></span>
          </li>
        </NavLink>

        <NavLink to='/doctors' className={({ isActive }) => isActive ? 'text-primary' : 'text-gray-700 hover:text-primary transition-colors'}>
          <li className='py-1 relative group'>
            ALL DOCTORS
            <span className='absolute bottom-0 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full'></span>
          </li>
        </NavLink>

        <NavLink to='/about' className={({ isActive }) => isActive ? 'text-primary' : 'text-gray-700 hover:text-primary transition-colors'}>
          <li className='py-1 relative group'>
            ABOUT
            <span className='absolute bottom-0 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full'></span>
          </li>
        </NavLink>

        <NavLink to='/contact' className={({ isActive }) => isActive ? 'text-primary' : 'text-gray-700 hover:text-primary transition-colors'}>
          <li className='py-1 relative group'>
            CONTACT
            <span className='absolute bottom-0 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full'></span>
          </li>
        </NavLink>
      </ul>

      <div className='flex items-center gap-4'>
        {
          token && userData
            ? <div className='flex items-center gap-2 cursor-pointer group relative'>
              <img className='w-10 h-10 rounded-full object-cover border-2 border-primary/20 transition-all duration-300 group-hover:border-primary' src={userData.image} alt="User" />
              <img className='w-2.5 transition-transform duration-300 group-hover:rotate-180' src={assets.dropdown_icon} alt="Dropdown" />
              <div className='absolute top-0 right-0 pt-16 text-base font-medium text-gray-600 z-20 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300'>
                <div className='min-w-48 bg-white rounded-lg shadow-xl flex flex-col gap-2 p-3 border border-gray-200'>
                  <p 
                    onClick={() => navigate('/my-profile')} 
                    className='hover:bg-primary/10 hover:text-primary cursor-pointer px-4 py-2 rounded-md transition-all duration-200'
                  >
                    My Profile
                  </p>
                  <p 
                    onClick={() => navigate('/my-appointments')} 
                    className='hover:bg-primary/10 hover:text-primary cursor-pointer px-4 py-2 rounded-md transition-all duration-200'
                  >
                    My Appointments
                  </p>
                  <hr className='my-1' />
                  <p 
                    onClick={logout} 
                    className='hover:bg-red-50 hover:text-red-600 cursor-pointer px-4 py-2 rounded-md transition-all duration-200'
                  >
                    Logout
                  </p>
                </div>
              </div>
            </div>
            : <button 
                onClick={() => navigate('/login')} 
                className='bg-primary hover:bg-primary/90 text-white px-8 py-3 rounded-full font-medium hidden md:block transition-all duration-300 transform hover:scale-105 active:scale-95 shadow-md hover:shadow-lg'
              >
                Create Account
              </button>
        }

        <img 
          onClick={() => setShowMenu(true)} 
          className='w-6 md:hidden cursor-pointer transition-transform duration-300 hover:scale-110' 
          src={assets.menu_icon} 
          alt="Menu" 
        />

        {/* ---------- Mobile Menu ---------- */}
        <div className={`${showMenu ? 'fixed w-full h-full' : 'h-0 w-0 opacity-0'} md:hidden right-0 top-0 bottom-0 z-30 overflow-hidden bg-white transition-all duration-300 ease-in-out`}>
          <div className='flex items-center justify-between px-5 py-6 border-b border-gray-200'>
            <img className='w-36' src={assets.logo} alt="Logo" />
            <img 
              className='w-7 cursor-pointer transition-transform duration-300 hover:rotate-90' 
              onClick={() => setShowMenu(false)} 
              src={assets.cross_icon} 
              alt="Close" 
            />
          </div>

          <ul className='flex flex-col items-center gap-2 mt-5 px-5 text-lg font-medium'>
            <NavLink onClick={() => setShowMenu(false)} to='/' className={({ isActive }) => isActive ? 'text-primary' : 'text-gray-700'}>
              <p className='px-4 py-3 rounded-lg hover:bg-primary/10 hover:text-primary transition-all duration-200 w-full text-center'>HOME</p>
            </NavLink>
            <NavLink onClick={() => setShowMenu(false)} to='/doctors' className={({ isActive }) => isActive ? 'text-primary' : 'text-gray-700'}>
              <p className='px-3 py-3 rounded-lg hover:bg-primary/10 hover:text-primary transition-all duration-200 w-full text-center'>ALL DOCTORS</p>
            </NavLink>
            <NavLink onClick={() => setShowMenu(false)} to='/about' className={({ isActive }) => isActive ? 'text-primary' : 'text-gray-700'}>
              <p className='px-3 py-3 rounded-lg hover:bg-primary/10 hover:text-primary transition-all duration-200 w-full text-center'>ABOUT</p>
            </NavLink>
            <NavLink onClick={() => setShowMenu(false)} to='/contact' className={({ isActive }) => isActive ? 'text-primary' : 'text-gray-700'}>
              <p className='px-3 py-3 rounded-lg hover:bg-primary/10 hover:text-primary transition-all duration-200 w-full text-center'>CONTACT</p>
            </NavLink>
          </ul>
        </div>

      </div>
    </div>
  )
}

export default Navbar