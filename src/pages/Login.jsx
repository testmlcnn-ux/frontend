import React, { useContext, useEffect, useState } from 'react'
import { AppContext } from '../context/AppContext'
import { toast } from 'react-toastify'
import { useNavigate } from 'react-router-dom'
import axiosInstance from '../utils/axiosConfig'
import axios from 'axios'

const Login = () => {

  const { backendUrl, token, setToken } = useContext(AppContext)
  const navigate = useNavigate()
  const [mode, setMode] = useState('Sign Up') // 'Sign Up' or 'Login'
  const [role, setRole] = useState('User') // 'User', 'Doctor', 'Admin'
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [errors, setErrors] = useState({})

  const validateForm = () => {
    const newErrors = {}
    
    if (mode === 'Sign Up' && role === 'User' && !name.trim()) {
      newErrors.name = 'Full name is required'
    }
    
    if (!email.trim()) {
      newErrors.email = 'Email is required'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = 'Please enter a valid email address'
    }
    
    if (!password) {
      newErrors.password = 'Password is required'
    } else if (mode === 'Sign Up' && password.length < 8) {
      newErrors.password = 'Password must be at least 8 characters'
    }
    
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const onSubmitHandler = async (e) => {
    e.preventDefault()

    if (!validateForm()) {
      return
    }

    // Check if backendUrl is configured
    if (typeof window !== 'undefined') {
      const isProduction = window.location.hostname !== 'localhost' && window.location.hostname !== '127.0.0.1'
      if ((!backendUrl || backendUrl === 'http://localhost:4000') && isProduction) {
        toast.error('Backend URL not configured. Please contact administrator.')
        return
      }
    }

    setLoading(true)
    setErrors({})

    try {
      if (mode === 'Sign Up') {
        // Handle Sign Up
        if (role === 'User') {
          // User registration
          const { data } = await axiosInstance.post('/api/user/register', { name, password, email })
          if (data.success) {
            localStorage.setItem('token', data.token)
            setToken(data.token)
            toast.success('Account created successfully!')
            navigate('/')
          } else {
            toast.error(data.message || 'Registration failed')
          }
        } else if (role === 'Doctor') {
          // Doctor registration - inform user they need to contact admin
          toast.info('Doctor accounts must be created by an administrator. Please contact the admin or use the admin panel to add a doctor account.')
        } else if (role === 'Admin') {
          // Admin registration - inform user
          toast.info('Admin accounts are managed by the system administrator. Please contact your system administrator for access.')
        }
      } else {
        // Handle Login
        if (role === 'User') {
          const { data } = await axiosInstance.post('/api/user/login', { email, password })
          if (data.success) {
            localStorage.setItem('token', data.token)
            setToken(data.token)
            toast.success('Login successful!')
            navigate('/')
          } else {
            toast.error(data.message || 'Login failed')
          }
        } else if (role === 'Doctor') {
          const { data } = await axios.post(backendUrl + '/api/doctor/login', { email, password })
          if (data.success) {
            localStorage.setItem('dToken', data.token)
            localStorage.setItem('doctorData', JSON.stringify(data.doctor))
            toast.success(`Welcome, Dr. ${data.doctor.name}!`)
            // Redirect to admin panel - use environment variable or default to /admin
            const adminUrl = import.meta.env.VITE_ADMIN_URL || '/admin'
            window.location.href = adminUrl
          } else {
            toast.error(data.message || 'Login failed')
          }
        } else if (role === 'Admin') {
          const { data } = await axios.post(backendUrl + '/api/admin/login', { email, password })
          if (data.success) {
            localStorage.setItem('aToken', data.token)
            toast.success('Admin login successful!')
            // Redirect to admin panel - use environment variable or default to /admin
            const adminUrl = import.meta.env.VITE_ADMIN_URL || '/admin'
            window.location.href = adminUrl
          } else {
            toast.error(data.message || 'Login failed')
          }
        }
      }
    } catch (error) {
      console.error('Sign up/Login error:', error)
      const errorMessage = error.response?.data?.message || error.message || 'An error occurred. Please try again.'
      toast.error(errorMessage)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    if (token && role === 'User') {
      navigate('/')
    }
  }, [token, navigate, role])

  const switchMode = () => {
    setMode(mode === 'Sign Up' ? 'Login' : 'Sign Up')
    setErrors({})
    setName('')
    setEmail('')
    setPassword('')
  }

  const handleRoleChange = (newRole) => {
    setRole(newRole)
    setErrors({})
    setName('')
    setEmail('')
    setPassword('')
  }

  return (
    <div className='min-h-[80vh] flex items-center justify-center py-8 px-4'>
      <form onSubmit={onSubmitHandler} className='w-full max-w-md'>
        <div className='flex flex-col gap-4 items-start p-8 bg-white dark:bg-dark-card border border-gray-200 dark:border-gray-700 rounded-2xl shadow-xl transition-all duration-300 hover:shadow-2xl'>
          <div className='w-full text-center mb-2'>
            <h2 className='text-3xl font-bold text-gray-800 dark:text-gray-200 mb-2'>
              {mode === 'Sign Up' ? 'Create Account' : 'Welcome Back'}
            </h2>
            <p className='text-gray-500 dark:text-gray-400 text-sm'>
              {mode === 'Sign Up' 
                ? `Sign up as ${role} to get started` 
                : `Login as ${role} to access your account`}
            </p>
          </div>

          {/* Role Selection */}
          <div className='w-full'>
            <label className='block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2'>I am a:</label>
            <div className='grid grid-cols-3 gap-2'>
              <button
                type='button'
                onClick={() => handleRoleChange('User')}
                className={`px-4 py-2 rounded-lg border-2 transition-all ${
                  role === 'User' 
                    ? 'border-primary dark:border-accent bg-primary/10 dark:bg-accent/20 text-primary dark:text-accent font-semibold' 
                    : 'border-gray-300 dark:border-gray-600 text-gray-600 dark:text-gray-400 hover:border-primary dark:hover:border-accent/50'
                }`}
              >
                User
              </button>
              <button
                type='button'
                onClick={() => handleRoleChange('Doctor')}
                className={`px-4 py-2 rounded-lg border-2 transition-all ${
                  role === 'Doctor' 
                    ? 'border-primary dark:border-accent bg-primary/10 dark:bg-accent/20 text-primary dark:text-accent font-semibold' 
                    : 'border-gray-300 dark:border-gray-600 text-gray-600 dark:text-gray-400 hover:border-primary dark:hover:border-accent/50'
                }`}
              >
                Doctor
              </button>
              <button
                type='button'
                onClick={() => handleRoleChange('Admin')}
                className={`px-4 py-2 rounded-lg border-2 transition-all ${
                  role === 'Admin' 
                    ? 'border-primary dark:border-accent bg-primary/10 dark:bg-accent/20 text-primary dark:text-accent font-semibold' 
                    : 'border-gray-300 dark:border-gray-600 text-gray-600 dark:text-gray-400 hover:border-primary dark:hover:border-accent/50'
                }`}
              >
                Admin
              </button>
            </div>
          </div>

          {mode === 'Sign Up' && role === 'User' && (
            <div className='w-full'>
              <label className='block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1'>Full Name</label>
              <input 
                className={`border ${errors.name ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'} bg-white dark:bg-dark-bg text-gray-900 dark:text-gray-200 rounded-lg w-full p-3 mt-1 focus:outline-none focus:ring-2 focus:ring-primary dark:focus:ring-accent focus:border-transparent transition-all`}
                type="text" 
                onChange={(e) => {
                  setName(e.target.value)
                  if (errors.name) setErrors({...errors, name: ''})
                }} 
                value={name} 
                placeholder="Enter your full name"
                required 
              />
              {errors.name && <p className='text-red-500 text-xs mt-1'>{errors.name}</p>}
            </div>
          )}

          {mode === 'Sign Up' && (role === 'Doctor' || role === 'Admin') && (
            <div className='w-full p-4 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg'>
              <p className='text-sm text-blue-800 dark:text-blue-200'>
                {role === 'Doctor' 
                  ? '⚠️ Doctor accounts must be created by an administrator. Please contact the admin or use the admin panel to add a doctor account. You can still login if an account has been created for you.'
                  : '⚠️ Admin accounts are managed by the system administrator. Please contact your system administrator for access.'}
              </p>
            </div>
          )}

          <div className='w-full'>
            <label className='block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1'>Email</label>
            <input 
              className={`border ${errors.email ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'} bg-white dark:bg-dark-bg text-gray-900 dark:text-gray-200 rounded-lg w-full p-3 mt-1 focus:outline-none focus:ring-2 focus:ring-primary dark:focus:ring-accent focus:border-transparent transition-all`}
              type="email" 
              onChange={(e) => {
                setEmail(e.target.value)
                if (errors.email) setErrors({...errors, email: ''})
              }} 
              value={email} 
              placeholder="Enter your email"
              required 
            />
            {errors.email && <p className='text-red-500 text-xs mt-1'>{errors.email}</p>}
          </div>

          <div className='w-full'>
            <label className='block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1'>Password</label>
            <input 
              className={`border ${errors.password ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'} bg-white dark:bg-dark-bg text-gray-900 dark:text-gray-200 rounded-lg w-full p-3 mt-1 focus:outline-none focus:ring-2 focus:ring-primary dark:focus:ring-accent focus:border-transparent transition-all`}
              type="password" 
              onChange={(e) => {
                setPassword(e.target.value)
                if (errors.password) setErrors({...errors, password: ''})
              }} 
              value={password} 
              placeholder="Enter your password"
              required 
            />
            {errors.password && <p className='text-red-500 text-xs mt-1'>{errors.password}</p>}
          </div>

          <button 
            type='submit' 
            disabled={loading || (mode === 'Sign Up' && (role === 'Doctor' || role === 'Admin'))}
            className='bg-primary dark:bg-accent hover:bg-primary/90 dark:hover:bg-accent/90 text-white w-full py-3 rounded-lg text-base font-medium transition-all duration-300 transform hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none flex items-center justify-center gap-2'
          >
            {loading ? (
              <>
                <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Processing...
              </>
            ) : (
              mode === 'Sign Up' 
                ? (role === 'User' ? 'Create Account' : 'Learn More')
                : 'Login'
            )}
          </button>

          <div className='w-full text-center pt-2 border-t border-gray-200 dark:border-gray-700'>
            {mode === 'Sign Up' ? (
              <p className='text-gray-600 dark:text-gray-400 text-sm'>
                Already have an account?{' '}
                <span onClick={switchMode} className='text-primary dark:text-accent font-semibold hover:underline cursor-pointer transition-colors'>
                  Login here
                </span>
              </p>
            ) : (
              <p className='text-gray-600 dark:text-gray-400 text-sm'>
                Don't have an account?{' '}
                <span onClick={switchMode} className='text-primary dark:text-accent font-semibold hover:underline cursor-pointer transition-colors'>
                  Sign up here
                </span>
              </p>
            )}
          </div>

          {/* Additional Links */}
          <div className='w-full text-center pt-2 space-y-2'>
            {role !== 'User' && (
              <p className='text-gray-500 dark:text-gray-400 text-xs'>
                Need help? <a href='/contact' className='text-primary dark:text-accent hover:underline'>Contact Support</a>
              </p>
            )}
            {mode === 'Login' && (
              <p className='text-gray-500 dark:text-gray-400 text-xs'>
                <a href={import.meta.env.VITE_ADMIN_URL || '/admin'} className='text-primary dark:text-accent hover:underline'>Go to Admin Panel</a>
              </p>
            )}
          </div>
        </div>
      </form>
    </div>
  )
}

export default Login