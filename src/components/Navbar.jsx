import { useState } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import { Search, Film, Menu, X } from 'lucide-react'
import { useWatchlist } from '../context/WatchlistContext'
import MobileMenu from './MobileMenu'
import { NAV_LINKS } from '../constants/navLinks'

function NavBadge({ count }) {
  if (!count) return null
  return (
    <span className="absolute -top-2.5 -right-4 bg-primary-container text-on-primary text-[10px] font-bold rounded-full min-w-[16px] h-4 flex items-center justify-center px-1">
      {count > 99 ? '99+' : count}
    </span>
  )
}

export default function Navbar() {
  const { watchlistCount, favoritesCount } = useWatchlist()
  const navigate = useNavigate()
  const [menuOpen, setMenuOpen] = useState(false)

  const counts = { '/watchlist': watchlistCount, '/favorites': favoritesCount }

  return (
    <header className="fixed top-0 left-0 right-0 z-50 glass border-b border-outline-variant/15">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <NavLink to="/" className="flex items-center gap-2">
          <Film size={20} className="text-primary-container" />
          <span className="font-display font-800 text-lg text-gradient tracking-tight">MovieDB</span>
        </NavLink>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map(({ to, label, icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) =>
                `text-sm font-semibold transition-colors relative flex items-center gap-1.5 ${
                  isActive ? 'text-primary-container' : 'text-on-surface-variant hover:text-on-surface'
                }`
              }
            >
              {icon}
              {label}
              <NavBadge count={counts[to]} />
            </NavLink>
          ))}
        </div>

        {/* Right actions */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => navigate('/search')}
            className="p-2 rounded-full hover:bg-surface-high transition-colors text-on-surface-variant hover:text-primary-container"
            aria-label="Search"
          >
            <Search size={20} />
          </button>
          <button
            className="md:hidden p-2 rounded-full hover:bg-surface-high transition-colors text-on-surface-variant"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Menu"
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      <MobileMenu
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
        counts={counts}
      />
    </header>
  )
}
