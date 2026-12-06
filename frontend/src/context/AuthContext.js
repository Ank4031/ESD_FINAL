import { createContext } from 'react'

// Holds { user, login, logout }; user is null when logged out
export const AuthContext = createContext(null)
