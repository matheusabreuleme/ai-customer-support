import { useState } from "react"
import { BookOpenIcon, InboxIcon, LogOutIcon, TicketIcon, TreesIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { isLoggedIn, logout } from "@/lib/api"
import { EventsPage } from "@/pages/events"
import { KnowledgeBasePage } from "@/pages/knowledge-base"
import { LoginPage } from "@/pages/login"
import { TicketsPage } from "@/pages/tickets"

export default function App() {
  const [loggedIn, setLoggedIn] = useState(isLoggedIn())

  if (!loggedIn) {
    return <LoginPage onLogin={() => setLoggedIn(true)} />
  }

  function logOut() {
    logout()
    setLoggedIn(false)
  }

  return (
    <div className="min-h-svh bg-background">
      <Tabs defaultValue="events" className="gap-0">
        <header className="sticky top-0 z-20 border-b bg-card/85 backdrop-blur supports-[backdrop-filter]:bg-card/70">
          <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
            <div className="flex items-center gap-3">
              <div className="flex size-9 items-center justify-center rounded-lg bg-gradient-to-br from-primary to-[oklch(0.35_0.07_220)] text-primary-foreground shadow-sm ring-1 ring-black/5">
                <TreesIcon className="size-5" />
              </div>
              <div className="leading-tight">
                <h1 className="text-[15px] font-semibold tracking-tight">Harbor &amp; Pine support</h1>
                <p className="text-xs text-muted-foreground">Customer Support Console</p>
              </div>
            </div>
            <Button variant="outline" onClick={logOut} className="h-9 gap-2 px-3">
              <LogOutIcon />
              Log out
            </Button>
          </div>
          <div className="mx-auto max-w-7xl px-6">
            <TabsList variant="line" className="h-11! gap-6 p-0">
              <TabsTrigger
                value="events"
                className="h-full flex-none px-0.5 text-muted-foreground after:bottom-0! after:bg-primary! data-active:text-foreground"
              >
                <InboxIcon />
                Events
              </TabsTrigger>
              <TabsTrigger
                value="tickets"
                className="h-full flex-none px-0.5 text-muted-foreground after:bottom-0! after:bg-primary! data-active:text-foreground"
              >
                <TicketIcon />
                Tickets
              </TabsTrigger>
              <TabsTrigger
                value="knowledge-base"
                className="h-full flex-none px-0.5 text-muted-foreground after:bottom-0! after:bg-primary! data-active:text-foreground"
              >
                <BookOpenIcon />
                Knowledge base
              </TabsTrigger>
            </TabsList>
          </div>
        </header>
        <main className="mx-auto w-full max-w-7xl px-6 py-8">
          <TabsContent value="events" className="animate-in fade-in-50 duration-300">
            <EventsPage />
          </TabsContent>
          <TabsContent value="tickets" className="animate-in fade-in-50 duration-300">
            <TicketsPage />
          </TabsContent>
          <TabsContent value="knowledge-base" className="animate-in fade-in-50 duration-300">
            <KnowledgeBasePage />
          </TabsContent>
        </main>
      </Tabs>
    </div>
  )
}
