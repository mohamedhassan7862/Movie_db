import axios from 'axios'

const BASE_URL = import.meta.env.VITE_TMDB_BASE_URL
const API_KEY = import.meta.env.VITE_TMDB_API_KEY

const tmdb = axios.create({
  baseURL: BASE_URL,
  params: { api_key: API_KEY },
})

// ─── Movies ────────────────────────────────────────────────────────────────

export const fetchTrending = async (page = 1) => {
  const { data } = await tmdb.get('/trending/movie/week', { params: { page } })
  return data
}

export const fetchPopular = async (page = 1) => {
  const { data } = await tmdb.get('/movie/popular', { params: { page } })
  return data
}

export const fetchMovieDetails = async (id) => {
  const { data } = await tmdb.get(`/movie/${id}`, {
    params: { append_to_response: 'credits,similar' },
  })
  return data
}

export const searchMovies = async (query, page = 1) => {
  const { data } = await tmdb.get('/search/movie', { params: { query, page } })
  return data
}
