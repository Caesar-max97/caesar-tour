import { useEffect, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Menu, Search, Bell, Languages, Sun, Moon, User } from 'lucide-react'
import useAuth from '../hooks/useAuth'

export default function Navbar({ onMenuClick }) {
  const { user, profile, signOut } = useAuth()
  const navigate = useNavigate()
  const [dark, setDark] = useState(
    document.documentElement.classList.contains('dark')
  )
  const [menuOpen, setMenuOpen] = useState(false)
  const [menuError, setMenuError] = useState('')
  const [signingOut, setSigningOut] = useState(false)
  const menuRef = useRef(null)
  const menuButtonRef = useRef(null)

  useEffect(() => {
    if (!menuOpen) return undefined

    function closeOnOutsideClick(event) {
      if (!menuRef.current?.contains(event.target)) setMenuOpen(false)
    }

    function closeOnEscape(event) {
      if (event.key === 'Escape') {
        setMenuOpen(false)
        menuButtonRef.current?.focus()
      }
    }

    document.addEventListener('mousedown', closeOnOutsideClick)
    document.addEventListener('keydown', closeOnEscape)

    return () => {
      document.removeEventListener('mousedown', closeOnOutsideClick)
      document.removeEventListener('keydown', closeOnEscape)
    }
  }, [menuOpen])

  function toggleTheme() {
    const next = !dark
    document.documentElement.classList.toggle('dark', next)
    setDark(next)
  }

  async function handleSignOut() {
    setMenuError('')
    setSigningOut(true)
    try {
      await signOut()
      setMenuOpen(false)
      navigate('/login', { replace: true })
    } catch (error) {
      setMenuError(error.message)
    } finally {
      setSigningOut(false)
    }
  }

  const iconButton =
    'rounded-xl p-2 text-forest-900 hover:bg-forest-100 dark:text-forest-100 dark:hover:bg-white/10'

  return (
    <header className="sticky top-0 z-20 flex h-16 items-center gap-3 border-b border-gray-200 bg-white/90 px-4 backdrop-blur dark:border-white/10 dark:bg-[#12221a]/90">
      <button
        onClick={onMenuClick}
        className={`${iconButton} lg:hidden`}
        aria-label="Open menu"
      >
        <Menu size={22} />
      </button>

      <Link
        to="/"
        className="text-lg font-bold text-forest-700 dark:text-gold-400 lg:hidden"
      >
        Caesar Tour
      </Link>

      <div className="relative mx-auto hidden w-full max-w-md sm:block">
        <Search
          size={18}
          className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
        />
        <input
          type="search"
          placeholder="Search attractions..."
          className="w-full rounded-xl border border-gray-200 bg-cream py-2 pl-10 pr-3 text-sm outline-none focus:border-forest-500 dark:border-white/10 dark:bg-white/5"
        />
      </div>

      <div className="ml-auto flex items-center gap-1">
        <button className={`${iconButton} sm:hidden`} aria-label="Search">
          <Search size={20} />
        </button>
        <button className={iconButton} aria-label="Notifications">
          <Bell size={20} />
        </button>
        <button className={iconButton} aria-label="Language">
          <Languages size={20} />
        </button>
        <button
          onClick={toggleTheme}
          className={iconButton}
          aria-label="Toggle theme"
        >
          {dark ? <Sun size={20} /> : <Moon size={20} />}
        </button>
        {!user ? (
          <Link
            to="/login"
            className="ml-1 flex items-center gap-2 rounded-xl bg-gold-500 px-3 py-2 text-sm font-semibold text-forest-900 hover:bg-gold-400"
          >
            <User size={18} />
            <span className="hidden sm:inline">Login</span>
          </Link>
        ) : (
          <div className="relative ml-1" ref={menuRef}>
            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => {
                setMenuError('')
                setMenuOpen((open) => !open)
              }}
              aria-label="Open account menu"
              aria-haspopup="menu"
              aria-expanded={menuOpen}
              aria-controls="account-menu"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-gold-500 text-sm font-bold text-forest-900 hover:bg-gold-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-500"
            >
              {profile?.initials || user.email?.slice(0, 1).toUpperCase() || 'U'}
            </button>
            {menuOpen && (
              <div
                id="account-menu"
                role="menu"
                className="absolute right-0 top-full z-30 mt-2 w-52 rounded-xl border border-forest-100 bg-white p-2 shadow-lg dark:border-white/10 dark:bg-[#12221a]"
              >
                <Link
                  to="/profile"
                  role="menuitem"
                  onClick={() => setMenuOpen(false)}
                  className="block rounded-lg px-3 py-2 text-sm font-medium text-forest-900 hover:bg-forest-50 focus-visible:outline-2 focus-visible:outline-gold-500 dark:text-forest-100 dark:hover:bg-white/10"
                >
                  Profile
                </Link>
                <button
                  type="button"
                  role="menuitem"
                  onClick={handleSignOut}
                  disabled={signingOut}
                  className="block w-full rounded-lg px-3 py-2 text-left text-sm font-medium text-forest-900 hover:bg-forest-50 focus-visible:outline-2 focus-visible:outline-gold-500 disabled:opacity-60 dark:text-forest-100 dark:hover:bg-white/10"
                >
                  {signingOut ? 'Signing out...' : 'Sign out'}
                </button>
                {menuError && (
                  <p role="alert" className="px-3 py-2 text-xs text-red-600">
                    {menuError}
                  </p>
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </header>
  )
}