import { createContext, useEffect, useState } from "react";
import { toast } from 'react-toastify'
import axiosInstance from '../utils/axiosConfig'

export const AppContext = createContext();

const AppContextProvider = (props) => {

  const currencySymbol = '$'
  // Get backend URL from environment or use default
  const getBackendUrl = () => {
    const url = import.meta.env.VITE_BACKEND_URL || 'http://localhost:4000'
    return url.replace(/\/$/, '') // Remove trailing slash
  }
  const backendUrl = getBackendUrl()
  
  // Log for debugging in production
  useEffect(() => {
    if (!import.meta.env.VITE_BACKEND_URL) {
      console.warn('⚠️ VITE_BACKEND_URL not found in environment variables')
      console.warn('Using default: http://localhost:4000')
      console.warn('To fix: Set VITE_BACKEND_URL in Vercel environment variables')
    } else {
      console.log('✅ Backend URL configured:', backendUrl)
    }
  }, [backendUrl])

  const [doctors, setDoctors] = useState([])
  const [token, setToken] = useState(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('token') ? localStorage.getItem('token') : false
    }
    return false
  })
  const [userData, setUserData] = useState(false)
  
  // Dark mode state
  const [darkMode, setDarkMode] = useState(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('darkMode')
      return saved ? JSON.parse(saved) : false
    }
    return false
  })

  // Toggle dark mode
  const toggleDarkMode = () => {
    const newMode = !darkMode
    setDarkMode(newMode)
    if (typeof window !== 'undefined') {
      localStorage.setItem('darkMode', JSON.stringify(newMode))
      if (newMode) {
        document.documentElement.classList.add('dark')
      } else {
        document.documentElement.classList.remove('dark')
      }
    }
  }

  // Apply dark mode on mount and when it changes
  useEffect(() => {
    if (typeof window !== 'undefined') {
      if (darkMode) {
        document.documentElement.classList.add('dark')
      } else {
        document.documentElement.classList.remove('dark')
      }
    }
  }, [darkMode])

  const getDoctorsData = async () => {

    if (!backendUrl || backendUrl === 'http://localhost:4000') {
      if (typeof window !== 'undefined') {
        const isProduction = window.location.hostname !== 'localhost' && window.location.hostname !== '127.0.0.1'
        if (isProduction) {
          console.error('❌ Backend URL not configured in production!')
          toast.error('Backend URL not configured. Please contact administrator.')
          return
        }
      }
    }

    try {

      const { data } = await axiosInstance.get('/api/doctor/list')
      if (data.success) {
        setDoctors(data.doctors)
      } else {
        toast.error(data.message || 'Failed to load doctors')
      }

    } catch (error) {
      console.error('Error fetching doctors:', error)
      const errorMessage = error.userMessage || error.message || 'Failed to load doctors'
      toast.error(errorMessage)
    }

  }

  const loadUserProfileData = async () => {

    if (!backendUrl || backendUrl === 'http://localhost:4000') {
      if (typeof window !== 'undefined') {
        const isProduction = window.location.hostname !== 'localhost' && window.location.hostname !== '127.0.0.1'
        if (isProduction) {
          console.error('❌ Backend URL not configured in production!')
          return
        }
      }
    }

    try {

      const { data } = await axiosInstance.get('/api/user/get-profile', { headers: { token } })

      if (data.success) {
        setUserData(data.userData)
      } else {
        // Don't show error toast for profile loading failures as user might not be logged in
        console.warn('Profile load failed:', data.message)
      }

    } catch (error) {
      console.error('Error loading user profile:', error)
      // Don't show error toast for profile loading failures as user might not be logged in
      // Only log if it's not a 401 (unauthorized) which is expected when not logged in
      if (error.response?.status !== 401) {
        console.warn('Profile load error:', error.userMessage || error.message)
      }
    }

  }

  const value = {
    doctors, getDoctorsData,
    currencySymbol,
    token, setToken,
    backendUrl,
    userData, setUserData,
    loadUserProfileData,
    darkMode,
    toggleDarkMode
  }

  useEffect(() => {
    getDoctorsData()
  }, [])

  useEffect(() => {
    if (token) {
      loadUserProfileData()
    } else {
      setUserData(false)
    }
  }, [token])

  return (
    <AppContext.Provider value={value}>
      {props.children}
    </AppContext.Provider>
  )

}

export default AppContextProvider