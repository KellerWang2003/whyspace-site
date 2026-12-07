"use client"

import { useState, useSyncExternalStore } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { APP_URL } from "@/lib/site"

// The web app leaves a cookie for every whyspace.app address once you sign in there, with only your
// first name and a link to your picture (lib/site-note.ts in whyspace-app), and deletes it when you
// sign out. It opens nothing: it only decides which buttons show here.
const COOKIE = "whyspace_signed_in"

type Account = { name: string; photo?: string }

let raw: string | undefined
let account: Account | null = null

function read(): Account | null {
  const found = document.cookie.split("; ").find((c) => c.startsWith(`${COOKIE}=`))
  const value = found?.slice(COOKIE.length + 1) ?? ""
  if (value === raw) return account
  raw = value
  try {
    const note = value ? JSON.parse(decodeURIComponent(value)) : null
    account = note?.n ? { name: String(note.n), photo: typeof note.p === "string" ? note.p : undefined } : null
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

function Avatar({ name, photo }: Account) {
  const [broken, setBroken] = useState(false)
  return (
    <a
      href={APP_URL}
      aria-label={`Open Whyspace as ${name}`}
      className="flex size-9 shrink-0 items-center justify-center overflow-hidden rounded-full border bg-muted type-body font-medium"
    >
      {photo && !broken ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={photo} alt="" className="size-full object-cover" onError={() => setBroken(true)} />
      ) : (
        name.slice(0, 1).toUpperCase()
      )}
    </a>
  )
}

export function AccountButtons() {
  const me = useAccount()
  if (me)
    return (
      <>
        <Button variant="outline" className="hidden sm:inline-flex" nativeButton={false} render={<a href={APP_URL} />}>
          Open Whyspace
        </Button>
        <Avatar {...me} />
      </>
    )
  return (
    <>
      <Button variant="outline" className="hidden sm:inline-flex" nativeButton={false} render={<a href={APP_URL} />}>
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
