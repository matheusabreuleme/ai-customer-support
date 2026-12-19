import { useState } from "react"
import { TreesIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { api, logout, saveLogin } from "@/lib/api"

export function LoginPage({ onLogin }: { onLogin: () => void }) {
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    saveLogin(username, password)
    try {
      await api("/login")
      onLogin()
    } catch {
      logout()
      setError("Wrong username or password")
    }
  }

  return (
    <div className="relative flex min-h-svh items-center justify-center overflow-hidden bg-[oklch(0.2_0.035_250)] p-6">
      <div className="pointer-events-none absolute -top-40 -left-40 size-[520px] rounded-full bg-[oklch(0.55_0.1_185)] opacity-30 blur-3xl" />
      <div className="pointer-events-none absolute -right-32 -bottom-48 size-[520px] rounded-full bg-[oklch(0.5_0.12_250)] opacity-30 blur-3xl" />
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            "linear-gradient(to right, white 1px, transparent 1px), linear-gradient(to bottom, white 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />

      <Card className="relative w-full max-w-sm gap-6 py-8 shadow-2xl ring-white/10 animate-in fade-in-0 zoom-in-95 duration-500">
        <CardHeader className="justify-items-center gap-4 px-8 text-center">
          <div className="flex size-12 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-[oklch(0.35_0.07_220)] text-primary-foreground shadow-md">
            <TreesIcon className="size-6" />
          </div>
          <CardTitle className="text-xl font-semibold tracking-tight">Harbor &amp; Pine support</CardTitle>
        </CardHeader>
        <CardContent className="px-8">
          <form onSubmit={submit} className="flex flex-col gap-4">
            <div className="flex flex-col gap-2">
              <Label htmlFor="username">Username</Label>
              <Input id="username" value={username} onChange={(e) => setUsername(e.target.value)} className="h-10" />
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="h-10"
              />
            </div>
            {error && (
              <p className="rounded-md border border-destructive/30 bg-destructive/10 px-3 py-2 text-sm text-destructive">
                {error}
              </p>
            )}
            <Button type="submit" className="mt-2 h-10 shadow-sm">
              Log in
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
