import axios from 'axios';

// Get backend URL from environment
const getBackendUrl = () => {
  const backendUrl = import.meta.env.VITE_BACKEND_URL || 'http://localhost:4000';
  
  // Remove trailing slash if present
  return backendUrl.replace(/\/$/, '');
};

const backendUrl = getBackendUrl();

// Create axios instance with default config
const axiosInstance = axios.create({
  baseURL: backendUrl, // Set base URL
  timeout: 30000, // 30 seconds timeout
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor - logs requests
axiosInstance.interceptors.request.use(
  (config) => {
    // Don't set Content-Type for FormData - let browser set it with boundary
    if (config.data instanceof FormData) {
      delete config.headers['Content-Type'];
    }
    
    // Log in development
    if (import.meta.env.DEV) {
      const fullUrl = config.baseURL + (config.url || '');
      console.log(`[API Request] ${config.method?.toUpperCase()} ${fullUrl}`);
    }
    
    return config;
  },
  (error) => {
    console.error('[API Request Error]', error);
    return Promise.reject(error);
  }
);

// Response interceptor - handles errors consistently
axiosInstance.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    // Enhanced error handling
    if (error.response) {
      // Server responded with error status
      const status = error.response.status;
      const data = error.response.data;
      
      console.error(`[API Error] ${status}:`, data);
      
      // Custom error message from server
      if (data?.message) {
        error.userMessage = data.message;
      } else if (status === 401) {
        error.userMessage = 'Unauthorized. Please login again.';
      } else if (status === 403) {
        error.userMessage = 'Access forbidden.';
      } else if (status === 404) {
        error.userMessage = 'Resource not found.';
      } else if (status === 500) {
        error.userMessage = 'Server error. Please try again later.';
      } else {
        error.userMessage = `Error ${status}: ${error.response.statusText}`;
      }
    } else if (error.request) {
      // Request made but no response received
      console.error('[API Error] No response received:', error.request);
      
      const backendUrl = getBackendUrl();
      if (!backendUrl || backendUrl === 'http://localhost:4000') {
        error.userMessage = 'Backend URL not configured. Please check your environment variables.';
      } else if (error.code === 'ECONNABORTED') {
        error.userMessage = 'Request timeout. The server is taking too long to respond.';
      } else {
        error.userMessage = 'Cannot connect to server. Please check if the backend is running and accessible.';
      }
    } else {
      // Error setting up request
      console.error('[API Error] Request setup error:', error.message);
      error.userMessage = error.message || 'An unexpected error occurred.';
    }
    
    return Promise.reject(error);
  }
);

export default axiosInstance;

