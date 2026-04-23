import { useState, useCallback } from 'react'
import { Heart, Star } from 'lucide-react'
import { useWatchlist } from '../../context/WatchlistContext'

function pulse(setter) {
  setter(true)
  setTimeout(() => setter(false), 300)
}

export default function MovieActions({ movie }) {
  const { isInWatchlist, toggleWatchlist, isInFavorites, toggleFavorites } = useWatchlist()
  const [watchlistPulse, setWatchlistPulse] = useState(false)
  const [favoritesPulse, setFavoritesPulse] = useState(false)

  const inWatchlist = isInWatchlist(movie.id)
  const inFavorites = isInFavorites(movie.id)

  const handleWatchlist = useCallback(() => {
    toggleWatchlist(movie)
    pulse(setWatchlistPulse)
  }, [movie, toggleWatchlist])

  const handleFavorites = useCallback(() => {
    toggleFavorites(movie)
    pulse(setFavoritesPulse)
  }, [movie, toggleFavorites])

  return (
    <div className="flex flex-wrap gap-3">
      <button
        onClick={handleWatchlist}
        className={`flex items-center gap-2 px-5 py-2.5 rounded-full font-display font-bold text-sm transition-all duration-200 ${
          watchlistPulse ? 'scale-105' : 'scale-100'
        } ${
          inWatchlist
            ? 'border border-red-400/50 text-red-400 bg-red-500/10'
            : 'bg-gradient-to-r from-primary-container to-primary text-on-primary shadow-glow'
        }`}
      >
        <Heart size={15} fill={inWatchlist ? 'currentColor' : 'none'} />
        {inWatchlist ? 'In Watchlist' : 'Add to Watchlist'}
      </button>

      <button
        onClick={handleFavorites}
        className={`flex items-center gap-2 px-5 py-2.5 rounded-full font-display font-bold text-sm transition-all duration-200 border ${
          favoritesPulse ? 'scale-105' : 'scale-100'
        } ${
          inFavorites
            ? 'border-primary-container/60 text-primary-container bg-primary-container/15'
            : 'border-outline-variant/30 text-on-surface-variant hover:border-primary-container/40 hover:text-primary-container'
        }`}
      >
        <Star size={15} fill={inFavorites ? 'currentColor' : 'none'} />
        {inFavorites ? 'Favorited' : 'Add to Favorites'}
      </button>
    </div>
  )
}
