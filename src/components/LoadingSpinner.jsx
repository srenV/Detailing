import { Loader2 } from 'lucide-react'

export default function LoadingSpinner() {
  return (
    <div className="flex-grow flex items-center justify-center">
      <Loader2 className="w-8 h-8 text-[#F56A6A] animate-spin" aria-label="Laden" />
    </div>
  )
}
