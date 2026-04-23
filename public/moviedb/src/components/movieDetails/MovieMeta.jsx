import { Clock, Globe, Star } from 'lucide-react'
import StarRating from '../StarRating'

function GenreBadge({ name }) {
  return (
    <span className="px-3 py-1 rounded-full bg-surface-high text-on-surface-variant text-xs font-display font-semibold border border-outline-variant/15">
      {name}
    </span>
  )
}

export default function MovieMeta({ movie, userRating }) {
  const year = movie.release_date?.split('-')[0]
  const runtime = movie.runtime
    ? `${Math.floor(movie.runtime / 60)}h ${movie.runtime % 60}m`
    : null

  return (
    <div className="space-y-3">
      {/* Ratings + year + runtime + language */}
      <div className="flex flex-wrap items-center gap-3">
        {movie.vote_average > 0 && (
          <div className="flex items-center gap-2">
            <StarRating rating={movie.vote_average} size="lg" />
            <span className="text-xs text-on-surface-variant">TMDB</span>
          </div>
        )}
        {userRating && (
          <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-primary-container/15 border border-primary-container/30">
            <Star size={12} fill="currentColor" className="text-primary-container" />
            <span className="text-xs font-display font-bold text-primary-container">{userRating}/10</span>
            <span className="text-xs text-on-surface-variant">You</span>
          </div>
        )}
        {year && (
          <span className="text-on-surface-variant font-display font-semibold text-sm">{year}</span>
        )}
        {runtime && (
          <>
            <span className="text-outline-variant">·</span>
            <span className="text-on-surface-variant text-sm flex items-center gap-1">
              <Clock size={13} />{runtime}
            </span>
          </>
        )}
        {movie.original_language && (
          <>
            <span className="text-outline-variant">·</span>
            <span className="px-2 py-0.5 rounded-full bg-surface-high text-on-surface-variant text-xs font-display font-semibold uppercase flex items-center gap-1">
              <Globe size={11} />{movie.original_language}
            </span>
          </>
        )}
      </div>

      {/* Genres */}
      {movie.genres?.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {movie.genres.map((g) => <GenreBadge key={g.id} name={g.name} />)}
        </div>
      )}
    </div>
  )
}
