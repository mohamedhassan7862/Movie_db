import { createContext, useContext } from 'react'
import { usePersistedList } from '../hooks/usePersistedList'
import { usePersistedRatings } from '../hooks/usePersistedRatings'

const WatchlistContext = createContext(null)

export function WatchlistProvider({ children }) {
  const watchlistStore = usePersistedList('moviedb_watchlist')
  const favoritesStore = usePersistedList('moviedb_favorites')
  const ratingsStore = usePersistedRatings()

  return (
    <WatchlistContext.Provider
      value={{
        // Watchlist
        watchlist: watchlistStore.list,
        addToWatchlist: watchlistStore.add,
        removeFromWatchlist: watchlistStore.remove,
        isInWatchlist: watchlistStore.has,
        toggleWatchlist: watchlistStore.toggle,
        watchlistCount: watchlistStore.list.length,

        // Favorites
        favorites: favoritesStore.list,
        addToFavorites: favoritesStore.add,
        removeFromFavorites: favoritesStore.remove,
        isInFavorites: favoritesStore.has,
        toggleFavorites: favoritesStore.toggle,
        favoritesCount: favoritesStore.list.length,

        // Ratings
        setRating: ratingsStore.setRating,
        removeRating: ratingsStore.removeRating,
        getRating: ratingsStore.getRating,
      }}
    >
      {children}
    </WatchlistContext.Provider>
  )
}

export const useWatchlist = () => {
  const ctx = useContext(WatchlistContext)
  if (!ctx) throw new Error('useWatchlist must be inside WatchlistProvider')
  return ctx
}
