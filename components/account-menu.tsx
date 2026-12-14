"use client"

import { useState } from "react"
import Link from "next/link"
import { AppWindow, Download, LogOut } from "lucide-react"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { APP_URL } from "@/lib/site"

const SIGN_OUT_URL = `${APP_URL}/sign-out`

export type Account = { name: string; fullName: string; email?: string; photo?: string }

// Your picture opens a menu with your name and email, Open Whyspace, Download and Sign out (Keller,
// Dec 8). Loaded on demand by AccountButtons so signed-out visitors don't bundle Base UI's menu.
export default function AccountMenu({ name, fullName, email, photo }: Account) {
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
