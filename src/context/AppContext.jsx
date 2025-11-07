import { createContext, useEffect, useState } from "react";
import { toast } from 'react-toastify'
import axios from 'axios'

export const AppContext = createContext();

const AppContextProvider = (props) => {

  const currencySymbol = '$'
  // Get backend URL from environment or use default
  const backendUrl = import.meta.env.VITE_BACKEND_URL || 'http://localhost:4000'
  
  // Log for debugging
  if (!import.meta.env.VITE_BACKEND_URL) {
    console.warn('VITE_BACKEND_URL not found in .env, using default: http://localhost:4000')
    console.warn('To fix: Create frontend/.env file with: VITE_BACKEND_URL=http://localhost:4000')
  }

  const [doctors, setDoctors] = useState([])
  const [token, setToken] = useState(localStorage.getItem('token') ? localStorage.getItem('token') : false)
  const [userData, setUserData] = useState(false)

  const getDoctorsData = async () => {

    if (!backendUrl) {
      console.error('Backend URL is not configured. Please set VITE_BACKEND_URL in .env file')
      return
    }

    try {

      const { data } = await axios.get(backendUrl + '/api/doctor/list')
      if (data.success) {
        setDoctors(data.doctors)
      } else {
        toast.error(data.message)
      }

    } catch (error) {
      console.error('Error fetching doctors:', error)
      if (error.response) {
        toast.error(error.response.data?.message || 'Failed to load doctors')
      } else if (error.request) {
        toast.error('Cannot connect to server. Please check if backend is running.')
      } else {
        toast.error(error.message || 'An error occurred')
      }
    }

  }

  const loadUserProfileData = async () => {

    if (!backendUrl) {
      console.error('Backend URL is not configured')
      return
    }

    try {

      const { data } = await axios.get(backendUrl + '/api/user/get-profile', { headers: { token } })

      if (data.success) {
        setUserData(data.userData)
      } else {
        toast.error(data.message)
      }

    } catch (error) {
      console.error('Error loading user profile:', error)
      // Don't show error toast for profile loading failures as user might not be logged in
    }

  }

  const value = {
    doctors, getDoctorsData,
    currencySymbol,
    token, setToken,
    backendUrl,
    userData, setUserData,
    loadUserProfileData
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