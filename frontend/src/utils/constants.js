export const GOOGLE_CLIENT_ID = import.meta.env.VITE_GOOGLE_CLIENT_ID ?? ''
export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:8080/api'

export const STORAGE_KEYS = {
  TOKEN: 'erp_token',
  USER: 'erp_user',
}

export const ROLES = {
  ADMIN: 'ADMIN', // accounts department employee
  STUDENT: 'STUDENT', // normal user
}

export const ROUTES = {
  LOGIN: '/login',
  STUDENT_BILLS: '/student/bills',
  ADMIN_BILLS: '/admin/bills',
}

export const getHomeRoute = (role) => (role === ROLES.ADMIN ? ROUTES.ADMIN_BILLS : ROUTES.STUDENT_BILLS)
