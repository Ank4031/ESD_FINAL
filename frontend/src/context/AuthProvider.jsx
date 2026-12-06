import { useState } from 'react'
import { googleLogout } from '@react-oauth/google'
import { AuthContext } from './AuthContext.js'
import { STORAGE_KEYS } from '../utils/constants.js'

const loadStoredUser = () => {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.USER))
  } catch {
    return null
  }
}

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(loadStoredUser)

  const login = (token, userDetails) => {
    localStorage.setItem(STORAGE_KEYS.TOKEN, token)
    localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(userDetails))
    setUser(userDetails)
  }

  const logout = () => {
    googleLogout()
    localStorage.removeItem(STORAGE_KEYS.TOKEN)
    localStorage.removeItem(STORAGE_KEYS.USER)
    setUser(null)
  }

  return <AuthContext.Provider value={{ user, login, logout }}>{children}</AuthContext.Provider>
}
