import { useState, useEffect, useCallback } from 'react'

/**
 * Generic hook: persists an array of objects to localStorage.
 * Each item must have an `id` field.
 */
export function usePersistedList(storageKey) {
  const [list, setList] = useState(() => {
    try {
      const stored = localStorage.getItem(storageKey)
      return stored ? JSON.parse(stored) : []
    } catch {
      return []
    }
  })

  useEffect(() => {
    localStorage.setItem(storageKey, JSON.stringify(list))
  }, [list, storageKey])

  const add = useCallback((item) => {
    setList((prev) => (prev.find((m) => m.id === item.id) ? prev : [...prev, item]))
  }, [])

  const remove = useCallback((id) => {
    setList((prev) => prev.filter((m) => m.id !== id))
  }, [])

  const has = useCallback((id) => list.some((m) => m.id === id), [list])

  const toggle = useCallback((item) => {
    setList((prev) =>
      prev.find((m) => m.id === item.id)
        ? prev.filter((m) => m.id !== item.id)
        : [...prev, item]
    )
  }, [])

  return { list, add, remove, has, toggle }
}
