import { useNavigate } from "react-router-dom";
import { Star, Compass } from "lucide-react";
import { useWatchlist } from "../context/WatchlistContext";
import { usePageTitle } from "../hooks/usePageTitle";
import MovieGrid from "../components/MovieGrid";

export default function Favorites() {
  usePageTitle("Favorites");
  const { favorites, favoritesCount } = useWatchlist();
  const navigate = useNavigate();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
      <div className="text-center mb-12">
        <h1 className="font-display font-extrabold text-5xl sm:text-7xl text-on-surface tracking-tighter mb-4 uppercase">
          Favorites
        </h1>
        {favoritesCount > 0 && (
          <span className="inline-flex items-center gap-2 bg-surface-low border border-outline-variant/15 rounded-full px-4 py-1.5 text-sm font-display font-semibold text-on-surface-variant">
            <Star
              size={12}
              fill="currentColor"
              className="text-primary-container"
            />
            {favoritesCount} {favoritesCount === 1 ? "movie" : "movies"} saved
          </span>
        )}
      </div>

      {favoritesCount === 0 ? (
        <div className="flex flex-col items-center justify-center py-24 text-center gap-6">
          <div className="w-24 h-24 rounded-full bg-surface-low flex items-center justify-center">
            <Star
              size={48}
              className="text-on-surface-variant/30"
              strokeWidth={1}
            />
          </div>
          <div>
            <p className="font-display font-bold text-on-surface text-xl mb-2">
              No favorites yet
            </p>
            <p className="text-sm text-on-surface-variant mb-6">
              Tap the ★ on any movie to add it to your favorites
            </p>
            <button
              onClick={() => navigate("/")}
              className="bg-gradient-to-r from-primary-container to-primary text-on-primary font-display font-bold text-sm px-6 py-3 rounded-full shadow-glow hover:opacity-90 transition-opacity flex items-center gap-2 mx-auto"
            >
              <Compass size={16} />
              Browse Movies
            </button>
          </div>
        </div>
      ) : (
        <MovieGrid movies={favorites} showRemove collectionType="favorites" />
      )}
    </div>
  );
}
