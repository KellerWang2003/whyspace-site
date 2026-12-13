"use client"

import { useState, useSyncExternalStore } from "react"
import Link from "next/link"
import { AppWindow, Download, LogOut } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { APP_URL } from "@/lib/site"

// The web app leaves a cookie for every whyspace.app address once you sign in there, with only your
// name, your email and a link to your picture (lib/site-note.ts in whyspace-app), and deletes it
// when you sign out. It opens nothing: it only decides which buttons show here.
const COOKIE = "whyspace_signed_in"

// The site can't end the web app's sign-in itself, so Sign out opens this page of the web app, which
// signs out of this browser, deletes the cookie and comes back here (Keller, Dec 8).
const SIGN_OUT_URL = `${APP_URL}/sign-out`

// name is the first name, for the picture's letter; fullName the whole name and email for the menu
// (cookies from before Dec 8 have only the first name).
type Account = { name: string; fullName: string; email?: string; photo?: string }

let raw: string | undefined
let account: Account | null = null

function read(): Account | null {
  const found = document.cookie.split("; ").find((c) => c.startsWith(`${COOKIE}=`))
  const value = found?.slice(COOKIE.length + 1) ?? ""
  if (value === raw) return account
  raw = value
  try {
    const note = value ? JSON.parse(decodeURIComponent(value)) : null
    account = note?.n
      ? {
          name: String(note.n),
          fullName: typeof note.f === "string" && note.f ? note.f : String(note.n),
          email: typeof note.e === "string" && note.e ? note.e : undefined,
          photo: typeof note.p === "string" ? note.p : undefined,
        }
      : null
  } catch {
    account = null
  }
  return account
}

// Signing in or out in another tab shows here when you come back to this one.
function listen(onChange: () => void) {
  window.addEventListener("focus", onChange)
  return () => window.removeEventListener("focus", onChange)
}

export function useAccount(): Account | null {
  return useSyncExternalStore(listen, read, () => null)
}

// Your picture opens a menu with your name and email, Open Whyspace, Download and Sign out (Keller,
// Dec 8).
function AccountMenu({ name, fullName, email, photo }: Account) {
  const [broken, setBroken] = useState(false)
  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        aria-label={`Account menu for ${fullName}`}
        className="flex size-9 shrink-0 cursor-pointer items-center justify-center overflow-hidden rounded-full border bg-muted type-body font-medium"
      >
        {photo && !broken ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={photo} alt="" className="size-full object-cover" onError={() => setBroken(true)} />
        ) : (
          name.slice(0, 1).toUpperCase()
        )}
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" sideOffset={8} className="w-56">
        <DropdownMenuLabel className="grid">
          <span className="truncate">{fullName}</span>
          {email && <span className="truncate font-normal text-muted-foreground">{email}</span>}
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem render={<a href={APP_URL} />}>
          <AppWindow strokeWidth={1.5} />
          Open Whyspace
        </DropdownMenuItem>
        <DropdownMenuItem render={<Link href="/download" />}>
          <Download strokeWidth={1.5} />
          Download
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem render={<a href={SIGN_OUT_URL} />}>
          <LogOut strokeWidth={1.5} />
          Sign out
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

// Over the homepage's painted sky (`onPaint`) the outline button is paper, like Request a demo under the headline,
// since its usual see-through gray would take the paint's color (Keller, Dec 13).
const ON_PAINT = { background: "var(--color-paper)" }

export function AccountButtons({ onPaint }: { onPaint?: boolean }) {
  const me = useAccount()
  const paper = onPaint ? ON_PAINT : undefined
  if (me)
    return (
      <>
        <Button variant="outline" className="hidden sm:inline-flex" nativeButton={false} render={<a href={APP_URL} />} style={paper}>
          Open Whyspace
        </Button>
        <AccountMenu {...me} />
      </>
    )
  return (
    <>
      <Button variant="outline" className="hidden sm:inline-flex" nativeButton={false} render={<a href={APP_URL} />} style={paper}>
        Sign in
      </Button>
      <Button nativeButton={false} render={<Link href="/download" />}>
        Download
      </Button>
    </>
  )
}

export function AccountMenuLink() {
  const me = useAccount()
  return (
    <a href={APP_URL} className="block rounded-md px-3 py-2 type-body hover:bg-muted sm:hidden">
      {me ? "Open Whyspace" : "Sign in"}
    </a>
  )
}
