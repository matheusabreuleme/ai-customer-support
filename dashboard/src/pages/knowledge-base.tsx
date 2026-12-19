import { useEffect, useState } from "react"
import { CheckCircle2Icon, FileTextIcon, SaveIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { api } from "@/lib/api"
import type { Entry } from "@/lib/types"

export function KnowledgeBasePage() {
  const [entries, setEntries] = useState<Entry[]>([])
  const [selectedId, setSelectedId] = useState<number | null>(null)
  const [title, setTitle] = useState("")
  const [content, setContent] = useState("")
  const [saved, setSaved] = useState(false)

  useEffect(() => {
    api<Entry[]>("/knowledge-base").then(setEntries)
  }, [])

  const sections = [...new Set(entries.map((entry) => entry.section))]

  function select(entry: Entry) {
    setSelectedId(entry.id)
    setTitle(entry.title)
    setContent(entry.content)
    setSaved(false)
  }

  async function save() {
    const updated = await api<Entry>(`/knowledge-base/${selectedId}`, {
      method: "PUT",
      body: JSON.stringify({ title, content }),
    })
    setEntries(entries.map((entry) => (entry.id === updated.id ? updated : entry)))
    setSaved(true)
  }

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h2 className="text-2xl font-semibold tracking-tight">Knowledge base</h2>
        <p className="mt-1 text-sm text-muted-foreground">Articles the assistant uses to answer customers.</p>
      </div>
      <div className="grid items-start gap-6 lg:grid-cols-[280px_1fr]">
        <Card className="gap-0 py-3 shadow-sm lg:sticky lg:top-36">
          <nav className="flex max-h-[calc(100svh-12rem)] flex-col gap-5 overflow-y-auto px-3">
            {sections.map((section) => (
              <div key={section}>
                <p className="mb-1.5 px-2 text-[11px] font-semibold tracking-wider text-muted-foreground uppercase">
                  {section}
                </p>
                <div className="flex flex-col gap-0.5">
                  {entries
                    .filter((entry) => entry.section === section)
                    .map((entry) => (
                      <button
                        key={entry.id}
                        onClick={() => select(entry)}
                        className={`flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-left text-sm transition-colors ${
                          entry.id === selectedId
                            ? "bg-accent font-medium text-accent-foreground"
                            : "text-foreground/80 hover:bg-muted hover:text-foreground"
                        }`}
                      >
                        <FileTextIcon
                          className={`size-3.5 shrink-0 ${entry.id === selectedId ? "text-primary" : "opacity-50"}`}
                        />
                        <span className="truncate">{entry.title}</span>
                      </button>
                    ))}
                </div>
              </div>
            ))}
          </nav>
        </Card>

        {selectedId === null ? (
          <Card className="items-center justify-center gap-3 border-2 border-dashed bg-card/50 py-24 text-center shadow-none ring-0">
            <div className="flex size-12 items-center justify-center rounded-full bg-accent text-accent-foreground">
              <FileTextIcon className="size-6" />
            </div>
            <p className="text-sm text-muted-foreground">Select an entry to edit it.</p>
          </Card>
        ) : (
          <Card className="gap-0 py-0 shadow-sm">
            <div className="border-b px-5 py-4">
              <Input
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="h-10 border-0 bg-transparent px-0 text-lg! font-semibold shadow-none focus-visible:ring-0 dark:bg-transparent"
              />
            </div>
            <div className="p-5">
              <Textarea
                value={content}
                onChange={(e) => setContent(e.target.value)}
                className="min-h-96 bg-muted/30 p-4 font-mono text-sm leading-relaxed"
              />
            </div>
            <div className="flex items-center justify-end gap-3 border-t bg-muted/40 px-5 py-3">
              {saved && (
                <span className="flex items-center gap-1.5 text-sm font-medium text-emerald-600 animate-in fade-in-0 dark:text-emerald-400">
                  <CheckCircle2Icon className="size-4" />
                  Saved
                </span>
              )}
              <Button onClick={save} className="h-9 gap-2 px-4 shadow-sm">
                <SaveIcon />
                Save
              </Button>
            </div>
          </Card>
        )}
      </div>
    </div>
  )
}
