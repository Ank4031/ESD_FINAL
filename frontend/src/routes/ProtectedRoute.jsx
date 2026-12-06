import { Navigate, Outlet } from 'react-router-dom'
import { useAuth } from '../context/useAuth.js'
import { ROUTES, getHomeRoute } from '../utils/constants.js'

// Not logged in -> login page. Wrong role -> that user's own home page.
const ProtectedRoute = ({ role }) => {
  const { user } = useAuth()

  if (!user) return <Navigate to={ROUTES.LOGIN} replace />
  if (user.role !== role) return <Navigate to={getHomeRoute(user.role)} replace />
  return <Outlet />
}

export default ProtectedRoute
