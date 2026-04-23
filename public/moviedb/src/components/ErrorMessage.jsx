import { AlertTriangle } from 'lucide-react'

export default function ErrorMessage({ message = 'Something went wrong. Please try again.' }) {
  return (
    <div className="flex flex-col items-center justify-center gap-4 py-20 text-center">
      <div className="w-16 h-16 rounded-full bg-red-500/10 flex items-center justify-center">
        <AlertTriangle size={32} className="text-red-400" strokeWidth={1.5} />
      </div>
      <div>
        <p className="font-display font-bold text-on-surface mb-1">Oops!</p>
        <p className="text-sm text-on-surface-variant max-w-xs">{message}</p>
      </div>
    </div>
  )
}
