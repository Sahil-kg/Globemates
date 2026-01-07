import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import { useTheme } from '../contexts/ThemeContext'

export default function Header() {
  const { user, logout } = useAuth()
  const { isDark, toggleTheme } = useTheme()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  const getInitials = (name) => {
    if (!name) return 'U'
    return name
      .split(' ')
      .map(n => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2)
  }

  return (
    <header className="sticky top-0 z-50 border-b border-border-light bg-background-light/80 backdrop-blur-sm dark:border-border-dark dark:bg-background-dark/80">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link to="/" className="flex items-center gap-3">
          <svg className="h-8 w-8 text-primary" fill="none" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
            <path d="M42.4379 44C42.4379 44 36.0744 33.9038 41.1692 24C46.8624 12.9336 42.2078 4 42.2078 4L7.01134 4C7.01134 4 11.6577 12.932 5.96912 23.9969C0.876273 33.9029 7.27094 44 7.27094 44L42.4379 44Z" fill="currentColor"></path>
          </svg>
          <h2 className="text-xl font-bold">Glovaas</h2>
        </Link>
        <nav className="hidden items-center gap-8 md:flex">
          <a className="text-sm font-medium hover:text-primary transition-colors" href="#destinations">Destinations</a>
          <a className="text-sm font-medium hover:text-primary transition-colors" href="#how-it-works">How it Works</a>
          <a className="text-sm font-medium hover:text-primary transition-colors" href="#stories">Stories</a>
        </nav>
        <div className="flex items-center gap-3">
          <button
            onClick={toggleTheme}
            className="rounded-lg px-3 py-2 text-sm font-medium text-text-light hover:bg-primary/10 dark:text-text-dark dark:hover:bg-primary/20 transition-colors"
          >
            <span className="material-symbols-outlined">{isDark ? 'light_mode' : 'dark_mode'}</span>
          </button>
          
          {user ? (
            <div className="flex items-center gap-3">
              <button
                onClick={() => navigate('/profile')}
                className="relative w-12 h-12 rounded-full bg-white dark:bg-gray-800 border-2 border-primary shadow-lg hover:shadow-xl transition-all duration-200 cursor-pointer overflow-hidden group profile-pic-btn"
              >
                {user.profilePic ? (
                  <div
                    className="w-full h-full bg-cover bg-center rounded-full"
                    style={{ backgroundImage: `url(${user.profilePic})` }}
                  ></div>
                ) : (
                  <span className="absolute inset-0 flex items-center justify-center bg-primary text-white font-bold text-sm group-hover:bg-primary/90 transition-colors">
                    {getInitials(user.name)}
                  </span>
                )}
              </button>
              <button
                onClick={handleLogout}
                className="rounded-lg px-4 py-2 text-sm font-bold text-text-light hover:bg-red-100 dark:text-text-dark dark:hover:bg-red-900/20 transition-colors"
              >
                Logout
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-3">
              <Link
                to="/login"
                className="rounded-lg px-4 py-2 text-sm font-bold text-text-light hover:bg-primary/10 dark:text-text-dark dark:hover:bg-primary/20 transition-colors"
              >
                Log In
              </Link>
              <Link
                to="/signup"
                className="rounded-lg bg-primary px-4 py-2 text-sm font-bold text-white shadow-md transition-transform duration-200 hover:scale-105"
              >
                Sign Up
              </Link>
            </div>
          )}
        </div>
      </div>
    </header>
  )
}

