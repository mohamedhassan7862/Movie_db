import { useState } from 'react'
import { User } from 'lucide-react'
import { getProfileUrl } from '../../utils/image'

function CastCard({ member }) {
  const [imgErr, setImgErr] = useState(false)
  const profileUrl = getProfileUrl(member.profile_path)

  return (
    <div className="flex-shrink-0 text-center w-24">
      <div className="w-16 h-16 mx-auto rounded-full overflow-hidden bg-surface-high mb-2 ring-2 ring-outline-variant/20">
        {profileUrl && !imgErr ? (
          <img
            src={profileUrl}
            alt={member.name}
            className="w-full h-full object-cover"
            onError={() => setImgErr(true)}
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-on-surface-variant/40">
            <User size={24} strokeWidth={1} />
          </div>
        )}
      </div>
      <p className="text-xs font-display font-semibold text-on-surface leading-tight truncate">
        {member.name}
      </p>
      <p className="text-[10px] text-on-surface-variant leading-tight truncate">
        {member.character}
      </p>
    </div>
  )
}

export default function MovieCast({ credits }) {
  const cast = credits?.cast?.slice(0, 10) || []
  if (!cast.length) return null

  return (
    <section className="mt-12">
      <h2 className="font-display font-bold text-on-surface text-xl mb-6">Top Cast</h2>
      <div className="flex gap-5 overflow-x-auto pb-2">
        {cast.map((member) => (
          <CastCard key={member.id} member={member} />
        ))}
      </div>
    </section>
  )
}
