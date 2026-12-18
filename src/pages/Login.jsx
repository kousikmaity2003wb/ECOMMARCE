import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { toast } from 'react-toastify'

const Login = () => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const { signIn } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()

  const handleSubmit = async (event) => {
    event.preventDefault()
    setError('')
    try {
      await signIn({ email, password })
      toast.success('Demo login successful.')
      navigate(location.state?.from?.pathname || '/', { replace: true })
    } catch (loginError) {
      setError(loginError.message)
    }
  }

  return (
    <div className="min-h-screen my-10 flex items-center justify-center bg-gray-100 px-4">

      <div className="bg-white w-full max-w-md p-8 rounded-2xl shadow-xl">

        <h1 className="text-3xl font-bold text-center text-gray-800 mb-2">
          Welcome Back
        </h1>

        <p className="text-center text-gray-500 mb-8">
          Login to your account (demo mode: any password is accepted)
        </p>

        <form onSubmit={handleSubmit}>
          {error && <p role="alert" className="mb-4 text-sm text-red-600">{error}</p>}

          {/* Email */}
          <div className="mb-5">
            <label htmlFor="login-email" className="block text-gray-700 font-semibold mb-2">
              Email Address
            </label>

            <input
              type="email"
              id="login-email"
              required
              autoComplete="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="Enter your email"
              className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Password */}
          <div className="mb-5">
            <label htmlFor="login-password" className="block text-gray-700 font-semibold mb-2">
              Password
            </label>

            <input
              type="password"
              id="login-password"
              required
              autoComplete="current-password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              placeholder="Enter your password"
              className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Remember and Forgot Password */}
          <div className="flex justify-between items-center mb-6 text-sm">

            <label className="flex items-center gap-2">
              <input type="checkbox" className="accent-blue-600" />
              Remember me
            </label>

            <Link to="/signup" className="text-blue-600 hover:underline">
              Forgot Password?
            </Link>

          </div>

          {/* Login Button */}
          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-lg transition-all"
          >
            Login
          </button>

        </form>

        {/* Signup Link */}
        <p className="text-center text-gray-600 mt-6">
          Don't have an account?
          <Link to="/signup" className="text-blue-600 font-semibold ml-1 hover:underline">
            Sign Up
          </Link>
        </p>

      </div>

    </div>
  )
}

export default Login
