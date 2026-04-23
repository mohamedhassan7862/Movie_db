import { usePageTitle } from '../hooks/usePageTitle'
import { useSearchState } from '../hooks/useSearchState'
import SearchBar from '../components/SearchBar'
import MovieGrid from '../components/MovieGrid'
import Pagination from '../components/Pagination'
import ErrorMessage from '../components/ErrorMessage'
import { SearchPrompt, SearchNoResults } from '../components/SearchEmptyState'

export default function Search() {
  usePageTitle('Search')

  const {
    input, handleInputChange,
    debouncedQuery, page, setPage,
    data, isLoading, isError,
    isEmpty, noResults,
  } = useSearchState()

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
      <div className="max-w-2xl mx-auto mb-8">
        <SearchBar value={input} onChange={handleInputChange} />

        {debouncedQuery && data && (
          <p className="mt-3 text-sm text-on-surface-variant ml-1">
            Showing{' '}
            <span className="font-display font-bold text-on-surface">
              {data.total_results?.toLocaleString()}
            </span>{' '}
            results for{' '}
            <em className="text-primary-container not-italic font-display font-bold">
              '{debouncedQuery}'
            </em>
          </p>
        )}
      </div>

      {isEmpty && <SearchPrompt />}
      {noResults && <SearchNoResults query={debouncedQuery} />}
      {isError && <ErrorMessage message="Search failed. Please try again." />}

      {!isEmpty && !noResults && (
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
