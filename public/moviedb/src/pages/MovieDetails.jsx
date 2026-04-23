import { useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { useMovieDetails } from '../hooks/useMovies'
import { useWatchlist } from '../context/WatchlistContext'
import MovieHero from '../components/movieDetails/MovieHero'
import MoviePoster from '../components/movieDetails/MoviePoster'
import MovieMeta from '../components/movieDetails/MovieMeta'
import MovieActions from '../components/movieDetails/MovieActions'
import MovieOverview from '../components/movieDetails/MovieOverview'
import MovieCast from '../components/movieDetails/MovieCast'
import SimilarMovies from '../components/movieDetails/SimilarMovies'
import UserRating from '../components/UserRating'
import Spinner from '../components/Spinner'
import ErrorMessage from '../components/ErrorMessage'

export default function MovieDetails() {
  const { id } = useParams()
  const { data: movie, isLoading, isError } = useMovieDetails(id)
  const { getRating } = useWatchlist()

  useEffect(() => {
    if (movie?.title) {
      document.title = `${movie.title} — MovieDB`
      return () => { document.title = 'MovieDB' }
    }
  }, [movie?.title])

  if (isLoading) return <div className="pt-20"><Spinner size="lg" /></div>
  if (isError) return <ErrorMessage message="Failed to load movie details." />
  if (!movie) return null

  const userRating = getRating(movie.id)

  return (
    <div className="animate-fade-in">
      <MovieHero backdropPath={movie.backdrop_path} />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 -mt-32 relative z-10">
        <div className="flex flex-col sm:flex-row gap-8">
          <MoviePoster posterPath={movie.poster_path} title={movie.title} />

          <div className="flex-1 pt-2 sm:pt-16 space-y-4">
            <h1 className="font-display font-extrabold text-3xl sm:text-5xl text-on-surface tracking-tighter leading-tight">
              {movie.title}
            </h1>
            <MovieMeta movie={movie} userRating={userRating} />
            <MovieActions movie={movie} />
            <MovieOverview overview={movie.overview} />
          </div>
        </div>

        <div className="mt-10 max-w-md">
          <UserRating movieId={movie.id} />
        </div>

        <MovieCast credits={movie.credits} />
        <SimilarMovies similar={movie.similar} />
      </div>
    </div>
  )
}
