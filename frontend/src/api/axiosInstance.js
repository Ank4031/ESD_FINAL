import axios from 'axios'
import { API_BASE_URL, ROUTES, STORAGE_KEYS } from '../utils/constants.js'

const axiosInstance = axios.create({ baseURL: API_BASE_URL })

// Attach the JWT to every request
axiosInstance.interceptors.request.use((config) => {
  const token = localStorage.getItem(STORAGE_KEYS.TOKEN)
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

// Token missing or expired: clear the session and go back to login
axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401 && !error.config.url.includes('/auth/')) {
      localStorage.clear()
      window.location.assign(ROUTES.LOGIN)
    }
    return Promise.reject(error)
  },
)

export default axiosInstance
