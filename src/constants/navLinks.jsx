import { Bookmark, Star } from 'lucide-react'

export const NAV_LINKS = [
  { to: '/', label: 'Movies', end: true },
  { to: '/watchlist', label: 'Watchlist', icon: <Bookmark size={14} /> },
  { to: '/favorites', label: 'Favorites', icon: <Star size={14} /> },
]
