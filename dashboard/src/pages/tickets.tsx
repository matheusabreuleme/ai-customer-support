import { useEffect, useState } from "react"
import { MessagesSquareIcon, SparklesIcon } from "lucide-react"
import { StatusBadge } from "@/components/status-badge"
import { Card } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { api } from "@/lib/api"
import { formatDate, type Message, type Ticket } from "@/lib/types"

const HEAD = "h-11 text-xs font-semibold tracking-wide text-muted-foreground uppercase"

export function TicketsPage() {
  const [tickets, setTickets] = useState<Ticket[]>([])
  const [selected, setSelected] = useState<Ticket | null>(null)
  const [messages, setMessages] = useState<Message[]>([])

  useEffect(() => {
    api<Ticket[]>("/tickets").then(setTickets)
  }, [])

  async function open(ticket: Ticket) {
    setSelected(ticket)
    setMessages(await api<Message[]>(`/tickets/${ticket.id}/messages`))
  }

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h2 className="text-2xl font-semibold tracking-tight">Tickets</h2>
        <p className="mt-1 text-sm text-muted-foreground">Customer conversations handled by the assistant.</p>
      </div>
      <div className="grid items-start gap-6 lg:grid-cols-2">
        <Card className="gap-0 py-0 shadow-sm">
          <Table>
            <TableHeader className="bg-muted/60">
              <TableRow className="hover:bg-transparent">
                <TableHead className={`${HEAD} pl-5`}>Subject</TableHead>
                <TableHead className={HEAD}>Customer</TableHead>
                <TableHead className={HEAD}>Category</TableHead>
                <TableHead className={`${HEAD} pr-5`}>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {tickets.map((ticket) => (
                <TableRow
                  key={ticket.id}
                  onClick={() => open(ticket)}
                  data-state={ticket.id === selected?.id ? "selected" : undefined}
                  className="cursor-pointer data-[state=selected]:bg-accent data-[state=selected]:shadow-[inset_3px_0_0_var(--primary)]"
                >
                  <TableCell className="max-w-48 truncate py-3.5 pl-5 font-medium">{ticket.subject}</TableCell>
                  <TableCell className="py-3.5 text-muted-foreground">{ticket.customer_email}</TableCell>
                  <TableCell className="py-3.5">
                    {ticket.category && (
                      <span className="rounded-md bg-secondary px-2 py-0.5 text-xs font-medium text-secondary-foreground">
                        {ticket.category}
                      </span>
                    )}
                  </TableCell>
                  <TableCell className="py-3.5 pr-5">
                    <StatusBadge status={ticket.status} />
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Card>

        {selected ? (
          <Card className="gap-0 py-0 shadow-sm lg:sticky lg:top-36">
            <div className="flex items-start justify-between gap-4 border-b px-5 py-4">
              <h3 className="text-base leading-snug font-semibold">{selected.subject}</h3>
              <StatusBadge status={selected.status} />
            </div>
            <div className="flex max-h-[calc(100svh-14rem)] flex-col gap-4 overflow-y-auto bg-muted/30 p-5">
              {selected.proposed_action && (
                <div className="flex gap-3 rounded-lg border border-amber-300/60 bg-amber-50 p-3.5 text-sm text-amber-900 dark:border-amber-400/20 dark:bg-amber-500/10 dark:text-amber-200">
                  <SparklesIcon className="mt-0.5 size-4 shrink-0" />
                  <p>
                    <span className="font-semibold">Proposed action:</span> {selected.proposed_action}
                  </p>
                </div>
              )}
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={
                    message.direction === "out"
                      ? "ml-10 rounded-2xl rounded-br-sm bg-primary p-3.5 text-primary-foreground shadow-sm"
                      : "mr-10 rounded-2xl rounded-bl-sm border bg-card p-3.5 shadow-sm"
                  }
                >
                  <p className="mb-1.5 text-xs opacity-70">
                    {message.from_address}, {formatDate(message.created_at)}
                  </p>
                  <p className="text-sm leading-relaxed whitespace-pre-wrap">{message.body}</p>
                </div>
              ))}
            </div>
          </Card>
        ) : (
          <Card className="items-center justify-center gap-3 border-2 border-dashed bg-card/50 py-20 text-center shadow-none ring-0">
            <div className="flex size-12 items-center justify-center rounded-full bg-accent text-accent-foreground">
              <MessagesSquareIcon className="size-6" />
            </div>
            <p className="text-sm text-muted-foreground">Select a ticket to read the conversation.</p>
          </Card>
        )}
      </div>
    </div>
  )
}
