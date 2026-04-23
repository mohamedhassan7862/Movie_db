import { useNavigate } from 'react-router-dom'
import { ChevronLeft } from 'lucide-react'
import { getBackdropUrl } from '../../utils/image'

export default function MovieHero({ backdropPath }) {
  const navigate = useNavigate()
  const backdropUrl = getBackdropUrl(backdropPath)

  return (
    <div className="relative h-64 sm:h-96 overflow-hidden">
      {backdropUrl
        ? <img src={backdropUrl} alt="" className="w-full h-full object-cover object-top" />
        : <div className="w-full h-full bg-surface-low" />
      }
      <div className="absolute inset-0 bg-gradient-to-t from-surface via-surface/60 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-r from-surface/40 to-transparent" />
      <button
        onClick={() => navigate(-1)}
        className="absolute top-4 left-4 sm:top-6 sm:left-6 glass rounded-full px-4 py-2 text-sm font-display font-semibold text-on-surface flex items-center gap-2 hover:bg-surface-bright/80 transition-colors"
      >
        <ChevronLeft size={16} /> Back
      </button>
    </div>
  )
}
