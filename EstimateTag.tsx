import { Info } from 'lucide-react'

export default function EstimateTag({ label = 'Planning estimate' }: { label?: string }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-navy-900/[0.05] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide text-navy-500 dark:bg-white/10 dark:text-white/50">
      <Info className="h-3 w-3" />
      {label}
    </span>
  )
}
