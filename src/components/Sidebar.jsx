import { NavLink } from 'react-router-dom'
import {
  LayoutDashboard,
  Compass,
  Navigation,
  Users,
  Bus,
  Luggage,
  Sparkles,
  Heart,
  Languages,
  Settings,
  LifeBuoy,
  Info,
  X,
} from 'lucide-react'

const mainMenu = [
  { to: '/', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/attractions', label: 'Explore Attractions', icon: Compass },
  { to: '/directions', label: 'Directions', icon: Navigation },
  { to: '/guides', label: 'Tour Guides', icon: Users },
  { to: '/transport', label: 'Transport Operators', icon: Bus },
  { to: '/trips', label: 'My Trips', icon: Luggage },
  { to: '/zara', label: 'Zara AI', icon: Sparkles },
  { to: '/favourites', label: 'Favourites', icon: Heart },
]

const preferences = [
  { to: '/language', label: 'Language', icon: Languages },
  { to: '/settings', label: 'Settings', icon: Settings },
  { to: '/help', label: 'Help and Support', icon: LifeBuoy },
  { to: '/about', label: 'About Caesar Tour', icon: Info },
]

function NavItem({ to, label, icon: Icon, onNavigate }) {
  return (
    <NavLink
      to={to}
      end={to === '/'}
      onClick={onNavigate}
      className={({ isActive }) =>
        `flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors ${
          isActive
            ? 'bg-forest-700 text-white'
            : 'text-forest-900 hover:bg-forest-100 dark:text-forest-100 dark:hover:bg-white/10'
        }`
      }
    >
      <Icon size={18} />
      {label}
    </NavLink>
  )
}

function Section({ title, items, onNavigate }) {
  return (
    <div className="mb-6">
      <p className="mb-2 px-3 text-xs font-semibold uppercase tracking-wider text-gray-500">
        {title}
      </p>
      <nav className="space-y-1">
        {items.map((item) => (
          <NavItem key={item.to} {...item} onNavigate={onNavigate} />
        ))}
      </nav>
    </div>
  )
}

export default function Sidebar({ open, onClose }) {
  return (
    <>
      {open && (
        <div
          className="fixed inset-0 z-30 bg-black/40 lg:hidden"
          onClick={onClose}
        />
      )}
      <aside
        className={`fixed inset-y-0 left-0 z-40 flex w-64 flex-col border-r border-gray-200 bg-white px-3 py-4 transition-transform dark:border-white/10 dark:bg-[#12221a] lg:translate-x-0 ${
          open ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="mb-6 flex items-center justify-between px-3">
          <span className="text-lg font-bold text-forest-700 dark:text-gold-400">
            Caesar Tour
          </span>
          <button
            onClick={onClose}
            className="rounded-lg p-1 hover:bg-gray-100 dark:hover:bg-white/10 lg:hidden"
            aria-label="Close menu"
          >
            <X size={20} />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto">
          <Section title="Main menu" items={mainMenu} onNavigate={onClose} />
          <Section title="Preferences" items={preferences} onNavigate={onClose} />
        </div>
      </aside>
    </>
  )
}