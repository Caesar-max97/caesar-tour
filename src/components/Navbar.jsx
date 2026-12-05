import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Menu, Search, Bell, Languages, Sun, Moon, User } from 'lucide-react'

export default function Navbar({ onMenuClick }) {
  const [dark, setDark] = useState(
    document.documentElement.classList.contains('dark')
  )

  function toggleTheme() {
    const next = !dark
    document.documentElement.classList.toggle('dark', next)
    setDark(next)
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
        <Link
          to="/login"
          className="ml-1 flex items-center gap-2 rounded-xl bg-gold-500 px-3 py-2 text-sm font-semibold text-forest-900 hover:bg-gold-400"
        >
          <User size={18} />
          <span className="hidden sm:inline">Login</span>
        </Link>
      </div>
    </header>
  )
}