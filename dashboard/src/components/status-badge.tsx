import { Badge } from "@/components/ui/badge"

// Red for what needs attention, a calm tone for the rest.
const TONES: Record<string, string> = {
  escalated: "bg-red-50 text-red-700 ring-red-600/20 dark:bg-red-500/10 dark:text-red-300 dark:ring-red-400/25",
  failed: "bg-red-50 text-red-700 ring-red-600/20 dark:bg-red-500/10 dark:text-red-300 dark:ring-red-400/25",
  processed: "bg-emerald-50 text-emerald-700 ring-emerald-600/20 dark:bg-emerald-500/10 dark:text-emerald-300 dark:ring-emerald-400/25",
  answered: "bg-emerald-50 text-emerald-700 ring-emerald-600/20 dark:bg-emerald-500/10 dark:text-emerald-300 dark:ring-emerald-400/25",
  processing: "bg-sky-50 text-sky-700 ring-sky-600/20 dark:bg-sky-500/10 dark:text-sky-300 dark:ring-sky-400/25",
  open: "bg-amber-50 text-amber-800 ring-amber-600/25 dark:bg-amber-500/10 dark:text-amber-300 dark:ring-amber-400/25",
  new: "bg-amber-50 text-amber-800 ring-amber-600/25 dark:bg-amber-500/10 dark:text-amber-300 dark:ring-amber-400/25",
}

const NEUTRAL =
  "bg-slate-50 text-slate-600 ring-slate-500/20 dark:bg-slate-400/10 dark:text-slate-300 dark:ring-slate-400/20"

export function StatusBadge({ status }: { status: string }) {
  const urgent = status === "escalated" || status === "failed"
  return (
    <Badge
      variant="outline"
      className={`h-6 gap-1.5 border-0 px-2.5 capitalize ring-1 ring-inset ${TONES[status] ?? NEUTRAL}`}
    >
      <span className={`size-1.5 rounded-full bg-current ${urgent ? "animate-pulse" : "opacity-80"}`} />
      {status}
    </Badge>
  )
}
