export default function MovieOverview({ overview }) {
  if (!overview) return null

  return (
    <div>
      <h2 className="font-display font-bold text-on-surface mb-2 text-lg">Overview</h2>
      <p className="text-on-surface-variant text-sm leading-relaxed max-w-2xl">{overview}</p>
    </div>
  )
}
