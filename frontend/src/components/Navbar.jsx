import { useAuth } from '../context/useAuth.js'
import { ROLES } from '../utils/constants.js'

const Navbar = () => {
  const { user, logout } = useAuth()

  return (
    <header className="bg-white border-b border-slate-200">
      <div className="max-w-5xl mx-auto px-4 h-14 flex items-center justify-between">
        <span className="font-bold text-blue-700">Academic ERP</span>
        {user && (
          <div className="flex items-center gap-4 text-sm">
            <span>
              {user.name} ({user.role === ROLES.ADMIN ? 'Admin' : user.rollNumber ?? 'Student'})
            </span>
            <button onClick={logout} className="rounded border border-slate-300 px-3 py-1 hover:bg-slate-100">
              Logout
            </button>
          </div>
        )}
      </div>
    </header>
  )
}

export default Navbar
