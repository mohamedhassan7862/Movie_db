const IMAGE_BASE = import.meta.env.VITE_TMDB_IMAGE_BASE_URL

export const getPosterUrl = (path, size = 'w500') =>
  path ? `${IMAGE_BASE}/${size}${path}` : null

export const getBackdropUrl = (path, size = 'w1280') =>
  path ? `${IMAGE_BASE}/${size}${path}` : null

export const getProfileUrl = (path, size = 'w185') =>
  path ? `${IMAGE_BASE}/${size}${path}` : null
