import { useRef } from 'react'
import { Search, X } from 'lucide-react'

export default function SearchBar({ value, onChange, placeholder = 'Search for movies...' }) {
  const inputRef = useRef(null)

  return (
    <div className="relative flex items-center bg-surface-low rounded-2xl border border-outline-variant/15 focus-within:border-primary-container/40 transition-colors">
      <Search size={18} className="absolute left-4 text-on-surface-variant pointer-events-none" />

      <input
        ref={inputRef}
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full bg-transparent pl-12 pr-12 py-4 text-on-surface placeholder-on-surface-variant/50 text-base outline-none font-body"
      />

      {value && (
        <button
          onClick={() => { onChange(''); inputRef.current?.focus() }}
          className="absolute right-4 w-6 h-6 rounded-full bg-surface-bright flex items-center justify-center text-on-surface-variant hover:text-on-surface hover:bg-surface-high transition-colors"
          aria-label="Clear search"
        >
          <X size={12} strokeWidth={2.5} />
        </button>
      )}
    </div>
  )
}
