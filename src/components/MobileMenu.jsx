import { NavLink } from 'react-router-dom'
import { NAV_LINKS } from '../constants/navLinks'

export default function MobileMenu({ open, onClose, counts }) {
  if (!open) return null

  return (
    <div className="md:hidden border-t border-outline-variant/15 px-4 py-4 flex flex-col gap-4">
      {NAV_LINKS.map(({ to, label, icon, end }) => (
        <NavLink
          key={to}
          to={to}
          end={end}
          onClick={onClose}
          className={({ isActive }) =>
            `text-sm font-semibold flex items-center gap-2 ${
              isActive ? 'text-primary-container' : 'text-on-surface-variant'
            }`
          }
        >
          {icon}
          {label}
          {counts[to] > 0 && (
            <span className="bg-primary-container text-on-primary text-[10px] font-bold rounded-full px-1.5 py-0.5">
              {counts[to]}
            </span>
          )}
        </NavLink>
      ))}
    </div>
  )
}
