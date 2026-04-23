import { useState } from 'react'
import { useTrending, usePopular } from '../hooks/useMovies'
import { usePageTitle } from '../hooks/usePageTitle'
import MovieGrid from '../components/MovieGrid'
import Pagination from '../components/Pagination'
import ErrorMessage from '../components/ErrorMessage'

const TABS = [
  { key: 'trending', label: 'Trending', emoji: '🔥' },
  { key: 'popular', label: 'Popular', emoji: '⭐' },
]

export default function Home() {
  usePageTitle('Discover Movies')
  const [tab, setTab] = useState('trending')
  const [page, setPage] = useState(1)

  const trendingQuery = useTrending(page)
  const popularQuery = usePopular(page)

  const activeQuery = tab === 'trending' ? trendingQuery : popularQuery

  const { data, isLoading, isError } = activeQuery

  const handleTabChange = (key) => {
    setTab(key)
    setPage(1)
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="font-display font-800 text-5xl sm:text-7xl text-on-surface tracking-tighter mb-8 uppercase">
          Discover Movies
        </h1>

        {/* Tabs */}
        <div className="inline-flex items-center gap-3 bg-surface-low rounded-full p-1.5 border border-outline-variant/15">
          {TABS.map(({ key, label, emoji }) => (
            <button
              key={key}
              onClick={() => handleTabChange(key)}
              className={`px-5 py-2 rounded-full text-sm font-display font-700 transition-all duration-200 flex items-center gap-2 ${
                tab === key
                  ? 'bg-primary-container text-on-primary shadow-glow'
                  : 'text-on-surface-variant hover:text-on-surface'
              }`}
            >
              <span>{emoji}</span>
              <span className="uppercase tracking-wide">{label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      {isError ? (
        <ErrorMessage message="Failed to load movies. Check your connection and try again." />
      ) : (
        <>
          <MovieGrid movies={data?.results} isLoading={isLoading} />

          {data?.total_pages > 1 && (
            <Pagination
              page={page}
              totalPages={data.total_pages}
              onPageChange={(p) => {
                setPage(p)
                window.scrollTo({ top: 0, behavior: 'smooth' })
              }}
            />
          )}
        </>
      )}
    </div>
  )
}
