import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Heart, Star, Trash2, Film } from 'lucide-react'
import { useCardActions } from '../hooks/useCardActions'
import { getPosterUrl } from '../utils/image'

function PosterImage({ posterUrl, title }) {
  const [imgError, setImgError] = useState(false)

  if (posterUrl && !imgError) {
    return (
      <img
        src={posterUrl}
        alt={title}
        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        onError={() => setImgError(true)}
        loading="lazy"
      />
    )
  }
  return (
    <div className="w-full h-full flex flex-col items-center justify-center gap-2 text-on-surface-variant/40">
      <Film size={40} strokeWidth={1} />
      <span className="text-xs font-semibold">No Poster</span>
    </div>
  )
}

function RatingBadge({ userRating, tmdbRating }) {
  const display = userRating ?? (tmdbRating ? Number(tmdbRating).toFixed(1) : null)
  if (!display) return null

  return (
    <div className={`absolute top-2 left-2 backdrop-blur-sm text-xs font-display font-bold px-2 py-0.5 rounded-full flex items-center gap-1 ${
      userRating
        ? 'bg-primary-container text-on-primary ring-2 ring-primary/40 rating-glow'
        : 'bg-surface-dim/80 text-on-surface-variant'
    }`}>
      <Star size={10} fill={userRating ? 'currentColor' : 'none'} />
      <span>{display}</span>
    </div>
  )
}

function CardActionButtons({ inWatchlist, inFavorites, heartPulse, starPulse, onWatchlist, onFavorite }) {
  return (
    <div className="absolute top-2 right-2 flex flex-col gap-1.5">
      <button
        onClick={onWatchlist}
        className={`w-7 h-7 rounded-full flex items-center justify-center transition-all duration-200 backdrop-blur-sm ${
          heartPulse ? 'scale-125' : 'scale-100'
        } ${
          inWatchlist
            ? 'bg-red-500/90 text-white'
            : 'bg-surface-variant/80 text-on-surface-variant hover:bg-red-500/60 hover:text-white'
        }`}
        aria-label={inWatchlist ? 'Remove from watchlist' : 'Add to watchlist'}
      >
        <Heart size={13} fill={inWatchlist ? 'currentColor' : 'none'} />
      </button>
      <button
        onClick={onFavorite}
        className={`w-7 h-7 rounded-full flex items-center justify-center transition-all duration-200 backdrop-blur-sm ${
          starPulse ? 'scale-125' : 'scale-100'
        } ${
          inFavorites
            ? 'bg-primary-container/90 text-on-primary'
            : 'bg-surface-variant/80 text-on-surface-variant hover:bg-primary-container/60 hover:text-on-primary'
        }`}
        aria-label={inFavorites ? 'Remove from favorites' : 'Add to favorites'}
      >
        <Star size={13} fill={inFavorites ? 'currentColor' : 'none'} />
      </button>
    </div>
  )
}

export default function MovieCard({ movie, showRemove = false, collectionType = 'watchlist' }) {
  const navigate = useNavigate()
  const {
    inWatchlist, inFavorites, userRating,
    heartPulse, starPulse,
    handleWatchlist, handleFavorite, handleRemove,
  } = useCardActions(movie, collectionType)

  const posterUrl = getPosterUrl(movie.poster_path)
  const year = movie.release_date?.split('-')[0] || '—'

  return (
    <div
      className="group relative bg-surface-container rounded-2xl overflow-hidden cursor-pointer card-hover shadow-ambient"
      onClick={() => navigate(`/movie/${movie.id}`)}
    >
      <div className="aspect-[2/3] relative overflow-hidden bg-surface-high">
        <PosterImage posterUrl={posterUrl} title={movie.title} />
        <div className="absolute inset-0 bg-gradient-to-t from-surface-dim via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        <RatingBadge userRating={userRating} tmdbRating={movie.vote_average} />
        <CardActionButtons
          inWatchlist={inWatchlist}
          inFavorites={inFavorites}
          heartPulse={heartPulse}
          starPulse={starPulse}
          onWatchlist={handleWatchlist}
          onFavorite={handleFavorite}
        />
      </div>

      <div className="p-3 space-y-1">
        <h3 className="font-display font-semibold text-sm text-on-surface truncate leading-snug">{movie.title}</h3>
        <p className="text-xs text-on-surface-variant font-display">{year}</p>
      </div>

      {showRemove && (
        <button
          onClick={handleRemove}
          className="w-full py-1.5 text-xs font-semibold text-red-400 border-t border-red-400/20 hover:bg-red-500/10 transition-colors flex items-center justify-center gap-1.5"
        >
          <Trash2 size={12} /> Remove
        </button>
      )}
    </div>
  )
}
