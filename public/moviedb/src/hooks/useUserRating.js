import { useState, useCallback } from 'react'
import { useWatchlist } from '../context/WatchlistContext'

/**
 * Encapsulates rating interaction logic:
 * - reading / writing / clearing a rating
 * - hover preview state
 * - "just saved" confirmation flash
 */
export function useUserRating(movieId) {
  const { getRating, setRating, removeRating } = useWatchlist()
  const saved = getRating(movieId)

  const [hovered, setHovered] = useState(null)
  const [justSaved, setJustSaved] = useState(false)

  const active = hovered ?? saved ?? 0

  const handleRate = useCallback((score) => {
    if (saved === score) {
      removeRating(movieId)
    } else {
      setRating(movieId, score)
      setJustSaved(true)
      setTimeout(() => setJustSaved(false), 1200)
    }
  }, [saved, movieId, setRating, removeRating])

  const handleHover = useCallback((score) => setHovered(score), [])
  const handleLeave = useCallback(() => setHovered(null), [])
  const handleClear = useCallback(() => removeRating(movieId), [movieId, removeRating])

  return {
    saved,
    active,
    hovered,
    justSaved,
    handleRate,
    handleHover,
    handleLeave,
    handleClear,
  }
}
