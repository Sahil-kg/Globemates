import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import { useTheme } from '../contexts/ThemeContext'

export default function Login() {
  const navigate = useNavigate()
  const { login } = useAuth()
  const { isDark, toggleTheme } = useTheme()
  const [showEmailForm, setShowEmailForm] = useState(false)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleEmailLogin = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password }),
      })

      const data = await response.json()

      if (response.ok) {
        login(data.user, data.token)
        navigate('/')
      } else {
        setError(data.message || 'Login failed')
      }
    } catch (error) {
      console.error('Login error:', error)
      setError('Network error. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const handleGoogleLogin = () => {
    console.log('Google login initiated')
    // Implement Google OAuth here
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-background-light dark:bg-background-dark px-4">
      <div className="fixed top-4 right-4 z-50">
        <button
          onClick={toggleTheme}
          className="rounded-lg px-3 py-2 text-sm font-medium text-text-light hover:bg-primary/10 dark:text-text-dark dark:hover:bg-primary/20 transition-colors bg-card-light dark:bg-card-dark shadow-lg"
        >
          <span className="material-symbols-outlined">{isDark ? 'light_mode' : 'dark_mode'}</span>
        </button>
      </div>

      {!showEmailForm ? (
        <div className="bg-background-light dark:bg-background-dark rounded-xl shadow-2xl w-full max-w-md">
          <div className="p-8 text-center relative">
            <Link
              to="/"
              className="absolute top-4 right-4 text-subtle-light dark:text-subtle-dark hover:text-foreground-light dark:hover:text-foreground-dark transition-colors"
            >
              <span className="material-symbols-outlined">close</span>
            </Link>

            <div className="flex justify-center mb-4">
              <svg className="h-10 w-10 text-primary" fill="none" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
                <path d="M42.4379 44C42.4379 44 36.0744 33.9038 41.1692 24C46.8624 12.9336 42.2078 4 42.2078 4L7.01134 4C7.01134 4 11.6577 12.932 5.96912 23.9969C0.876273 33.9029 7.27094 44 7.27094 44L42.4379 44Z" fill="currentColor"></path>
              </svg>
            </div>

            <h1 className="text-2xl font-bold text-text-light dark:text-text-dark">Welcome to Glovaas</h1>
            <p className="mt-2 text-text-muted-light dark:text-text-muted-dark">Join a group of like-minded travelers.</p>

            <div className="mt-8 space-y-4">
              <button
                onClick={handleGoogleLogin}
                className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-primary/10 dark:bg-primary/20 text-text-light dark:text-text-dark font-semibold hover:bg-primary/20 dark:hover:bg-primary/30 transition-colors"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 256 256" xmlns="http://www.w3.org/2000/svg">
                  <path d="M224,128a96,96,0,1,1-21.95-61.09,8,8,0,1,1-12.33,10.18A80,80,0,1,0,207.6,136H128a8,8,0,0,1,0-16h88A8,8,0,0,1,224,128Z"></path>
                </svg>
                Continue with Google
              </button>

              <button
                onClick={() => setShowEmailForm(true)}
                className="w-full px-4 py-3 rounded-lg bg-primary text-white font-semibold hover:bg-primary/90 transition-colors"
              >
                Continue with Email
              </button>
            </div>

            <p className="mt-6 text-xs text-text-muted-light dark:text-text-muted-dark">
              By continuing, you agree to our <a className="text-primary hover:underline" href="#terms">Terms of Service</a> and <a className="text-primary hover:underline" href="#privacy">Privacy Policy</a>.
            </p>

            <p className="mt-4 text-sm text-text-muted-light dark:text-text-muted-dark">
              Don't have an account? <Link to="/signup" className="text-primary hover:underline">Sign up</Link>
            </p>
          </div>
        </div>
      ) : (
        <div className="bg-background-light dark:bg-background-dark rounded-xl shadow-2xl w-full max-w-md">
          <div className="p-8 relative">
            <Link
              to="/"
              className="absolute top-4 right-4 text-text-muted-light dark:text-text-muted-dark hover:text-text-light dark:hover:text-text-dark transition-colors"
            >
              <span className="material-symbols-outlined">close</span>
            </Link>

            <button
              onClick={() => setShowEmailForm(false)}
              className="absolute top-4 left-4 text-text-muted-light dark:text-text-muted-dark hover:text-text-light dark:hover:text-text-dark transition-colors"
            >
              <span className="material-symbols-outlined">arrow_back</span>
            </button>

            <div className="flex justify-center mb-4">
              <svg className="h-10 w-10 text-primary" fill="none" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
                <path d="M42.4379 44C42.4379 44 36.0744 33.9038 41.1692 24C46.8624 12.9336 42.2078 4 42.2078 4L7.01134 4C7.01134 4 11.6577 12.932 5.96912 23.9969C0.876273 33.9029 7.27094 44 7.27094 44L42.4379 44Z" fill="currentColor"></path>
              </svg>
            </div>

            <h1 className="text-2xl font-bold text-center text-text-light dark:text-text-dark mb-2">Sign In</h1>
            <p className="text-center text-text-muted-light dark:text-text-muted-dark mb-8">Enter your email and password to continue</p>

            {error && (
              <div className="mb-4 p-3 bg-red-100 dark:bg-red-900/20 border border-red-400 dark:border-red-800 text-red-700 dark:text-red-400 rounded-lg text-sm">
                {error}
              </div>
            )}

            <form onSubmit={handleEmailLogin} className="space-y-4">
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-text-light dark:text-text-dark mb-2">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="w-full px-4 py-3 rounded-lg border border-border-light dark:border-border-dark bg-card-light dark:bg-card-dark text-text-light dark:text-text-dark focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/50"
                  placeholder="Enter your email"
                />
              </div>

              <div>
                <label htmlFor="password" className="block text-sm font-medium text-text-light dark:text-text-dark mb-2">
                  Password
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    id="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    className="w-full px-4 py-3 rounded-lg border border-border-light dark:border-border-dark bg-card-light dark:bg-card-dark text-text-light dark:text-text-dark focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/50 pr-12"
                    placeholder="Enter your password"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-text-muted-light dark:text-text-muted-dark hover:text-text-light dark:hover:text-text-dark"
                  >
                    <span className="material-symbols-outlined">{showPassword ? 'visibility_off' : 'visibility'}</span>
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <label className="flex items-center">
                  <input type="checkbox" className="rounded border-border-light dark:border-border-dark text-primary focus:ring-primary" />
                  <span className="ml-2 text-sm text-text-muted-light dark:text-text-muted-dark">Remember me</span>
                </label>
                <a href="#forgot-password" className="text-sm text-primary hover:underline">Forgot password?</a>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full px-4 py-3 rounded-lg bg-primary text-white font-semibold hover:bg-primary/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? 'Signing in...' : 'Sign In'}
              </button>
            </form>

            <p className="mt-6 text-center text-sm text-text-muted-light dark:text-text-muted-dark">
              Don't have an account? <Link to="/signup" className="text-primary hover:underline">Sign up</Link>
            </p>
          </div>
        </div>
      )}
    </div>
  )
}

