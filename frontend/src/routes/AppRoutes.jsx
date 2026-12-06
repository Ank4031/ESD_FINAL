import { Navigate, Route, Routes } from 'react-router-dom'
import ProtectedRoute from './ProtectedRoute.jsx'
import LoginPage from '../pages/LoginPage.jsx'
import StudentBillsPage from '../pages/StudentBillsPage.jsx'
import AdminBillsPage from '../pages/AdminBillsPage.jsx'
import { useAuth } from '../context/useAuth.js'
import { ROLES, ROUTES, getHomeRoute } from '../utils/constants.js'

const AppRoutes = () => {
  const { user } = useAuth()
  const homeRoute = user ? getHomeRoute(user.role) : ROUTES.LOGIN

  return (
    <Routes>
      <Route path={ROUTES.LOGIN} element={user ? <Navigate to={homeRoute} replace /> : <LoginPage />} />

      <Route element={<ProtectedRoute role={ROLES.STUDENT} />}>
        <Route path={ROUTES.STUDENT_BILLS} element={<StudentBillsPage />} />
      </Route>

      <Route element={<ProtectedRoute role={ROLES.ADMIN} />}>
        <Route path={ROUTES.ADMIN_BILLS} element={<AdminBillsPage />} />
      </Route>

      <Route path="*" element={<Navigate to={homeRoute} replace />} />
    </Routes>
  )
}

export default AppRoutes
