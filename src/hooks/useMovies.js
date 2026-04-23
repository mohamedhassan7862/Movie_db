import { useQuery } from '@tanstack/react-query'
import {
  fetchTrending,
  fetchPopular,
  fetchMovieDetails,
  searchMovies,
} from '../api/tmdb'

export const useTrending = (page = 1) =>
  useQuery({
    queryKey: ['trending', page],
    queryFn: () => fetchTrending(page),
  })

export const usePopular = (page = 1) =>
  useQuery({
    queryKey: ['popular', page],
    queryFn: () => fetchPopular(page),
  })

export const useMovieDetails = (id) =>
  useQuery({
    queryKey: ['movie', id],
    queryFn: () => fetchMovieDetails(id),
    enabled: !!id,
  })

export const useSearch = (query, page = 1) =>
  useQuery({
    queryKey: ['search', query, page],
    queryFn: () => searchMovies(query, page),
    enabled: !!query && query.length > 1,
  })
