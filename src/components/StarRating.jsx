import { Star } from 'lucide-react'

export default function StarRating({ rating, showNumber = true, size = 'md' }) {
  const sizes = { sm: 12, md: 14, lg: 16 }
  const textSizes = { sm: 'text-xs', md: 'text-sm', lg: 'text-base' }
  const score = parseFloat(rating) || 0

  return (
    <span className={`inline-flex items-center gap-1 font-display font-bold text-primary-container rating-glow ${textSizes[size]}`}>
      <Star size={sizes[size]} fill="currentColor" />
      {showNumber && <span>{score.toFixed(1)}</span>}
    </span>
  )
}
