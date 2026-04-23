import { ChevronLeft, ChevronRight } from 'lucide-react'

export default function Pagination({ page, totalPages, onPageChange }) {
  const maxPage = Math.min(totalPages, 500)

  const getPages = () => {
    if (maxPage <= 7) return Array.from({ length: maxPage }, (_, i) => i + 1)
    if (page <= 3) return [1, 2, 3, '...', maxPage]
    if (page >= maxPage - 2) return [1, '...', maxPage - 2, maxPage - 1, maxPage]
    return [1, '...', page - 1, page, page + 1, '...', maxPage]
  }

  return (
    <div className="flex items-center justify-center gap-2 mt-10">
      <button
        onClick={() => onPageChange(page - 1)}
        disabled={page === 1}
        className="w-9 h-9 rounded-full flex items-center justify-center border border-outline-variant/30 text-on-surface-variant hover:bg-surface-high hover:text-on-surface disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
      >
        <ChevronLeft size={16} />
      </button>

      {getPages().map((p, i) => (
        <button
          key={i}
          onClick={() => typeof p === 'number' && onPageChange(p)}
          disabled={p === '...'}
          className={`w-9 h-9 rounded-full flex items-center justify-center text-sm font-display font-semibold transition-colors ${
            p === page
              ? 'bg-primary-container text-on-primary shadow-glow'
              : p === '...'
              ? 'text-on-surface-variant cursor-default'
              : 'text-on-surface-variant hover:bg-surface-high hover:text-on-surface'
          }`}
        >
          {p}
        </button>
      ))}

      <button
        onClick={() => onPageChange(page + 1)}
        disabled={page === maxPage}
        className="w-9 h-9 rounded-full flex items-center justify-center border border-outline-variant/30 text-on-surface-variant hover:bg-surface-high hover:text-on-surface disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
      >
        <ChevronRight size={16} />
      </button>
    </div>
  )
}
