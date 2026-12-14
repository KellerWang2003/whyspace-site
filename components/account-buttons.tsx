"use client"

import { useSyncExternalStore } from "react"
import dynamic from "next/dynamic"
import Link from "next/link"
import type { Account } from "@/components/account-menu"
import { Button } from "@/components/ui/button"
import { APP_URL } from "@/lib/site"

const AccountMenu = dynamic(() => import("@/components/account-menu"), { ssr: false })

// The web app leaves a cookie for every whyspace.app address once you sign in there, with only your
// name, your email and a link to your picture (lib/site-note.ts in whyspace-app), and deletes it
// when you sign out. It opens nothing: it only decides which buttons show here.
const COOKIE = "whyspace_signed_in"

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
