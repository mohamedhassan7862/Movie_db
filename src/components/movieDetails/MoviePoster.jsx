import { Film } from 'lucide-react'
import { getPosterUrl } from '../../utils/image'

export default function MoviePoster({ posterPath, title }) {
  const posterUrl = getPosterUrl(posterPath)

  return (
    <div className="flex-shrink-0 mx-auto sm:mx-0">
      <div className="w-48 sm:w-56 rounded-2xl overflow-hidden shadow-ambient ring-2 ring-outline-variant/20">
        {posterUrl
          ? <img src={posterUrl} alt={title} className="w-full aspect-[2/3] object-cover" />
          : (
            <div className="aspect-[2/3] bg-surface-high flex items-center justify-center text-on-surface-variant/40">
              <Film size={48} strokeWidth={1} />
            </div>
          )
        }
      </div>
    </div>
  )
}
