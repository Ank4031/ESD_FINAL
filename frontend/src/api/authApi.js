import axiosInstance from './axiosInstance.js'
import { asyncHandler } from '../utils/asyncHandler.js'

// Returns { token, name, email, role, rollNumber }
export const loginWithGoogle = asyncHandler((idToken) => axiosInstance.post('/auth/google', { idToken }))
