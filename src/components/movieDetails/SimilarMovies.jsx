import MovieCard from '../MovieCard'

export default function SimilarMovies({ similar }) {
  const movies = similar?.results?.slice(0, 5) || []
  if (!movies.length) return null

  return (
    <section className="mt-12 mb-8">
      <h2 className="font-display font-bold text-on-surface text-xl mb-6">More Like This</h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
        {movies.map((m) => (
          <MovieCard key={m.id} movie={m} />
        ))}
      </div>
    </section>
  )
}
