import { useNavigate } from 'react-router-dom'
import { Heart, Compass } from 'lucide-react'
import { useWatchlist } from '../context/WatchlistContext'
import  {usePageTitle } from '../hooks/usePageTitle'
import MovieGrid from '../components/MovieGrid'

export default function Watchlist() {
  usePageTitle('Your Watchlist')
  const { watchlist, watchlistCount } = useWatchlist()
  const navigate = useNavigate()

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
      <div className="text-center mb-12">
        <h1 className="font-display font-extrabold text-5xl sm:text-7xl text-on-surface tracking-tighter mb-4 uppercase">
          Your Watchlist
        </h1>
        {watchlistCount > 0 && (
          <span className="inline-flex items-center gap-2 bg-surface-low border border-outline-variant/15 rounded-full px-4 py-1.5 text-sm font-display font-semibold text-on-surface-variant">
            <span className="w-2 h-2 rounded-full bg-red-400" />
            {watchlistCount} {watchlistCount === 1 ? 'movie' : 'movies'} saved
          </span>
        )}
      </div>

      {watchlistCount === 0 ? (
        <div className="flex flex-col items-center justify-center py-24 text-center gap-6">
          <div className="w-24 h-24 rounded-full bg-surface-low flex items-center justify-center">
            <Heart size={48} className="text-on-surface-variant/30" strokeWidth={1} />
          </div>
          <div>
            <p className="font-display font-bold text-on-surface text-xl mb-2">Your watchlist is empty</p>
            <p className="text-sm text-on-surface-variant mb-6">
              Tap the ♥ on any movie to save it for later
            </p>
            <button
              onClick={() => navigate('/')}
              className="bg-gradient-to-r from-primary-container to-primary text-on-primary font-display font-bold text-sm px-6 py-3 rounded-full shadow-glow hover:opacity-90 transition-opacity flex items-center gap-2 mx-auto"
            >
              <Compass size={16} />
              Browse Movies
            </button>
          </div>
        </div>
      ) : (
        <MovieGrid movies={watchlist} showRemove collectionType="watchlist" />
      )}
    </div>
  )
}
