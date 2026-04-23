import { useState, useEffect, useCallback } from 'react'

const STORAGE_KEY = 'moviedb_ratings'

/**
 * Persists a map of { movieId: rating } to localStorage.
 */
export function usePersistedRatings() {
  const [ratings, setRatings] = useState(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY)
      return stored ? JSON.parse(stored) : {}
    } catch {
      return {}
    }
  })

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(ratings))
  }, [ratings])

  const setRating = useCallback((movieId, rating) => {
    setRatings((prev) => ({ ...prev, [movieId]: rating }))
  }, [])

  const removeRating = useCallback((movieId) => {
    setRatings((prev) => {
      const next = { ...prev }
      delete next[movieId]
      return next
    })
  }, [])

  const getRating = useCallback((movieId) => ratings[movieId] ?? null, [ratings])

  return { setRating, removeRating, getRating }
}
