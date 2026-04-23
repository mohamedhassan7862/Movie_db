import { Clapperboard, Search } from 'lucide-react'

export function SearchPrompt() {
  return (
    <div className="flex flex-col items-center justify-center py-24 text-center gap-4">
      <div className="w-20 h-20 rounded-full bg-surface-low flex items-center justify-center">
        <Clapperboard size={36} className="text-on-surface-variant/40" strokeWidth={1} />
      </div>
      <div>
        <p className="font-display font-bold text-on-surface text-lg mb-1">Find Your Next Watch</p>
        <p className="text-sm text-on-surface-variant">Search for movies by title, actor, or director</p>
      </div>
    </div>
  )
}

export function SearchNoResults({ query }) {
  return (
    <div className="flex flex-col items-center justify-center py-24 text-center gap-4">
      <div className="w-20 h-20 rounded-full bg-surface-low flex items-center justify-center">
        <Search size={36} className="text-on-surface-variant/40" strokeWidth={1} />
      </div>
      <div>
        <p className="font-display font-bold text-on-surface text-lg mb-1">No movies found</p>
        <p className="text-sm text-on-surface-variant">
          No results for <em className="not-italic text-on-surface">"{query}"</em> — try different keywords
        </p>
      </div>
    </div>
  )
}
