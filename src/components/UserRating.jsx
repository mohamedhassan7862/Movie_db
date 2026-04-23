import { Star, X } from 'lucide-react'
import { useUserRating } from '../hooks/useUserRating'

function StarButton({ score, active, saved, hovered, onRate, onHover }) {
  const filled = score <= active
  const isSaved = score <= (saved ?? 0)
  const isHovering = hovered !== null

  return (
    <button
      onClick={() => onRate(score)}
      onMouseEnter={() => onHover(score)}
      className="flex-1 flex items-center justify-center py-1 transition-transform hover:scale-110"
      aria-label={`Rate ${score} out of 10`}
    >
      <Star
        size={22}
        strokeWidth={1.5}
        className={`transition-colors duration-100 ${
          filled
            ? isHovering
              ? 'text-primary fill-primary'
              : isSaved
              ? 'text-primary-container fill-primary-container rating-glow'
              : 'text-primary-container/40 fill-none'
            : 'text-surface-bright fill-none'
        }`}
      />
    </button>
  )
}

export default function UserRating({ movieId }) {
  const {
    saved, active, hovered, justSaved,
    handleRate, handleHover, handleLeave, handleClear,
  } = useUserRating(movieId)

  return (
    <div className="bg-surface-low rounded-2xl p-5 border border-outline-variant/15">
      <div className="flex items-center justify-between mb-4">
        <div>
          <p className="font-display font-bold text-on-surface text-sm">Your Rating</p>
          <p className="text-xs text-on-surface-variant mt-0.5">
            {saved ? `You rated this ${saved}/10` : 'Tap a star to rate'}
          </p>
        </div>
        {saved && (
          <button
            onClick={handleClear}
            className="flex items-center gap-1 text-xs text-on-surface-variant hover:text-red-400 transition-colors"
          >
            <X size={12} /> Clear
          </button>
        )}
      </div>

      <div className="flex gap-1" onMouseLeave={handleLeave}>
        {Array.from({ length: 10 }, (_, i) => i + 1).map((score) => (
          <StarButton
            key={score}
            score={score}
            active={active}
            saved={saved}
            hovered={hovered}
            onRate={handleRate}
            onHover={handleHover}
          />
        ))}
      </div>

      <div className="flex justify-between mt-2 px-0.5">
        <span className="text-[10px] text-on-surface-variant/50">1</span>
        <span className={`text-xs font-display font-bold transition-all duration-200 ${
          active > 0 ? 'text-primary-container rating-glow' : 'text-on-surface-variant/30'
        }`}>
          {active > 0 ? (justSaved ? '✓ Saved!' : `${active} / 10`) : '— / 10'}
        </span>
        <span className="text-[10px] text-on-surface-variant/50">10</span>
      </div>
    </div>
  )
}
