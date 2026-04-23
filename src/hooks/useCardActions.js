import { useState, useCallback } from 'react'
import { useWatchlist } from '../context/WatchlistContext'

/**
 * Encapsulates watchlist/favorites toggle logic and pulse animations
 * for a single movie card.
 */
export function useCardActions(movie, collectionType = 'watchlist') {
  const {
    isInWatchlist, toggleWatchlist,
    isInFavorites, toggleFavorites,
    getRating,
  } = useWatchlist()

  const [heartPulse, setHeartPulse] = useState(false)
  const [starPulse, setStarPulse] = useState(false)

  const pulse = (setter) => {
    setter(true)
    setTimeout(() => setter(false), 300)
  }

  const handleWatchlist = useCallback((e) => {
    e.stopPropagation()
    toggleWatchlist(movie)
    pulse(setHeartPulse)
  }, [movie, toggleWatchlist])

  const handleFavorite = useCallback((e) => {
    e.stopPropagation()
    toggleFavorites(movie)
    pulse(setStarPulse)
  }, [movie, toggleFavorites])

  const handleRemove = useCallback((e) => {
    e.stopPropagation()
    if (collectionType === 'favorites') toggleFavorites(movie)
    else toggleWatchlist(movie)
  }, [collectionType, movie, toggleFavorites, toggleWatchlist])

  return {
    inWatchlist: isInWatchlist(movie.id),
    inFavorites: isInFavorites(movie.id),
    userRating: getRating(movie.id),
    heartPulse,
    starPulse,
    handleWatchlist,
    handleFavorite,
    handleRemove,
  }
}
