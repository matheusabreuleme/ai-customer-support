import { useEffect, useState } from "react"
import { InboxIcon, RefreshCwIcon } from "lucide-react"
import { StatusBadge } from "@/components/status-badge"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { api } from "@/lib/api"
import { formatDate, type SupportEvent } from "@/lib/types"

export function EventsPage() {
  const [events, setEvents] = useState<SupportEvent[]>([])
  const [checking, setChecking] = useState(false)

  const load = () => api<SupportEvent[]>("/events").then(setEvents)

  useEffect(() => {
    load()
  }, [])

  async function checkInbox() {
    setChecking(true)
    try {
      await api("/poll", { method: "POST" })
      await load()
    } finally {
      setChecking(false)
    }
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight">Events</h2>
          <p className="mt-1 text-sm text-muted-foreground">Incoming emails processed by the support pipeline.</p>
        </div>
        <Button onClick={checkInbox} disabled={checking} className="h-9 gap-2 px-4 shadow-sm">
          <RefreshCwIcon className={checking ? "animate-spin" : ""} />
          {checking ? "Checking..." : "Check inbox now"}
        </Button>
      </div>
      <Card className="gap-0 py-0 shadow-sm">
        <Table>
          <TableHeader className="bg-muted/60">
            <TableRow className="hover:bg-transparent">
              <TableHead className="h-11 pl-5 text-xs font-semibold tracking-wide text-muted-foreground uppercase">ID</TableHead>
              <TableHead className="h-11 text-xs font-semibold tracking-wide text-muted-foreground uppercase">Status</TableHead>
              <TableHead className="h-11 text-xs font-semibold tracking-wide text-muted-foreground uppercase">Attempts</TableHead>
              <TableHead className="h-11 text-xs font-semibold tracking-wide text-muted-foreground uppercase">Error</TableHead>
              <TableHead className="h-11 pr-5 text-xs font-semibold tracking-wide text-muted-foreground uppercase">Created</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {events.map((event) => (
              <TableRow key={event.id}>
                <TableCell className="py-3.5 pl-5 font-mono text-xs text-muted-foreground">#{event.id}</TableCell>
                <TableCell className="py-3.5">
                  <StatusBadge status={event.status} />
                </TableCell>
                <TableCell className="tabular py-3.5">{event.attempts}</TableCell>
                <TableCell className="max-w-xs truncate py-3.5 text-red-600 dark:text-red-400">{event.error}</TableCell>
                <TableCell className="tabular py-3.5 pr-5 text-muted-foreground">{formatDate(event.created_at)}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
        {events.length === 0 && (
          <div className="flex flex-col items-center gap-2 py-16 text-center text-muted-foreground">
            <InboxIcon className="size-8 opacity-40" />
          </div>
        )}
      </Card>
    </div>
  )
}
