import React, { useContext, useEffect, useState } from 'react'
import { AppContext } from '../context/AppContext'
import { toast } from 'react-toastify'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'

const Login = () => {

  const { backendUrl, token, setToken } = useContext(AppContext)
  const navigate = useNavigate()
  const [state, setState] = useState('Sign Up')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [errors, setErrors] = useState({})

  const validateForm = () => {
    const newErrors = {}
    
    if (state === 'Sign Up' && !name.trim()) {
      newErrors.name = 'Full name is required'
    }
    
    if (!email.trim()) {
      newErrors.email = 'Email is required'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = 'Please enter a valid email address'
    }
    
    if (!password) {
      newErrors.password = 'Password is required'
    } else if (password.length < 8) {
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
    if (!backendUrl) {
      toast.error('Backend URL not configured. Please check your .env file.')
      return
    }

    setLoading(true)
    setErrors({})

    try {
      if (state === 'Sign Up') {
        const { data } = await axios.post(backendUrl + '/api/user/register', { name, password, email })
        if (data.success) {
          localStorage.setItem('token', data.token)
          setToken(data.token)
          toast.success('Account created successfully!')
        } else {
          toast.error(data.message || 'Registration failed')
        }
      } else {
        const { data } = await axios.post(backendUrl + '/api/user/login', { email, password })
        if (data.success) {
          localStorage.setItem('token', data.token)
          setToken(data.token)
          toast.success('Login successful!')
        } else {
          toast.error(data.message || 'Login failed')
        }
      }
    } catch (error) {
      console.error('Sign up/Login error:', error)
      let errorMessage = 'An error occurred. Please try again.'
      
      if (error.response) {
        // Server responded with error
        errorMessage = error.response.data?.message || error.response.statusText || errorMessage
      } else if (error.request) {
        // Request made but no response
        errorMessage = 'Cannot connect to server. Please check if backend is running.'
      } else {
        // Error in request setup
        errorMessage = error.message || errorMessage
      }
      
      toast.error(errorMessage)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    if (token) {
      navigate('/')
    }
  }, [token, navigate])

  const switchMode = () => {
    setState(state === 'Sign Up' ? 'Login' : 'Sign Up')
    setErrors({})
    setName('')
    setEmail('')
    setPassword('')
  }

  return (
    <div className='min-h-[80vh] flex items-center justify-center py-8 px-4'>
      <form onSubmit={onSubmitHandler} className='w-full max-w-md'>
        <div className='flex flex-col gap-4 items-start p-8 bg-white border border-gray-200 rounded-2xl shadow-xl transition-all duration-300 hover:shadow-2xl'>
          <div className='w-full text-center mb-2'>
            <h2 className='text-3xl font-bold text-gray-800 mb-2'>{state === 'Sign Up' ? 'Create Account' : 'Welcome Back'}</h2>
            <p className='text-gray-500 text-sm'>{state === 'Sign Up' ? 'Sign up to start booking appointments' : 'Login to access your account'}</p>
          </div>

          {state === 'Sign Up' && (
            <div className='w-full'>
              <label className='block text-sm font-medium text-gray-700 mb-1'>Full Name</label>
              <input 
                className={`border ${errors.name ? 'border-red-500' : 'border-gray-300'} rounded-lg w-full p-3 mt-1 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all`}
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

          <div className='w-full'>
            <label className='block text-sm font-medium text-gray-700 mb-1'>Email</label>
            <input 
              className={`border ${errors.email ? 'border-red-500' : 'border-gray-300'} rounded-lg w-full p-3 mt-1 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all`}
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
            <label className='block text-sm font-medium text-gray-700 mb-1'>Password</label>
            <input 
              className={`border ${errors.password ? 'border-red-500' : 'border-gray-300'} rounded-lg w-full p-3 mt-1 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all`}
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
            disabled={loading}
            className='bg-primary hover:bg-primary/90 text-white w-full py-3 rounded-lg text-base font-medium transition-all duration-300 transform hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none flex items-center justify-center gap-2'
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
              state === 'Sign Up' ? 'Create Account' : 'Login'
            )}
          </button>

          <div className='w-full text-center pt-2 border-t border-gray-200'>
            {state === 'Sign Up' ? (
              <p className='text-gray-600 text-sm'>
                Already have an account?{' '}
                <span onClick={switchMode} className='text-primary font-semibold hover:underline cursor-pointer transition-colors'>
                  Login here
                </span>
              </p>
            ) : (
              <p className='text-gray-600 text-sm'>
                Don't have an account?{' '}
                <span onClick={switchMode} className='text-primary font-semibold hover:underline cursor-pointer transition-colors'>
                  Sign up here
                </span>
              </p>
            )}
          </div>
        </div>
      </form>
    </div>
  )
}

export default Login