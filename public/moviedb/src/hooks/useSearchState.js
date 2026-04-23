import { useState, useEffect, useCallback } from 'react'
import { useSearchParams } from 'react-router-dom'
import { useDebounce } from './useDebounce'
import { useSearch } from './useMovies'

/**
 * Encapsulates all search page state:
 * - input value + debouncing
 * - URL (?q=) sync
 * - pagination
 * - query execution
 */
export function useSearchState() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [input, setInput] = useState(searchParams.get('q') || '')
  const [page, setPage] = useState(1)

  const debouncedQuery = useDebounce(input)

  useEffect(() => {
    if (debouncedQuery) setSearchParams({ q: debouncedQuery })
    else setSearchParams({})
    setPage(1)
  }, [debouncedQuery, setSearchParams])

  const handleInputChange = useCallback((val) => {
    setInput(val)
    setPage(1)
  }, [])

  const { data, isLoading, isError } = useSearch(debouncedQuery, page)

  const isEmpty = !debouncedQuery
  const noResults = !isLoading && !!debouncedQuery && data?.results?.length === 0

  return {
    input,
    handleInputChange,
    debouncedQuery,
    page,
    setPage,
    data,
    isLoading,
    isError,
    isEmpty,
    noResults,
  }
}
