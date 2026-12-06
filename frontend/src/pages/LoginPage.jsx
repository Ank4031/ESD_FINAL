import { useState } from 'react'
import { GoogleLogin } from '@react-oauth/google'
import { loginWithGoogle } from '../api/authApi.js'
import { useAuth } from '../context/useAuth.js'

const LoginPage = () => {
  const { login } = useAuth()
  const [error, setError] = useState('')

  // Google gives us an ID token; the backend verifies it and returns our JWT + role
  const handleSuccess = async ({ credential }) => {
    setError('')
    const { data, error: loginError } = await loginWithGoogle(credential)
    if (loginError) return setError(loginError)

    const { token, ...user } = data
    login(token, user) // AppRoutes then redirects to the page for this role
  }

  return (
    <div className="mx-auto mt-16 max-w-sm rounded-lg border border-slate-200 bg-white p-8 text-center space-y-6">
      <h1 className="text-xl font-bold">Student Bill History</h1>
      <div className="flex justify-center">
        <GoogleLogin onSuccess={handleSuccess} onError={() => setError('Google sign-in failed')} />
      </div>
      {error && <p className="text-sm text-red-600">{error}</p>}
    </div>
  )
}

export default LoginPage
